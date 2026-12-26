// Spielmodus "Quiz-Duell": Jeopardy-artiges Quiz für Teams oder Einzelspieler
//
// Ablauf pro Feld: aktives Team wählt Kategorie + Wert → Moderator öffnet → Frage für alle →
// Moderator wertet RICHTIG / FALSCH → Punkte → Feld gespielt → nächstes Team.
// Die Lösung steht nur in den Host-Infos und kommt erst nach der Wertung in den öffentlichen Stand.

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { BANK, byId, parseLine } = require('./duel-bank');
const images = require('./duel-images');

const TEAM_COLORS = [
  ['Blau', '#3B82F6'], ['Rot', '#EF4444'], ['Grün', '#22C55E'], ['Gelb', '#EAB308'],
  ['Lila', '#A855F7'], ['Orange', '#F97316'], ['Türkis', '#14B8A6'], ['Pink', '#EC4899'],
];
const SOLO_COLORS = ['#3B82F6', '#EF4444', '#22C55E', '#EAB308', '#A855F7', '#F97316', '#14B8A6', '#EC4899', '#6366F1', '#84CC16', '#F43F5E', '#0EA5E9'];
const PIX_BLOCKS = [0, 30, 22, 16, 12, 9]; // Pixel-Spalten je Stufe (weniger = gröber)
const MAX_ROUNDS = 6;
const MAX_TEAMS = 8;

// Karrieren für Fußball-Fragen (eine Quelle mit "Wer ist der Spieler?")
const CAREERS = (() => {
  try {
    const dir = path.join(__dirname, 'public');
    const src = ['careers-more.js', 'careers.js'].map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n;\n');
    const ctx = {};
    vm.runInNewContext(`${src}\n;this.CAREERS = CAREERS;`, ctx, { timeout: 5000 });
    return new Map(ctx.CAREERS.map((c) => [c.name, c]));
  } catch (e) { console.warn('Quiz-Duell: Karrieren nicht lesbar', e.message); return new Map(); }
})();

const clampInt = (v, lo, hi, d) => { const n = Math.round(Number(v)); return Number.isFinite(n) ? Math.min(hi, Math.max(lo, n)) : d; };
const shuffle = (a) => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cleanText = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
const isUrl = (s) => /^https?:\/\/[^\s"'<>]+$/i.test(s);

// ---------- Eigene Kategorien des Moderators ----------
// Text: "# Kategoriename" als Überschrift, darunter "Stufe | Frage | Antwort | Erklärung"
function parseCustom(text) {
  const cats = [];
  let cur = null;
  for (const raw of String(text || '').split('\n').slice(0, 600)) {
    const line = raw.trim();
    if (!line) continue;
    const h = line.match(/^(?:#+|kategorie:)\s*(.+)$/i);
    if (h) { cur = { name: cleanText(h[1], 40), questions: [] }; cats.push(cur); continue; }
    if (!cur) { cur = { name: 'Eigene Fragen', questions: [] }; cats.push(cur); }
    const q = parseLine(line, `c${cats.length - 1}`, cur.questions.length);
    if (!q) continue;
    q.q = cleanText(q.q, 300); q.a = cleanText(q.a, 200); q.x = cleanText(q.x, 300);
    if ((q.type === 'image' || q.type === 'pixel') && isUrl(q.wiki)) { q.url = q.wiki; delete q.wiki; }
    if ((q.type === 'video' || q.type === 'audio') && !isUrl(q.media)) { q.type = 'text'; delete q.media; }
    if (q.type === 'career' && !CAREERS.has(q.player)) q.type = 'text';
    cur.questions.push(q);
  }
  return cats.filter((c) => c.questions.length).slice(0, 10).map((c, i) => ({
    id: `c${i}`, name: c.name, color: '#F472B6', icon: 'pencil', questions: c.questions, custom: true,
  }));
}

function initDuel(payload) {
  const d = payload?.duel || {};
  const teamMode = d.teamMode === 'solo' ? 'solo' : 'teams';
  const teamCount = clampInt(d.teamCount, 2, MAX_TEAMS, 2);
  const names = Array.isArray(d.teamNames) ? d.teamNames : [];
  const rounds = (Array.isArray(d.rounds) && d.rounds.length ? d.rounds : [{ values: [100, 200, 300, 400, 500] }])
    .slice(0, MAX_ROUNDS)
    .map((r) => ({
      values: [0, 1, 2, 3, 4].map((i) => clampInt(r?.values?.[i], 1, 100000, (i + 1) * 100)),
      cats: Array.isArray(r?.cats) ? r.cats.map(String).slice(0, 5) : [],
    }));
  // Minuspunkte: getrennt für normale Fehler und Steal-Fehler (altes Format "penalty" wird übernommen)
  const legacy = d.penalty && !d.penWrong ? (d.penalty.kind === 'none' || !d.penalty.kind ? { on: false } : { on: true, kind: d.penalty.kind === 'custom' ? 'fixed' : d.penalty.kind, amount: d.penalty.amount }) : null;
  const custom = parseCustom(d.custom);
  return {
    teamMode,
    teams: Array.from({ length: teamCount }, (_, i) => newTeam(cleanText(names[i], 24) || `Team ${TEAM_COLORS[i][0]}`, TEAM_COLORS[i][1])),
    teamOf: new Map(), // Name-Index -> Team-Index
    answerMode: d.answerMode === 'single' ? 'single' : 'team',
    singlePick: d.singlePick === 'host' ? 'host' : 'rotate',
    penWrong: cleanPen(legacy || d.penWrong),
    penSteal: cleanPen(d.penSteal),
    afterWrong: ['close', 'steal', 'open'].includes(d.afterWrong) ? d.afterWrong : 'close',
    stealAgain: !!d.stealAgain,
    catMode: d.catMode === 'manual' ? 'manual' : 'random',
    rounds,
    custom,
    roundIdx: -1,
    board: null,
    stage: 'lobby',
    turn: 0,
    cur: null,
    seq: 0,
    used: new Set(),
    usedAnswers: new Set(),
    // Über Spielabende hinweg: vom Moderator-Gerät mitgeschickte, schon gespielte Fragen (werden gemieden, solange es Alternativen gibt)
    seenBefore: new Set((Array.isArray(d.seen) ? d.seen : []).slice(-6000).map((x) => String(x).slice(0, 40))),
    played: new Set(), // in diesem Spiel tatsächlich geöffnete Fragen
    imgDead: new Set(), // Bilder, die in diesem Spiel zu lange gebraucht haben
    swapNote: null,    // Hinweis, wenn eine Bildfrage automatisch ersetzt wurde
    usedCats: new Set(),
    stats: new Map(), // Name-Index -> { right, wrong, pts }
    log: [],
    undo: null,
    tie: null,
    winner: null,
    tiebreakWinner: null,
  };
}
function cleanPen(x) {
  const kind = ['half', 'full', 'fixed'].includes(x?.kind) ? x.kind : 'fixed';
  return { on: !!x?.on, kind, amount: clampInt(x?.amount, 0, 100000, 100) };
}
const newTeam = (name, color) => ({ name, color, score: 0, right: 0, wrong: 0, rot: 0 });

// ---------- Hilfen ----------
function isConnected(room, n) {
  for (const [pid, x] of room.claims) {
    if (x !== n) continue;
    return (room.conn.get(pid) || 0) > 0 || Date.now() - (room.lastSeen.get(pid) || 0) < 10000;
  }
  return false;
}
const claimedNames = (room) => [...new Set(room.claims.values())].sort((a, b) => a - b);
const membersOf = (du, t) => [...du.teamOf].filter(([, x]) => x === t).map(([n]) => n).sort((a, b) => a - b);
const teamsWithPlayers = (du) => du.teams.map((_, i) => i).filter((i) => membersOf(du, i).length > 0);

function nextTeam(du, from) {
  const n = du.teams.length;
  for (let k = 1; k <= n; k++) {
    const t = (from + k) % n;
    if (membersOf(du, t).length) return t;
  }
  return from;
}
function smallestTeam(du) {
  let best = 0;
  for (let i = 1; i < du.teams.length; i++) if (membersOf(du, i).length < membersOf(du, best).length) best = i;
  return best;
}
const statOf = (du, n) => { if (!du.stats.has(n)) du.stats.set(n, { right: 0, wrong: 0, pts: 0 }); return du.stats.get(n); };

function catById(du, id) {
  return du.custom.find((c) => c.id === id) || byId.get(id) || null;
}
const allCats = (du) => [...du.custom, ...BANK];

// Frage für eine Kategorie und Stufe: unbenutzt, gleiche Stufe; sonst nächste Stufe; zur Not wiederholen
// Antwort-Schlüssel: dieselbe Lösung soll in einem Spiel nicht zweimal vorkommen
// (z. B. „Albert Einstein“ bei „Wer ist das?“ und „Wer bin ich?“). Zahlen und Kurzantworten zählen nicht.
function answerKey(q) {
  const k = String(q.a || '').toLowerCase().replace(/\(.*?\)/g, '').replace(/^(der|die|das|ein|eine|den|dem|mit dem|aus)\s+/, '').replace(/[^a-z0-9äöüß]/g, '');
  return k.length > 2 && !/^\d+$/.test(k) ? k : null;
}
function markUsed(du, q) {
  du.used.add(q.id);
  const k = answerKey(q);
  if (k) du.usedAnswers.add(k);
}
function pickQuestion(du, cat, lvl, exclude) {
  const qs = cat.questions.filter((q) => !exclude?.has(q.id));
  const tryLvls = [lvl, lvl - 1, lvl + 1, lvl - 2, lvl + 2, lvl - 3, lvl + 3, lvl - 4, lvl + 4].filter((l) => l >= 1 && l <= 5);
  const imgBad = (q) => (q.type === 'image' || q.type === 'pixel') && q.wiki && (images.status(q.wiki) === 'failed' || !!du.imgDead?.has(q.wiki));
  const tiers = [
    (q) => !du.used.has(q.id) && !du.usedAnswers.has(answerKey(q)) && !du.seenBefore?.has(q.id) && !imgBad(q), // noch nie gespielt (auch an früheren Abenden)
    (q) => !du.used.has(q.id) && !du.usedAnswers.has(answerKey(q)) && !imgBad(q), // neu, Lösung noch nicht vorgekommen
    (q) => !du.used.has(q.id), // neu
    () => true,
  ];
  for (const ok of tiers) {
    for (const l of tryLvls) {
      const list = qs.filter((q) => q.lvl === l && ok(q));
      if (list.length) return shuffle(list)[0];
    }
  }
  return qs[0] || null;
}

function buildBoard(room) {
  const du = room.du;
  const r = du.rounds[du.roundIdx];
  let ids = du.catMode === 'manual' ? r.cats.filter((id) => catById(du, id)) : [];
  ids = [...new Set(ids)].slice(0, 5);
  // Auffüllen: zuerst Kategorien, die in diesem Spiel noch nicht dran waren (eigene Kategorien bevorzugt)
  const pool = allCats(du).filter((c) => !ids.includes(c.id) && c.questions.length);
  const fresh = shuffle(pool.filter((c) => !du.usedCats.has(c.id)));
  const freshCustom = fresh.filter((c) => c.custom);
  const ordered = [...freshCustom, ...fresh.filter((c) => !c.custom), ...shuffle(pool.filter((c) => du.usedCats.has(c.id)))];
  for (const c of ordered) { if (ids.length >= 5) break; ids.push(c.id); }
  const titles = [];
  du.board = ids.map((id) => {
    const cat = catById(du, id);
    du.usedCats.add(id);
    return {
      id, name: cat.name, color: cat.color, icon: cat.icon,
      cells: r.values.map((v, row) => {
        const q = pickQuestion(du, cat, row + 1);
        if (q) { markUsed(du, q); if (q.wiki) titles.push(q.wiki); }
        return { v, q, state: 'open', by: null, ok: null };
      }),
    };
  });
  // Bilder schon jetzt vorladen, damit sie beim Öffnen bereitstehen
  if (titles.length) images.ensure(titles, () => { healImages(room); room._duelBroadcast?.(); });
  healImages(room);
}

const allDone = (du) => du.board.every((c) => c.cells.every((x) => x.state === 'done'));

// Öffentliche Darstellung einer Frage – ohne Lösung (außer nach der Wertung)
function publicQuestion(q, extra) {
  if (!q) return null;
  const out = { type: q.type, q: q.q, lvl: q.lvl };
  if (q.type === 'image' || q.type === 'pixel') {
    out.img = q.url || images.urlFor(q.wiki);
    out.imgStatus = q.url ? 'ok' : images.status(q.wiki);
    if (q.type === 'pixel') out.blocks = Math.round(PIX_BLOCKS[q.lvl] * Math.pow(1.7, extra?.unpix || 0));
    if (q.type === 'image' && q.cat === 'helden') out.crop = true; // Titelschrift auf Comic-Covern abschneiden
  }
  if (q.type === 'outline') out.shape = q.shape;
  if (q.type === 'flag') out.flag = q.flag;
  if (q.type === 'estimate') out.unit = q.est.unit;
  if (q.type === 'career') {
    const c = CAREERS.get(q.player);
    out.stints = c ? c.stints.map((s) => ({ years: s.years, club: s.club, loan: !!s.loan, signed: !!s.signed })) : [];
    out.pos = c?.pos || '';
  }
  if (q.type === 'video' || q.type === 'audio') out.media = q.media;
  return out;
}

// ---------- Zustand ----------
function duelState(room, base) {
  const du = room.du;
  const solved = du.cur && (du.stage === 'reveal' || du.stage === 'tiebreakDone') && du.cur.closed;
  const cur = du.cur && {
    col: du.cur.col, row: du.cur.row, value: du.cur.value, attempt: du.cur.attempt,
    team: du.cur.team, pickedBy: du.cur.pickedBy ?? null, stealTeam: du.cur.stealTeam ?? null, answerer: du.cur.answerer ?? null,
    buzzedBy: du.cur.buzzedBy ?? null, tried: du.cur.tried || [], eligible: du.cur.tried ? eligibleSteal(du) : [],
    cat: du.cur.cat,
    question: ['question', 'stealReady', 'steal', 'reveal', 'tiebreak', 'tiebreakDone'].includes(du.stage) ? publicQuestion(du.cur.q, du.cur) : null,
    result: du.cur.result || null,
    answer: solved ? du.cur.q.a : null,
    explain: solved ? du.cur.q.x : null,
    estimate: solved && du.cur.q.est ? du.cur.q.est : null,
    // Nach der Auflösung: Bild unverpixelt zeigen
    fullImg: solved && du.cur.q.type === 'pixel' ? (du.cur.q.url || images.urlFor(du.cur.q.wiki)) : null,
  };
  const teams = du.teams.map((t, i) => ({ name: t.name, color: t.color, score: t.score, right: t.right, wrong: t.wrong, members: membersOf(du, i) }));
  const assigned = new Set(du.teamOf.keys());
  return {
    ...base,
    duel: {
      teamMode: du.teamMode,
      answerMode: du.answerMode,
      singlePick: du.singlePick,
      penWrong: du.penWrong,
      penSteal: du.penSteal,
      afterWrong: du.afterWrong,
      stealAgain: du.stealAgain,
      catMode: du.catMode,
      roundsTotal: du.rounds.length,
      round: du.roundIdx + 1,
      rounds: du.rounds.map((r) => r.values),
      stage: du.stage,
      seq: du.seq,
      fx: du.fx || null,
      teams,
      unassigned: room.phase === 'lobby' ? claimedNames(room).filter((n) => !assigned.has(n)) : [],
      turn: du.turn,
      next: du.teams.length ? nextTeam(du, du.turn) : 0,
      board: du.board && du.board.map((c) => ({
        name: c.name, color: c.color, icon: c.icon,
        cells: c.cells.map((x) => ({ v: x.v, state: x.state, by: x.by, ok: x.ok, lvl: x.q?.lvl || 0 })),
      })),
      cur,
      // Neutrale Bild-Adressen der noch offenen Felder – Geräte laden sie vorab in den Cache
      preload: du.board ? du.board.flatMap((c) => c.cells.filter((x) => x.state === 'open' && isImgQ(x.q)).map((x) => images.urlFor(x.q.wiki)).filter(Boolean)) : [],
      stats: Object.fromEntries(du.stats),
      log: du.log.slice(-6),
      tie: du.tie,
      winner: du.winner ?? (room.phase === 'end' ? leadersOf(du) : null),
      tiebreakWinner: du.tiebreakWinner,
    },
  };
}

function duelHostInfo(room) {
  const du = room.du;
  const q = du.cur?.q;
  return {
    answer: q ? q.a : null,
    explain: q ? q.x : '',
    estimate: q?.est || null,
    player: q?.type === 'career' ? q.player : null,
    imgStatus: q && (q.type === 'image' || q.type === 'pixel') ? (q.url ? 'ok' : images.status(q.wiki)) : null,
    canUndo: !!du.undo,
    played: [...du.played],
    autoSwapped: du.swapNote && Date.now() - du.swapNote.at < 60000 && du.cur ? true : false,
    custom: du.custom.map((c) => ({ id: c.id, name: c.name, count: c.questions.length })),
  };
}

function duelPrivate(room, pid) {
  const du = room.du;
  const me = room.claims.has(pid) ? room.claims.get(pid) : null;
  const myTeam = me != null && du.teamOf.has(me) ? du.teamOf.get(me) : null;
  return {
    duelTeam: myTeam,
    duelCanPick: room.phase === 'duel' && du.stage === 'board' && myTeam != null && myTeam === du.turn,
    duelCanBuzz: room.phase === 'duel' && ['stealReady', 'steal'].includes(du.stage) && myTeam != null && eligibleSteal(du).includes(myTeam),
  };
}

// ---------- Spielfluss ----------
function bump(du) { du.seq++; du.undo = null; }

function startGame(room, ack) {
  const du = room.du;
  const claimed = claimedNames(room).filter((n) => isConnected(room, n));
  if (du.teamMode === 'solo') {
    if (claimed.length < 2) return ack?.({ error: 'Mindestens 2 Spieler müssen beigetreten sein.' });
    du.teams = claimed.map((n, i) => newTeam(room.options[n], SOLO_COLORS[i % SOLO_COLORS.length]));
    du.teamOf = new Map(claimed.map((n, i) => [n, i]));
  } else {
    // Wer noch kein Team hat, kommt ins kleinste
    for (const n of claimed) if (!du.teamOf.has(n)) du.teamOf.set(n, smallestTeam(du));
    // Getrennte, nie zugeordnete Namen ignorieren; leere Teams bleiben (Nachzügler), zählen aber nicht
    if (teamsWithPlayers(du).length < 2) return ack?.({ error: 'Mindestens 2 Teams brauchen Spieler.' });
  }
  room.phase = 'duel';
  du.roundIdx = 0;
  buildBoard(room);
  du.turn = teamsWithPlayers(du)[0];
  du.stage = 'board';
  du.cur = null;
  bump(du);
  return true;
}

function answererFor(room, t) {
  const du = room.du;
  if (du.answerMode !== 'single') return null;
  const mem = membersOf(du, t);
  if (!mem.length) return null;
  const on = mem.filter((n) => isConnected(room, n));
  const list = on.length ? on : mem;
  const team = du.teams[t];
  const n = list[team.rot % list.length];
  team.rot++;
  return n;
}

function pickCell(room, col, row) {
  const du = room.du;
  const cell = du.board?.[col]?.cells?.[row];
  if (!cell || cell.state !== 'open' || du.stage !== 'board') return false;
  cell.state = 'picked';
  du.cur = { col, row, value: cell.v, q: cell.q, team: du.turn, attempt: 'first', cat: { name: du.board[col].name, color: du.board[col].color, icon: du.board[col].icon }, unpix: 0 };
  du.stage = 'picked';
  fx(du, 'pick', du.turn);
  bump(du);
  return true;
}

function openCell(room) {
  const du = room.du;
  if (du.stage !== 'picked' || !du.cur) return false;
  du.board[du.cur.col].cells[du.cur.row].state = 'active';
  du.cur.answerer = du.singlePick === 'rotate' ? answererFor(room, du.cur.team) : (du.answerMode === 'single' ? membersOf(du, du.cur.team)[0] ?? null : null);
  du.stage = 'question';
  bump(du);
  if (du.cur.q) du.played.add(du.cur.q.id);
  if (du.cur.q?.wiki) images.ensure([du.cur.q.wiki], () => { healImages(room); room._duelBroadcast?.(); });
  healImages(room);
  // Feste Obergrenze: Ist das Bild nach IMG_DEADLINE_MS noch nicht da, gilt es für dieses Spiel als defekt
  // und die Frage wird sofort ersetzt – niemand wartet lange auf ein hängendes Bild.
  const q = du.cur.q;
  if (isImgQ(q) && images.status(q.wiki) !== 'ok') {
    const t = setTimeout(() => {
      if (room.du !== du || du.cur?.q !== q || du.cur.result || images.status(q.wiki) === 'ok') return;
      du.imgDead.add(q.wiki);
      if (healImages(room)) room._duelBroadcast?.();
    }, IMG_DEADLINE_MS);
    t.unref?.();
  }
  return true;
}

// ---------- Bilder absichern ----------
// Ein Bild, das nicht geladen werden kann, darf niemanden benachteiligen: Auf dem Spielfeld wird die Frage
// still ersetzt; ist sie gerade offen (noch keine Wertung), kommt automatisch eine gleichwertige Ersatzfrage
// (gleiche Kategorie und Stufe – erst andere Bildfrage mit funktionierendem Bild, sonst Textfrage, sonst
// Nachbarkategorie „Persönlichkeiten“ für „Wer ist das?“).
const isImgQ = (q) => q && (q.type === 'image' || q.type === 'pixel') && q.wiki;
const IMG_DEADLINE_MS = +process.env.DUEL_IMG_DEADLINE_MS || 6000;
const imgDead = (du, q) => images.status(q.wiki) === 'failed' || !!du.imgDead?.has(q.wiki);
function replacementFor(du, q) {
  const cat = catById(du, q.cat);
  const ex = new Set([q.id, ...cat.questions.filter((x) => isImgQ(x) && images.status(x.wiki) !== 'ok').map((x) => x.id)]);
  let alt = cat.questions.some((x) => !ex.has(x.id)) ? pickQuestion(du, cat, q.lvl, ex) : null;
  if (!alt || ex.has(alt.id)) {
    const near = byId.get(q.cat === 'werist' ? 'personen' : 'allgemein');
    alt = near ? pickQuestion(du, near, q.lvl, new Set()) : null;
  }
  return alt && !ex.has(alt.id) ? alt : null;
}
function healImages(room) {
  const du = room.du;
  if (!du?.board) return false;
  let changed = false;
  du.board.forEach((col, ci) => col.cells.forEach((cell, ri) => {
    if (cell.state !== 'open' || !isImgQ(cell.q) || !imgDead(du, cell.q)) return;
    if (du.cur && du.cur.col === ci && du.cur.row === ri) return;
    const alt = replacementFor(du, cell.q);
    if (alt) { markUsed(du, alt); cell.q = alt; changed = true; }
  }));
  const cur = du.cur;
  if (cur && isImgQ(cur.q) && !cur.result && ['picked', 'question'].includes(du.stage) && imgDead(du, cur.q)) {
    const alt = replacementFor(du, cur.q);
    if (alt) {
      markUsed(du, alt);
      du.swapNote = { from: cur.q.type, at: Date.now() };
      cur.q = alt; cur.unpix = 0;
      if (cur.col >= 0) du.board[cur.col].cells[cur.row].q = alt;
      if (du.stage === 'question') du.played.add(alt.id);
      if (alt.wiki) images.ensure([alt.wiki], () => { healImages(room); room._duelBroadcast?.(); });
      du.seq++; changed = true;
    }
  }
  if (changed) bump(du);
  return changed;
}

const penaltyFor = (pen, value) => (!pen.on ? 0 : pen.kind === 'half' ? Math.round(value / 2) : pen.kind === 'full' ? value : pen.amount);
// Teams, die in der Steal-Phase noch buzzern dürfen: haben Spieler, haben es bei dieser Frage noch nicht versucht
function eligibleSteal(du) {
  const tried = new Set(du.cur?.tried || []);
  return du.teams.map((t, i) => i).filter((i) => !tried.has(i) && (du.teamMode === 'solo' || membersOf(du, i).length));
}
// Kurzes Spielereignis für Meldung und Sound auf allen Geräten (Zähler n, damit jedes Ereignis nur einmal erscheint)
function fx(du, kind, team) { du.fx = { n: (du.fx?.n || 0) + 1, kind, team: team ?? null }; }
function closeField(du, right, t) {
  const c = du.cur;
  const cell = du.board[c.col].cells[c.row];
  cell.state = 'done';
  cell.by = right ? t : null;
  cell.ok = right;
  c.closed = true;
  du.stage = 'reveal';
}

function snapshot(du) {
  return JSON.stringify({
    teams: du.teams, stats: [...du.stats], cur: du.cur, stage: du.stage, log: du.log,
    cell: du.cur && du.board ? du.board[du.cur.col].cells[du.cur.row] : null,
  }, (k, v) => (k === 'q' ? undefined : v));
}
function restore(du, snap) {
  const s = JSON.parse(snap);
  const q = du.cur?.q;
  du.teams = s.teams; du.stats = new Map(s.stats); du.log = s.log; du.stage = s.stage;
  du.cur = { ...s.cur, q };
  if (s.cell && du.board) Object.assign(du.board[du.cur.col].cells[du.cur.row], { ...s.cell, q });
}

function judge(room, right) {
  const du = room.du;
  if (du.stage !== 'question' || !du.cur) return false;
  const snap = snapshot(du);
  const c = du.cur;
  const steal = c.attempt === 'steal';
  const t = steal ? c.stealTeam : c.team;
  const team = du.teams[t];
  let delta = 0;
  if (right) {
    delta = c.value;
    team.right++;
  } else {
    delta = -penaltyFor(steal ? du.penSteal : du.penWrong, c.value);
    team.wrong++;
  }
  team.score += delta;
  if (c.answerer != null) { const st = statOf(du, c.answerer); if (right) st.right++; else st.wrong++; st.pts += delta; }
  du.log.push({ team: t, cat: c.cat.name, value: c.value, ok: right, delta, steal });
  c.result = { ok: right, team: t, delta, steal, answerer: c.answerer ?? null, prev: c.result || null };
  du.undo = snap;
  du.seq++;

  fx(du, right ? 'right' : 'wrong', t);
  if (right) { closeField(du, true, t); return true; }
  if (du.afterWrong === 'steal') {
    c.tried = [...(c.tried || []), t];
    // Nach dem ersten Fehler immer, nach einem Steal-Fehler nur wenn erlaubt
    if ((!steal || du.stealAgain) && eligibleSteal(du).length) {
      c.attempt = 'stealWait';
      c.stealTeam = null; c.buzzedBy = null; c.answerer = null;
      // Buzzer ist sofort frei – nur für die Teams, die es noch nicht versucht haben
      du.stage = 'steal';
      c.buzzOpenedAt = Date.now();
      return true;
    }
  }
  if (!steal && du.afterWrong === 'open') {
    const cell = du.board[c.col].cells[c.row];
    cell.state = 'open'; cell.by = null; cell.ok = null;
    c.closed = false;
    du.stage = 'reveal';
    return true;
  }
  closeField(du, false, null);
  return true;
}

// Steal-Buzzer: Moderator gibt frei, das erste gültige Buzzern gewinnt
function stealOpen(room) {
  const du = room.du;
  if (du.stage === 'steal') return true; // schon frei (Standard nach „Falsch“)
  if (du.stage !== 'stealReady' || !eligibleSteal(du).length) return false;
  du.stage = 'steal';
  du.cur.buzzOpenedAt = Date.now();
  du.seq++;
  return true;
}
// Steal beenden bzw. Frage ohne Wertung schließen: Feld ist gespielt, Lösung wird gezeigt
function closeQuestion(room) {
  const du = room.du;
  if (!['question', 'stealReady', 'steal'].includes(du.stage) || !du.cur || du.cur.col < 0) return false;
  if (du.stage === 'question' && !du.cur.result) du.undo = snapshot(du);
  if (du.stage === 'steal' || du.stage === 'stealReady') fx(du, 'none', null);
  closeField(du, false, null);
  du.seq++;
  return true;
}
function buzz(room, n) {
  const du = room.du;
  if (du.stage !== 'steal' || !du.cur) return { error: 'Buzzer ist gerade nicht frei.' };
  const t = du.teamOf.get(n);
  if (t == null || !eligibleSteal(du).includes(t)) return { error: 'Dein Team darf diese Frage nicht stehlen.' };
  const c = du.cur;
  c.attempt = 'steal';
  c.stealTeam = t;
  c.buzzedBy = n;
  c.buzzMs = Date.now() - (c.buzzOpenedAt || Date.now());
  c.answerer = du.answerMode === 'single' ? n : null;
  du.stage = 'question';
  fx(du, 'steal', t);
  du.seq++;
  return { ok: true };
}

function finishRound(room) {
  const du = room.du;
  du.stage = 'roundEnd';
  du.cur = null;
  bump(du);
}

function afterReveal(room) {
  const du = room.du;
  const from = du.cur?.team ?? du.turn;
  du.cur = null;
  du.undo = null;
  if (allDone(du)) return finishRound(room);
  du.turn = nextTeam(du, from);
  du.stage = 'board';
  bump(du);
}

function ranking(du) {
  return du.teams.map((t, i) => ({ i, score: t.score })).filter((x) => du.teamMode === 'solo' || membersOf(du, x.i).length || du.teams[x.i].score)
    .sort((a, b) => b.score - a.score);
}

function leadersOf(du) {
  const rk = ranking(du);
  return rk.length ? rk.filter((x) => x.score === rk[0].score).map((x) => x.i) : [];
}

function finishGame(room) {
  const du = room.du;
  const rk = ranking(du);
  const top = rk.length ? rk[0].score : 0;
  const leaders = rk.filter((x) => x.score === top).map((x) => x.i);
  if (leaders.length > 1 && du.tiebreakWinner == null) {
    du.tie = { teams: leaders };
    du.stage = 'tie';
    du.cur = null;
    bump(du);
    return;
  }
  du.winner = du.tiebreakWinner != null ? [du.tiebreakWinner] : leaders;
  du.stage = 'end';
  room.phase = 'end';
  bump(du);
}

function nextRound(room) {
  const du = room.du;
  if (du.roundIdx + 1 >= du.rounds.length) return finishGame(room);
  du.roundIdx++;
  buildBoard(room);
  du.turn = nextTeam(du, du.turn);
  du.stage = 'board';
  du.cur = null;
  bump(du);
}

function startTiebreak(room) {
  const du = room.du;
  const cats = shuffle(allCats(du).filter((c) => c.questions.some((q) => q.type === 'text' || q.type === 'estimate')));
  let q = null;
  for (const c of cats) {
    const cand = shuffle(c.questions.filter((x) => (x.type === 'text' || x.type === 'estimate') && !du.used.has(x.id) && x.lvl >= 2 && x.lvl <= 4));
    if (cand.length) { q = cand[0]; break; }
  }
  if (!q) q = shuffle(allCats(du).flatMap((c) => c.questions.filter((x) => x.type === 'text')))[0];
  if (!q) return false;
  markUsed(du, q);
  const cat = catById(du, q.cat);
  du.cur = { col: -1, row: -1, value: 0, q, team: null, attempt: 'tiebreak', cat: { name: cat.name, color: cat.color, icon: cat.icon }, unpix: 0 };
  du.stage = 'tiebreak';
  bump(du);
  return true;
}

// host:next – Lobby starten, nach Auflösung weiter, Runde abschließen
function duelNext(room, ack) {
  const du = room.du;
  if (room.phase === 'lobby') { const ok = startGame(room, ack); if (ok) ack?.({ ok: true }); return !!ok; }
  if (room.phase !== 'duel') return false;
  switch (du.stage) {
    case 'reveal': afterReveal(room); break;
    case 'roundEnd': nextRound(room); break;
    case 'tiebreakDone': du.cur.closed = true; finishGame(room); break;
    default: return ack?.({ error: 'Gerade nicht möglich.' }), false;
  }
  ack?.({ ok: true });
  return true;
}

// ---------- Spieler kommen und gehen ----------
// Nachzügler: im laufenden Spiel ins kleinste Team (Teams) bzw. als eigenes "Team" (Einzel)
function onJoin(room, n) {
  const du = room.du;
  if (!du || du.teamOf.has(n)) return;
  if (room.phase === 'lobby') return; // in der Lobby wählt jeder selbst
  if (room.phase !== 'duel') return;
  if (du.teamMode === 'solo') {
    du.teams.push(newTeam(room.options[n], SOLO_COLORS[du.teams.length % SOLO_COLORS.length]));
    du.teamOf.set(n, du.teams.length - 1);
  } else {
    du.teamOf.set(n, smallestTeam(du));
  }
}
// Name in der Lobby freigegeben: Indizes nachziehen
function onRelease(room, idx) {
  const du = room.du;
  if (!du) return;
  const next = new Map();
  for (const [n, t] of du.teamOf) if (n !== idx) next.set(n > idx ? n - 1 : n, t);
  du.teamOf = next;
}

// ---------- Ereignisse ----------
function registerDuel(socket, { hostRoom, playerRoom, broadcast }) {
  const host = (ev, fn) => socket.on(ev, (payload, rawAck) => {
    let acked = false;
    const ack = (x) => { if (!acked && typeof rawAck === 'function') { acked = true; rawAck(x); } };
    const room = hostRoom(payload);
    if (!room || room.mode !== 'duel') return ack({ error: 'Nicht möglich.' });
    room._duelBroadcast = () => broadcast(room);
    const res = fn(room, payload || {}, ack);
    if (res === false) return ack({ error: 'Gerade nicht möglich.' });
    ack({ ok: true });
    broadcast(room);
  });
  const stale = (room, p) => p.seq != null && Number(p.seq) !== room.du.seq;

  // --- Lobby / Teams ---
  host('host:duelTeams', (room, p, ack) => {
    const du = room.du;
    if (room.phase !== 'lobby' || du.teamMode !== 'teams') return ack?.({ error: 'Nur in der Lobby.' }), false;
    const n = clampInt(p.count, 2, MAX_TEAMS, du.teams.length);
    while (du.teams.length < n) { const i = du.teams.length; du.teams.push(newTeam(`Team ${TEAM_COLORS[i][0]}`, TEAM_COLORS[i][1])); }
    du.teams.length = n;
    for (const [name, t] of du.teamOf) if (t >= n) du.teamOf.delete(name);
  });
  host('host:duelTeamMode', (room, p, ack) => {
    if (room.phase !== 'lobby') return ack?.({ error: 'Nur in der Lobby.' }), false;
    room.du.teamMode = p.mode === 'solo' ? 'solo' : 'teams';
  });
  host('host:duelRename', (room, p, ack) => {
    const t = room.du.teams[Number(p.team)];
    const name = cleanText(p.name, 24);
    if (!t || !name) return ack?.({ error: 'Ungültiger Name.' }), false;
    t.name = name;
  });
  host('host:duelAssign', (room, p, ack) => {
    const du = room.du;
    const n = Number(p.name);
    if (!room.options[n] || du.teamMode !== 'teams') return ack?.({ error: 'Nicht möglich.' }), false;
    if (p.team == null || p.team === -1) { if (room.phase !== 'lobby') return ack?.({ error: 'Im Spiel braucht jeder ein Team.' }), false; du.teamOf.delete(n); return; }
    const t = Number(p.team);
    if (!du.teams[t]) return ack?.({ error: 'Team gibt es nicht.' }), false;
    du.teamOf.set(n, t);
  });
  host('host:duelShuffle', (room, p, ack) => {
    const du = room.du;
    if (room.phase !== 'lobby' || du.teamMode !== 'teams') return ack?.({ error: 'Nur in der Lobby.' }), false;
    const list = shuffle(claimedNames(room));
    du.teamOf = new Map(list.map((n, i) => [n, i % du.teams.length]));
  });

  // --- Feld wählen / öffnen ---
  host('host:duelPick', (room, p, ack) => {
    if (room.phase !== 'duel') return false;
    if (!pickCell(room, Number(p.col), Number(p.row))) return ack?.({ error: 'Feld nicht verfügbar.' }), false;
  });
  // Auf einem Gerät: der Moderator tippt an, welches Team zuerst gebuzzert hat
  host('host:duelBuzzAs', (room, p, ack) => {
    if (!room.local) return ack?.({ error: 'Nur auf einem Gerät.' }), false;
    const t = Number(p.team);
    const n = membersOf(room.du, t)[0];
    if (n == null) return ack?.({ error: 'Team hat keine Spieler.' }), false;
    const res = buzz(room, n);
    if (res.error) return ack?.(res), false;
  });
  host('host:duelCancel', (room) => {
    const du = room.du;
    if (du.stage !== 'picked' || !du.cur) return false;
    du.board[du.cur.col].cells[du.cur.row].state = 'open';
    du.cur = null;
    du.stage = 'board';
    bump(du);
  });
  host('host:duelOpen', (room, p) => {
    if (stale(room, p)) return false;
    if (!openCell(room)) return false;
  });
  host('host:duelJudge', (room, p, ack) => {
    if (stale(room, p)) return ack?.({ error: 'Schon gewertet.' }), false;
    if (!judge(room, !!p.right)) return ack?.({ error: 'Gerade nicht möglich.' }), false;
  });
  host('host:duelSteal', (room, p, ack) => {
    if (stale(room, p)) return ack?.({ error: 'Schon erledigt.' }), false;
    const ok = p.action === 'end' ? closeQuestion(room) : stealOpen(room);
    if (!ok) return ack?.({ error: 'Gerade nicht möglich.' }), false;
  });
  host('host:duelClose', (room, p, ack) => {
    if (stale(room, p)) return ack?.({ error: 'Schon erledigt.' }), false;
    if (!closeQuestion(room)) return ack?.({ error: 'Gerade nicht möglich.' }), false;
  });
  host('host:duelUndo', (room, p, ack) => {
    const du = room.du;
    if (!du.undo || !['reveal', 'question', 'stealReady', 'steal'].includes(du.stage)) return ack?.({ error: 'Nichts rückgängig zu machen.' }), false;
    restore(du, du.undo);
    du.undo = null;
    du.seq++;
  });
  host('host:duelSkip', (room, p, ack) => {
    const du = room.du;
    if (room.phase !== 'duel' || !['board', 'picked'].includes(du.stage)) return ack?.({ error: 'Erst nach der Frage möglich.' }), false;
    if (du.stage === 'picked') { du.board[du.cur.col].cells[du.cur.row].state = 'open'; du.cur = null; du.stage = 'board'; }
    du.turn = p.team != null && du.teams[Number(p.team)] ? Number(p.team) : nextTeam(du, du.turn);
    bump(du);
  });
  host('host:duelAnswerer', (room, p, ack) => {
    const du = room.du;
    const n = Number(p.name);
    if (!du.cur || du.stage !== 'question' || du.answerMode !== 'single') return ack?.({ error: 'Gerade nicht möglich.' }), false;
    const t = du.cur.attempt === 'steal' ? du.cur.stealTeam : du.cur.team;
    if (du.teamOf.get(n) !== t) return ack?.({ error: 'Spieler gehört nicht zum Team.' }), false;
    du.cur.answerer = n;
  });
  host('host:duelSwap', (room, p, ack) => {
    const du = room.du;
    if (!du.cur || !['picked', 'question', 'tiebreak'].includes(du.stage) || du.cur.result) return ack?.({ error: 'Gerade nicht möglich.' }), false;
    const cat = catById(du, du.cur.q.cat);
    const prefer = cat.questions.filter((q) => q.type !== 'image' && q.type !== 'pixel').length && du.cur.q.wiki && images.status(du.cur.q.wiki) === 'failed';
    const ex = new Set([du.cur.q.id, ...(prefer ? cat.questions.filter((q) => q.wiki).map((q) => q.id) : [])]);
    const q = pickQuestion(du, cat, du.cur.q.lvl, ex);
    if (!q) return ack?.({ error: 'Keine andere Frage in dieser Kategorie.' }), false;
    markUsed(du, q);
    du.cur.q = q;
    du.cur.unpix = 0;
    if (du.cur.col >= 0) du.board[du.cur.col].cells[du.cur.row].q = q;
    if (q.wiki) images.ensure([q.wiki], () => { healImages(room); room._duelBroadcast?.(); });
    du.swapNote = null;
    du.seq++;
  });
  host('host:duelUnpix', (room) => {
    const du = room.du;
    if (!du.cur || du.cur.q?.type !== 'pixel' || du.cur.unpix >= 4) return false;
    du.cur.unpix++;
  });
  host('host:duelAdjust', (room, p, ack) => {
    const t = room.du.teams[Number(p.team)];
    const d = clampInt(p.delta, -100000, 100000, 0);
    if (!t || !d) return ack?.({ error: 'Ungültig.' }), false;
    t.score += d;
    room.du.log.push({ team: Number(p.team), cat: 'Korrektur', value: Math.abs(d), ok: d > 0, delta: d, manual: true });
  });
  host('host:duelEndRound', (room, p, ack) => {
    const du = room.du;
    if (room.phase !== 'duel' || !['board', 'picked'].includes(du.stage)) return ack?.({ error: 'Gerade nicht möglich.' }), false;
    for (const c of du.board) for (const x of c.cells) if (x.state !== 'done') { x.state = 'done'; x.by = null; x.ok = null; }
    finishRound(room);
  });

  // --- Gleichstand ---
  host('host:duelTiebreak', (room, p, ack) => {
    const du = room.du;
    if (p.action === 'start') {
      if (!['tie', 'tiebreak', 'tiebreakDone'].includes(du.stage)) return false;
      if (!startTiebreak(room)) return ack?.({ error: 'Keine Stechfrage verfügbar.' }), false;
      return;
    }
    if (p.action === 'win') {
      const t = Number(p.team);
      if (du.stage !== 'tiebreak' || !du.tie?.teams.includes(t)) return ack?.({ error: 'Nicht möglich.' }), false;
      du.tiebreakWinner = t;
      du.cur.closed = true;
      du.cur.result = { ok: true, team: t, delta: 0, tiebreak: true };
      du.stage = 'tiebreakDone';
      du.seq++;
      return;
    }
    if (p.action === 'reveal') {
      if (du.stage !== 'tiebreak') return false;
      du.cur.closed = true;
      du.cur.result = { ok: false, team: null, delta: 0, tiebreak: true };
      du.stage = 'tiebreakDone';
      du.seq++;
      return;
    }
    if (p.action === 'draw') {
      if (!['tie', 'tiebreak', 'tiebreakDone'].includes(du.stage)) return false;
      du.winner = du.tie.teams;
      du.stage = 'end';
      room.phase = 'end';
      du.cur = null;
      bump(du);
    }
  });

  host('host:duelRestart', (room, p, ack) => {
    const du = room.du;
    if (room.phase !== 'end') return ack?.({ error: 'Erst am Spielende.' }), false;
    for (const t of du.teams) Object.assign(t, { score: 0, right: 0, wrong: 0, rot: 0 });
    Object.assign(du, { stats: new Map(), log: [], tie: null, winner: null, tiebreakWinner: null, usedCats: new Set(), undo: null });
    room.phase = 'duel';
    du.roundIdx = 0;
    buildBoard(room);
    du.turn = teamsWithPlayers(du)[0] ?? 0;
    du.stage = 'board';
    bump(du);
  });

  // --- Spieler ---
  socket.on('player:duelTeam', (payload, ack) => {
    const room = playerRoom();
    if (!room || room.mode !== 'duel') return ack?.({ error: 'Nicht möglich.' });
    const du = room.du;
    const n = room.claims.get(socket.data.pid);
    if (n == null) return ack?.({ error: 'Bitte zuerst deinen Namen eingeben.' });
    if (room.phase !== 'lobby') return ack?.({ error: 'Teams können nur in der Lobby gewechselt werden.' });
    if (du.teamMode !== 'teams') return ack?.({ error: 'In diesem Spiel spielt jeder für sich.' });
    const t = Number(payload?.team);
    if (!du.teams[t]) return ack?.({ error: 'Team gibt es nicht.' });
    du.teamOf.set(n, t);
    ack?.({ ok: true });
    broadcast(room);
  });
  socket.on('player:duelBuzz', (payload, ack) => {
    const room = playerRoom();
    if (!room || room.mode !== 'duel' || room.phase !== 'duel') return ack?.({ error: 'Nicht möglich.' });
    const n = room.claims.get(socket.data.pid);
    if (n == null) return ack?.({ error: 'Nicht möglich.' });
    const res = buzz(room, n);
    if (res.error) {
      const c = room.du.cur;
      if (c?.attempt === 'steal' && c.stealTeam != null) return ack?.({ error: `${room.du.teams[c.stealTeam].name} war schneller.`, late: true });
      return ack?.(res);
    }
    ack?.({ ok: true });
    broadcast(room);
  });
  socket.on('player:duelPick', (payload, ack) => {
    const room = playerRoom();
    if (!room || room.mode !== 'duel' || room.phase !== 'duel') return ack?.({ error: 'Nicht möglich.' });
    const du = room.du;
    const n = room.claims.get(socket.data.pid);
    if (n == null || du.teamOf.get(n) !== du.turn) return ack?.({ error: 'Ihr seid gerade nicht dran.' });
    if (du.stage !== 'board') return ack?.({ error: 'Es wurde schon ein Feld gewählt.' });
    if (!pickCell(room, Number(payload?.col), Number(payload?.row))) return ack?.({ error: 'Feld nicht verfügbar.' });
    du.cur.pickedBy = n;
    ack?.({ ok: true });
    broadcast(room);
  });
}

module.exports = { initDuel, duelState, duelHostInfo, duelPrivate, duelNext, registerDuel, onJoin, onRelease, parseCustom, _test: { buildBoard, answerKey, healImages } };
