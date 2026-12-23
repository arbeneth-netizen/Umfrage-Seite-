// Bombenrunde – Spiellogik (Server)
// Eine Bombe wandert reihum (im Uhrzeigersinn). Wer sie hat, nennt eine passende Antwort und gibt weiter.
// Der Explosionszeitpunkt ist geheim und liegt nur hier auf dem Server – er wird nie verschickt.
// Varianten: 'local' = ein Handy wird weitergereicht (Namen trägt der Moderator ein),
//            'multi' = jeder auf seinem Handy (Spieler melden sich selbst an).

const { LETTER_SUBJECTS, ENDINGS, CHAINS, THEMES } = require('./bomb-tasks');

const clampInt = (v, lo, hi, d) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };
const cleanText = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const TYPES = ['letter', 'ending', 'chain', 'topic'];
const WRONG_BONUS_MS = 3000;
let bc = () => {}; // broadcast(room) – kommt aus registerBomb

// ---------- Eigene Inhalte ----------
// Eine Zeile pro Aufgabe. „# Name“ startet eine eigene Kategorie.
//   M            → Buchstabe („Nenne ein Wort mit M“)
//   -ung         → Endung
//   Kette: Autos → Buchstaben-Kette
//   alles andere → Aufgabe im Wortlaut
function parseCustom(text) {
  const out = [];
  let theme = 'Eigene Aufgaben';
  for (const raw of String(text || '').split('\n').slice(0, 400)) {
    const line = cleanText(raw, 140);
    if (!line) continue;
    const h = line.match(/^#+\s*(.+)$/);
    if (h) { theme = cleanText(h[1], 40) || theme; continue; }
    let m;
    if ((m = line.match(/^([A-Za-zÄÖÜäöü])$/))) out.push({ kind: 'letter', letter: m[1].toUpperCase(), theme });
    else if ((m = line.match(/^-\s*([A-Za-zÄÖÜäöüß]{1,12})$/))) out.push({ kind: 'ending', ending: m[1].toLowerCase(), theme });
    else if ((m = line.match(/^kette\s*:\s*(.+)$/i))) out.push({ kind: 'chain', name: cleanText(m[1], 40), theme });
    else out.push({ kind: 'topic', text: line, theme });
  }
  return out;
}

function initBomb(payload) {
  const b = payload?.bomb || {};
  const variant = b.variant === 'multi' ? 'multi' : 'local';
  const names = variant === 'local' ? [...new Set((Array.isArray(b.names) ? b.names : []).map((x) => cleanText(x, 24)).filter(Boolean))].slice(0, 16) : [];
  const types = (Array.isArray(b.types) ? b.types : TYPES).filter((t) => TYPES.includes(t));
  const themeIds = new Set(THEMES.map((t) => t.id));
  const custom = parseCustom(b.custom);
  return {
    variant,
    names,
    // Ohne Weitergeben (nur ein Handy): Handy liegt in der Mitte, beim Knall tippt der Moderator, wen es erwischt hat
    pass: variant === 'multi' || b.pass !== false,
    types: types.length ? types : (custom.length && b.useCustom !== false ? [] : TYPES),
    themes: (Array.isArray(b.themes) ? b.themes : []).filter((t) => themeIds.has(t)),
    custom,
    useCustom: b.useCustom !== false && custom.length > 0,
    rounds: clampInt(b.rounds, 0, 50, 5), // 0 = ohne Ende
    // Eigene Themen pro Runde (leer = zufällig). Haben Vorrang vor den Zufallsaufgaben.
    plan: (Array.isArray(b.plan) ? b.plan : []).slice(0, 50).map((x) => cleanText(x, 80)),
    elim: !!b.elim,
    sfx: b.sfx !== false,
    order: variant === 'local' ? names.map((_, i) => i) : [],
    out: new Set(),
    stage: 'ready',
    round: 0,
    holder: null,
    turn: 0,
    passes: [],
    chain: [],
    task: null,
    used: new Set(),
    losses: new Map(),
    history: [],
    heat: 0,
    fx: null,
    winner: null,
    final: false,
    startAt: 0,
    explodeAt: 0,
    timer: null,
    ticker: null,
  };
}

// ---------- Spieler / Sitzordnung ----------
function connected(room, n) {
  if (room.bo.variant === 'local') return true;
  for (const [pid, x] of room.claims) {
    if (x !== n) continue;
    return (room.conn.get(pid) || 0) > 0 || Date.now() - (room.lastSeen.get(pid) || 0) < 10000;
  }
  return false;
}
// Wer sitzt am Tisch (Reihenfolge im Uhrzeigersinn)? Ausgeschiedene sitzen weiter dort, sind aber raus.
const seats = (room) => room.bo.order.filter((n) => room.options[n] != null);
const alive = (room) => seats(room).filter((n) => !room.bo.out.has(n));
// Nächster Spieler im Uhrzeigersinn: überspringt Ausgeschiedene und (bei mehreren Geräten) getrennte Spieler
function nextSeat(room, from) {
  const s = seats(room);
  const i = s.indexOf(from);
  for (let k = 1; k <= s.length; k++) {
    const n = s[(i + k + s.length) % s.length];
    if (n === from) break;
    if (!room.bo.out.has(n) && connected(room, n)) return n;
  }
  // Notfall: alle anderen getrennt → nächster Lebender
  for (let k = 1; k <= s.length; k++) { const n = s[(i + k) % s.length]; if (!room.bo.out.has(n)) return n; }
  return from;
}

// ---------- Aufgaben ----------
function candidates(bo, type) {
  switch (type) {
    case 'letter': return LETTER_SUBJECTS.flatMap((x) => [...x.letters].map((L) => ({ key: `L|${x.s}|${L}`, kind: 'letter', title: `Nenne ${x.s} mit ${L}`, big: L, theme: 'Buchstaben' })));
    case 'ending': return ENDINGS.map((e) => ({ key: `E|${e}`, kind: 'ending', title: `Nenne ein Wort, das auf „-${e}“ endet`, big: `-${e}`, theme: 'Endungen' }));
    case 'chain': return CHAINS.map((c) => ({ key: `C|${c.id}`, kind: 'chain', title: c.name, big: c.name, ex: c.ex, theme: 'Buchstaben-Kette' }));
    case 'topic': {
      const th = THEMES.filter((t) => !bo.themes.length || bo.themes.includes(t.id));
      return th.flatMap((t) => t.tasks.map((x, i) => ({ key: `T|${t.id}|${i}`, kind: 'topic', title: x, theme: t.name })));
    }
    case 'custom': return bo.custom.map((c, i) => {
      const key = `U|${i}`;
      if (c.kind === 'letter') return { key, kind: 'letter', title: `Nenne ein Wort mit ${c.letter}`, big: c.letter, theme: c.theme };
      if (c.kind === 'ending') return { key, kind: 'ending', title: `Nenne ein Wort, das auf „-${c.ending}“ endet`, big: `-${c.ending}`, theme: c.theme };
      if (c.kind === 'chain') return { key, kind: 'chain', title: c.name, big: c.name, theme: c.theme };
      return { key, kind: 'topic', title: c.text, theme: c.theme };
    });
    default: return [];
  }
}
// Erst die Art zufällig (damit z. B. die vielen Buchstaben-Kombis nicht alles verdrängen), dann eine unbenutzte Aufgabe
// Aufgabe aus einer eigenen Runden-Eingabe: „M“ = Buchstabe, „-ung“ = Endung, „Kette: Tiere“ = Kette, sonst Kategorie
function plannedTask(bo, text) {
  const c = parseCustom(text)[0];
  if (!c) return null;
  const theme = `Runde ${bo.round} · eure Wahl`;
  const key = `P|${bo.round}`;
  if (c.kind === 'letter') return { key, kind: 'letter', title: `Nenne ein Wort mit ${c.letter}`, big: c.letter, theme, src: 'plan' };
  if (c.kind === 'ending') return { key, kind: 'ending', title: `Nenne ein Wort, das auf „-${c.ending}“ endet`, big: `-${c.ending}`, theme, src: 'plan' };
  if (c.kind === 'chain') return { key, kind: 'chain', title: c.name, big: c.name, theme, src: 'plan' };
  return { key, kind: 'topic', title: c.text, theme, src: 'plan' };
}
function pickTask(bo) {
  const kinds = [...bo.types, ...(bo.useCustom ? ['custom'] : [])].filter((t) => candidates(bo, t).length);
  if (!kinds.length) return { key: 'fallback', kind: 'letter', title: 'Nenne ein Wort mit M', big: 'M', theme: 'Buchstaben' };
  // Möglichst nicht zweimal hintereinander dieselbe Art
  const prevKind = bo.task?.src;
  const pool = kinds.length > 1 ? kinds.filter((k) => k !== prevKind) : kinds;
  const type = pick(pool);
  let list = candidates(bo, type);
  let fresh = list.filter((t) => !bo.used.has(t.key));
  if (!fresh.length) { for (const t of list) bo.used.delete(t.key); fresh = list; }
  const t = pick(fresh);
  bo.used.add(t.key);
  return { ...t, src: type };
}

// ---------- Geheimer Timer ----------
// Meist 25–80 s, manchmal ganz kurz, selten sehr lang. Niemand weiß, welcher Fall gerade dran ist.
function randomDuration() {
  if (process.env.BOMB_FIXED_MS) return Number(process.env.BOMB_FIXED_MS); // nur für Tests
  const r = Math.random();
  const s = r < 0.12 ? rnd(15, 25) : r < 0.5 ? rnd(25, 50) : r < 0.82 ? rnd(50, 80) : r < 0.95 ? rnd(80, 120) : rnd(120, 180);
  return Math.round(s * 1000);
}
function clearTimers(bo) {
  clearTimeout(bo.timer); clearInterval(bo.ticker);
  bo.timer = null; bo.ticker = null;
}
function schedule(room) {
  const bo = room.bo;
  clearTimeout(bo.timer);
  bo.timer = setTimeout(() => explode(room), Math.max(0, bo.explodeAt - Date.now()));
  bo.timer.unref?.();
}
// Hitze 0–3: nur grob und mit Zufall in den Schwellen – verrät keine Restzeit
function heatNow(bo) {
  const f = (Date.now() - bo.startAt) / Math.max(1, bo.explodeAt - bo.startAt);
  return f >= bo.heatAt[2] ? 3 : f >= bo.heatAt[1] ? 2 : f >= bo.heatAt[0] ? 1 : 0;
}
function fx(bo, kind, extra = {}) { bo.fx = { n: (bo.fx?.n || 0) + 1, kind, ...extra }; }

function startRound(room) {
  const bo = room.bo;
  const live = alive(room);
  if (live.length < 2) return 'Mindestens 2 Spieler nötig.';
  clearTimers(bo);
  bo.round++;
  bo.task = (bo.plan[bo.round - 1] && plannedTask(bo, bo.plan[bo.round - 1])) || pickTask(bo);
  bo.chain = [];
  bo.passes = [];
  // Startspieler: wer nach dem letzten Verlierer sitzt (erste Runde: zufällig) – steht schon vor dem Zünden fest
  bo.starter = upcomingStarter(room);
  bo.firstStarter = null;
  bo.holder = bo.pass ? bo.starter : null; // ohne Mitzählen (Handy geht von Hand zu Hand) kennt nur der Tisch den Halter
  bo.turn++;
  bo.stage = 'live';
  bo.loser = null;
  bo.startAt = Date.now();
  bo.explodeAt = bo.startAt + randomDuration();
  bo.heatAt = [rnd(0.4, 0.55), rnd(0.66, 0.78), rnd(0.84, 0.92)];
  bo.heat = 0;
  schedule(room);
  bo.ticker = setInterval(() => {
    if (bo.stage !== 'live') return;
    const h = heatNow(bo);
    if (h !== bo.heat) { bo.heat = h; bc(room); }
  }, 400);
  bo.ticker.unref?.();
  fx(bo, 'start', { to: bo.holder });
  return null;
}

// Wer die nächste Runde beginnt – bleibt stabil, bis gezündet wird (wird vorher schon angezeigt)
function upcomingStarter(room) {
  const bo = room.bo;
  const live = alive(room);
  if (!live.length) return null;
  const last = bo.history[bo.history.length - 1]?.loser;
  let n;
  if (last != null && seats(room).includes(last)) n = nextSeat(room, last);
  else {
    if (bo.firstStarter == null || !live.includes(bo.firstStarter)) {
      const on = live.filter((x) => connected(room, x));
      bo.firstStarter = pick(on.length ? on : live);
    }
    n = bo.firstStarter;
  }
  if (bo.out.has(n)) n = nextSeat(room, n);
  return n;
}

function explode(room) {
  const bo = room.bo;
  if (bo.stage !== 'live' || room.phase !== 'bomb') return;
  if (Date.now() < bo.explodeAt - 30) return schedule(room); // Zeit wurde verlängert
  clearTimers(bo);
  bo.heat = 3;
  if (!bo.pass) {
    // Wer hatte die Bombe? – entscheidet der Moderator
    bo.stage = 'hit';
    bo.turn++;
    fx(bo, 'boom', { who: null });
    bc(room);
    return;
  }
  applyLoss(room, bo.holder);
  bc(room);
}
function applyLoss(room, loser) {
  const bo = room.bo;
  bo.stage = 'boom';
  bo.loser = loser;
  bo.turn++;
  bo.losses.set(loser, (bo.losses.get(loser) || 0) + 1);
  bo.history.push({ round: bo.round, task: bo.task.title, kind: bo.task.kind, loser, passes: bo.passes.length });
  if (bo.elim) {
    bo.out.add(loser);
    const rest = alive(room);
    if (rest.length <= 1) { bo.final = true; bo.winner = rest[0] ?? null; }
  } else if (bo.rounds && bo.round >= bo.rounds) bo.final = true;
  if (bo.pass) fx(bo, 'boom', { who: loser });
}

// Weitergeben: nur der aktuelle Halter (bzw. der Moderator für ihn), nur einmal pro Zug
function pass(room, turn, word) {
  const bo = room.bo;
  if (bo.stage !== 'live' || !bo.pass) return { error: 'Die Bombe ist gerade nicht scharf.' };
  if (Number(turn) !== bo.turn) return { error: 'Schon weitergegeben.', stale: true };
  const from = bo.holder;
  const to = nextSeat(room, from);
  const w = bo.task.kind === 'chain' ? cleanText(word, 40) : '';
  bo.passes.push({ from, to, word: w || null });
  if (w) bo.chain.push(w);
  bo.holder = to;
  bo.turn++;
  fx(bo, 'pass', { from, to });
  return { ok: true };
}
// Moderator: Antwort war falsch → letzte Übergabe zurück, Bombe bleibt beim Spieler, +3 s geheime Gutschrift
function wrong(room, turn) {
  const bo = room.bo;
  if (bo.stage !== 'live') return { error: 'Gerade nicht möglich.' };
  if (turn != null && Number(turn) !== bo.turn) return { error: 'Schon passiert.', stale: true };
  const last = bo.passes.pop();
  if (last) {
    bo.holder = last.from;
    if (last.word && bo.chain[bo.chain.length - 1] === last.word) bo.chain.pop();
  }
  bo.turn++;
  bo.explodeAt += WRONG_BONUS_MS;
  schedule(room);
  fx(bo, 'wrong', { who: bo.holder });
  return { ok: true };
}

// Buchstabe, mit dem die nächste Antwort in der Kette beginnen muss (Umlaute → Grundbuchstabe, ß → S)
function chainLetter(word) {
  const w = String(word || '').toLowerCase().replace(/[^a-zäöüß]/g, '');
  if (!w) return null;
  const c = w[w.length - 1];
  return ({ ä: 'A', ö: 'O', ü: 'U', ß: 'S' }[c] || c.toUpperCase());
}

// ---------- Zustand ----------
function bombState(room, base) {
  const bo = room.bo;
  const s = seats(room);
  const lastWord = bo.chain[bo.chain.length - 1] || null;
  return {
    ...base,
    bomb: {
      variant: bo.variant,
      pass: bo.pass,
      stage: bo.stage,
      round: bo.round,
      roundsTotal: bo.rounds,
      elim: bo.elim,
      sfx: bo.sfx,
      seats: s.map((n) => ({ n, out: bo.out.has(n), on: connected(room, n), losses: bo.losses.get(n) || 0 })),
      holder: bo.holder,
      starter: room.phase === 'bomb' && bo.stage === 'ready' && !bo.final ? upcomingStarter(room) : (bo.starter ?? null),
      turn: bo.turn,
      task: bo.task && room.phase === 'bomb' && bo.stage !== 'ready' ? { title: bo.task.title, big: bo.task.big || null, kind: bo.task.kind, theme: bo.task.theme, ex: bo.task.ex || null } : null,
      chain: bo.chain.slice(-5),
      chainLetter: lastWord ? chainLetter(lastWord) : null,
      passes: bo.passes.length,
      heat: bo.stage === 'live' ? bo.heat : 0,
      loser: bo.loser ?? null,
      winner: bo.winner,
      final: bo.final,
      history: bo.history.slice(-12),
      fx: bo.fx,
    },
  };
}
function bombPrivate(room, pid) {
  const bo = room.bo;
  const me = room.claims.has(pid) ? room.claims.get(pid) : null;
  return { bombCanPass: room.phase === 'bomb' && bo.stage === 'live' && me != null && me === bo.holder };
}

// Lobby → Spiel; im Spiel steuert der Moderator über host:bombNext
function bombNext(room, ack) {
  const bo = room.bo;
  if (room.phase === 'lobby') {
    if (bo.variant === 'multi') {
      // Reihenfolge: alle angemeldeten Spieler, in der festgelegten Ordnung
      const claimed = [...new Set(room.claims.values())];
      bo.order = [...bo.order.filter((n) => claimed.includes(n)), ...claimed.filter((n) => !bo.order.includes(n))];
    }
    if (seats(room).length < 2) return ack?.({ error: 'Mindestens 2 Spieler nötig.' }), false;
    room.phase = 'bomb';
    bo.stage = 'ready';
    return true;
  }
  if (room.phase === 'end') return false;
  return false;
}
function restart(room) {
  const bo = room.bo;
  clearTimers(bo);
  Object.assign(bo, { out: new Set(), losses: new Map(), history: [], round: 0, stage: 'ready', holder: null, starter: null, firstStarter: null, task: null, winner: null, final: false, loser: null, chain: [], passes: [] });
  bo.turn++;
  room.phase = 'bomb';
}

function onJoin(room, n) {
  const bo = room.bo;
  if (bo.variant === 'multi' && !bo.order.includes(n)) bo.order.push(n);
}
function onRelease(room, idx) {
  const bo = room.bo;
  bo.order = bo.order.filter((n) => n !== idx).map((n) => (n > idx ? n - 1 : n));
}
function onEnd(room) { if (room.bo) clearTimers(room.bo); }

function registerBomb(socket, { hostRoom, playerRoom, broadcast }) {
  bc = broadcast;
  const host = (ev, fn) => socket.on(ev, (p, ack) => {
    const room = hostRoom(p);
    if (!room || room.mode !== 'bomb') return ack?.({ error: 'Spiel nicht gefunden.' });
    const res = fn(room, p || {});
    if (res?.error) return ack?.(res);
    ack?.({ ok: true });
    broadcast(room);
  });
  // Spielablauf: Runde starten / nächste Runde / Ergebnis – „stage“ schützt vor Doppelklicks
  host('host:bombNext', (room, p) => {
    const bo = room.bo;
    if (room.phase !== 'bomb') return { error: 'Gerade nicht möglich.' };
    if (p.stage && p.stage !== bo.stage) return { error: 'Schon passiert.' };
    if (bo.stage === 'live') return { error: 'Die Bombe tickt noch.' };
    if (bo.stage === 'hit') return { error: 'Erst antippen, wen es erwischt hat.' };
    if (bo.stage === 'boom' && bo.final) { clearTimers(bo); room.phase = 'end'; return null; }
    const err = startRound(room);
    return err ? { error: err } : null;
  });
  host('host:bombHit', (room, p) => {
    const bo = room.bo;
    const n = Number(p.who);
    if (room.phase !== 'bomb' || bo.stage !== 'hit') return { error: 'Schon passiert.', stale: true };
    if (!alive(room).includes(n)) return { error: 'Spieler gibt es nicht.' };
    applyLoss(room, n);
    return null;
  });
  host('host:bombPass', (room, p) => pass(room, p.turn, p.word));
  host('host:bombWrong', (room, p) => wrong(room, p.turn));
  host('host:bombNewTask', (room) => {
    const bo = room.bo;
    if (bo.stage !== 'live') return { error: 'Gerade nicht möglich.' };
    bo.task = pickTask(bo);
    bo.chain = [];
    bo.turn++;
    fx(bo, 'task');
    return null;
  });
  host('host:bombOrder', (room, p) => {
    const bo = room.bo;
    if (room.phase !== 'lobby' && bo.stage === 'live') return { error: 'Nicht während die Bombe tickt.' };
    const list = Array.isArray(p.order) ? p.order.map(Number).filter((n) => Number.isInteger(n) && room.options[n] != null) : [];
    const rest = bo.order.filter((n) => !list.includes(n));
    bo.order = [...new Set([...list, ...rest])];
    return null;
  });
  host('host:bombRestart', (room) => { restart(room); return null; });
  host('host:bombEnd', (room) => { clearTimers(room.bo); room.phase = 'end'; return null; });

  socket.on('player:bombPass', (p, ack) => {
    const room = playerRoom();
    if (!room || room.mode !== 'bomb' || room.phase !== 'bomb') return ack?.({ error: 'Nicht möglich.' });
    const n = room.claims.get(socket.data.pid);
    if (n == null || n !== room.bo.holder) return ack?.({ error: 'Du hast die Bombe gerade nicht.', stale: true });
    const res = pass(room, p?.turn, p?.word);
    if (res.error) return ack?.(res);
    ack?.({ ok: true });
    broadcast(room);
  });
}

module.exports = { initBomb, bombState, bombPrivate, bombNext, registerBomb, onJoin, onRelease, onEnd, chainLetter, parseCustom, _test: { plannedTask, pass, wrong, explode, startRound, nextSeat, pickTask, randomDuration } };
