// Modus "Wer ist der Spieler?" – Moderator schaltet Vereine eines Fußballers frei,
// die Spieler buzzern und raten. Punkte: je weniger Vereine sichtbar, desto mehr.
//
// Ablauf: lobby → career (Vereine freischalten, buzzern, raten) → (aufgelöst) → career … → end

const crestStore = require('./crests');

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

const PATTERNS = ['plain', 'stripes', 'halves', 'band', 'hoops', 'sash', 'cross'];
const COLOR_RE = /^(#[0-9a-f]{3,8}|hsl\([\d .%]+\))$/i;
function cleanBadge(b) {
  if (!b || typeof b !== 'object') return null;
  const colors = (Array.isArray(b.colors) ? b.colors : []).slice(0, 2).map(String).filter((c) => COLOR_RE.test(c));
  const img = typeof b.img === 'string' && /^https?:\/\/[^\s"'<>]{3,600}$/i.test(b.img) ? b.img : '';
  return { colors: colors.length === 2 ? colors : ['#888888', '#ffffff'], short: String(b.short ?? '').slice(0, 6), pat: PATTERNS.includes(b.pat) ? b.pat : 'plain', img };
}

// Hochgeladene Wappen (Screenshots, vom Host verkleinert): { Verein: data:image/... }
const DATA_IMG_RE = /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/;
function cleanCrests(map) {
  const out = {};
  if (!map || typeof map !== 'object') return out;
  for (const [club, img] of Object.entries(map).slice(0, 400)) {
    if (typeof img === 'string' && img.length <= 60000 && DATA_IMG_RE.test(img)) out[String(club).slice(0, 60)] = img;
  }
  return out;
}

function cleanCareers(list) {
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const c of list.slice(0, 2000)) {
    const name = String(c?.name ?? '').trim().slice(0, 80);
    const stints = Array.isArray(c?.stints) ? c.stints.slice(0, 40).map((s) => ({
      club: String(s?.club ?? '').trim().slice(0, 60),
      years: String(s?.years ?? '').trim().slice(0, 20),
      fee: String(s?.fee ?? '').trim().slice(0, 40),
      loan: !!s?.loan,
      signed: !s?.loan && !!(s?.signed || s?.kind === 'signed'),
      badge: cleanBadge(s?.badge),
    })).filter((s) => s.club) : [];
    if (!name || !stints.length) continue;
    out.push({ name, pos: String(c?.pos ?? '').slice(0, 40), nation: String(c?.nation ?? '').slice(0, 60), stints, seen: !!c?.seen });
  }
  return out;
}

function initCareer(payload) {
  return {
    pool: cleanCareers(payload?.careers),
    queue: [],
    cycled: false,
    autoFree: Math.min(120, Math.max(0, Number(payload?.autoFree) || 0)), // Sekunden, 0 = aus
    // Wappen liegen zentral auf dem Server – hier nur die Schlüssel der Raum-eigenen Uploads
    crestKeys: crestStore.registerUploads(cleanCrests(payload?.crests)),
    crestOnly: !!payload?.crestOnly, // Spieler sehen nur Wappen, keine Vereinsnamen
    scoring: payload?.scoring === 'one' ? 'one' : 'clubs',
    // Automatischer Modus: das Gerät moderiert selbst (Vereine kommen per Timer, Antworten werden geprüft)
    auto: !!payload?.auto,
    // Mit Moderator: Stationen trotzdem automatisch nacheinander aufdecken (Moderator kann pausieren/weiterschalten)
    autoPlay: !payload?.auto && !!payload?.autoPlay,
    paused: false,     // Moderator hat die automatische Wiedergabe angehalten
    autoSec: Math.min(60, Math.max(2, Math.round(Number(payload?.autoSec)) || 8)),
    // Anzahl gesuchter Spieler (Runden); danach endet das Spiel regulär. 0 = ohne Ende
    rounds: Math.min(100, Math.max(0, Math.round(Number(payload?.rounds)) || 0)),
    tick: null,        // { running, endsAt, remaining, total } – Zeitbasis liegt NUR auf dem Server
    autoT: null,       // Server-Timer: nächste Mannschaft
    answerT: null,     // Server-Timer: Antwortzeit des Buzzer-Gewinners
    answerEndsAt: 0,
    advanceT: null,    // Server-Timer: nach der Auflösung automatisch weiter
    advanceAt: 0,
    lastWrong: null,   // { name, text } – letzte falsche Antwort (für alle sichtbar)
    stats: new Map(),  // Name-Index -> { right, wrong }
    round: 0,
    current: null,
    unlocked: new Set(),
    locked: new Set(), // gesperrte Buzzer (Gerät)
    timers: new Map(),
    queueBuzz: [], // [{ pid, name }]
    solved: null,
    revealed: false,
    scores: new Map(), // Name-Index -> Punkte
    history: [],
  };
}

const nameOf = (room, pid) => room.claims.get(pid);
// Nur Spieler, die gerade verbunden sind (sonst würde ein Getrennter das Freigeben blockieren)
const playerPids = (room) => [...room.claims.keys()].filter((pid) => (room.conn.get(pid) || 0) > 0);
// Punkte: Modus "clubs" = versteckte Vereine + 1, Modus "one" = 1 Punkt pro erratenem Spieler
const pointsNow = (c) => (!c.current ? 0 : c.scoring === 'one' ? 1 : Math.max(1, c.current.stints.length - c.unlocked.size + 1));

function clearTimers(c) {
  for (const t of c.timers.values()) clearTimeout(t);
  c.timers.clear();
}

// ---------- Automatischer Modus ----------
const ANSWER_MS = 20000;   // Zeit zum Eintippen nach dem Buzzern
const ADVANCE_MS = 10000;  // nach der Auflösung automatisch zum nächsten Fußballer
let broadcastFn = () => {};
function stopAuto(c) {
  clearTimeout(c.autoT); clearTimeout(c.answerT); clearTimeout(c.advanceT);
  c.autoT = c.answerT = c.advanceT = null;
  c.answerEndsAt = 0; c.advanceAt = 0;
}
const stat = (c, name) => { if (!c.stats.has(name)) c.stats.set(name, { right: 0, wrong: 0 }); return c.stats.get(name); };
// Läuft die Runde noch? (Timer-Callbacks prüfen das, damit nichts „nachläuft“)
const alive = (room, cur) => room.phase === 'career' && room.cr.current === cur && !room.cr.revealed;

// Countdown bis zur nächsten Mannschaft starten (ms = Restzeit beim Fortsetzen)
function runTick(room, ms) {
  const c = room.cr;
  clearTimeout(c.autoT);
  const total = c.autoSec * 1000;
  const left = ms ?? total;
  c.tick = { running: true, endsAt: Date.now() + left, remaining: left, total };
  const cur = c.current;
  c.autoT = setTimeout(() => {
    if (!alive(room, cur) || c.queueBuzz.length) return;
    nextClub(room);
    broadcastFn(room);
  }, left);
}
function pauseTick(c) {
  clearTimeout(c.autoT); c.autoT = null;
  if (c.tick?.running) c.tick = { ...c.tick, running: false, remaining: Math.max(0, c.tick.endsAt - Date.now()) };
}
// Nächste Mannschaft zeigen – nach der letzten: auflösen (niemand hat's gewusst)
const nextHidden = (c) => c.current.stints.findIndex((_, i) => !c.unlocked.has(i));
const ticking = (c) => c.auto || (c.autoPlay && !c.paused);
function nextClub(room) {
  const c = room.cr;
  const n = nextHidden(c);
  if (n < 0) {
    if (c.auto) reveal(room, null);           // ohne Moderator: nach der letzten Station auflösen
    else { pauseTick(c); c.tick = null; }      // mit Moderator: er löst selbst auf
    return;
  }
  c.unlocked.add(n); // chronologisch
  c.locked.clear();  // mit mehr Infos darf jeder wieder buzzern
  c.lastWrong = null;
  if (c.auto || nextHidden(c) >= 0) { if (ticking(c)) runTick(room); else c.tick = null; }
  else { pauseTick(c); c.tick = null; }
}
// Timer neu starten (frische Zeit) – nur wenn automatisch abgespielt wird und noch etwas verdeckt ist
function restartTick(room) {
  const c = room.cr;
  if (!ticking(c) || c.revealed || !c.current || c.queueBuzz.length) { pauseTick(c); if (!ticking(c) && c.tick) c.tick = { ...c.tick, running: false }; return; }
  if (!c.auto && nextHidden(c) < 0) { pauseTick(c); c.tick = null; return; }
  runTick(room);
}
function scheduleAdvance(room) {
  const c = room.cr;
  clearTimeout(c.advanceT);
  c.advanceAt = Date.now() + ADVANCE_MS;
  const cur = c.current;
  c.advanceT = setTimeout(() => {
    if (room.phase !== 'career' || room.cr.current !== cur) return;
    startRound(room);
    broadcastFn(room);
  }, ADVANCE_MS);
}

// Antwort prüfen: Groß/Klein, Akzente, Bindestriche egal; Nachname reicht; kleine Tippfehler erlaubt
const norm = (t) => String(t || '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').toLowerCase().replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
function lev(a, b) {
  const d = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    let prev = d[0]; d[0] = i;
    for (let j = 1; j <= b.length; j++) { const t = d[j]; d[j] = Math.min(d[j] + 1, d[j - 1] + 1, prev + (a[i - 1] === b[j - 1] ? 0 : 1)); prev = t; }
  }
  return d[b.length];
}
function isCorrect(guess, name) {
  const g = norm(guess), n = norm(name);
  if (g.length < 2) return false;
  const close = (a, b) => a === b || (b.length >= 5 && lev(a, b) <= (b.length >= 8 ? 2 : 1));
  if (close(g, n) || close(g.replace(/ /g, ''), n.replace(/ /g, ''))) return true;
  const toks = n.split(' ');
  // Vorname allein zählt nicht (zu viele „Thomas“) – außer der Spieler hat nur einen Namen
  const suffix = ['junior', 'jr', 'filho', 'neto', 'sr'].includes(toks[toks.length - 1]);
  const parts = (toks.length > 1 && !suffix ? toks.slice(1) : toks).filter((x) => x.length >= 3 && !['van', 'von', 'der', 'den', 'de', 'da', 'dos', 'del', 'di', 'le'].includes(x));
  const last = n.split(' ').slice(-1)[0];
  if (last.length >= 3 && close(g, last)) return true;
  // mehrteilige Nachnamen (z. B. "de Bruyne", "van Dijk") und bekannte Einzelteile
  if (parts.some((x) => x.length >= 4 && close(g, x)) && g.length >= 4) return true;
  return n.endsWith(' ' + g) && g.length >= 4;
}

function judge(room, correct, text) {
  const c = room.cr;
  const first = c.queueBuzz[0];
  if (!first) return;
  clearTimeout(c.answerT); c.answerT = null; c.answerEndsAt = 0;
  const name = nameOf(room, first.pid);
  if (correct) {
    const pts = pointsNow(c);
    c.scores.set(name, (c.scores.get(name) || 0) + pts);
    stat(c, name).right++;
    reveal(room, { name, pts, text: String(text || '').slice(0, 60) });
  } else {
    stat(c, name).wrong++;
    c.lastWrong = { name, text: String(text || '').slice(0, 60) };
    c.queueBuzz = [];
    // Alle (online) haben falsch geraten? Dann kommt sofort die nächste Mannschaft
    const online = playerPids(room);
    if (online.length && online.every((x) => c.locked.has(x))) nextClub(room);
    else runTick(room, c.tick && !c.tick.running ? Math.max(1500, c.tick.remaining) : undefined);
  }
}

function drawCareer(c) {
  if (!c.queue.length) {
    c.queue = c.cycled ? shuffle(c.pool.slice()) : [...shuffle(c.pool.filter((x) => x.seen)), ...shuffle(c.pool.filter((x) => !x.seen))];
    c.cycled = true;
  }
  return c.queue.pop();
}

function startRound(room) {
  const c = room.cr;
  clearTimers(c);
  stopAuto(c);
  // Letzte Runde gespielt → Spiel endet regulär, Punkte bleiben erhalten
  if (c.rounds && c.round >= c.rounds) { clearTimeout(c.advanceT); c.advanceAt = 0; c.tick = null; room.phase = 'end'; return; }
  c.lastWrong = null;
  c.tick = null;
  c.round++;
  c.current = drawCareer(c);
  c.unlocked = new Set();
  c.locked = new Set();
  c.queueBuzz = [];
  c.solved = null;
  c.revealed = false;
  c.paused = false;
  room.phase = 'career';
  if (c.auto || c.autoPlay) { c.unlocked.add(0); runTick(room); }
}

function reveal(room, solved) {
  const c = room.cr;
  clearTimers(c);
  stopAuto(c);
  c.tick = null;
  c.revealed = true;
  c.solved = solved;
  c.queueBuzz = [];
  c.current.stints.forEach((_, i) => c.unlocked.add(i));
  c.history.push({ round: c.round, name: c.current.name, by: solved?.name ?? null, pts: solved?.pts ?? 0 });
  if (c.auto) scheduleAdvance(room);
}

// Öffentlich: nur freigeschaltete Stationen (chronologisch) – nie die Gesamtzahl
function careerState(room, base) {
  const c = room.cr;
  const cur = c.current;
  // Bei "Nur Wappen": kein Vereinsname, kein Kürzel – nur Farben/Bild und Jahre
  // Reihenfolge: Raum-Upload > gemeinsamer Bestand > vom Server geholter fremder Link > fremder Link direkt (Ersatzschild bei Fehler)
  const badge = (s) => (s.badge ? { ...s.badge, img: crestStore.urlFor(s.club, c.crestKeys) || crestStore.remoteUrl(s.badge.img) || s.badge.img } : null);
  const pub = (s) => (c.crestOnly
    ? { years: s.years, loan: s.loan, signed: s.signed, badge: s.badge ? { ...badge(s), short: '' } : null }
    : { club: s.club, years: s.years, loan: s.loan, signed: s.signed, badge: badge(s) });
  const unlocked = cur ? cur.stints.filter((_, i) => c.unlocked.has(i)).map(pub) : [];
  return {
    ...base,
    claimed: [...room.claims.values()],
    round: c.round,
    rounds: c.rounds,
    unlocked,
    revealed: c.revealed,
    answer: c.revealed && cur ? { name: cur.name, pos: cur.pos, nation: cur.nation, stints: cur.stints.map((s) => ({ ...s, badge: badge(s) })) } : null,
    solved: c.revealed ? c.solved : null,
    buzzers: c.queueBuzz.map((b) => b.name),
    scores: [...c.scores.entries()].map(([name, pts]) => ({ name, pts })).sort((a, b) => b.pts - a.pts),
    autoFree: c.autoFree,
    crestOnly: c.crestOnly,
    scoring: c.scoring,
    summary: room.phase === 'end' ? c.history : null,
    // Automatischer Modus: Zeitangaben als Server-Zeit, die Geräte rechnen nur die Anzeige aus
    auto: c.auto,
    autoSec: c.autoSec,
    now: Date.now(),
    tick: c.auto || c.autoPlay ? c.tick : null,
    autoPlay: c.autoPlay,
    paused: c.paused,
    answerEndsAt: c.answerEndsAt || 0,
    advanceAt: c.advanceAt || 0,
    lastWrong: c.lastWrong,
    stats: [...c.stats.entries()].map(([name, x]) => ({ name, ...x })),
  };
}

// Nur Host: kompletter Werdegang, Freischalt-Status, gesperrte Buzzer, aktueller Punktwert
function careerHostInfo(room) {
  const c = room.cr;
  return {
    current: c.current,
    unlockedIdx: [...c.unlocked],
    lockedNames: [...c.locked].map((pid) => nameOf(room, pid)).filter((n) => n != null),
    points: pointsNow(c),
    left: c.queue.length,
  };
}

function careerPrivate(room, pid) {
  const c = room.cr;
  return { buzzLocked: c.locked.has(pid), buzzedFirst: c.queueBuzz[0]?.pid === pid };
}

function careerNext(room, ack) {
  const c = room.cr;
  if (room.phase === 'lobby') {
    if (!room.claims.size) return ack?.({ error: 'Noch hat kein Spieler seinen Namen gewählt.' }), false;
    if (!c.pool.length) return ack?.({ error: 'Keine Fußballer ausgewählt.' }), false;
    startRound(room);
  } else if (room.phase === 'career') {
    startRound(room);
  } else return ack?.({ error: 'Gerade nicht möglich.' }), false;
  ack?.({ ok: true });
  return true;
}

function registerCareer(socket, { hostRoom, playerRoom, broadcast }) {
  broadcastFn = broadcast;
  const host = (ev, fn) => socket.on(ev, (payload, ack) => {
    const room = hostRoom(payload);
    if (!room || room.mode !== 'career') return ack?.({ error: 'Nicht möglich.' });
    if (fn(room, payload, ack) !== false) broadcast(room);
  });

  // Verein freischalten / wieder verstecken
  host('host:crUnlock', (room, p, ack) => {
    const c = room.cr;
    const i = Number(p?.idx);
    if (room.phase !== 'career' || !c.current || c.revealed || !(i >= 0 && i < c.current.stints.length)) return false;
    if (p?.hide) c.unlocked.delete(i); else { c.unlocked.add(i); c.locked.clear(); }
    if (c.autoPlay) restartTick(room); // manuelles Aufdecken setzt den Timer zurück – nie zwei Timer
    ack?.({ ok: true });
  });
  // Antwort des ersten Buzzers bewerten
  host('host:crJudge', (room, p, ack) => {
    const c = room.cr;
    const first = c.queueBuzz[0];
    if (room.phase !== 'career' || c.revealed || !first) return false;
    // Schutz vor Doppelklick: Bewertung gilt nur für den Buzzer, den der Moderator gesehen hat
    if (p?.name != null && Number(p.name) !== first.name) return false;
    if (p?.correct) {
      const pts = pointsNow(c);
      const name = nameOf(room, first.pid);
      c.scores.set(name, (c.scores.get(name) || 0) + pts);
      stat(c, name).right++;
      reveal(room, { name, pts });
    } else {
      stat(c, nameOf(room, first.pid)).wrong++;
      c.queueBuzz.shift();
      // Automatische Wiedergabe läuft mit der Restzeit weiter, sobald niemand mehr antwortet
      if (c.autoPlay && !c.paused && !c.queueBuzz.length && nextHidden(c) >= 0) runTick(room, c.tick && !c.tick.running ? Math.max(1500, c.tick.remaining) : undefined);
    }
    ack?.({ ok: true });
  });
  // Auflösen ohne Gewinner
  host('host:crReveal', (room, p, ack) => {
    const c = room.cr;
    if (room.phase !== 'career' || c.revealed) return false;
    reveal(room, null);
    ack?.({ ok: true });
  });
  // Buzzer freigeben: alle oder einen
  host('host:crFree', (room, p, ack) => {
    const c = room.cr;
    if (p?.name == null) { c.locked.clear(); clearTimers(c); }
    else {
      const pid = [...room.claims].find(([, n]) => n === Number(p.name))?.[0];
      if (pid) { c.locked.delete(pid); clearTimeout(c.timers.get(pid)); c.timers.delete(pid); }
    }
    ack?.({ ok: true });
  });
  // Anzeige auf den Handys: Name + Wappen oder nur Wappen
  host('host:crCrestOnly', (room, p, ack) => {
    room.cr.crestOnly = !!p?.on;
    ack?.({ ok: true });
  });
  // Buzzer-Einstellung: automatisch frei nach X Sekunden (0 = aus)
  host('host:crAutoFree', (room, p, ack) => {
    room.cr.autoFree = Math.min(120, Math.max(0, Number(p?.seconds) || 0));
    ack?.({ ok: true });
  });
  // Automatische Wiedergabe (mit Moderator): anhalten / fortsetzen; schaltet sie bei Bedarf auch erst ein
  host('host:crPlay', (room, p, ack) => {
    const c = room.cr;
    if (c.auto || room.phase !== 'career' || c.revealed || !c.current) return ack?.({ error: 'Gerade nicht möglich.' }), false;
    if (p?.on) {
      const fresh = !c.autoPlay || !c.tick;
      c.autoPlay = true; c.paused = false;
      if (c.queueBuzz.length || nextHidden(c) < 0) { if (fresh) c.tick = null; }
      else runTick(room, !fresh && c.tick && !c.tick.running ? Math.max(1000, c.tick.remaining) : undefined);
    } else { c.paused = true; pauseTick(c); }
    ack?.({ ok: true });
  });
  // Punkte anpassen (Bonusfragen, Korrekturen)
  host('host:crScore', (room, p, ack) => {
    const c = room.cr;
    const name = Number(p?.name);
    if (!room.options[name]) return false;
    c.scores.set(name, (c.scores.get(name) || 0) + (Number(p?.delta) > 0 ? 1 : -1));
    ack?.({ ok: true });
  });

  // ---------- Automatischer Modus ----------
  // „Nächste Mannschaft“ – darf das Anzeigegerät und jeder Mitspieler drücken
  const skip = (room, ack) => {
    const c = room.cr;
    if (!(c.auto || c.autoPlay) || room.phase !== 'career' || c.revealed || !c.current) return ack?.({ error: 'Gerade nicht möglich.' }), false;
    if (c.queueBuzz.length) return ack?.({ error: 'Erst die Antwort abwarten.' }), false;
    if (!c.auto && nextHidden(c) < 0) return ack?.({ error: 'Alle Stationen sind schon aufgedeckt.' }), false;
    nextClub(room);
    ack?.({ ok: true });
    return true;
  };
  host('host:crSkip', (room, p, ack) => {
    if (p?.seen != null && Number(p.seen) !== room.cr.unlocked.size) return ack?.({ ok: true }), false;
    return skip(room, ack);
  });
  socket.on('player:crSkip', (payload, ack) => {
    const room = playerRoom();
    if (!room || room.mode !== 'career' || nameOf(room, socket.data.pid) == null) return ack?.({ error: 'Gerade nicht möglich.' });
    // Schutz gegen Doppeltippen: gilt nur für die Mannschaft, die das Gerät gesehen hat
    if (payload?.seen != null && Number(payload.seen) !== room.cr.unlocked.size) return ack?.({ ok: true });
    if (skip(room, ack)) broadcast(room);
  });
  // Nach der Auflösung sofort weiter (statt auf den Countdown zu warten)
  socket.on('player:crNext', (payload, ack) => {
    const room = playerRoom();
    if (!room || room.mode !== 'career' || !room.cr.auto || room.phase !== 'career' || !room.cr.revealed) return ack?.({ error: 'Gerade nicht möglich.' });
    if (payload?.round != null && Number(payload.round) !== room.cr.round) return ack?.({ ok: true });
    startRound(room);
    ack?.({ ok: true });
    broadcast(room);
  });
  // Antwort des Buzzer-Gewinners – wird zentral geprüft
  socket.on('player:crAnswer', (payload, ack) => {
    const room = playerRoom();
    if (!room || room.mode !== 'career' || !room.cr.auto || room.phase !== 'career') return ack?.({ error: 'Gerade nicht möglich.' });
    const c = room.cr;
    if (c.revealed || c.queueBuzz[0]?.pid !== socket.data.pid) return ack?.({ error: 'Du bist gerade nicht dran.' });
    const text = String(payload?.text || '').trim().slice(0, 60);
    if (!text) return ack?.({ error: 'Bitte einen Namen eingeben.' });
    const ok = isCorrect(text, c.current.name);
    judge(room, ok, text);
    ack?.({ ok: true, correct: ok });
    broadcast(room);
  });

  // Buzzer
  socket.on('player:buzz', (payload, ack) => {
    const room = playerRoom();
    if (!room || room.mode !== 'career' || room.phase !== 'career') return ack?.({ error: 'Gerade nicht möglich.' });
    const c = room.cr;
    const pid = socket.data.pid;
    const name = nameOf(room, pid);
    if (name == null) return ack?.({ error: 'Wähle zuerst deinen Namen.' });
    if (c.revealed) return ack?.({ error: 'Schon aufgelöst.' });
    if (c.locked.has(pid)) return ack?.({ error: 'Dein Buzzer ist gesperrt.' });
    if (c.queueBuzz.some((b) => b.pid === pid)) return ack?.({ error: 'Du bist schon dran.' });
    if (c.auto) {
      // Automatischer Modus: nur der erste gültige Buzzer bekommt das Antwortrecht.
      // Node verarbeitet Ereignisse nacheinander – wer zuerst beim Server ankommt, gewinnt, alle anderen werden abgewiesen.
      if (c.queueBuzz.length) return ack?.({ error: `${room.options[c.queueBuzz[0].name]} war schneller.` });
      c.locked.add(pid);
      c.queueBuzz.push({ pid, name });
      c.lastWrong = null;
      pauseTick(c);
      c.answerEndsAt = Date.now() + ANSWER_MS;
      const cur = c.current;
      c.answerT = setTimeout(() => {
        if (!alive(room, cur) || c.queueBuzz[0]?.pid !== pid) return;
        judge(room, false, '(keine Antwort)');
        broadcast(room);
      }, ANSWER_MS);
      ack?.({ ok: true, first: true });
      return broadcast(room);
    }
    c.locked.add(pid);
    c.queueBuzz.push({ pid, name });
    if (c.autoPlay) pauseTick(c); // Buzzern hält die automatische Wiedergabe an, bis der Moderator bewertet
    // Haben alle einmal gebuzzert, sind alle wieder frei (der aktuelle Buzzer bleibt in der Warteschlange)
    const online = playerPids(room);
    if (online.length && online.every((x) => c.locked.has(x))) { c.locked.clear(); clearTimers(c); }
    else if (c.autoFree > 0) {
      c.timers.set(pid, setTimeout(() => {
        c.locked.delete(pid);
        c.timers.delete(pid);
        broadcast(room);
      }, c.autoFree * 1000));
    }
    ack?.({ ok: true });
    broadcast(room);
  });
}

module.exports = { isCorrect, initCareer, careerState, careerHostInfo, careerPrivate, careerNext, registerCareer };
