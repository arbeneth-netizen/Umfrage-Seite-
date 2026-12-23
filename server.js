// Votum – anonyme Live-Abstimmung für die Gruppe
// Alle Spielräume liegen im Speicher, der Spielstand wird per Socket.io verteilt.
// Stimmen werden nur pro (anonymer) Geräte-ID gespeichert, damit jeder genau
// einmal abstimmt – an die Clients gehen ausschließlich Summen.
//
// Modi:
//   host – der Host stellt alle Fragen
//   open – alle reichen in der Lobby Fragen ein, der Host wählt aus
//   said – "Wer hat's gesagt?": jeder beantwortet eine Meinungsfrage, 1–4 Aussagen
//          werden gezogen, die Gruppe rät, von wem sie stammen
//   quiz – "Wer fliegt?": Moderator stellt reihum Fragen, Gruppe stimmt ab, wer ein Leben verliert
//   impostor – alle bekommen dasselbe Wort, nur die Impostor nicht; die Gruppe
//          versucht per Abstimmung die Impostor rauszuwerfen

const path = require('path');
const http = require('http');
const express = require('express');
const QRCode = require('qrcode');
const { Server } = require('socket.io');
const quiz = require('./quiz-mode');
const career = require('./career-mode');
const crests = require('./crests');
const duel = require('./duel-mode');
const duelImages = require('./duel-images');
const duelBank = require('./duel-bank');
const bomb = require('./bomb-mode');
const bombTasks = require('./bomb-tasks');

const PORT = process.env.PORT || 3000;
const MAX_QUESTIONS = 300;
const MAX_PLAYERS = 40;
const GRACE_MS = 10 * 1000; // kurz weg (Handy gesperrt, Funkloch) zählt noch als verbunden
// In diesen Modi tragen sich die Spieler selbst mit Namen ein.
// "Wer würde am ehesten?" (host/open): Der Moderator gibt die Namen vor, Spieler stimmen nur ab.
const SELF_NAMED = new Set(['said', 'impostor', 'quiz', 'career', 'duel', 'bomb']);
const ROOM_TTL_MS = 12 * 60 * 60 * 1000; // Räume nach 12 h Inaktivität löschen

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  maxHttpBufferSize: 5e6, // Platz für hochgeladene Wappen-Bilder
  pingInterval: 10000,    // tote Verbindungen nach ~18 s statt ~45 s erkennen
  pingTimeout: 8000,
});

app.use(express.static(path.join(__dirname, 'public')));
crests.mount(app);
duelImages.mount(app);
app.get('/api/bomb/catalog', (req, res) => res.set('Cache-Control', 'no-cache').json({
  themes: bombTasks.THEMES.map((t) => ({ id: t.id, name: t.name, count: t.tasks.length, sample: t.tasks.slice(0, 3) })),
  chains: bombTasks.CHAINS, endings: bombTasks.ENDINGS.length, letters: bombTasks.LETTER_SUBJECTS.reduce((a, x) => a + x.letters.length, 0),
}));
app.get('/api/duel/catalog', (req, res) => res.set('Cache-Control', 'no-cache').json({ cats: duelBank.catalog() }));
// fehlende Wappen einmal im Hintergrund von Wikipedia holen
setTimeout(() => crests.fillMissing(), 5000).unref();

// QR-Code als SVG für den Beitritts-Link
// Offline-Inhalte (Kaboom + Quiz-Duell ohne Bilder) als ein Skript – der Service Worker legt es beim ersten Besuch ab
let offlineDataJs = null;
app.get('/offline-data.js', (req, res) => {
  if (!offlineDataJs) {
    const t = require('./bomb-tasks');
    const duelCats = duelBank.BANK.map((c) => ({ id: c.id, name: c.name, color: c.color, qs: c.questions.filter((q) => (q.type || 'text') === 'text').map((q) => ({ l: q.lvl, q: q.q, a: q.a, x: q.x || '' })) })).filter((c) => c.qs.length >= 5);
    offlineDataJs = `// automatisch erzeugt – Inhalte für den Offline-Modus\nconst OFFLINE_BOMB = ${JSON.stringify({ LETTER_SUBJECTS: t.LETTER_SUBJECTS, ENDINGS: t.ENDINGS, CHAINS: t.CHAINS, THEMES: t.THEMES })};\nconst OFFLINE_DUEL = ${JSON.stringify(duelCats)};\n`;
  }
  res.type('application/javascript').set('Cache-Control', 'no-cache').send(offlineDataJs);
});

app.get('/qr.svg', async (req, res) => {
  const text = String(req.query.u || '').slice(0, 500);
  if (!text) return res.status(400).end();
  try {
    const svg = await QRCode.toString(text, { type: 'svg', margin: 1, errorCorrectionLevel: 'M' });
    res.type('image/svg+xml').send(svg);
  } catch {
    res.status(500).end();
  }
});

/** @type {Map<string, any>} */
const rooms = new Map();

function newCode() {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ'; // ohne I/O, um Verwechslungen zu vermeiden
  let code;
  do {
    code = Array.from({ length: 4 }, () => letters[Math.floor(Math.random() * letters.length)]).join('');
  } while (rooms.has(code));
  return code;
}

const newToken = () => Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2);

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Hinweise für den Impostor: leicht = 1, mittel = 2, schwer = 3 Hinweiswörter
function hintsFor(word, level) {
  const list = (word.hs && word.hs.length ? word.hs : [word.h]).filter(Boolean);
  return list.slice(0, Math.max(0, Math.min(3, level)));
}
// Wörter für Impostor: [{ w: Wort, d: Deck, h: Tipp, hs: [Hinweise] }]
function cleanWords(list) {
  if (!Array.isArray(list)) return [];
  const out = [];
  const seen = new Set();
  for (const x of list.slice(0, 5000)) {
    const w = String(x?.w ?? '').trim().slice(0, 60);
    if (!w || seen.has(w.toLowerCase())) continue;
    seen.add(w.toLowerCase());
    const hs = (Array.isArray(x?.hs) ? x.hs : []).slice(0, 3).map((t) => String(t ?? '').trim().slice(0, 40)).filter(Boolean);
    out.push({ w, d: String(x?.d ?? '').trim().slice(0, 40), h: String(x?.h ?? '').trim().slice(0, 60), hs });
  }
  return out;
}

function cleanList(list, maxItems, maxLen) {
  if (!Array.isArray(list)) return [];
  const seen = new Set();
  const out = [];
  for (const item of list) {
    const s = String(item ?? '').trim().slice(0, maxLen);
    if (!s || seen.has(s.toLowerCase())) continue;
    seen.add(s.toLowerCase());
    out.push(s);
    if (out.length >= maxItems) break;
  }
  return out;
}

// ---------- Verbindungen ----------
// room.conn: pid -> Anzahl offener Sockets, room.lastSeen: pid -> Zeitpunkt der Trennung
const isConnected = (room, pid) => (room.conn.get(pid) || 0) > 0;
const isActive = (room, pid) => isConnected(room, pid) || Date.now() - (room.lastSeen.get(pid) || 0) < GRACE_MS;
const pidOfName = (room, idx) => {
  for (const [pid, n] of room.claims) if (n === idx) return pid;
  return null;
};
const activePlayers = (room) => [...room.players].filter((pid) => isActive(room, pid));
const activeClaimed = (room) => [...room.claims.keys()].filter((pid) => isActive(room, pid));
// Pro Name: 1 = verbunden, 0 = getrennt, -1 = (noch) niemand
const presenceOf = (room) => room.options.map((_, i) => {
  const pid = pidOfName(room, i);
  return pid == null ? -1 : isActive(room, pid) ? 1 : 0;
});

// ---------- Abstimmungen ----------
function openVote(room) {
  room.voteKey++;
  room.votes.set(room.voteKey, new Map());
}
function tally(room, key) {
  const counts = room.options.map(() => 0);
  const votes = room.votes.get(key);
  if (votes) for (const opt of votes.values()) counts[opt]++;
  return counts;
}
const currentVotes = (room) => room.votes.get(room.voteKey);

// ---------- Zustand ----------
// Öffentlicher Zustand – enthält nie, wer wofür gestimmt oder was geschrieben hat
function publicState(room) {
  const votes = currentVotes(room);
  const base = {
    code: room.code,
    title: room.title,
    mode: room.mode,
    options: room.options,
    phase: room.phase,
    players: activePlayers(room).length,
    presence: presenceOf(room),
    selfNamed: SELF_NAMED.has(room.mode) && room.bo?.variant !== 'local',
    submissions: room.submissions.length,
    allowSubmit: canSubmit(room),
    totalQuestions: room.questions.length,
    voteKey: room.voteKey,
    voted: votes ? votes.size : 0,
    party: room.party || null,
    local: !!room.local,
  };

  if (room.mode === 'impostor') return impostorState(room, base);
  if (room.mode === 'quiz') return quiz.quizState(room, base, tally);
  if (room.mode === 'career') return career.careerState(room, base);
  if (room.mode === 'duel') return duel.duelState(room, base);
  if (room.mode === 'bomb') return bomb.bombState(room, base);

  if (room.mode !== 'said') {
    const q = room.current;
    return {
      ...base,
      index: q,
      question: q >= 0 ? room.questions[q] : null,
      counts: room.phase === 'results' ? tally(room, room.voteKey) : null,
      summary: room.phase === 'end' ? room.history : null,
    };
  }

  const pick = room.picks[room.pickIdx];
  const showPick = ['guess', 'reveal'].includes(room.phase) && pick;
  return {
    ...base,
    perRound: room.perRound,
    round: room.round,
    claimed: [...room.claims.values()],
    writers: [...room.assign.keys()].filter((pid) => room.answers.has(pid) || isActive(room, pid)).length,
    written: room.answers.size,
    done: [...room.answers.keys()].map((pid) => room.claims.get(pid)).filter((x) => x != null),
    pickIndex: room.pickIdx,
    voteOpen: !!room.voteOpen,
    picksTotal: room.picks.length,
    prompt: showPick ? pick.prompt : null,
    quote: showPick ? pick.text : null,
    author: room.phase === 'reveal' && pick ? pick.author : null,
    counts: room.phase === 'reveal' ? tally(room, room.voteKey) : null,
    roundRecap: room.phase === 'roundEnd' ? room.history.filter((h) => h.round === room.round) : null,
    summary: room.phase === 'end' ? room.history : null,
  };
}

// ---------- Impostor ----------
const nameOf = (room, pid) => room.claims.get(pid);
const aliveNames = (room) => [...room.alive].map((pid) => nameOf(room, pid)).filter((x) => x != null);
function impostorState(room, base) {
  const showResult = room.result && ['kicked', 'roundOver', 'end'].includes(room.phase);
  return {
    ...base,
    round: room.round,
    claimed: [...room.claims.values()],
    alive: aliveNames(room),
    impostorCount: room.roundImpostors || room.impostorCount,
    hints: room.hints,
    covered: [...room.covered].filter((pid) => room.alive.has(pid)).map((pid) => nameOf(room, pid)),
    voters: [...room.alive].filter((pid) => isActive(room, pid)).length,
    hintLevel: room.hintLevel,
    words: room.words.length,
    kicked: ['kicked'].includes(room.phase) ? room.kicked : null,
    counts: room.phase === 'kicked' && room.kicked?.byVote ? tally(room, room.voteKey) : null,
    result: showResult ? room.result : null,
    scores: [...room.scores.entries()].map(([name, pts]) => ({ name, pts })).sort((a, b) => b.pts - a.pts),
    summary: room.phase === 'end' ? room.history : null,
  };
}
function startImpostorRound(room) {
  const pids = activeClaimed(room); // nur wer gerade da ist, bekommt eine Rolle
  if (pids.length < 2) return 'Für Impostor braucht ihr mindestens 2 Spieler mit Namen.';
  if (!room.words.length) return 'Es sind keine Wörter ausgewählt.';
  if (!room.wordQueue.length) room.wordQueue = shuffle(room.words.slice());
  room.word = room.wordQueue.pop();
  const n = Math.max(1, Math.min(room.impostorCount, Math.ceil(pids.length / 2) - 1));
  room.roundImpostors = n;
  room.impostors = new Set(shuffle(pids.slice()).slice(0, n));
  room.alive = new Set(pids);
  room.covered = new Set();
  room.kicked = null;
  room.result = null;
  room.round++;
  room.phase = 'roles';
  return null;
}
// Prüft, ob eine Seite gewonnen hat
function checkImpostorWin(room) {
  const aliveImp = [...room.alive].filter((pid) => room.impostors.has(pid)).length;
  const aliveCrew = room.alive.size - aliveImp;
  if (aliveImp === 0) return finishImpostorRound(room, 'crew', 'Alle Impostor wurden enttarnt.');
  if (aliveImp >= aliveCrew) return finishImpostorRound(room, 'impostor', 'Die Impostor sind in der Überzahl.');
  return false;
}
function finishImpostorRound(room, winner, reason) {
  const impNames = [...room.impostors].map((pid) => nameOf(room, pid));
  room.result = { winner, reason, word: room.word.w, deck: room.word.d, impostors: impNames };
  // Punkte: Crew-Sieg = +1 für jedes Crew-Mitglied, Impostor-Sieg = +2 für jeden Impostor
  if (winner) {
    for (const [pid, name] of room.claims) {
      const isImp = room.impostors.has(pid);
      if (!room.roundPlayers.has(pid)) continue; // nur wer in dieser Runde mitgespielt hat
      if (winner === 'crew' && !isImp) room.scores.set(name, (room.scores.get(name) || 0) + 1);
      if (winner === 'impostor' && isImp) room.scores.set(name, (room.scores.get(name) || 0) + 2);
    }
  }
  room.history.push({ round: room.round, word: room.word.w, deck: room.word.d, impostors: impNames, winner, reason });
  return true;
}

// Nur für den Host: komplette Fragenliste + eingereichte Fragen (ohne Absender)
// Bei "Wer hat's gesagt?" zusätzlich: wer welche Frage bekommen und schon beantwortet hat (ohne Antworttext)
const hostInfo = (room) => ({
  code: room.code,
  questions: room.questions,
  submissions: room.submissions,
  assignments: room.mode === 'said'
    ? [...room.claims].map(([pid, name]) => ({ name, done: room.answers.has(pid) }))
    : [],
  ...(room.mode === 'quiz' ? { quiz: quiz.quizHostInfo(room) } : {}),
  ...(room.mode === 'career' ? { career: career.careerHostInfo(room) } : {}),
  ...(room.mode === 'duel' ? { duel: duel.duelHostInfo(room) } : {}),
});
const canSubmit = (room) => room.mode === 'open' || (room.mode === 'said' && room.allowSubmit);

// Nur für den jeweiligen Spieler: sein Name, seine Frage, seine Antwort, seine Stimme
function privateInfo(room, pid) {
  const pick = room.picks[room.pickIdx];
  return {
    code: room.code,
    myName: room.claims.has(pid) ? room.claims.get(pid) : null,
    prompt: room.assign.get(pid) ?? null,
    myAnswer: room.answers.get(pid) ?? null,
    isMine: room.mode === 'said' && ['guess', 'reveal'].includes(room.phase) && pick?.pid === pid,
    voteKey: room.voteKey,
    myVote: currentVotes(room)?.get(pid) ?? null,
    ...(room.mode === 'impostor' ? impostorPrivate(room, pid) : {}),
    ...(room.mode === 'quiz' ? quiz.quizPrivate(room, pid) : {}),
    ...(room.mode === 'career' ? career.careerPrivate(room, pid) : {}),
    ...(room.mode === 'duel' ? duel.duelPrivate(room, pid) : {}),
    ...(room.mode === 'bomb' ? bomb.bombPrivate(room, pid) : {}),
  };
}
function impostorPrivate(room, pid) {
  const inRound = room.phase !== 'lobby' && room.word && room.alive && (room.alive.has(pid) || room.roundPlayers?.has(pid));
  if (!inRound || room.phase === 'end') return { role: null };
  const isImp = room.impostors.has(pid);
  return {
    role: isImp ? 'impostor' : 'crew',
    word: isImp ? null : room.word.w,
    deck: isImp && !room.hintLevel ? null : room.word.d,
    hint: isImp && room.hintLevel ? hintsFor(room.word, room.hintLevel).join(' · ') : null,
    hints: isImp && room.hintLevel ? hintsFor(room.word, room.hintLevel) : [],
    covered: room.covered.has(pid),
    alive: room.alive.has(pid),
  };
}

// Updates werden pro Raum gebündelt (max. alle 40 ms) und nur gesendet, wenn sich etwas geändert hat.
// Vorher: jede Stimme = Gesamtzustand an alle + Einzelpaket an jeden Spieler (bei 40 Spielern ~1.600 Pakete pro Frage).
const BROADCAST_MS = 40;
function broadcast(room) {
  room.touched = Date.now();
  if (room._bq) return;
  room._bq = setTimeout(() => flush(room), BROADCAST_MS);
}
function flush(room) {
  room._bq = null;
  if (rooms.get(room.code) !== room) return;
  const st = publicState(room);
  const stJson = JSON.stringify(st);
  if (stJson !== room._lastState) {
    room._lastState = stJson;
    room.rev = (room.rev || 0) + 1;
    io.to(room.code).emit('state', { ...st, rev: room.rev });
  }
  const hi = JSON.stringify(hostInfo(room));
  if (hi !== room._lastHost) { room._lastHost = hi; io.to(room.code + ':host').emit('hostinfo', JSON.parse(hi)); }
  room._lastPriv ||= new Map();
  for (const pid of room.players) {
    const pj = JSON.stringify(privateInfo(room, pid));
    if (room._lastPriv.get(pid) === pj) continue;
    room._lastPriv.set(pid, pj);
    io.to(`${room.code}:p:${pid}`).emit('private', JSON.parse(pj));
  }
}
// Zustand sofort (für Antworten auf join/resume) – mit aktueller Versionsnummer
const stateNow = (room) => ({ ...publicState(room), rev: room.rev || 0 });

function hostRoom(payload) {
  const room = rooms.get(String(payload?.code || '').toUpperCase());
  if (!room || room.hostToken !== payload?.token) return null;
  return room;
}

// ---------- "Wer hat's gesagt?" ----------
// Jeder Spieler bekommt in einer Runde eine ANDERE Frage.
// Reichen die ausgewählten Fragen nicht, wird mit Vorschlägen aufgefüllt.
function nextPrompt(room, avoid) {
  if (!room.promptQueue.length) room.promptQueue = shuffle(room.questions.slice());
  let i = room.promptQueue.findIndex((p) => !avoid.has(p));
  if (i < 0) {
    // Stapel enthält nur noch Fragen, die diese Runde schon vergeben sind -> unbenutzte nachlegen
    const fresh = shuffle(room.questions.filter((p) => !avoid.has(p) && !room.promptQueue.includes(p)));
    room.promptQueue.push(...fresh);
    i = room.promptQueue.findIndex((p) => !avoid.has(p));
  }
  if (i < 0) {
    // Zu wenige eigene Fragen für alle Spieler -> aus den Vorschlägen auffüllen
    const extra = shuffle((room.promptFallback || []).filter((p) => !avoid.has(p) && !room.usedFallback.has(p)));
    if (extra.length) {
      room.usedFallback.add(extra[0]);
      avoid.add(extra[0]);
      return extra[0];
    }
    i = 0; // absoluter Notfall: Wiederholung
  }
  const [p] = room.promptQueue.splice(i, 1);
  avoid.add(p);
  return p;
}
function assignPrompt(room, pid) {
  const block = new Set(room.assign.values());
  for (const [text, by] of room.submitBy) if (by === pid) block.add(text);
  room.assign.set(pid, nextPrompt(room, block));
}
function startRound(room) {
  room.round++;
  room.kickedAnswers = new Set();
  room.assign = new Map();
  room.answers = new Map();
  room.picks = [];
  room.pickIdx = 0;
  for (const pid of activeClaimed(room)) assignPrompt(room, pid);
  room.phase = 'writing';
}

const party = require('./party').setup(io, rooms);

io.on('connection', (socket) => {
  party.attach(socket);
  // ================= Host =================
  socket.on('host:create', (payload, ack) => {
    const mode = ['host', 'open', 'said', 'impostor', 'quiz', 'career', 'duel', 'bomb'].includes(payload?.mode) ? payload.mode : 'host';
    const defaultTitle = { host: 'Wer würde am ehesten …?', open: 'Wer würde am ehesten …?', said: 'Wer hat’s gesagt?', impostor: 'Impostor', quiz: 'Wer fliegt?', career: 'Wer ist der Spieler?', duel: 'Quiz-Duell', bomb: 'Kaboom' }[mode];
    const title = String(payload?.title || '').trim().slice(0, 120) || defaultTitle;
    // Bei Spielen mit Selbst-Anmeldung kommen die Namen von den Spielern selbst
    const bo = mode === 'bomb' ? bomb.initBomb(payload) : null;
    // Bombenrunde mit einem Gerät: die Namen kommen vom Moderator
    // Auf einem Gerät (Quiz-Duell): dieselbe Spiellogik, die Spieler sind fest eingetragen statt per Handy beigetreten
    const local = (mode === 'duel' || mode === 'quiz') && !!payload?.local;
    const localNames = local ? [...new Set(cleanList(payload?.localNames, 30, 24))] : [];
    if (local && localNames.length < 2) return ack?.({ error: 'Bitte mindestens 2 Spieler eintragen.' });
    const options = bo?.variant === 'local' ? bo.names : local ? localNames : SELF_NAMED.has(mode) ? [] : cleanList(payload?.options, 30, 40);
    if (bo?.variant === 'local' && options.length < 2) return ack?.({ error: 'Bitte mindestens 2 Spieler eintragen.' });
    const questions = cleanList(payload?.questions, MAX_QUESTIONS, 200);
    const perRound = Math.min(4, Math.max(1, Number(payload?.perRound) || 2));
    if (!SELF_NAMED.has(mode) && options.length < 2) return ack?.({ error: 'Bitte mindestens 2 Namen eintragen.' });
    const words = cleanWords(payload?.words);
    if ((mode === 'host' || mode === 'said') && questions.length < 1) return ack?.({ error: 'Bitte mindestens 1 Frage auswählen.' });
    if (mode === 'impostor' && !words.length) return ack?.({ error: 'Bitte mindestens ein Wort-Deck auswählen.' });
    const qz = mode === 'quiz' ? quiz.initQuiz(payload, options.length) : null;
    if (qz && !qz.pool.length) return ack?.({ error: 'Bitte mindestens eine Fragen-Stufe auswählen.' });
    const cr = mode === 'career' ? career.initCareer(payload) : null;
    if (cr) crests.fillMissing();
    if (cr && !cr.pool.length) return ack?.({ error: 'Keine Fußballer ausgewählt.' });
    const du = mode === 'duel' ? duel.initDuel(payload) : null;

    const code = newCode();
    const room = {
      code,
      hostToken: newToken(),
      title,
      mode,
      allowSubmit: payload?.allowSubmit !== false,
      options,
      questions,
      submissions: [], // { id, text } – ohne Absender
      submitCount: new Map(), // pid -> Anzahl (nur gegen Spam)
      phase: 'lobby',
      players: new Set(),
      conn: new Map(), // pid -> offene Verbindungen
      lastSeen: new Map(), // pid -> Zeitpunkt der letzten Trennung
      votes: new Map(), // voteKey -> Map(pid -> option)
      voteKey: 0,
      history: [],
      current: -1,
      // "Wer hat's gesagt?"
      perRound,
      round: 0,
      claims: new Map(), // pid -> Index des Namens
      assign: new Map(), // pid -> Frage
      answers: new Map(), // pid -> Aussage
      picks: [],
      pickIdx: 0,
      promptQueue: [],
      kickedAnswers: new Set(),
      submitBy: new Map(), // eingereichte Frage -> Gerät (wird nie verschickt) // vom Moderator aussortierte Aussagen (Spieler merkt nichts)
      promptFallback: cleanList(payload?.fallbackPrompts, 1000, 200),
      usedFallback: new Set(),
      // Impostor
      words,
      wordQueue: [],
      word: null,
      impostorCount: Math.min(3, Math.max(1, Number(payload?.impostorCount) || 1)),
      roundImpostors: 0,
      // 0 = kein Tipp, 1 = leicht (1 Hinweis), 2 = mittel (2), 3 = schwer (3)
      hintLevel: payload?.hintLevel != null ? Math.min(3, Math.max(0, Number(payload.hintLevel) || 0)) : payload?.hints === false ? 0 : 1,
      impostors: new Set(),
      alive: new Set(),
      roundPlayers: new Set(),
      covered: new Set(),
      kicked: null,
      result: null,
      scores: new Map(),
      qz,
      cr,
      du,
      bo,
      touched: Date.now(),
    };
    room._openVote = () => openVote(room);
    if (local) {
      // Feste Plätze statt Handys: gelten als dauerhaft verbunden, Teams reihum verteilt
      room.local = true;
      localNames.forEach((_, i) => { const pid = `local:${i}`; room.claims.set(pid, i); room.conn.set(pid, 1); room.players.add(pid); });
      if (du?.teamMode === 'teams') localNames.forEach((_, i) => du.teamOf.set(i, i % du.teams.length));
    }
    // Wer fliegt?: der Moderator spielt selbst mit (fester Platz, auch online ohne zweites Handy)
    if (qz && !local && Number.isInteger(payload?.modPlayer) && payload.modPlayer >= 0 && payload.modPlayer < options.length) {
      room.claims.set('host:me', payload.modPlayer); room.conn.set('host:me', 1); room.players.add('host:me');
    }
    if (qz) qz.modPlayer = Number.isInteger(payload?.modPlayer) && payload.modPlayer >= 0 && payload.modPlayer < options.length ? payload.modPlayer : null;
    rooms.set(code, room);
    // Fremde Wappen-Links einmal auf den Server holen – danach laden alle Handys sie von hier
    if (cr) crests.prefetch(cr.pool.flatMap((x) => x.stints.map((st) => st.badge?.img)), () => { if (rooms.get(code) === room) broadcast(room); });
    socket.join([code, code + ':host']);
    if (payload?.party) party.linkRoom(room, payload.party); // Spiel gehört zu einer Party → alle Handys springen hinein
    ack?.({ code, token: room.hostToken, state: stateNow(room), info: hostInfo(room) });
  });

  socket.on('host:resume', (payload, ack) => {
    const room = hostRoom(payload);
    if (!room) return ack?.({ error: 'Spiel nicht mehr vorhanden.' });
    socket.join([room.code, room.code + ':host']);
    room._lastHost = null; // neuer Host-Socket: nächste Host-Info sicher senden
    ack?.({ state: stateNow(room), info: hostInfo(room) });
  });

  // Fragenliste in der Lobby ändern
  socket.on('host:questions', (payload) => {
    const room = hostRoom(payload);
    if (!room || room.phase !== 'lobby') return;
    room.questions = cleanList(payload?.questions, MAX_QUESTIONS, 200);
    room.promptQueue = [];
    broadcast(room);
  });

  socket.on('host:next', (payload, ack) => {
    const room = hostRoom(payload);
    if (!room) return ack?.({ error: 'Spiel nicht gefunden.' });
    // Schutz vor Doppelklicks: nur weiterschalten, wenn wir noch in der erwarteten Phase sind
    if (payload?.from && payload.from !== room.phase) return ack?.({ ok: true });

    if (room.mode === 'quiz') {
      if (quiz.quizNext(room, ack)) broadcast(room);
      return;
    }
    if (room.mode === 'career') {
      if (career.careerNext(room, ack)) broadcast(room);
      return;
    }
    if (room.mode === 'duel') {
      if (duel.duelNext(room, ack)) broadcast(room);
      return;
    }
    if (room.mode === 'bomb') {
      if (bomb.bombNext(room, ack)) { ack?.({ ok: true }); broadcast(room); }
      return;
    }
    if (room.mode === 'impostor') {
      switch (room.phase) {
        case 'lobby':
        case 'roundOver': {
          const err = startImpostorRound(room);
          if (err) return ack?.({ error: err });
          room.roundPlayers = new Set(room.alive);
          break;
        }
        case 'roles':
          openVote(room);
          room.phase = 'voting';
          break;
        case 'voting':
          resolveImpostorVote(room);
          break;
        case 'kicked':
          if (room.result) {
            const err = startImpostorRound(room);
            if (err) return ack?.({ error: err });
            room.roundPlayers = new Set(room.alive);
          } else {
            room.phase = 'roles'; // weiterspielen mit demselben Wort
          }
          break;
        default:
          return ack?.({ error: 'Das Spiel ist vorbei.' });
      }
      ack?.({ ok: true });
      return broadcast(room);
    }

    if (room.mode !== 'said') {
      if (room.phase === 'lobby' && !room.questions.length) return ack?.({ error: 'Nimm erst mindestens 1 Frage ins Spiel.' });
      if (room.current + 1 >= room.questions.length) {
        room.phase = 'end';
      } else {
        room.current++;
        openVote(room);
        room.phase = 'voting';
      }
    } else {
      switch (room.phase) {
        case 'lobby':
        case 'roundEnd':
          if (!room.questions.length) return ack?.({ error: 'Es sind keine Fragen ausgewählt.' });
          if (!room.claims.size) return ack?.({ error: 'Noch hat kein Spieler seinen Namen gewählt.' });
          startRound(room);
          break;
        case 'writing': {
          if (!room.answers.size) return ack?.({ error: 'Noch hat niemand eine Aussage abgeschickt.' });
          const eligible = [...room.answers.entries()].filter(([pid]) => !room.kickedAnswers.has(pid));
          if (!eligible.length) return ack?.({ error: 'Alle Aussagen wurden aussortiert.' });
          // nie alle Antworten aufdecken – sonst wüsste man den Rest
          const draw = Math.max(1, Math.min(room.perRound, room.answers.size - 1, eligible.length));
          const entries = shuffle(eligible).slice(0, draw);
          room.picks = entries.map(([pid, text]) => ({
            pid,
            text,
            prompt: room.assign.get(pid),
            author: room.claims.get(pid),
          }));
          room.pickIdx = 0;
          openVote(room);
          room.phase = 'guess';
          room.voteOpen = false;
          break;
        }
        case 'guess':
          revealSaid(room);
          break;
        case 'reveal':
          room.pickIdx++;
          if (room.pickIdx < room.picks.length) {
            openVote(room);
            room.phase = 'guess';
            room.voteOpen = false;
          } else {
            room.phase = 'roundEnd';
          }
          break;
        default:
          return ack?.({ error: 'Das Spiel ist vorbei.' });
      }
    }
    ack?.({ ok: true });
    broadcast(room);
  });

  function resolveImpostorVote(room) {
    const counts = tally(room, room.voteKey);
    const max = Math.max(...counts);
    const top = counts.map((c, i) => (c === max ? i : -1)).filter((i) => i >= 0);
    room.phase = 'kicked';
    // Zu zweit: Gleichstand (jeder wählt den anderen) – dann entscheidet die Stimme der Crew
    if (top.length > 1 && room.alive.size === 2) {
      const votes = currentVotes(room);
      const crewPid = [...room.alive].find((p) => !room.impostors.has(p));
      const v = crewPid != null ? votes.get(crewPid) : undefined;
      if (v != null) { top.length = 0; top.push(v); }
    }
    if (max === 0 || top.length > 1) {
      room.kicked = { byVote: true, tie: true };
      return;
    }
    const pid = [...room.alive].find((p) => nameOf(room, p) === top[0]);
    if (!pid) { room.kicked = { byVote: true, tie: true }; return; }
    room.alive.delete(pid);
    room.kicked = { byVote: true, name: top[0], wasImpostor: room.impostors.has(pid) };
    checkImpostorWin(room);
  }

  // Ein Spieler hat laut ein Wort reingerufen – der Host entscheidet, ob es richtig war
  socket.on('host:guess', (payload, ack) => {
    const room = hostRoom(payload);
    if (!room || room.mode !== 'impostor' || !['roles', 'voting'].includes(room.phase)) return ack?.({ error: 'Gerade nicht möglich.' });
    const name = Number(payload?.option);
    const pid = [...room.alive].find((p) => nameOf(room, p) === name);
    if (!pid) return ack?.({ error: 'Dieser Spieler ist nicht (mehr) im Spiel.' });
    const isImp = room.impostors.has(pid);
    if (payload?.correct) {
      if (!isImp) return ack?.({ error: 'Das war gar kein Impostor – er kannte das Wort ja.' });
      room.phase = 'kicked';
      room.kicked = { guessed: true, name, wasImpostor: true, correct: true };
      finishImpostorRound(room, 'impostor', `${room.options[name]} hat das Wort erraten.`);
    } else {
      room.alive.delete(pid);
      room.phase = 'kicked';
      room.kicked = { guessed: true, name, wasImpostor: isImp, correct: false };
      checkImpostorWin(room);
    }
    ack?.({ ok: true });
    broadcast(room);
  });

  // Runde abbrechen und auflösen
  socket.on('host:endRound', (payload) => {
    const room = hostRoom(payload);
    if (!room || room.mode !== 'impostor' || !room.word || ['lobby', 'roundOver', 'end'].includes(room.phase)) return;
    if (!room.result) finishImpostorRound(room, null, 'Runde beendet.');
    room.phase = 'roundOver';
    broadcast(room);
  });

  // Wörter im laufenden Spiel ändern (gilt ab der nächsten Runde)
  socket.on('host:words', (payload) => {
    const room = hostRoom(payload);
    if (!room || room.mode !== 'impostor') return;
    const words = cleanWords(payload?.words);
    if (!words.length) return;
    room.words = words;
    room.wordQueue = [];
    if (payload?.impostorCount) room.impostorCount = Math.min(3, Math.max(1, Number(payload.impostorCount)));
    if (payload?.hintLevel != null) room.hintLevel = Math.min(3, Math.max(0, Number(payload.hintLevel) || 0));
    broadcast(room);
  });

  function revealSaid(room) {
    const pick = room.picks[room.pickIdx];
    room.phase = 'reveal';
    room.history.push({
      round: room.round,
      prompt: pick.prompt,
      quote: pick.text,
      author: pick.author,
      counts: tally(room, room.voteKey),
    });
  }

  // "Wer hat's gesagt?": Aussage aussortieren / wieder zulassen
  socket.on('host:kick', (payload, ack) => {
    const room = hostRoom(payload);
    if (!room || room.mode !== 'said' || room.phase !== 'writing') return ack?.({ error: 'Gerade nicht möglich.' });
    const name = Number(payload?.name);
    const pid = [...room.claims].find(([, n]) => n === name)?.[0];
    if (!pid) return ack?.({ error: 'Spieler nicht gefunden.' });
    if (payload?.on) room.kickedAnswers.add(pid); else room.kickedAnswers.delete(pid);
    ack?.({ ok: true });
    broadcast(room);
  });
  // Moderator gibt die Abstimmung frei (vorher wird diskutiert)
  socket.on('host:openVote', (payload) => {
    const room = hostRoom(payload);
    if (!room || room.mode !== 'said' || room.phase !== 'guess') return;
    room.voteOpen = true;
    broadcast(room);
  });
  // Anzahl der gezogenen Aussagen ändern (gilt ab dem nächsten Ziehen)
  socket.on('host:perRound', (payload) => {
    const room = hostRoom(payload);
    if (!room || room.mode !== 'said') return;
    room.perRound = Math.min(4, Math.max(1, Number(payload?.n) || 1));
    broadcast(room);
  });

  socket.on('host:reveal', (payload) => {
    const room = hostRoom(payload);
    if (!room) return;
    if (room.mode === 'quiz') {
      if (quiz.quizReveal(room, tally)) broadcast(room);
      return;
    }
    if (room.mode === 'impostor') {
      if (room.phase !== 'voting') return;
      resolveImpostorVote(room);
      return broadcast(room);
    }
    if (room.phase === 'voting') {
      room.phase = 'results';
      room.history.push({ question: room.questions[room.current], counts: tally(room, room.voteKey) });
    } else if (room.phase === 'guess') {
      revealSaid(room);
    } else return;
    broadcast(room);
  });

  socket.on('host:end', (payload) => {
    const room = hostRoom(payload);
    if (!room) return;
    if (room.mode === 'impostor' && room.word && !room.result && !['lobby', 'roundOver'].includes(room.phase)) finishImpostorRound(room, null, 'Spiel beendet.');
    if (room.mode !== 'impostor' && room.phase === 'voting') room.history.push({ question: room.questions[room.current], counts: tally(room, room.voteKey) });
    if (room.mode === 'bomb') bomb.onEnd(room);
    room.phase = 'end';
    broadcast(room);
  });

  // Moderator entfernt einen Spieler (z. B. doppelt angemeldet). Im laufenden Spiel bleibt der Spielstand erhalten.
  socket.on('host:removePlayer', (payload, ack) => {
    const room = hostRoom(payload);
    if (!room || !SELF_NAMED.has(room.mode)) return ack?.({ error: 'Nicht möglich.' });
    const pid = pidOfName(room, Number(payload?.name));
    if (pid == null) return ack?.({ error: 'Spieler nicht gefunden.' });
    if (room.phase !== 'lobby' && isActive(room, pid)) return ack?.({ error: 'Nur in der Lobby oder wenn der Spieler getrennt ist.' });
    releaseName(room, pid);
    room.players.delete(pid);
    io.to(`${room.code}:p:${pid}`).emit('removed');
    ack?.({ ok: true });
    broadcast(room);
  });

  bomb.registerBomb(socket, { hostRoom, playerRoom: () => { const r = rooms.get(socket.data.code); return r && socket.data.pid ? r : null; }, broadcast });
  duel.registerDuel(socket, { hostRoom, playerRoom: () => { const r = rooms.get(socket.data.code); return r && socket.data.pid ? r : null; }, broadcast });
  career.registerCareer(socket, { hostRoom, playerRoom: () => { const r = rooms.get(socket.data.code); return r && socket.data.pid ? r : null; }, broadcast });
  quiz.registerQuiz(socket, { hostRoom, playerRoom: () => { const r = rooms.get(socket.data.code); return r && socket.data.pid ? r : null; }, broadcast });

  // ================= Spieler =================
  // Verbindung zählen (ein Gerät kann kurz zwei Sockets haben, z. B. beim Neuladen)
  function detach() {
    const room = rooms.get(socket.data.code);
    const pid = socket.data.pid;
    if (!room || !pid || !socket.data.counted) return null;
    socket.data.counted = false;
    const n = (room.conn.get(pid) || 1) - 1;
    if (n > 0) room.conn.set(pid, n);
    else {
      room.conn.delete(pid);
      room.lastSeen.set(pid, Date.now());
      // nach der Schonfrist alle informieren, dass der Spieler getrennt ist
      setTimeout(() => { if (rooms.get(room.code) === room && !isConnected(room, pid)) broadcast(room); }, GRACE_MS + 200);
    }
    return room;
  }

  // Spieler an Raum binden (beim Beitreten und automatisch beim Wiederverbinden)
  function attach(room, pid) {
    if (socket.data.code !== room.code || socket.data.pid !== pid) {
      const old = detach();
      if (old && old !== room) { socket.leave([old.code, `${old.code}:p:${socket.data.pid}`]); broadcast(old); }
    }
    socket.data.code = room.code;
    socket.data.pid = pid;
    socket.join([room.code, `${room.code}:p:${pid}`]);
    if (!socket.data.counted) {
      socket.data.counted = true;
      room.conn.set(pid, (room.conn.get(pid) || 0) + 1);
      room.lastSeen.delete(pid);
    }
    room.players.add(pid);
    room._lastPriv?.delete(pid); // neues Gerät/Tab bekommt sein Privat-Paket auf jeden Fall
    broadcast(room);
  }
  // Wiederverbinden: Das Handy schickt Code + Geräte-ID schon beim Verbindungsaufbau mit.
  // So landen auch Aktionen, die während des Funklochs gepuffert wurden, im richtigen Raum.
  {
    const a = socket.handshake.auth || {};
    const room = rooms.get(String(a.code || '').trim().toUpperCase());
    const pid = String(a.pid || '').slice(0, 64);
    if (room && pid && a.role === 'player') attach(room, pid);
    if (a.role === 'host' && room && room.hostToken === a.token) socket.join([room.code, room.code + ':host']);
  }

  // Code vorab prüfen (Beitreten-Dialog), ohne dem Raum beizutreten
  socket.on('room:peek', (payload, ack) => {
    const room = rooms.get(String(payload?.code || '').trim().toUpperCase());
    if (!room) return ack?.({ error: 'Diesen Spielcode gibt es nicht.' });
    if (room.phase === 'end') return ack?.({ error: 'Dieses Spiel ist schon vorbei.' });
    ack?.({ ok: true, mode: room.mode });
  });
  socket.on('player:join', (payload, ack) => {
    const room = rooms.get(String(payload?.code || '').trim().toUpperCase());
    if (!room) return ack?.({ error: 'Diesen Spielcode gibt es nicht.' });
    const pid = String(payload?.pid || '').slice(0, 64);
    if (!pid) return ack?.({ error: 'Ungültiges Gerät.' });
    attach(room, pid);
    ack?.({ state: stateNow(room), me: privateInfo(room, pid) });
  });

  // Fernseher/zweiter Bildschirm: bekommt nur den öffentlichen Zustand (nie Lösungen oder Privates),
  // zählt nicht als Spieler und kann nichts steuern.
  socket.on('tv:join', (payload, ack) => {
    const room = rooms.get(String(payload?.code || '').trim().toUpperCase());
    if (!room) return ack?.({ error: 'Diesen Spielcode gibt es nicht.' });
    if (socket.data.tv && socket.data.tv !== room.code) socket.leave(socket.data.tv);
    socket.data.tv = room.code;
    socket.join(room.code);
    ack?.({ state: stateNow(room) });
  });

  socket.on('disconnect', () => {
    const room = detach();
    if (room) broadcast(room);
  });

  const playerRoom = () => {
    const room = rooms.get(socket.data.code);
    return room && socket.data.pid ? room : null;
  };

  // Spiel bewusst verlassen: in der Lobby wird der Platz frei, im Spiel bleibt der Spielstand erhalten
  socket.on('player:leave', (payload, ack) => {
    const room = playerRoom();
    if (!room) return ack?.({ ok: true });
    const pid = socket.data.pid;
    detach();
    room.lastSeen.set(pid, 0);
    if (room.phase === 'lobby' && room.claims.has(pid)) releaseName(room, pid);
    room.players.delete(pid);
    socket.leave([room.code, `${room.code}:p:${pid}`]);
    socket.data.code = null;
    ack?.({ ok: true });
    broadcast(room);
  });

  // Name selbst eintragen (alle Spiele außer "Wer würde am ehesten?")
  socket.on('player:name', (payload, ack) => {
    const room = playerRoom();
    if (!room || !SELF_NAMED.has(room.mode)) return ack?.({ error: 'Nicht möglich.' });
    const pid = socket.data.pid;
    const name = String(payload?.name ?? '').replace(/\s+/g, ' ').trim().slice(0, 20);
    if (name.length < 2) return ack?.({ error: 'Bitte gib deinen Namen ein.' });
    const mineIdx = room.claims.has(pid) ? room.claims.get(pid) : null;
    const idx = room.options.findIndex((o) => o.toLowerCase() === name.toLowerCase());
    if (idx >= 0 && idx === mineIdx) { ack?.({ ok: true }); return; }

    if (idx >= 0) {
      const other = pidOfName(room, idx);
      if (other != null) {
        if (isActive(room, other)) return ack?.({ error: `„${room.options[idx]}“ ist schon im Spiel. Heißt ihr gleich? Dann hänge z. B. den ersten Buchstaben deines Nachnamens an.` });
        // Gleicher Name, alter Platz ist getrennt -> Rückkehr (z. B. neues Handy, Browser gewechselt)
        if (!payload?.takeover) return ack?.({ takeover: true, name: room.options[idx] });
        if (mineIdx != null) {
          if (room.phase !== 'lobby') return ack?.({ error: 'Während des Spiels kannst du deinen Namen nicht ändern.' });
          releaseName(room, pid);
        }
        const target = room.options.findIndex((o) => o.toLowerCase() === name.toLowerCase());
        transferPid(room, pidOfName(room, target), pid);
        ack?.({ ok: true, rejoined: true });
        return broadcast(room);
      }
    }
    // Namenswechsel nur in der Lobby (im Spiel hängen Punkte/Rollen am Namen)
    if (mineIdx != null) {
      if (room.phase !== 'lobby') return ack?.({ error: 'Während des Spiels kannst du deinen Namen nicht ändern.' });
      if (idx < 0) { room.options[mineIdx] = name; ack?.({ ok: true }); return broadcast(room); }
      releaseName(room, pid);
    }
    let target = room.options.findIndex((o) => o.toLowerCase() === name.toLowerCase());
    if (target < 0) {
      if (room.options.length >= MAX_PLAYERS) return ack?.({ error: 'Das Spiel ist voll.' });
      room.options.push(name);
      target = room.options.length - 1;
      if (room.qz && !room.qz.order.includes(target)) room.qz.order.push(target);
    }
    room.claims.set(pid, target);
    room.players.add(pid);
    if (room.du) duel.onJoin(room, target);
    if (room.bo) bomb.onJoin(room, target);
    if (room.mode === 'said' && room.phase === 'writing' && !room.assign.has(pid)) assignPrompt(room, pid);
    ack?.({ ok: true });
    broadcast(room);
  });

  // Alte Namensauswahl (für ältere, noch offene Seiten)
  socket.on('player:claim', (payload, ack) => {
    const room = playerRoom();
    const opt = Number(payload?.option);
    if (!room || !SELF_NAMED.has(room.mode) || !room.options[opt]) return ack?.({ error: 'Nicht möglich.' });
    return ack?.({ error: 'Bitte lade die Seite neu und gib deinen Namen ein.' });
  });

  // Wort verdecken / wieder ansehen (Impostor)
  socket.on('player:cover', (payload) => {
    const room = playerRoom();
    if (!room || room.mode !== 'impostor' || !room.alive.has(socket.data.pid)) return;
    if (payload?.covered) room.covered.add(socket.data.pid);
    else room.covered.delete(socket.data.pid);
    broadcast(room);
  });

  // Aussage abschicken ("Wer hat's gesagt?")
  socket.on('player:answer', (payload, ack) => {
    const room = playerRoom();
    if (!room || room.mode !== 'said') return ack?.({ error: 'Nicht möglich.' });
    const pid = socket.data.pid;
    if (room.phase !== 'writing') return ack?.({ error: 'Gerade wird nicht geschrieben.' });
    if (!room.assign.has(pid)) return ack?.({ error: 'Wähle zuerst deinen Namen.' });
    const text = String(payload?.text || '').trim().slice(0, 300);
    if (!text) return ack?.({ error: 'Schreib erst deine Meinung.' });
    room.answers.set(pid, text);
    ack?.({ ok: true });
    broadcast(room);
  });

  // Eigene Fragen einreichen (Modus "open", in der Lobby)
  socket.on('player:submit', (payload, ack) => {
    const room = playerRoom();
    if (!room) return ack?.({ error: 'Nicht im Spiel.' });
    const pid = socket.data.pid;
    if (!canSubmit(room)) return ack?.({ error: 'In diesem Spiel stellt der Host die Fragen.' });
    if (room.phase !== 'lobby') return ack?.({ error: 'Das Spiel läuft schon.' });
    const texts = cleanList(String(payload?.text || '').split('\n'), 10, 200);
    if (!texts.length) return ack?.({ error: 'Bitte eine Frage eintippen.' });
    const used = room.submitCount.get(pid) || 0;
    if (used + texts.length > 30) return ack?.({ error: 'Du hast schon genug Fragen eingereicht 😄' });
    room.submitCount.set(pid, used + texts.length);
    const known = new Set(room.submissions.map((x) => x.text.toLowerCase()));
    for (const text of texts) {
      if (known.has(text.toLowerCase())) continue;
      room.submissions.push({ id: room.submissions.length + 1, text });
      room.submitBy.set(text, pid); // nur intern: niemand bekommt seine eigene Frage
      known.add(text.toLowerCase());
      if (room.mode === 'said' && !room.questions.some((q) => q.toLowerCase() === text.toLowerCase())) {
        room.questions.push(text);
        room.promptQueue = [];
      }
    }
    ack?.({ ok: true, added: texts });
    broadcast(room);
  });

  socket.on('player:vote', (payload, ack) => {
    const room = playerRoom();
    if (!room) return ack?.({ error: 'Nicht im Spiel.' });
    if (!['voting', 'guess', 'vote'].includes(room.phase) || payload?.key !== room.voteKey) {
      return ack?.({ error: 'Abstimmung ist schon vorbei.' });
    }
    if (room.phase === 'guess' && !room.voteOpen) return ack?.({ error: 'Die Abstimmung ist noch nicht freigegeben.' });
    const opt = Number(payload?.option);
    if (!Number.isInteger(opt) || opt < 0 || opt >= room.options.length) return ack?.({ error: 'Ungültige Auswahl.' });
    if (room.mode === 'quiz') {
      const me = room.claims.get(socket.data.pid);
      if (me == null || !quiz.isAlive(room.qz, me) || !room.qz.players.includes(me)) return ack?.({ error: 'Du kannst nicht mehr abstimmen.' });
      if (!room.qz.candidates.includes(opt)) return ack?.({ error: 'Diese Person steht nicht zur Wahl.' });
      if (me === opt) return ack?.({ error: 'Du kannst nicht für dich selbst stimmen.' });
    }
    if (room.mode === 'impostor') {
      if (!room.alive.has(socket.data.pid)) return ack?.({ error: 'Du bist raus und kannst nicht mehr abstimmen.' });
      if (!aliveNames(room).includes(opt)) return ack?.({ error: 'Dieser Spieler ist schon raus.' });
      if (nameOf(room, socket.data.pid) === opt) return ack?.({ error: 'Du kannst dich nicht selbst rauswerfen.' });
    }
    currentVotes(room).set(socket.data.pid, opt); // erneutes Abstimmen ändert die Stimme
    ack?.({ ok: true });
    broadcast(room);
  });
});

// ---------- Spieler verwalten ----------
// Name freigeben. In der Lobby verschwindet er ganz (Indizes werden neu nummeriert),
// im Spiel bleibt er stehen, damit Punkte und Verlauf stimmen.
function releaseName(room, pid) {
  const idx = room.claims.get(pid);
  room.claims.delete(pid);
  if (idx == null || room.phase !== 'lobby' || !SELF_NAMED.has(room.mode)) return;
  if (room.scores?.size || room.history.length || room.cr?.scores.size || room.round > 0) return;
  room.options.splice(idx, 1);
  for (const [p, n] of room.claims) if (n > idx) room.claims.set(p, n - 1);
  if (room.qz) room.qz.order = room.qz.order.filter((n) => n !== idx).map((n) => (n > idx ? n - 1 : n));
  if (room.du) duel.onRelease(room, idx);
  if (room.bo) bomb.onRelease(room, idx);
}
// Spielstand von einem Gerät auf ein anderes übertragen (Rückkehr mit neuem Gerät)
function transferPid(room, from, to) {
  if (from == null || from === to) return;
  const moveSet = (set) => { if (set?.has(from)) { set.delete(from); set.add(to); } };
  const moveMap = (map) => { if (map?.has(from)) { map.set(to, map.get(from)); map.delete(from); } };
  moveMap(room.claims);
  moveSet(room.players); room.players.add(to);
  for (const v of room.votes.values()) moveMap(v);
  moveMap(room.assign); moveMap(room.answers); moveSet(room.kickedAnswers); moveMap(room.submitCount);
  for (const [t, by] of room.submitBy) if (by === from) room.submitBy.set(t, to);
  for (const pk of room.picks) if (pk.pid === from) pk.pid = to;
  moveSet(room.impostors); moveSet(room.alive); moveSet(room.roundPlayers); moveSet(room.covered);
  if (room.cr) {
    moveSet(room.cr.locked); moveMap(room.cr.timers);
    for (const b of room.cr.queueBuzz) if (b.pid === from) b.pid = to;
  }
  room.lastSeen.delete(from);
  io.to(`${room.code}:p:${from}`).emit('replaced');
}

// Alte Räume aufräumen
setInterval(() => {
  const now = Date.now();
  for (const [code, room] of rooms) if (now - room.touched > ROOM_TTL_MS) { if (room.bo) bomb.onEnd(room); rooms.delete(code); }
}, 30 * 60 * 1000).unref();

server.listen(PORT, () => {
  console.log(`Votum läuft auf http://localhost:${PORT}`);
});
