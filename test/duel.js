// Test: Quiz-Duell – Teams, Lobby, Zugreihenfolge, Wertung, Strafen, Steal, Rückgängig,
// Runden mit eigenen Punktwerten, Nachzügler, Wiederverbinden, Gleichstand + Stechfrage,
// und vor allem: Die Lösung erreicht kein Handy, bevor gewertet wurde.
// Start: node test/duel.js
const { spawn } = require('child_process');
const path = require('path');
const { io } = require('socket.io-client');

const PORT = 4100 + Math.floor(Math.random() * 90);
const URL = `http://localhost:${PORT}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fails = 0;
const check = (ok, msg) => { console.log(`${ok ? 'OK  ' : 'FAIL'} ${msg}`); if (!ok) fails++; };
const call = (s, ev, data) => new Promise((res) => s.timeout(8000).emit(ev, data, (err, r) => res(err ? { error: 'timeout' } : r)));
const client = (auth) => io(URL, { transports: ['websocket'], forceNew: true, reconnection: true, reconnectionDelay: 100, auth: (cb) => cb(auth()) });

async function setup(duelCfg, n) {
  const host = client(() => ({}));
  const cr = await call(host, 'host:create', { mode: 'duel', title: 'Test', duel: duelCfg });
  const sess = { code: cr.code, token: cr.token };
  const h = { sock: host, sess, state: cr.state, info: cr.info, raw: [] };
  host.on('state', (s) => { if (!h.state || s.rev >= h.state.rev) h.state = s; });
  host.on('hostinfo', (x) => (h.info = x));
  const ps = [];
  for (let i = 0; i < n; i++) {
    const p = { pid: `du-${i}-${Math.random().toString(36).slice(2)}`, state: null, me: null, raw: [] };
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
  const nm = await Promise.all(ps.map((p, i) => call(p.sock, 'player:name', { name: `Spieler${i}` })));
  check(nm.every((x) => x.ok), `${n} Spieler beigetreten`);
  const H = (ev, extra) => call(host, ev, { ...sess, ...extra });
  return { h, ps, H, sess };
}

async function main() {
  const srv = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], { env: { ...process.env, PORT }, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => String(d).includes('läuft') && r()));
  try {
    // ================= Teams, 3 Teams ungleich groß =================
    const { h, ps, H, sess } = await setup({
      teamMode: 'teams', teamCount: 3, answerMode: 'team', penalty: { kind: 'half' }, afterWrong: 'close',
      catMode: 'manual', rounds: [{ values: [100, 200, 300, 400, 500], cats: ['fussball', 'geo', 'tiere', 'musik', 'laender'] }, { values: [200, 400, 600, 800, 1000] }],
      custom: '# Unsere Clique\n1 | Wie heißt unser Hund? | Bello\n3 | Wo war der letzte Urlaub? | Mallorca | 2024',
    }, 7);
    await sleep(150);
    check(h.state.duel.teams.length === 3 && h.state.duel.teams.map((t) => t.name).join() === 'Team Blau,Team Rot,Team Grün', 'Standard-Teamnamen Blau/Rot/Grün');
    check(h.state.duel.unassigned.length === 7, 'Alle 7 noch ohne Team');
    // Teamwahl auf dem Handy: 3 / 3 / 1
    const pick = [0, 0, 0, 1, 1, 1, 2];
    const tr = await Promise.all(ps.map((p, i) => call(p.sock, 'player:duelTeam', { team: pick[i] })));
    check(tr.every((x) => x.ok), 'Spieler wählen ihr Team');
    await call(ps[2].sock, 'player:duelTeam', { team: 1 }); // Wechsel vor dem Start
    await sleep(120);
    check(h.state.duel.teams.map((t) => t.members.length).join() === '2,4,1', `Teamgrößen 2/4/1 nach Wechsel (${h.state.duel.teams.map((t) => t.members.length)})`);
    check((await H('host:duelRename', { team: 2, name: 'Die Füchse' })).ok && (await sleep(110), h.state.duel.teams[2].name === 'Die Füchse'), 'Moderator benennt Team um');
    check((await H('host:duelAssign', { name: 2, team: 2 })).ok && (await sleep(110), h.state.duel.teams[2].members.length === 2), 'Moderator verschiebt Spieler');
    // TV-Bildschirm: nur öffentlicher Zustand, zählt nicht als Spieler
    const tv = { raw: [], state: null };
    tv.sock = client(() => ({ role: 'tv', code: sess.code }));
    tv.sock.onAny((ev, data) => tv.raw.push(ev + ' ' + JSON.stringify(data)));
    tv.sock.on('state', (s) => { if (!tv.state || s.rev >= tv.state.rev) tv.state = s; });
    const tvj = await call(tv.sock, 'tv:join', { code: sess.code });
    check(!!tvj.state && tvj.state.phase === 'lobby', 'TV-Ansicht verbunden');
    check((await call(tv.sock, 'tv:join', { code: 'XXXXX' })).error, 'TV: falscher Code wird abgelehnt');
    const playersBefore = h.state.players;
    check((await H('host:next', { from: 'lobby' })).ok, 'Spiel gestartet');
    await sleep(150);
    const d = () => h.state.duel;
    check(h.state.phase === 'duel' && d().stage === 'board' && d().board.length === 5 && d().board.every((c) => c.cells.length === 5), 'Board 5×5');
    check(d().board.map((c) => c.name).slice(0, 5).join() === 'Fußball,Geografie,Tiere,Musik,Länderumrisse', 'Manuell gewählte Kategorien in Runde 1');
    check(d().board[0].cells.map((c) => c.lvl).join() === '1,2,3,4,5', 'Schwierigkeit steigt mit dem Wert (1–5)');
    check(d().turn === 0, 'Team Blau beginnt');
    // Nur das aktive Team darf wählen – gleichzeitig: genau einer gewinnt
    const blue = ps.filter((p) => p.me?.duelTeam === 0);
    const red = ps.filter((p) => p.me?.duelTeam === 1);
    check(blue.every((p) => p.me.duelCanPick) && red.every((p) => !p.me.duelCanPick), 'Nur Team Blau darf wählen (private Daten)');
    const wrongTeam = await call(red[0].sock, 'player:duelPick', { col: 0, row: 0 });
    check(/nicht dran/.test(wrongTeam.error || ''), 'Anderes Team kann nicht wählen');
    const both = await Promise.all(blue.map((p, i) => call(p.sock, 'player:duelPick', { col: i, row: 0 })));
    check(both.filter((x) => x.ok).length === 1, `Gleichzeitig gewählt → genau ein Feld (${both.filter((x) => x.ok).length})`);
    await sleep(100);
    check(d().stage === 'picked', 'Feld gewählt, wartet auf Moderator');
    check(!JSON.stringify(h.state).includes('"answer":"') || d().cur.answer === null, 'Gewählt: keine Lösung im Spielstand');
    const seqOpen = d().seq;
    await H('host:duelOpen', { seq: seqOpen });
    await H('host:duelOpen', { seq: seqOpen }); // Doppelklick
    await sleep(120);
    check(d().stage === 'question' && d().cur.question?.q, 'Frage für alle sichtbar');
    const answer = h.info.duel.answer;
    check(!!answer, `Moderator sieht die Lösung („${answer}“)`);
    check(ps.every((p) => !p.raw.some((r) => r.includes(JSON.stringify(answer)) && answer.length > 3)), 'Kein Handy hat die Lösung erhalten');
    check(d().cur.answer === null, 'Öffentlicher Stand ohne Lösung');
    check(tv.state.duel.stage === 'question' && tv.state.duel.cur.question?.q, 'TV zeigt die Frage');
    check(!tv.raw.some((r) => r.includes(JSON.stringify(answer))), 'TV hat die Lösung nie erhalten');
    check(!tv.raw.some((r) => r.startsWith('hostinfo') || r.startsWith('private')), 'TV bekommt keine Host- oder Privatdaten');
    check(h.state.players === playersBefore, 'TV zählt nicht als Spieler');
    check(!!(await call(tv.sock, 'host:duelJudge', { right: true, seq: d().seq })).error, 'TV kann nicht werten');
    // RICHTIG doppelt → nur einmal Punkte
    const sq = d().seq;
    const j = await Promise.all([H('host:duelJudge', { right: true, seq: sq }), H('host:duelJudge', { right: true, seq: sq })]);
    check(j.filter((x) => x.ok).length === 1, 'Doppelte Wertung wird abgefangen');
    await sleep(100);
    const v0 = d().cur.value;
    check(d().stage === 'reveal' && d().teams[0].score === v0 && d().cur.answer === answer, `Richtig: +${v0}, Lösung jetzt für alle`);
    check(ps.every((p) => p.state.duel.cur.answer === answer), 'Alle Geräte sehen Auflösung synchron');
    check(tv.state.duel.cur.answer === answer, 'TV zeigt die Lösung erst nach der Wertung');
    tv.sock.close();
    await H('host:next', { from: 'duel' });
    await sleep(100);
    check(d().stage === 'board' && d().turn === 1, 'Danach ist Team Rot dran');
    check(d().board.flatMap((c) => c.cells).filter((x) => x.state === 'done').length === 1, 'Feld als gespielt markiert');
    // Gespieltes Feld nicht nochmal wählbar
    const played = d().board.findIndex((c) => c.cells[0].state === 'done');
    check(!!(await H('host:duelPick', { col: played, row: 0 })).error, 'Gespieltes Feld kann nicht erneut gewählt werden');

    // FALSCH mit halber Strafe auf 300
    await H('host:duelPick', { col: 1, row: 2 });
    await sleep(110);
    await H('host:duelOpen', { seq: d().seq });
    await sleep(110);
    await H('host:duelJudge', { right: false, seq: d().seq });
    await sleep(110);
    check(d().teams[1].score === -150 && d().teams[1].wrong === 1, `Falsch bei 300: −150 (halber Wert) → ${d().teams[1].score}`);
    // Rückgängig
    check((await H('host:duelUndo', {})).ok, 'Wertung rückgängig');
    await sleep(110);
    check(d().stage === 'question' && d().teams[1].score === 0 && d().teams[1].wrong === 0, 'Nach Rückgängig: Punkte zurück, Frage wieder offen');
    await H('host:duelJudge', { right: true, seq: d().seq });
    await sleep(110);
    check(d().teams[1].score === 300, 'Neu gewertet: +300');
    await H('host:next', { from: 'duel' });
    await sleep(110);
    // Moderator schaltet manuell weiter
    check(d().turn === 2, 'Team 3 dran');
    await H('host:duelSkip', {});
    await sleep(110);
    check(d().turn === 0, 'Manuell weitergeschaltet → Team Blau');

    // Nachzügler im laufenden Spiel → kleinstes Team
    const late = { pid: 'late-' + Math.random(), state: null, me: null, raw: [] };
    late.sock = client(() => ({ role: 'player', code: h.sess.code, pid: late.pid }));
    late.sock.on('state', (s) => (late.state = s));
    late.sock.on('private', (m) => (late.me = m));
    await call(late.sock, 'player:join', { code: h.sess.code, pid: late.pid });
    await call(late.sock, 'player:name', { name: 'Spät' });
    await sleep(120);
    const sizes = d().teams.map((t) => t.members.length);
    check(late.me?.duelTeam != null && sizes.reduce((a, b) => a + b) === 8, `Nachzügler einem Team zugeordnet (Team ${late.me?.duelTeam}, Größen ${sizes})`);

    // Trennung beendet nichts
    ps[0].sock.disconnect();
    await sleep(300);
    check(h.state.phase === 'duel' && d().stage === 'board', 'Spieler getrennt – Runde läuft weiter');
    ps[0].connect();
    await call(ps[0].sock, 'player:join', { code: h.sess.code, pid: ps[0].pid });
    await sleep(150);
    check(ps[0].me?.duelTeam === 0, 'Wiederverbunden: gleiches Team');

    // Runde zu Ende spielen (abwechselnd richtig/falsch) → Rundenende
    let k = 0;
    while (d().stage === 'board') {
      const col = d().board.findIndex((c) => c.cells.some((x) => x.state === 'open'));
      const row = d().board[col].cells.findIndex((x) => x.state === 'open');
      await H('host:duelPick', { col, row });
      await sleep(110);
      await H('host:duelOpen', { seq: d().seq });
      await sleep(110);
      await H('host:duelJudge', { right: k++ % 2 === 0, seq: d().seq });
      await sleep(110);
      await H('host:next', { from: 'duel' });
      await sleep(110);
    }
    check(d().stage === 'roundEnd', 'Alle 25 Felder gespielt → Rundenende');
    const used1 = new Set();
    await H('host:next', { from: 'duel' });
    await sleep(120);
    check(d().round === 2 && d().board[0].cells.map((c) => c.v).join() === '200,400,600,800,1000', 'Runde 2 mit eigenen Werten 200–1000');
    check(d().board.some((c) => c.name === 'Unsere Clique'), 'Eigene Kategorie wird in Runde 2 eingesetzt');
    check(!d().board.some((c) => ['Fußball', 'Geografie', 'Tiere', 'Musik', 'Länderumrisse'].includes(c.name)), 'Runde 2: neue Kategorien');
    check((await H('host:duelEndRound', {})).ok, 'Moderator beendet Runde vorzeitig');
    await sleep(110);
    await H('host:next', { from: 'duel' });
    await sleep(120);
    check(h.state.phase === 'end' || d().stage === 'tie', `Nach letzter Runde: Ende/Gleichstand (${d().stage})`);
    check(Array.isArray(d().winner) || d().tie, 'Gewinner ermittelt');
    used1.clear();
    for (const p of [...ps, late]) p.sock.close();
    h.sock.close();

    // ================= Einzel 1v1, Steal + Gleichstand =================
    const s2 = await setup({ teamMode: 'solo', penalty: { kind: 'custom', amount: 50 }, afterWrong: 'steal', rounds: [{ values: [100, 200, 300, 400, 500] }] }, 2);
    await s2.H('host:next', { from: 'lobby' });
    await sleep(120);
    const d2 = () => s2.h.state.duel;
    check(d2().teams.length === 2 && d2().teams[0].name === 'Spieler0', 'Einzelmodus: jeder Spieler eigenes Konto');
    check(d2().board.map((c) => c.name).length === 5 && new Set(d2().board.map((c) => c.name)).size === 5, 'Zufällige Kategorien, keine doppelt');
    await s2.H('host:duelPick', { col: 0, row: 0 });
    await sleep(110);
    await s2.H('host:duelOpen', { seq: d2().seq });
    await sleep(110);
    check(/nicht frei/.test((await call(s2.ps[1].sock, 'player:duelBuzz', {})).error || '') && !s2.ps[1].me.duelCanBuzz, 'Kein Buzzer während der normalen Antwort');
    const fx0 = d2().fx?.n || 0;
    await s2.H('host:duelJudge', { right: false, seq: d2().seq });
    await sleep(110);
    check(d2().teams[0].score === -50 && d2().stage === 'steal', 'Falsch: −50 (eigener Wert), Buzzer sofort frei');
    check(d2().fx.kind === 'wrong' && d2().fx.team === 0 && d2().fx.n === fx0 + 1, 'Ereignis „Falsch“ genau einmal');
    check(s2.ps[1].me.duelCanBuzz && !s2.ps[0].me.duelCanBuzz, 'Nur der Gegner hat den Buzzer');
    check(!(await call(s2.ps[0].sock, 'player:duelBuzz', {})).ok, 'Ursprüngliches Team kann nicht buzzern');
    check((await call(s2.ps[1].sock, 'player:duelBuzz', {})).ok, 'Gegner buzzert');
    await sleep(110);
    check(d2().stage === 'question' && d2().cur.stealTeam === 1 && d2().cur.attempt === 'steal', 'Gegner stiehlt die Frage');
    check(d2().fx.kind === 'steal' && d2().fx.team === 1 && d2().fx.n === fx0 + 2, 'Ereignis „Geklaut“ genau einmal');
    check(/schneller/.test((await call(s2.ps[1].sock, 'player:duelBuzz', {})).error || ''), 'Zweites Buzzern wird abgewiesen');
    await sleep(110);
    check(d2().fx.n === fx0 + 2 && d2().cur.stealTeam === 1, 'Kein zweites Ereignis, Gewinner bleibt');
    check(d2().cur.answer === null, 'Beim Steal noch keine Lösung sichtbar');
    await s2.H('host:duelJudge', { right: true, seq: d2().seq });
    await sleep(110);
    check(d2().teams[1].score === 100 && d2().stage === 'reveal', 'Steal richtig: +100 für den Gegner');
    await s2.H('host:next', { from: 'duel' });
    await sleep(110);
    check(d2().turn === 1, 'Zug geht normal weiter');
    // Spieler 0 gleicht auf +100 aus: Feld 200 richtig, danach 50 Strafe ... einfacher: Korrektur
    await s2.H('host:duelAdjust', { team: 0, delta: 150 });
    await sleep(110);
    check(d2().teams[0].score === 100, 'Manuelle Korrektur');
    await s2.H('host:duelEndRound', {});
    await sleep(110);
    await s2.H('host:next', { from: 'duel' });
    await sleep(110);
    check(d2().stage === 'tie' && d2().tie.teams.length === 2, 'Gleichstand erkannt');
    await s2.H('host:duelTiebreak', { action: 'start' });
    await sleep(110);
    check(d2().stage === 'tiebreak' && d2().cur.question?.q && d2().cur.answer === null, 'Stechfrage läuft (ohne Lösung)');
    await s2.H('host:duelTiebreak', { action: 'win', team: 1 });
    await sleep(110);
    check(d2().stage === 'tiebreakDone' && d2().cur.answer, 'Stechfrage aufgelöst');
    await s2.H('host:next', { from: 'duel' });
    await sleep(110);
    check(s2.h.state.phase === 'end' && d2().winner.join() === '1', 'Gewinner per Stechfrage');
    check((await s2.H('host:duelRestart', {})).ok && (await sleep(110), d2().stage === 'board' && d2().teams.every((t) => t.score === 0)), 'Revanche mit gleichen Spielern');
    for (const p of s2.ps) p.sock.close();
    s2.h.sock.close();

    // ================= Steal-Buzzer & Minuspunkte =================
    const mk = async (cfg, teams, per) => {
      const S = await setup({ teamMode: 'teams', teamCount: teams, answerMode: 'team', rounds: [{ values: [100, 200, 300, 400, 500] }], ...cfg }, teams * per);
      await Promise.all(S.ps.map((p, i) => call(p.sock, 'player:duelTeam', { team: i % teams })));
      await S.H('host:next', { from: 'lobby' });
      await sleep(130);
      S.d = () => S.h.state.duel;
      S.team = (t) => S.ps.filter((p) => p.me?.duelTeam === t);
      S.cells = [];
      for (let c = 0; c < 5; c++) for (let r = 0; r < 5; r++) S.cells.push([c, r]);
      S.ask = async () => { // nächstes freies Feld wählen und öffnen
        const [col, row] = S.cells.shift();
        await S.H('host:duelPick', { col, row }); await sleep(110);
        await S.H('host:duelOpen', { seq: S.d().seq }); await sleep(110);
        return S.d().cur.value;
      };
      S.judge = async (right) => { await S.H('host:duelJudge', { right, seq: S.d().seq }); await sleep(120); };
      S.steal = async (action) => { const r = await S.H('host:duelSteal', { action, seq: S.d().seq }); await sleep(120); return r; };
      S.next = async () => { await S.H('host:next', { from: 'duel' }); await sleep(120); };
      S.scores = () => S.d().teams.map((t) => t.score);
      S.close = () => { for (const p of S.ps) p.sock.close(); S.h.sock.close(); };
      return S;
    };

    // A) Steal aus: falsch → Feld zu, keine Minuspunkte
    let S = await mk({ afterWrong: 'close', penWrong: { on: false }, penSteal: { on: true, kind: 'fixed', amount: 100 } }, 2, 2);
    await S.ask(); await S.judge(false);
    check(S.d().stage === 'reveal' && S.d().cur.answer && S.scores().join() === '0,0', 'Ohne Steal: falsch → Auflösung, 0 Punkte');
    S.close();

    // B) 4 Teams, nur Steal-Fehler bestrafen (100), kein erneutes Stehlen
    S = await mk({ afterWrong: 'steal', stealAgain: false, penWrong: { on: false }, penSteal: { on: true, kind: 'fixed', amount: 100 } }, 4, 2);
    let v = await S.ask();
    const origin = S.d().cur.team;
    await S.judge(false);
    check(S.d().stage === 'steal' && S.scores().every((x) => x === 0), 'Normale falsche Antwort: 0 Punkte (nur Steal-Fehler bestraft)');
    const ans = S.h.info.answer;
    await S.steal('start');
    check(S.d().stage === 'steal' && S.team(origin).every((p) => !p.me.duelCanBuzz), 'Steal-Buzzer offen, ursprüngliches Team gesperrt');
    check(!(await call(S.team(origin)[0].sock, 'player:duelBuzz', {})).ok, 'Ursprüngliches Team buzzert vergeblich');
    const others = S.ps.filter((p) => p.me.duelTeam !== origin);
    const br = await Promise.all(others.map((p) => call(p.sock, 'player:duelBuzz', {})));
    check(br.filter((x) => x.ok).length === 1, `6 Spieler buzzern gleichzeitig → genau ein Gewinner (${br.filter((x) => x.ok).length})`);
    check(br.filter((x) => !x.ok).every((x) => /schneller/.test(x.error)), 'Die anderen erfahren, wer schneller war');
    await sleep(120);
    const winnerP = others[br.findIndex((x) => x.ok)];
    const thief = S.d().cur.stealTeam;
    check(thief === winnerP.me.duelTeam && S.d().cur.buzzedBy != null, 'Moderator sieht sofort das buzzernde Team');
    check(S.ps.every((p) => !p.me.duelCanBuzz), 'Nach dem Gewinner sind alle Buzzer gesperrt');
    check(!S.ps.some((p) => p.raw.some((r) => r.includes(`"answer":${JSON.stringify(ans)}`))), 'Lösung während der Steal-Phase auf keinem Handy');
    await S.judge(false);
    check(S.scores()[thief] === -100 && S.d().stage === 'reveal' && S.d().cur.answer, 'Steal falsch: −100, kein erneutes Stehlen, Auflösung');
    await S.next();
    // Steal richtig
    v = await S.ask(); await S.judge(false); await S.steal('start');
    const o2 = S.d().cur.team;
    const pThief = S.ps.find((p) => p.me.duelTeam !== o2);
    const before = S.scores()[pThief.me.duelTeam];
    await call(pThief.sock, 'player:duelBuzz', {}); await sleep(120);
    await S.judge(true);
    check(S.scores()[pThief.me.duelTeam] === before + v && S.d().cur.result.steal && S.d().cur.result.delta === v, `Steal richtig: +${v} für das stehlende Team`);
    await S.next();
    // Niemand buzzert
    await S.ask(); await S.judge(false); const sc = S.scores().join(); await S.steal('start');
    check((await S.steal('end')).ok && S.d().stage === 'reveal' && S.d().cur.answer && S.scores().join() === sc, 'Niemand buzzert: Moderator beendet, keine Punktänderung');
    check(S.d().fx?.kind === 'none', 'Ereignis „Keine Antwort“');
    check(S.d().board.flatMap((c) => c.cells).filter((x) => x.state === 'done').length === 3, 'Gestohlene/verfallene Felder sind gespielt');
    S.close();

    // C) Nur normale Fehler bestrafen (halber Wert), erneutes Stehlen erlaubt
    S = await mk({ afterWrong: 'steal', stealAgain: true, penWrong: { on: true, kind: 'half' }, penSteal: { on: false } }, 3, 1);
    v = await S.ask(); const o3 = S.d().cur.team; await S.judge(false);
    check(S.scores()[o3] === -v / 2, `Normaler Fehler: −${v / 2} (halber Wert)`);
    await S.steal('start');
    const t1 = S.ps.find((p) => p.me.duelTeam !== o3);
    await call(t1.sock, 'player:duelBuzz', {}); await sleep(120);
    await S.judge(false);
    check(S.scores()[t1.me.duelTeam] === 0 && S.d().stage === 'steal', 'Steal-Fehler ohne Abzug, zweite Steal-Runde möglich');
    await S.steal('start');
    check(!(await call(t1.sock, 'player:duelBuzz', {})).ok, 'Wer schon gestohlen hat, darf nicht nochmal');
    const t2 = S.ps.find((p) => p.me.duelTeam !== o3 && p !== t1);
    check((await call(t2.sock, 'player:duelBuzz', {})).ok, 'Letztes Team buzzert');
    await sleep(120); await S.judge(false);
    check(S.d().stage === 'reveal', 'Keine Teams mehr übrig → Auflösung');
    // Rückgängig in der Steal-Phase
    await S.next(); await S.ask(); await S.judge(false);
    await S.H('host:duelUndo', {}); await sleep(120);
    check(S.d().stage === 'question' && S.d().cur.attempt === 'first' && S.scores().join() === `${-v / 2},0,0`, 'Rückgängig aus der Steal-Phase');
    S.close();

    // D) Beide bestrafen, unterschiedliche Höhen (normal 200, Steal voller Wert)
    S = await mk({ afterWrong: 'steal', penWrong: { on: true, kind: 'fixed', amount: 200 }, penSteal: { on: true, kind: 'full' } }, 2, 2);
    v = await S.ask(); const o4 = S.d().cur.team; await S.judge(false); await S.steal('start');
    const t4 = S.ps.find((p) => p.me.duelTeam !== o4);
    await call(t4.sock, 'player:duelBuzz', {}); await sleep(120); await S.judge(false);
    check(S.scores()[o4] === -200 && S.scores()[t4.me.duelTeam] === -v, `Beide bestraft: normal −200, Steal −${v}`);
    S.close();

    // ================= Einzelantwort mit Rotation =================
    const s3 = await setup({ teamMode: 'teams', teamCount: 2, answerMode: 'single', singlePick: 'rotate', rounds: [{ values: [100, 200, 300, 400, 500] }] }, 4);
    await Promise.all(s3.ps.map((p, i) => call(p.sock, 'player:duelTeam', { team: i % 2 })));
    await s3.H('host:next', { from: 'lobby' });
    await sleep(100);
    const d3 = () => s3.h.state.duel;
    const answerers = [];
    for (let i = 0; i < 4; i++) {
      const col = i % 5;
      await s3.H('host:duelPick', { col, row: Math.floor(i / 5) });
      await sleep(110);
      await s3.H('host:duelOpen', { seq: d3().seq });
      await sleep(110);
      answerers.push(d3().cur.answerer);
      await s3.H('host:duelJudge', { right: true, seq: d3().seq });
      await sleep(110);
      await s3.H('host:next', { from: 'duel' });
      await sleep(110);
    }
    check(new Set(answerers).size === 4, `Antwortende rotieren im Team (${answerers})`);
    check(Object.values(d3().stats).every((x) => x.right === 1), 'Einzelstatistik pro Spieler');
    for (const p of s3.ps) p.sock.close();
    s3.h.sock.close();
  } catch (e) {
    console.error(e);
    fails++;
  } finally {
    srv.kill();
  }
  console.log(fails ? `\n${fails} Test(s) fehlgeschlagen` : '\nQuiz-Duell: alle Tests bestanden');
  process.exit(fails ? 1 : 0);
}
main();
