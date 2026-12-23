// Test: „Wer ist der Spieler?“ MIT Moderator + automatische Wiedergabe der Stationen.
// Prüft: eigene Sekundenzahl, Stationen kommen von allein, genau ein Timer (kein Doppel-Aufdecken),
// Pause/Weiter, manuelles Weiterschalten setzt die Zeit zurück, Buzzern pausiert, „Falsch“ läuft weiter,
// nach der letzten Station kein Auflösen ohne Moderator, neue Runde startet frisch.
// Start: node test/autoplay.js
const { spawn } = require('child_process');
const path = require('path');
const { io } = require('socket.io-client');

const PORT = 4100 + Math.floor(Math.random() * 90);
const URL = `http://localhost:${PORT}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fails = 0;
const check = (ok, msg) => { console.log(`${ok ? 'OK  ' : 'FAIL'} ${msg}`); if (!ok) fails++; };
const call = (s, ev, data) => new Promise((res) => s.timeout(8000).emit(ev, data, (err, r) => res(err ? { error: 'timeout' } : r)));
const client = (auth) => io(URL, { transports: ['websocket'], forceNew: true, auth: (cb) => cb(auth()) });
const st = (club, years, extra = {}) => ({ club, years, ...extra });
const careers = [
  { name: 'Julián Alvarez', pos: 'Stürmer', nation: 'Argentinien', stints: [st('River Plate', '2018–2022'), st('Manchester City', '2022', { signed: true }), st('River Plate', '2022', { loan: true }), st('Manchester City', '2022–2024'), st('Atlético Madrid', '2024–')] },
  { name: 'Test Zwei', pos: 'Tor', nation: 'X', stints: [st('A', '2010–2012'), st('B', '2012–2014'), st('C', '2014–')] },
];

async function main() {
  const srv = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], { env: { ...process.env, PORT }, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => String(d).includes('läuft') && r()));
  try {
    const host = client(() => ({}));
    const cr = await call(host, 'host:create', { mode: 'career', careers, autoPlay: true, autoSec: 3, scoring: 'one', rounds: 5 });
    const sess = { code: cr.code, token: cr.token };
    let hs = cr.state; let info = null; const log = [];
    host.on('state', (s) => { if (!hs || s.rev >= hs.rev) { hs = s; log.push({ t: Date.now(), n: s.unlocked?.length }); } });
    host.on('hostinfo', (x) => (info = x));
    check(hs.autoPlay === true && hs.autoSec === 3 && !hs.auto, 'Mit Moderator + automatisch, eigene Zeit 3 s');
    const ps = [];
    for (let i = 0; i < 3; i++) {
      const p = { pid: `ap-${i}-${Math.random().toString(36).slice(2)}` };
      p.sock = client(() => ({ role: 'player', code: sess.code, pid: p.pid }));
      await call(p.sock, 'player:join', { code: sess.code, pid: p.pid });
      await call(p.sock, 'player:name', { name: `P${i}` });
      ps.push(p);
    }
    // Reihenfolge der Karrieren ist zufällig – so lange neu ziehen, bis Alvarez dran ist (für den Kauf-/Leihe-Check)
    await call(host, 'host:next', { ...sess }); await sleep(150);
    for (let k = 0; k < 4 && info?.career?.current?.name !== 'Julián Alvarez'; k++) { await call(host, 'host:next', { ...sess }); await sleep(150); }
    const cur = info.career.current;
    check(cur.name === 'Julián Alvarez', `Aktueller Spieler: ${cur.name}`);
    check(cur.stints[1].signed === true && cur.stints[2].loan === true && cur.stints[1].club === 'Manchester City', 'Kauf (Verpflichtet) und Leihe kommen getrennt beim Moderator an');
    check(hs.unlocked.length === 1 && hs.tick?.running && Math.abs(hs.tick.total - 3000) < 5, 'Runde startet: 1. Station, Timer 3 s läuft');
    const t0 = Date.now(); log.length = 0;
    await sleep(3300);
    check(hs.unlocked.length === 2, `nach 3 s automatisch 2. Station (${hs.unlocked.length})`);
    check(hs.unlocked[1].signed === true && hs.unlocked[1].club === 'Manchester City', 'Öffentliche Station 2 = „Manchester City · Verpflichtet“');
    await sleep(3100);
    check(hs.unlocked.length === 3 && hs.unlocked[2].loan === true, 'nach weiteren 3 s Station 3 = Leihe River Plate');
    // genau ein Timer: in 6,4 s dürfen es genau 2 Schritte sein
    const steps = new Set(log.filter((x) => x.t - t0 < 6400).map((x) => x.n)); check([...steps].every((n) => n <= 3), `kein Doppel-Aufdecken (${[...steps].join(',')})`);
    // Pause
    await call(host, 'host:crPlay', { ...sess, on: false }); await sleep(100);
    check(hs.paused && !hs.tick.running, 'Pause: Timer steht');
    await sleep(3500);
    check(hs.unlocked.length === 3, 'während der Pause keine neue Station');
    await call(host, 'host:crPlay', { ...sess, on: true }); await sleep(100);
    check(!hs.paused && hs.tick.running, 'Weiter: Timer läuft wieder (Restzeit)');
    // Manuell weiter → frische Zeit
    await sleep(1500);
    await call(host, 'host:crSkip', { ...sess, seen: 3 }); await sleep(100);
    check(hs.unlocked.length === 4 && hs.tick.running && hs.tick.endsAt - hs.now > 2700, `Manuell weiter: Station 4, Zeit neu (${hs.tick.endsAt - hs.now} ms)`);
    // Doppelt-Tipp mit altem Stand wird ignoriert
    await call(host, 'host:crSkip', { ...sess, seen: 3 }); await sleep(100);
    check(hs.unlocked.length === 4, 'Doppeltipp (alter Stand) überspringt keine Station');
    // Buzzern pausiert
    await call(ps[0].sock, 'player:buzz', {}); await sleep(100);
    check(hs.buzzers.length === 1 && !hs.tick.running, 'Buzzer: Timer pausiert');
    await sleep(3300);
    check(hs.unlocked.length === 4, 'während der Moderator bewertet, keine neue Station');
    const skipBlocked = await call(host, 'host:crSkip', { ...sess, seen: 4 });
    check(!!skipBlocked.error, 'Weiterschalten während Buzzer-Antwort gesperrt');
    await call(host, 'host:crJudge', { ...sess, correct: false, name: hs.buzzers[0] }); await sleep(100);
    check(hs.buzzers.length === 0 && hs.tick.running, 'Falsch: Timer läuft weiter');
    await sleep(3300);
    check(hs.unlocked.length === 5, 'letzte Station automatisch aufgedeckt');
    check(!hs.tick, 'nach der letzten Station kein Timer mehr');
    await sleep(3300);
    check(!hs.revealed && hs.phase === 'career', 'kein automatisches Auflösen – der Moderator entscheidet');
    // Manuelles Aufdecken außer der Reihe + Weiterschalten
    await call(host, 'host:crReveal', { ...sess }); await sleep(100);
    check(hs.revealed && !hs.tick, 'Auflösen stoppt alles');
    await call(host, 'host:next', { ...sess }); await sleep(150);
    check(hs.unlocked.length === 1 && hs.tick?.running && hs.tick.endsAt - hs.now > 2700 && !hs.paused, 'Neue Runde: Timer frisch zurückgesetzt');
    // Moderator schaltet Station per Antippen frei → Zeit beginnt neu, nichts wird übersprungen
    await sleep(1500);
    const idx = info.career.current.stints.findIndex((_, i) => !info.career.unlockedIdx.includes(i));
    await call(host, 'host:crUnlock', { ...sess, idx }); await sleep(100);
    check(hs.unlocked.length === 2 && hs.tick.endsAt - hs.now > 2700, 'Antippen einer Station: Zeit neu, keine übersprungen');
    // Wiedergabe aus → an mitten in der Runde (ohne autoPlay gestartet)
    const host2 = client(() => ({}));
    const cr2 = await call(host2, 'host:create', { mode: 'career', careers, autoSec: 7, scoring: 'one' });
    let hs2 = cr2.state; host2.on('state', (s) => { if (s.rev >= hs2.rev) hs2 = s; });
    const p2 = client(() => ({ role: 'player', code: cr2.code, pid: 'x1' }));
    const j2 = await call(p2, 'player:join', { code: cr2.code, pid: 'x1' }); const n2 = await call(p2, 'player:name', { name: 'Quinn' });
    const nx2 = await call(host2, 'host:next', { code: cr2.code, token: cr2.token }); await sleep(150);
    check(!j2?.error && n2?.ok && nx2?.ok, 'Zweiter Raum gestartet');
    check(!hs2.autoPlay && !hs2.tick && hs2.unlocked.length === 0, 'Ohne automatische Wiedergabe: nichts läuft von allein');
    const rp = await call(host2, 'host:crPlay', { code: cr2.code, token: cr2.token, on: true }); await sleep(100); check(rp?.ok, 'Wiedergabe-Knopf angenommen');
    check(hs2.autoPlay && hs2.tick?.running && Math.abs(hs2.tick.total - 7000) < 5, 'Während des Spiels eingeschaltet: Timer 7 s läuft');
    host2.close(); p2.close();
    host.close(); ps.forEach((p) => p.sock.close());
  } finally { srv.kill(); }
  console.log(fails ? `\n${fails} Fehler` : '\nAutomatische Wiedergabe: alle Tests bestanden');
  process.exit(fails ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
