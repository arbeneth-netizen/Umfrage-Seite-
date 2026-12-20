// Belastungstest: viele simulierte Handys treten gleichzeitig bei, stimmen ab, verlieren die Verbindung,
// laden neu und handeln gleichzeitig. Prüft, dass keine Stimme verloren geht oder doppelt zählt
// und dass alle Geräte am Ende denselben Spielstand sehen.
// Start: npm test   (startet einen eigenen Server auf einem freien Port)
const { spawn } = require('child_process');
const path = require('path');
const { io } = require('socket.io-client');

const PORT = 3900 + Math.floor(Math.random() * 90);
const URL = `http://localhost:${PORT}`;
const N = Number(process.env.PLAYERS || 40);
const ROUNDS = 4;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fails = 0;
const check = (ok, msg) => { console.log(`${ok ? 'OK  ' : 'FAIL'} ${msg}`); if (!ok) fails++; };
const call = (s, ev, data) => new Promise((res) => s.timeout(8000).emit(ev, data, (err, r) => res(err ? { error: 'timeout' } : r)));

function client(auth) {
  return io(URL, { transports: ['websocket'], forceNew: true, reconnection: true, reconnectionDelay: 100, auth: (cb) => cb(auth()) });
}

async function main() {
  const srv = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], { env: { ...process.env, PORT }, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => String(d).includes('läuft') && r()));
  try {
    // ---------- Wer würde am ehesten: 8 Namen, N anonyme Abstimmende ----------
    const host = client(() => ({}));
    const names = ['Anna', 'Ben', 'Cem', 'Dana', 'Eli', 'Finn', 'Gül', 'Hugo'];
    const qs = Array.from({ length: ROUNDS + 1 }, (_, i) => `Frage ${i + 1}?`);
    const cr = await call(host, 'host:create', { mode: 'host', options: names, questions: qs });
    check(cr.code, `Raum erstellt (${cr.code})`);
    const sess = { code: cr.code, token: cr.token };
    let hostState = cr.state;
    host.on('state', (s) => { if (!hostState || s.rev >= hostState.rev) hostState = s; });

    const players = [];
    for (let i = 0; i < N; i++) {
      const p = { pid: `pid-${i}-${Math.random().toString(36).slice(2)}`, state: null };
      p.sock = client(() => ({ role: 'player', code: sess.code, pid: p.pid }));
      p.sock.on('state', (s) => { if (!p.state || s.rev >= p.state.rev) p.state = s; });
      players.push(p);
    }
    // alle gleichzeitig beitreten
    const joins = await Promise.all(players.map((p) => call(p.sock, 'player:join', { code: sess.code, pid: p.pid })));
    check(joins.every((j) => j.state), `${N} Spieler gleichzeitig beigetreten`);
    await sleep(300);
    check(hostState.players === N, `Moderator sieht ${hostState.players}/${N} verbunden`);

    for (let r = 0; r < ROUNDS; r++) {
      await call(host, 'host:next', { ...sess, from: r === 0 ? 'lobby' : 'results' });
      await sleep(150);
      const key = hostState.voteKey;
      // erwartete Stimmen: jeder Spieler stimmt; manche doppelt, manche ändern ihre Stimme,
      // manche verlieren dabei die Verbindung, manche "laden neu" (neuer Socket, gleiche Geräte-ID)
      const expected = new Map();
      await Promise.all(players.map(async (p, i) => {
        const first = (i + r) % names.length;
        const kind = (i + r) % 5;
        if (kind === 0) { // Doppelklick
          await Promise.all([call(p.sock, 'player:vote', { key, option: first }), call(p.sock, 'player:vote', { key, option: first })]);
          expected.set(p.pid, first);
        } else if (kind === 1) { // Stimme ändern
          await call(p.sock, 'player:vote', { key, option: first });
          const second = (first + 3) % names.length;
          await call(p.sock, 'player:vote', { key, option: second });
          expected.set(p.pid, second);
        } else if (kind === 2) { // Verbindung weg, während abgestimmt wird (Stimme wird gepuffert)
          p.sock.io.engine.close();
          const res = await call(p.sock, 'player:vote', { key, option: first });
          if (res.ok) expected.set(p.pid, first);
        } else if (kind === 3) { // Seite neu laden: alter Socket weg, neuer mit derselben ID
          p.sock.disconnect();
          p.sock = client(() => ({ role: 'player', code: sess.code, pid: p.pid }));
          p.state = null;
          p.sock.on('state', (s) => { if (!p.state || s.rev >= p.state.rev) p.state = s; });
          const j = await call(p.sock, 'player:join', { code: sess.code, pid: p.pid });
          p.state = j.state;
          const res = await call(p.sock, 'player:vote', { key, option: first });
          if (res.ok) expected.set(p.pid, first);
        } else { // normal
          await call(p.sock, 'player:vote', { key, option: first });
          expected.set(p.pid, first);
        }
      }));
      // verspätete Stimme mit alter Runde wird abgelehnt
      if (r > 0) {
        const late = await call(players[0].sock, 'player:vote', { key: key - 1, option: 0 });
        check(!!late.error, `Runde ${r + 1}: verspätete Stimme aus alter Runde abgelehnt`);
      }
      await sleep(400);
      check(hostState.voted === expected.size, `Runde ${r + 1}: ${hostState.voted}/${expected.size} Stimmen, keine doppelt/verloren`);
      await new Promise((res) => { host.emit('host:reveal', sess); setTimeout(res, 300); });
      const want = names.map((_, i) => [...expected.values()].filter((v) => v === i).length);
      check(JSON.stringify(hostState.counts) === JSON.stringify(want), `Runde ${r + 1}: Ergebnis stimmt (${want.join(',')})`);
      const same = players.every((p) => p.state && p.state.rev === hostState.rev && JSON.stringify(p.state.counts) === JSON.stringify(hostState.counts));
      check(same, `Runde ${r + 1}: alle ${N} Geräte zeigen denselben Stand (rev ${hostState.rev})`);
    }

    // Moderator lädt neu: Runde läuft weiter
    host.disconnect();
    const host2 = client(() => ({ role: 'host', ...sess }));
    const res = await call(host2, 'host:resume', sess);
    check(res.state && res.state.phase === 'results', 'Moderator neu geladen: Spiel läuft weiter');

    // Die Hälfte verliert die Verbindung endgültig – das Spiel darf nicht hängen
    players.slice(0, N / 2).forEach((p) => p.sock.disconnect());
    await call(host2, 'host:next', { ...sess, from: 'results' });
    await sleep(11500);
    let st = null; host2.once('state', (s) => (st = s));
    await Promise.all(players.slice(N / 2).map((p) => call(p.sock, 'player:vote', { key: res.state.voteKey + 1, option: 1 })));
    await sleep(400);
    check(st && st.players === N / 2 && st.voted === N / 2, `Nach Abbrüchen: ${st?.voted}/${st?.players} – Runde nicht blockiert`);

    // ---------- Impostor: Selbst-Anmeldung, gleiche Namen, Wiederverbinden ----------
    const h = client(() => ({}));
    const ic = await call(h, 'host:create', { mode: 'impostor', words: [{ w: 'Banane', hs: ['Gelb', 'Affe', 'Krumm'] }], hintLevel: 2 });
    const is = { code: ic.code, token: ic.token };
    const ps = [];
    for (let i = 0; i < 12; i++) {
      const p = { pid: `imp-${i}`, me: null };
      p.sock = client(() => ({ role: 'player', code: is.code, pid: p.pid }));
      p.sock.on('private', (m) => (p.me = m));
      ps.push(p);
    }
    await Promise.all(ps.map((p) => call(p.sock, 'player:join', { code: is.code, pid: p.pid })));
    const nm = await Promise.all(ps.map((p, i) => call(p.sock, 'player:name', { name: i === 11 ? 'Spieler 0' : `Spieler ${i}` })));
    check(nm.slice(0, 11).every((x) => x.ok) && nm[11].error, '12 Namen gleichzeitig, doppelter Name abgelehnt');
    await call(ps[11].sock, 'player:name', { name: 'Spieler 0 B' });
    await call(h, 'host:next', { ...is, from: 'lobby' });
    await sleep(300);
    const imps = ps.filter((p) => p.me?.role === 'impostor');
    check(imps.length === 1 && imps[0].me.hints.length === 2, `1 Impostor mit 2 Hinweisen`);
    const victim = ps[3]; const role = victim.me.role;
    victim.sock.disconnect();
    const again = client(() => ({ role: 'player', code: is.code, pid: victim.pid }));
    const j = await call(again, 'player:join', { code: is.code, pid: victim.pid });
    check(j.me && j.me.role === role && j.me.myName === 3, 'Wiederverbunden: gleiche Rolle und gleicher Name');
    again.disconnect(); h.disconnect(); host2.disconnect();
    ps.forEach((p) => p.sock.disconnect()); players.forEach((p) => p.sock.disconnect());
  } finally {
    srv.kill();
  }
  console.log(fails ? `\n${fails} Fehler` : '\nAlle Belastungstests bestanden.');
  process.exit(fails ? 1 : 0);
}
main().catch((e) => { console.error(e); process.exit(1); });
