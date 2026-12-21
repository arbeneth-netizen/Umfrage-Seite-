// Test: Bombenrunde – Reihenfolge, Weitergeben (auch gleichzeitig), Falsch + 3 s Gutschrift,
// geheimer Timer (nie im Zustand), Explosion, Ausscheiden, mehrere Geräte, Wiederverbinden, Ein-Gerät-Modus.
// Start: node test/bomb.js
const { spawn } = require('child_process');
const path = require('path');
const { io } = require('socket.io-client');

const PORT = 4300 + Math.floor(Math.random() * 90);
const URL = `http://localhost:${PORT}`;
const FUSE = 1500; // feste Zündzeit für den Test
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fails = 0;
const check = (ok, msg) => { console.log(`${ok ? 'OK  ' : 'FAIL'} ${msg}`); if (!ok) fails++; };
const call = (s, ev, data) => new Promise((res) => s.timeout(8000).emit(ev, data, (err, r) => res(err ? { error: 'timeout' } : r)));
const client = (auth) => io(URL, { transports: ['websocket'], forceNew: true, reconnection: true, reconnectionDelay: 100, auth: (cb) => cb(auth()) });

async function hostFor(bombCfg) {
  const host = client(() => ({}));
  const cr = await call(host, 'host:create', { mode: 'bomb', title: 'Test', bomb: bombCfg });
  const sess = { code: cr.code, token: cr.token };
  const h = { sock: host, sess, state: cr.state, raw: [], err: cr.error };
  host.on('state', (s) => { if (!h.state || s.rev >= h.state.rev) h.state = s; h.raw.push(JSON.stringify(s)); });
  const H = (ev, extra) => call(host, ev, { ...sess, ...extra });
  return { h, H, sess };
}
async function players(sess, n) {
  const ps = [];
  for (let i = 0; i < n; i++) {
    const p = { pid: `bo-${i}-${Math.random().toString(36).slice(2)}`, state: null, me: null, raw: [] };
    p.connect = () => {
      p.sock = client(() => ({ role: 'player', code: sess.code, pid: p.pid }));
      p.sock.onAny((ev, data) => p.raw.push(JSON.stringify(data)));
      p.sock.on('state', (s) => { if (!p.state || s.rev >= p.state.rev) p.state = s; });
      p.sock.on('private', (m) => (p.me = m));
    };
    p.connect();
    ps.push(p);
  }
  await Promise.all(ps.map((p) => call(p.sock, 'player:join', { code: sess.code, pid: p.pid })));
  for (let i = 0; i < n; i++) await call(ps[i].sock, 'player:name', { name: `P${i}` });
  return ps;
}

async function main() {
  const srv = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], { env: { ...process.env, PORT, BOMB_FIXED_MS: FUSE }, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => String(d).includes('läuft') && r()));
  try {
    // ================= Ein Gerät =================
    // Runden-Themen: eigene Eingaben haben Vorrang, leere Runden werden zufällig gefüllt
    {
      const P = await hostFor({ variant: 'local', names: ['A', 'B', 'C'], types: ['topic'], themes: ['tiere'], rounds: 3, plan: ['Automarken', '', 'K'] });
      const pb = () => P.h.state.bomb;
      await P.H('host:next', { from: 'lobby' }); await sleep(100);
      await P.H('host:bombNext', { stage: 'ready' }); await sleep(120);
      check(pb().task.title === 'Automarken' && /Runde 1/.test(pb().task.theme), `Runde 1 = eigenes Thema (${pb().task.title})`);
      await P.H('host:bombEnd'); 
      const P2 = await hostFor({ variant: 'local', names: ['A', 'B'], types: ['topic'], themes: ['tiere'], rounds: 3, plan: ['', 'Fußballspieler'] });
      await P2.H('host:next', { from: 'lobby' }); await sleep(100);
      await P2.H('host:bombNext', { stage: 'ready' }); await sleep(120);
      check(!/Runde/.test(P2.h.state.bomb.task.theme) && /Tier/.test(P2.h.state.bomb.task.theme), `Leere Runde 1 wird zufällig gefüllt (${P2.h.state.bomb.task.title})`);
      const t = require('../bomb-mode.js')._test.plannedTask({ round: 3 }, 'K');
      check(t.kind === 'letter' && t.big === 'K', 'Einzelner Buchstabe wird Buchstaben-Runde');
      await P2.H('host:bombEnd');
    }
    const bad = await hostFor({ variant: 'local', names: ['Arben'] });
    check(/mindestens 2/i.test(bad.h.err || ''), 'Ein Gerät: mindestens 2 Spieler nötig');
    const L = await hostFor({ variant: 'local', names: ['Arben', 'Leon', 'Mia', 'Tom'], types: ['topic'], themes: ['fussball'], rounds: 2 });
    const b = () => L.h.state.bomb;
    check(L.h.state.options.join() === 'Arben,Leon,Mia,Tom' && !L.h.state.selfNamed, 'Ein Gerät: Namen vom Moderator, keine Selbstanmeldung');
    check((await L.H('host:next', { from: 'lobby' })).ok, 'Spiel gestartet');
    await sleep(120);
    check(L.h.state.phase === 'bomb' && b().stage === 'ready' && b().task === null, 'Bereit-Ansicht, Aufgabe noch geheim');
    check((await L.H('host:bombNext', { stage: 'ready' })).ok, 'Runde 1 gezündet');
    check(!(await L.H('host:bombNext', { stage: 'ready' })).ok, 'Doppelklick startet keine zweite Runde');
    await sleep(120);
    check(b().stage === 'live' && b().task && /Nenne/.test(b().task.title) && b().task.theme === 'Fußball', `Aufgabe aus Fußball: ${b().task?.title}`);
    const raw = JSON.stringify(L.h.state);
    check(!/explode|startAt|duration|heatAt/i.test(raw), 'Kein Zeitpunkt im öffentlichen Zustand');
    const order = b().seats.map((x) => x.n);
    const first = b().holder;
    const t0 = b().turn;
    const both = await Promise.all([L.H('host:bombPass', { turn: t0 }), L.H('host:bombPass', { turn: t0 })]);
    check(both.filter((x) => x.ok).length === 1, 'Doppeltes „Weiter“ zählt nur einmal');
    await sleep(110);
    check(b().holder === order[(order.indexOf(first) + 1) % 4], 'Bombe wandert im Uhrzeigersinn zum Nächsten');
    // Falsch: Bombe zurück, Zeit +3 s
    const passedTo = b().holder;
    check((await L.H('host:bombWrong', { turn: b().turn })).ok, 'Moderator markiert Antwort als falsch');
    await sleep(110);
    check(b().holder === first && b().passes === 0, 'Übergabe zurückgenommen – Bombe wieder beim Antwortenden');
    check(passedTo !== first, 'Vorher war sie schon weiter');
    // Mit +3 s: Explosion erst nach ~4,5 s statt 1,5 s
    await sleep(FUSE + 300);
    check(b().stage === 'live', 'Nach Falsch: Bombe lebt länger (Gutschrift 3 s)');
    await sleep(3200);
    check(b().stage === 'boom' && b().loser === first, 'BOOM – wer sie hält, verliert');
    check(b().seats.find((x) => x.n === first).losses === 1, 'Niederlage gezählt');
    const late = await L.H('host:bombPass', { turn: b().turn });
    check(!late.ok, 'Nach der Explosion kein Weitergeben mehr');
    // Runde 2: startet beim Nächsten nach dem Verlierer
    check((await L.H('host:bombNext', { stage: 'boom' })).ok, 'Nächste Runde');
    await sleep(120);
    check(b().round === 2 && b().holder === order[(order.indexOf(first) + 1) % 4], 'Runde 2 beginnt beim Spieler nach dem Verlierer');
    // Weitergeben genau während der Explosion: genau ein Ergebnis
    await sleep(FUSE - 60);
    const r = await L.H('host:bombPass', { turn: b().turn });
    await sleep(250);
    const st = b();
    check(st.stage === 'boom' && st.loser === st.holder, `Explosion während Übergabe: eindeutiger Verlierer (${r.ok ? 'Übergabe kam noch durch' : 'zu spät'})`);
    check(st.final, 'Nach 2 Runden: Spielende');
    check((await L.H('host:bombNext', { stage: 'boom' })).ok && (await sleep(110), L.h.state.phase === 'end'), 'Ergebnis-Ansicht');

    // ================= Mehrere Geräte + Ausscheiden =================
    const M = await hostFor({ variant: 'multi', types: ['chain'], elim: true });
    const ps = await players(M.sess, 3);
    await sleep(150);
    const mb = () => M.h.state.bomb;
    check(M.h.state.selfNamed && mb().seats.length === 3, 'Mehrere Geräte: 3 Spieler am Tisch');
    check((await M.H('host:bombOrder', { order: [2, 0, 1] })).ok && (await sleep(110), mb().seats.map((x) => x.n).join() === '2,0,1'), 'Moderator legt die Reihenfolge fest');
    await M.H('host:next', { from: 'lobby' }); await sleep(110);
    await M.H('host:bombNext', { stage: 'ready' }); await sleep(150);
    const holderOf = () => ps.find((p) => p.state && p.me && p.state.options[mb().holder] === `P${ps.indexOf(p)}`);
    const hp = holderOf();
    check(ps.filter((p) => p.me?.bombCanPass).length === 1 && hp?.me.bombCanPass, 'Genau ein Handy hat die Bombe');
    const other = ps.find((p) => p !== hp);
    check(!(await call(other.sock, 'player:bombPass', { turn: mb().turn })).ok, 'Andere können nicht weitergeben');
    check(mb().task.kind === 'chain', 'Buchstaben-Kette als Aufgabe');
    check((await call(hp.sock, 'player:bombPass', { turn: mb().turn, word: 'Bulgarien' })).ok, 'Halter gibt mit Wort weiter');
    await sleep(120);
    check(mb().chainLetter === 'N' && mb().chain.at(-1) === 'Bulgarien', 'Kette: nächster Buchstabe N');
    const hp2 = holderOf();
    check(hp2 && hp2 !== hp && hp2.me.bombCanPass && !hp.me.bombCanPass, 'Nächstes Handy ist dran, das alte nicht mehr');
    // Wiederverbinden: Halter trennt sich kurz – Runde läuft weiter, Bombe bleibt bei ihm
    const keep = mb().holder;
    hp2.sock.disconnect(); await sleep(200); hp2.connect(); await sleep(400);
    check(mb().stage === 'live' && mb().holder === keep && hp2.me?.bombCanPass, 'Nach Wiederverbinden: Runde läuft, Bombe noch da');
    await sleep(FUSE + 300);
    check(mb().stage === 'boom' && mb().seats.find((x) => x.n === mb().loser).out, 'Ausscheiden: Verlierer ist raus');
    await M.H('host:bombNext', { stage: 'boom' }); await sleep(120);
    check(mb().holder !== mb().loser && !mb().seats.find((x) => x.n === mb().holder).out, 'Ausgeschiedene bekommen die Bombe nicht');
    await sleep(FUSE + 300);
    check(mb().final && mb().winner != null && !mb().seats.find((x) => x.n === mb().winner).out, 'Letzter Übriger gewinnt');
    check(!ps.some((p) => p.raw.some((x) => /explodeAt|heatAt|startAt/.test(x))), 'Kein Handy kennt den Explosionszeitpunkt');
    check((await M.H('host:bombRestart', {})).ok && (await sleep(110), M.h.state.phase === 'bomb' && mb().seats.every((x) => !x.out && !x.losses)), 'Revanche setzt alles zurück');

    // ================= Eigene Aufgaben =================
    const C = await hostFor({ variant: 'local', names: ['A', 'B'], types: [], custom: '# Unsere Clique\nNenne einen Spitznamen aus unserer Gruppe\n-ung\nK\nKette: Automarken', useCustom: true });
    await C.H('host:next', { from: 'lobby' });
    const seen = new Set();
    for (let i = 0; i < 4; i++) {
      await C.H('host:bombNext', { stage: C.h.state.bomb.stage }); await sleep(110);
      seen.add(C.h.state.bomb.task.title);
      await C.H('host:bombEnd', {}); await C.H('host:bombRestart', {}); await sleep(60);
    }
    check(seen.size === 4 && [...seen].some((t) => /Spitznamen/.test(t)) && [...seen].some((t) => t === 'Automarken'), `Nur eigene Aufgaben, keine doppelt (${[...seen].join(' / ')})`);
  } finally {
    srv.kill();
  }
  console.log(fails ? `\n${fails} Test(s) fehlgeschlagen` : '\nBombenrunde: alle Tests bestanden');
  process.exit(fails ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
