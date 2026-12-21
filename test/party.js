// Test: Party – erstellen, beitreten (doppelte Namen, Wiederverbinden), Spiel starten → alle im Spiel,
// Spiel beenden → alle zurück in der Party, Moderator-Rechte. Start: node test/party.js
const { spawn } = require('child_process');
const path = require('path');
const { io } = require('socket.io-client');

const PORT = 4300 + Math.floor(Math.random() * 90);
const URL = `http://localhost:${PORT}`;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fails = 0;
const check = (ok, msg) => { console.log(`${ok ? 'OK  ' : 'FAIL'} ${msg}`); if (!ok) fails++; };
const call = (s, ev, data) => new Promise((res) => s.timeout(8000).emit(ev, data, (err, r) => res(err ? { error: 'timeout' } : r)));
const client = () => io(URL, { transports: ['websocket'], forceNew: true });

(async () => {
  const srv = spawn(process.execPath, [path.join(__dirname, '..', 'server.js')], { env: { ...process.env, PORT }, stdio: ['ignore', 'pipe', 'inherit'] });
  await new Promise((r) => srv.stdout.on('data', (d) => String(d).includes('läuft') && r()));
  try {
    const host = client();
    const cr = await call(host, 'party:create', { name: 'Silvester', hostName: 'Mona' });
    check(/^[A-Z]{5}$/.test(cr.code) && cr.token, `Party erstellt (${cr.code})`);
    const P = { code: cr.code, token: cr.token };
    let hostParty = cr.party;
    host.on('party', (p) => (hostParty = p));
    const peek = await call(client(), 'party:peek', { code: P.code.toLowerCase() });
    check(peek.party?.name === 'Silvester' && peek.party.host === 'Mona', 'Vorschau zeigt Name und Moderator');

    const ms = [];
    for (const [i, name] of ['Anna', 'Ben', 'Cem'].entries()) {
      const m = { pid: `pm-${i}`, sock: client(), party: null, back: 0 };
      m.sock.on('party', (p) => (m.party = p));
      m.sock.on('partyBack', () => m.back++);
      const r = await call(m.sock, 'party:join', { code: P.code, pid: m.pid, name });
      check(r.ok, `${name} tritt bei`);
      ms.push(m);
    }
    const dup = await call(client(), 'party:join', { code: P.code, pid: 'x', name: 'anna' });
    check(/schon/.test(dup.error || ''), 'Gleicher Name (online) wird abgelehnt');
    const again = await call(ms[0].sock, 'party:join', { code: P.code, pid: ms[0].pid, name: 'Anna' });
    await sleep(80);
    check(again.ok && hostParty.members.length === 3, 'Doppelter Beitritt erzeugt keinen zweiten Eintrag');
    check(hostParty.members.every((m) => m.online), 'Alle online');
    // Profilbilder: gültiges Bild wird übernommen, ungültiges verworfen
    const AV = 'data:image/jpeg;base64,' + 'A'.repeat(400);
    const withAv = await call(ms[0].sock, 'party:join', { code: P.code, pid: ms[0].pid, name: 'Anna', avatar: AV });
    check(withAv.party.members.find((m) => m.name === 'Anna')?.avatar === AV, 'Profilbild wird in der Party gezeigt');
    const badAv = await call(ms[0].sock, 'party:join', { code: P.code, pid: ms[0].pid, name: 'Anna', avatar: 'javascript:alert(1)' });
    check(badAv.party.members.find((m) => m.name === 'Anna')?.avatar === null, 'Ungültiges Profilbild wird verworfen');
    const big = await call(ms[0].sock, 'party:join', { code: P.code, pid: ms[0].pid, name: 'Anna', avatar: 'data:image/jpeg;base64,' + 'A'.repeat(20000) });
    check(big.party.members.find((m) => m.name === 'Anna')?.avatar === null, 'Zu großes Profilbild wird verworfen');
    check((await call(ms[1].sock, 'party:back', { code: P.code, token: 'falsch' })).error, 'Mitspieler kann keine Moderator-Aktion');

    // Wiederverbinden: Ben trennt sich und kommt mit neuer Verbindung zurück
    ms[1].sock.close(); await sleep(150);
    check(hostParty.members.find((m) => m.name === 'Ben').online === false, 'Ben als getrennt markiert');
    ms[1].sock = client(); ms[1].sock.on('party', (p) => (ms[1].party = p)); ms[1].sock.on('partyBack', () => ms[1].back++);
    check((await call(ms[1].sock, 'party:join', { code: P.code, pid: ms[1].pid, name: 'Ben' })).ok, 'Ben wieder verbunden');
    await sleep(80);
    check(hostParty.members.length === 3 && hostParty.members.every((m) => m.online), 'Wieder 3 online, kein Duplikat');
    // Name eines getrennten Geräts darf übernommen werden (neues Handy)
    ms[2].sock.close(); await sleep(150);
    const cem2 = { pid: 'pm-2b', sock: client(), party: null, back: 0 };
    cem2.sock.on('party', (p) => (cem2.party = p)); cem2.sock.on('partyBack', () => cem2.back++);
    check((await call(cem2.sock, 'party:join', { code: P.code, pid: cem2.pid, name: 'Cem' })).ok, 'Cem auf neuem Gerät übernimmt seinen Namen');
    ms[2] = cem2;
    await sleep(80);
    check(hostParty.members.length === 3, 'Immer noch 3 Mitglieder');

    // Spiel aus der Party starten
    const g = await call(host, 'host:create', { mode: 'impostor', title: 'Impostor', words: [{ w: 'Apfel', d: 'Obst' }, { w: 'Birne', d: 'Obst' }], party: P });
    check(g.code && g.state.party === P.code, `Spiel gestartet und mit Party verknüpft (${g.code})`);
    await sleep(120);
    check(ms.every((m) => m.party?.game?.code === g.code), 'Alle Handys erfahren vom neuen Spiel');
    const fake = await call(client(), 'host:create', { mode: 'impostor', words: [{ w: 'A', d: 'B' }], party: { code: P.code, token: 'nope' } });
    await sleep(80);
    check(fake.state.party === null && hostParty.game.code === g.code, 'Fremde können kein Spiel in die Party hängen');
    // Mitspieler im Spiel
    for (const m of ms) { await call(m.sock, 'player:join', { code: g.code, pid: m.pid }); }
    const names = await Promise.all(ms.map((m, i) => call(m.sock, 'player:name', { name: ['Anna', 'Ben', 'Cem'][i] })));
    check(names.every((x) => x.ok), 'Alle mit Party-Namen im Spiel');
    // Spiel beenden → zurück
    host.emit('host:end', { code: g.code, token: g.token });
    const back = await call(host, 'party:back', P);
    await sleep(150);
    check(back.ok && hostParty.game === null, 'Moderator: zurück zur Party');
    check(ms.every((m) => m.back === 1), 'Alle Handys bekommen „zurück zur Party“');
    check(ms.every((m) => m.party?.game === null), 'Party-Zustand ohne Spiel');
    check(hostParty.played === 1, 'Zähler gespielter Spiele');
    // Moderator verbindet neu
    const host2 = client();
    check((await call(host2, 'party:resume', P)).party?.code === P.code, 'Moderator kann die Party fortsetzen');
    check((await call(host2, 'party:resume', { ...P, token: 'x' })).error, 'Falscher Schlüssel wird abgelehnt');
    // Entfernen
    await call(host2, 'party:kick', { ...P, name: 'Ben' });
    await sleep(80);
    check(ms[0].party.members.length === 2, 'Moderator entfernt einen Spieler');
    let closed = 0; ms[0].sock.on('partyClosed', () => closed++);
    await call(host2, 'party:close', P);
    await sleep(80);
    check(closed === 1 && (await call(client(), 'party:peek', P)).error, 'Party beendet');
  } catch (e) { console.error(e); fails++; }
  srv.kill();
  console.log(fails ? `\n${fails} Test(s) fehlgeschlagen` : '\nParty: alle Tests bestanden');
  process.exit(fails ? 1 : 0);
})();
