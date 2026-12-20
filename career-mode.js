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
  c.round++;
  c.current = drawCareer(c);
  c.unlocked = new Set();
  c.locked = new Set();
  c.queueBuzz = [];
  c.solved = null;
  c.revealed = false;
  room.phase = 'career';
}

function reveal(room, solved) {
  const c = room.cr;
  clearTimers(c);
  c.revealed = true;
  c.solved = solved;
  c.queueBuzz = [];
  c.current.stints.forEach((_, i) => c.unlocked.add(i));
  c.history.push({ round: c.round, name: c.current.name, by: solved?.name ?? null, pts: solved?.pts ?? 0 });
}

// Öffentlich: nur freigeschaltete Stationen (chronologisch) – nie die Gesamtzahl
function careerState(room, base) {
  const c = room.cr;
  const cur = c.current;
  // Bei "Nur Wappen": kein Vereinsname, kein Kürzel – nur Farben/Bild und Jahre
  const badge = (s) => (s.badge ? { ...s.badge, img: crestStore.urlFor(s.club, c.crestKeys) || s.badge.img } : null);
  const pub = (s) => (c.crestOnly
    ? { years: s.years, loan: s.loan, badge: s.badge ? { ...badge(s), short: '' } : null }
    : { club: s.club, years: s.years, loan: s.loan, badge: badge(s) });
  const unlocked = cur ? cur.stints.filter((_, i) => c.unlocked.has(i)).map(pub) : [];
  return {
    ...base,
    claimed: [...room.claims.values()],
    round: c.round,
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
    if (p?.hide) c.unlocked.delete(i); else c.unlocked.add(i);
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
      reveal(room, { name, pts });
    } else {
      c.queueBuzz.shift();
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
  // Punkte anpassen (Bonusfragen, Korrekturen)
  host('host:crScore', (room, p, ack) => {
    const c = room.cr;
    const name = Number(p?.name);
    if (!room.options[name]) return false;
    c.scores.set(name, (c.scores.get(name) || 0) + (Number(p?.delta) > 0 ? 1 : -1));
    ack?.({ ok: true });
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
    c.locked.add(pid);
    c.queueBuzz.push({ pid, name });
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

module.exports = { initCareer, careerState, careerHostInfo, careerPrivate, careerNext, registerCareer };
