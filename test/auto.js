// Test: „Wer ist der Spieler?“ im automatischen Modus + Impostor mit 2 Spielern.
// Prüft Server-Zeitbasis, Pause beim Buzzern, genau EINEN Buzzer-Gewinner bei gleichzeitigem Drücken,
// Antwortprüfung, Punkte (1 Punkt pro Spieler), Überspringen, Wiederverbinden und Auto-Weiter.
// Start: node test/auto.js
const { spawn } = require('child_process');
const path = require('path');
const { io } = require('socket.io-client');

const PORT = 4000 + Math.floor(Math.random() * 90);
const URL = `http://localhost:${PORT}`;
const N = Number(process.env.PLAYERS || 12);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fails = 0;
const check = (ok, msg) => { console.log(`${ok ? 'OK  ' : 'FAIL'} ${msg}`); if (!ok) fails++; };
const call = (s, ev, data) => new Promise((res) => s.timeout(8000).emit(ev, data, (err, r) => res(err ? { error: 'timeout' } : r)));
const client = (auth) => io(URL, { transports: ['websocket'], forceNew: true, reconnection: true, reconnectionDelay: 100, auth: (cb) => cb(auth()) });

const careers = [
  { name: 'Kevin De Bruyne', pos: 'Mittelfeld', nation: 'Belgien', stints: [{ club: 'KRC Genk', years: '2008–2012' }, { club: 'Chelsea', years: '2012–2014' }, { club: 'Werder Bremen', years: '2012–2013', loan: true }, { club: 'VfL Wolfsburg', years: '2014–2015' }, { club: 'Manchester City', years: '2015–2025' }] },
  { name: 'Robert Lewandowski', pos: 'Sturm', nation: 'Polen', stints: [{ club: 'Znicz Pruszków', years: '2006–2008' }, { club: 'Lech Posen', years: '2008–2010' }, { club: 'Borussia Dortmund', years: '2010–2014' }, { club: 'FC Bayern', years: '2014–2022' }, { club: 'FC Barcelona', years: '2022–' }] },
];

async function main() {
  const srv = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], { env: { ...process.env, PORT }, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => String(d).includes('läuft') && r()));
  try {
    // ---------- Automatischer Modus ----------
    const host = client(() => ({}));
    const cr = await call(host, 'host:create', { mode: 'career', careers, auto: true, autoSec: 5, scoring: 'one' });
    check(cr.code, `Raum erstellt (${cr.code}), Timer 5 s`);
    const sess = { code: cr.code, token: cr.token };
    let hs = cr.state;
    host.on('state', (s) => { if (!hs || s.rev >= hs.rev) hs = s; });
    let hinfo = null;
    host.on('hostinfo', (x) => (hinfo = x));

    const ps = [];
    for (let i = 0; i < N; i++) {
      const p = { pid: `cr-${i}-${Math.random().toString(36).slice(2)}`, state: null, me: null };
      p.connect = () => {
        p.sock = client(() => ({ role: 'player', code: sess.code, pid: p.pid }));
        p.sock.on('state', (s) => { if (!p.state || s.rev >= p.state.rev) p.state = s; });
        p.sock.on('private', (m) => (p.me = m));
      };
      p.connect();
      ps.push(p);
    }
    await Promise.all(ps.map((p) => call(p.sock, 'player:join', { code: sess.code, pid: p.pid })));
    const nm = await Promise.all(ps.map((p, i) => call(p.sock, 'player:name', { name: `P${i}` })));
    check(nm.every((x) => x.ok), `${N} Spieler mit Namen`);
    await call(host, 'host:next', { ...sess });
    await sleep(200);
    check(hs.phase === 'career' && hs.auto && hs.unlocked.length === 1 && hs.tick?.running, 'Runde 1: erste Mannschaft automatisch, Timer läuft');
    check(Math.abs(hs.tick.endsAt - hs.now - 5000) < 400, `Server-Zeitbasis: endsAt ≈ now + 5 s (${hs.tick.endsAt - hs.now} ms)`);

    // Timer läuft von allein weiter
    await sleep(5300);
    check(hs.unlocked.length === 2, `Nach 5 s automatisch die 2. Mannschaft (${hs.unlocked.length})`);
    check(ps.every((p) => p.state.unlocked.length === 2), 'Alle Geräte sehen dieselbe Anzahl Mannschaften');

    // ---- Gleichzeitiges Buzzern: genau ein Gewinner ----
    const res = await Promise.all(ps.map((p) => call(p.sock, 'player:buzz', {})));
    const winners = res.map((r, i) => (r.ok ? i : -1)).filter((i) => i >= 0);
    check(winners.length === 1, `${N} gleichzeitig gebuzzert → genau 1 Gewinner (${winners.length})`);
    const w = winners[0];
    check(res.filter((r) => r.error && /schneller/.test(r.error)).length === N - 1, 'Alle anderen: „… war schneller.“');
    await sleep(150);
    check(hs.buzzers.length === 1 && hs.tick && !hs.tick.running, 'Timer pausiert, nur ein Buzzer in der Warteschlange');
    check(ps[w].me?.buzzedFirst === true && ps.filter((p) => p.me?.buzzedFirst).length === 1, 'Nur der Gewinner hat das Antwortrecht (private Daten)');
    const remainingAtPause = hs.tick.remaining;
    await sleep(2500);
    check(hs.unlocked.length === 2 && !hs.tick.running, 'Während der Pause läuft nichts weiter');
    // Andere dürfen nicht antworten, nicht überspringen
    const other = ps[(w + 1) % N];
    const foreign = await call(other.sock, 'player:crAnswer', { text: 'Kevin De Bruyne' });
    check(!!foreign.error, 'Fremde Antwort abgelehnt');
    const skipDuring = await call(other.sock, 'player:crSkip', { seen: 2 });
    check(!!skipDuring.error, 'Überspringen während einer Antwort abgelehnt');

    // ---- Falsche Antwort ----
    const wrong = await call(ps[w].sock, 'player:crAnswer', { text: 'Thomas Müller' });
    check(wrong.ok && wrong.correct === false, 'Falsche Antwort erkannt');
    await sleep(150);
    check(hs.lastWrong && hs.lastWrong.name === w && hs.buzzers.length === 0, 'Falsch-Meldung für alle sichtbar, Buzzer wieder frei');
    check(hs.tick.running && Math.abs(hs.tick.remaining - remainingAtPause) < 300, `Timer läuft mit Restzeit weiter (${hs.tick.remaining} ms ≈ ${remainingAtPause} ms)`);
    const again = await call(ps[w].sock, 'player:buzz', {});
    check(!!again.error, 'Wer falsch lag, ist bis zur nächsten Mannschaft gesperrt');
    const st = hs.stats.find((x) => x.name === w);
    check(st && st.wrong === 1, 'Statistik: 1 falsch');

    // ---- Überspringen (Doppeltippen zählt nur einmal) ----
    const seen = hs.unlocked.length;
    await Promise.all([call(other.sock, 'player:crSkip', { seen }), call(ps[2].sock, 'player:crSkip', { seen }), call(host, 'host:crSkip', { ...sess, seen })]);
    await sleep(150);
    check(hs.unlocked.length === seen + 1, `Nächste Mannschaft: 3 gleichzeitige Klicks → genau +1 (${seen} → ${hs.unlocked.length})`);
    check(hs.tick.running && hs.tick.endsAt - hs.now > 4500, 'Timer startet nach dem Überspringen neu');
    check(!hs.lastWrong, 'Falsch-Meldung bei neuer Mannschaft zurückgesetzt');

    // ---- Wiederverbinden während der Antwort ----
    const b2 = await Promise.all(ps.map((p) => call(p.sock, 'player:buzz', {})));
    const w2 = b2.findIndex((r) => r.ok);
    check(b2.filter((r) => r.ok).length === 1, 'Zweite Buzzer-Runde: wieder genau 1 Gewinner');
    ps[w2].sock.disconnect();
    ps[w2].state = null; ps[w2].me = null;
    ps[w2].connect();
    const j = await call(ps[w2].sock, 'player:join', { code: sess.code, pid: ps[w2].pid });
    check(j.me?.buzzedFirst === true && j.state?.buzzers[0] === w2, 'Nach Neuladen: Antwortrecht bleibt erhalten');
    await sleep(150);
    check(!hs.tick.running, `Timer bleibt beim Wiederverbinden pausiert (${JSON.stringify(hs.tick)} ${JSON.stringify(hs.buzzers)})`);

    // Richtige Antwort – Lösung über die Host-Info herausfinden
    const hi = hinfo;
    const answer = hi.career?.current?.name;
    const ok = await call(ps[w2].sock, 'player:crAnswer', { text: answer.split(' ').pop().toLowerCase() });
    if (!ok.correct) console.log('     debug', answer, JSON.stringify(ok), JSON.stringify(hs.buzzers), w2);
    check(ok.correct === true, `Richtige Antwort (Nachname klein: „${answer.split(' ').pop().toLowerCase()}“) erkannt`);
    await sleep(150);
    const sc = hs.scores.find((x) => x.name === w2);
    check(hs.revealed && hs.solved?.name === w2 && sc?.pts === 1, '1 Punkt pro Spieler vergeben, aufgelöst');
    check(hs.advanceAt - hs.now > 9000 && !hs.tick, 'Auto-Weiter in 10 s geplant');

    // Weiter (Doppelklick → nur eine neue Runde)
    const r0 = hs.round;
    await Promise.all([call(ps[0].sock, 'player:crNext', { round: r0 }), call(ps[1].sock, 'player:crNext', { round: r0 })]);
    await sleep(150);
    check(hs.round === r0 + 1 && !hs.revealed && hs.unlocked.length === 1 && hs.tick.running, `„Weiter“ von 2 Geräten → genau eine neue Runde (${r0} → ${hs.round})`);

    // Niemand weiß es: alle Mannschaften laufen durch, danach Auflösung ohne Punkte
    const total = hinfo.career.current.stints.length;
    for (let k = 1; k < total; k++) { await call(host, 'host:crSkip', { ...sess, seen: hs.unlocked.length }); await sleep(150); }
    check(hs.unlocked.length === total && !hs.revealed, `Alle ${total} Mannschaften gezeigt (${hs.unlocked.length}, ${hs.revealed})`);
    await call(host, 'host:crSkip', { ...sess, seen: hs.unlocked.length });
    await sleep(150);
    check(hs.revealed && !hs.solved, 'Danach aufgelöst – niemand hat’s gewusst');

    // Auto-Weiter nach 10 s
    const r1 = hs.round;
    await sleep(10400);
    check(hs.round === r1 + 1 && !hs.revealed, 'Nach 10 s automatisch nächster Fußballer');

    // Ende: Statistik im Ergebnis
    host.emit('host:end', { ...sess });
    await sleep(200);
    check(hs.phase === 'end' && Array.isArray(hs.stats) && hs.stats.some((x) => x.right === 1) && hs.summary?.length >= 2, `Endstand mit Statistik und Rundenübersicht (${hs.phase} ${JSON.stringify(hs.stats)} ${hs.summary?.length})`);
    host.disconnect(); ps.forEach((p) => p.sock.disconnect());

    // ---------- Impostor mit 2 Spielern ----------
    const h = client(() => ({}));
    const ic = await call(h, 'host:create', { mode: 'impostor', words: [{ w: 'Banane', hs: ['Gelb', 'Affe', 'Krumm'] }], hintLevel: 1 });
    const is = { code: ic.code, token: ic.token };
    let ist = ic.state;
    h.on('state', (s) => { if (!ist || s.rev >= ist.rev) ist = s; });
    const two = [0, 1].map((i) => {
      const p = { pid: `duo-${i}`, me: null };
      p.sock = client(() => ({ role: 'player', code: is.code, pid: p.pid }));
      p.sock.on('private', (m) => (p.me = m));
      return p;
    });
    await Promise.all(two.map((p) => call(p.sock, 'player:join', { code: is.code, pid: p.pid })));
    await Promise.all(two.map((p, i) => call(p.sock, 'player:name', { name: ['Ali', 'Bea'][i] })));
    const start = await call(h, 'host:next', { ...is, from: 'lobby' });
    await sleep(300);
    check(!start.error, `Impostor startet mit 2 Spielern${start.error ? ` (${start.error})` : ''}`);
    const imp = two.filter((p) => p.me?.role === 'impostor');
    const crew = two.filter((p) => p.me?.role && p.me.role !== 'impostor');
    check(imp.length === 1 && crew.length === 1, '1 Impostor + 1 Crew-Mitglied');
    check(imp[0]?.me.hints?.length === 1 && crew[0]?.me.word === 'Banane', 'Impostor hat 1 Hinweis, Crew kennt das Wort');
    // weiter bis zur Abstimmung
    for (let k = 0; k < 4 && ist.phase !== 'voting'; k++) { await call(h, 'host:next', { ...is, from: ist.phase }); await sleep(200); }
    check(ist.phase === 'voting', `Abstimmung erreicht (${ist.phase})`);
    // beide stimmen gegeneinander → Gleichstand, die Crew-Stimme entscheidet
    const impIdx = imp[0].me.myName, crewIdx = crew[0].me.myName;
    await call(crew[0].sock, 'player:vote', { key: ist.voteKey, option: impIdx });
    await call(imp[0].sock, 'player:vote', { key: ist.voteKey, option: crewIdx });
    await sleep(200);
    if (ist.phase === 'voting') { await call(h, 'host:next', { ...is, from: 'voting' }); await sleep(250); }
    const k = ist.kicked;
    check(ist.phase === 'kicked' && k && !k.tie && k.name === impIdx && k.wasImpostor, `Gleichstand 1:1 → Crew-Stimme entscheidet, Impostor enttarnt (${JSON.stringify(k)})`);
    h.disconnect(); two.forEach((p) => p.sock.disconnect());
  } finally {
    srv.kill();
  }
  console.log(fails ? `\n${fails} Fehler` : '\nAlle Tests bestanden.');
  process.exit(fails ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
