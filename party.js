// Party: eine dauerhafte Runde über mehrere Spiele hinweg.
// Der Moderator erstellt die Party, alle treten einmal bei (Link, QR oder 5-stelliger Code).
// Startet der Moderator ein Spiel, springen alle Handys automatisch hinein; danach geht es zurück in die Party.
const crypto = require('crypto');

const PARTY_TTL_MS = 12 * 60 * 60 * 1000; // 12 h ohne Aktivität
const MAX_MEMBERS = 60;
const parties = new Map();

const clean = (s, n) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
function newPartyCode() {
  const letters = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  let code;
  do code = Array.from({ length: 5 }, () => letters[crypto.randomInt(letters.length)]).join('');
  while (parties.has(code));
  return code;
}

// Profilbild: kleines, vorab zugeschnittenes JPEG/PNG/WebP als Data-URL (max. ~12 KB)
const cleanAvatar = (a) => (typeof a === 'string' && a.length <= 16000 && /^data:image\/(jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/.test(a) ? a : null);

function create({ name, hostName, avatar }) {
  const code = newPartyCode();
  const p = {
    code,
    token: crypto.randomBytes(16).toString('hex'),
    name: clean(name, 60) || 'Party',
    hostName: clean(hostName, 20),
    hostAvatar: cleanAvatar(avatar),
    members: new Map(), // pid -> { name, color, at }
    conn: new Map(), // pid -> Anzahl offener Verbindungen
    game: null, // { code, mode }
    played: 0,
    touched: Date.now(),
  };
  parties.set(code, p);
  return p;
}
const get = (code) => parties.get(String(code || '').trim().toUpperCase()) || null;
const hostOk = (payload) => { const p = get(payload?.code); return p && p.token === payload?.token ? p : null; };

function publicParty(p, rooms) {
  const room = p.game ? rooms.get(p.game.code) : null;
  if (p.game && !room) p.game = null; // Spiel abgelaufen
  return {
    code: p.code,
    name: p.name,
    host: p.hostName,
    hostAvatar: p.hostAvatar || null,
    members: [...p.members.entries()].sort((a, b) => a[1].at - b[1].at).map(([pid, m]) => ({ name: m.name, color: m.color, avatar: m.avatar || null, online: (p.conn.get(pid) || 0) > 0 })),
    game: room ? { code: room.code, mode: room.mode, title: room.title, phase: room.phase } : null,
    played: p.played,
  };
}

function setup(io, rooms) {
  const emit = (p) => { p.touched = Date.now(); io.to(`party:${p.code}`).emit('party', publicParty(p, rooms)); };

  // Spiel wird beendet/verlassen → alle Handys in diesem Spiel zurück in die Party
  function unlink(p) {
    if (!p.game) return;
    const old = p.game.code;
    p.game = null;
    io.to(old).emit('partyBack', { party: p.code });
    const room = rooms.get(old);
    if (room) room.party = null;
    emit(p);
  }

  // Aus host:create aufgerufen: neues Spiel gehört zur Party
  function linkRoom(room, creds) {
    const p = hostOk(creds);
    if (!p) return null;
    if (p.game && p.game.code !== room.code) unlink(p);
    p.game = { code: room.code, mode: room.mode };
    p.played++;
    room.party = p.code;
    emit(p);
    return p;
  }

  function attach(socket) {
    const leaveCurrent = () => {
      const d = socket.data.party;
      if (!d) return;
      const p = parties.get(d.code);
      socket.leave(`party:${d.code}`);
      socket.data.party = null;
      if (p && d.pid) { const n = (p.conn.get(d.pid) || 1) - 1; if (n > 0) p.conn.set(d.pid, n); else p.conn.delete(d.pid); emit(p); }
    };

    socket.on('party:create', (payload, ack) => {
      const p = create(payload || {});
      leaveCurrent();
      socket.join([`party:${p.code}`, `party:${p.code}:host`]);
      socket.data.party = { code: p.code, host: true };
      ack?.({ code: p.code, token: p.token, party: publicParty(p, rooms) });
    });

    socket.on('party:resume', (payload, ack) => {
      const p = hostOk(payload);
      if (!p) return ack?.({ error: 'Diese Party gibt es nicht mehr.' });
      if (socket.data.party?.code !== p.code) leaveCurrent();
      socket.join([`party:${p.code}`, `party:${p.code}:host`]);
      socket.data.party = { code: p.code, host: true };
      p.touched = Date.now();
      if (payload && 'avatar' in payload) { const a = cleanAvatar(payload.avatar); if (a !== p.hostAvatar) { p.hostAvatar = a; emit(p); } }
      if (payload?.hostName) { const n = clean(payload.hostName, 20); if (n && n !== p.hostName) { p.hostName = n; emit(p); } }
      ack?.({ party: publicParty(p, rooms) });
    });

    // Vorschau ohne beizutreten (Beitrittsseite zeigt, wer schon da ist)
    socket.on('party:peek', (payload, ack) => {
      const p = get(payload?.code);
      if (!p) return ack?.({ error: 'Diese Party gibt es nicht.' });
      ack?.({ party: publicParty(p, rooms) });
    });

    socket.on('party:join', (payload, ack) => {
      const p = get(payload?.code);
      if (!p) return ack?.({ error: 'Diese Party gibt es nicht (mehr).' });
      const pid = clean(payload?.pid, 64);
      const name = clean(payload?.name, 20);
      if (!pid) return ack?.({ error: 'Ungültiges Gerät.' });
      if (name.length < 2) return ack?.({ error: 'Bitte gib deinen Namen ein.' });
      const lc = name.toLowerCase();
      for (const [other, m] of p.members) {
        if (other === pid || m.name.toLowerCase() !== lc) continue;
        // gleicher Name: nur übernehmen, wenn das andere Gerät gerade nicht verbunden ist
        if ((p.conn.get(other) || 0) > 0) return ack?.({ error: `„${name}“ ist schon in der Party. Nimm z. B. deinen Anfangsbuchstaben dazu.` });
        p.members.delete(other);
      }
      if (!p.members.has(pid) && p.members.size >= MAX_MEMBERS) return ack?.({ error: 'Die Party ist voll.' });
      const prev = p.members.get(pid);
      p.members.set(pid, { name, color: Number.isInteger(payload?.color) ? payload.color : -1, avatar: cleanAvatar(payload?.avatar), at: prev?.at || Date.now() });
      if (socket.data.party?.code !== p.code || socket.data.party?.pid !== pid) {
        leaveCurrent();
        socket.join(`party:${p.code}`);
        socket.data.party = { code: p.code, pid };
        p.conn.set(pid, (p.conn.get(pid) || 0) + 1);
      }
      emit(p);
      ack?.({ ok: true, party: publicParty(p, rooms) });
    });

    socket.on('party:leave', (payload, ack) => {
      const d = socket.data.party;
      if (d && !d.host) { const p = parties.get(d.code); leaveCurrent(); if (p) { p.members.delete(d.pid); emit(p); } }
      ack?.({ ok: true });
    });

    socket.on('party:kick', (payload, ack) => {
      const p = hostOk(payload);
      if (!p) return ack?.({ error: 'Nicht erlaubt.' });
      const name = clean(payload?.name, 20).toLowerCase();
      for (const [pid, m] of p.members) if (m.name.toLowerCase() === name) { p.members.delete(pid); io.to(`party:${p.code}`).emit('partyKicked', { pid }); }
      emit(p);
      ack?.({ ok: true });
    });

    socket.on('party:rename', (payload, ack) => {
      const p = hostOk(payload);
      if (!p) return ack?.({ error: 'Nicht erlaubt.' });
      const n = clean(payload?.name, 60);
      if (n) p.name = n;
      if (payload?.hostName != null) p.hostName = clean(payload.hostName, 20);
      emit(p);
      ack?.({ ok: true });
    });

    // Moderator: Spiel beendet → alle zurück in die Party
    socket.on('party:back', (payload, ack) => {
      const p = hostOk(payload);
      if (!p) return ack?.({ error: 'Nicht erlaubt.' });
      unlink(p);
      ack?.({ ok: true, party: publicParty(p, rooms) });
    });

    socket.on('party:close', (payload, ack) => {
      const p = hostOk(payload);
      if (!p) return ack?.({ error: 'Nicht erlaubt.' });
      unlink(p);
      io.to(`party:${p.code}`).emit('partyClosed', { code: p.code });
      parties.delete(p.code);
      ack?.({ ok: true });
    });

    socket.on('disconnect', leaveCurrent);
  }

  // Aufräumen
  setInterval(() => {
    const now = Date.now();
    for (const [code, p] of parties) if (now - p.touched > PARTY_TTL_MS && ![...p.conn.values()].some((n) => n > 0)) parties.delete(code);
  }, 10 * 60 * 1000).unref?.();

  return { attach, linkRoom, unlink, get, publicParty: (p) => publicParty(p, rooms) };
}

module.exports = { setup, parties };
