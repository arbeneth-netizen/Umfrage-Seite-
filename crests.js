// Zentrale Wappen-Verwaltung für "Wer ist der Spieler?"
//
// Die Wappen liegen einmal auf dem Server (Speicher + data/crests.json) statt auf jedem Gerät.
// Handys bekommen im Spielstand nur kurze Links (/crest/<key>) und laden jedes Bild genau
// einmal – danach kommt es aus dem Browser-Cache. Fehlende Wappen holt der Server selbst
// von Wikipedia (Vereinsartikel → Seitenbild); Moderatoren-Uploads ergänzen den Bestand.

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const crypto = require('crypto');

const FILE = path.join(__dirname, 'data', 'crests.json');
const blobs = new Map(); // key -> { buf, type }
const byClub = new Map(); // Verein -> key
let saveTimer = null;

const DATA_IMG_RE = /^data:image\/(png|jpeg|webp|svg\+xml|gif);base64,([A-Za-z0-9+/=]+)$/;
const keyOf = (buf) => crypto.createHash('sha1').update(buf).digest('hex').slice(0, 16);

// Vereine + Wikipedia-Titel aus den Spieldaten im public-Ordner lesen (eine Quelle für alles)
function loadClubData() {
  try {
    const dir = path.join(__dirname, 'public');
    const src = ['careers-more.js', 'careers.js', 'clubs.js'].map((f) => fs.readFileSync(path.join(dir, f), 'utf8')).join('\n;\n');
    const ctx = {};
    vm.runInNewContext(`${src}\n;this.CAREERS = CAREERS; this.CLUB_WIKI = CLUB_WIKI;`, ctx, { timeout: 5000 });
    const clubs = [...new Set(ctx.CAREERS.flatMap((c) => c.stints.map((s) => s.club)))];
    return { clubs, wiki: ctx.CLUB_WIKI || {} };
  } catch (e) {
    console.warn('Wappen: Vereinsdaten nicht lesbar', e.message);
    return { clubs: [], wiki: {} };
  }
}
const CLUB_DATA = loadClubData();
const KNOWN = new Set(CLUB_DATA.clubs);

function addBlob(buf, type) {
  const key = keyOf(buf);
  if (!blobs.has(key)) blobs.set(key, { buf, type });
  return key;
}
// data:image/... -> key (oder null, wenn ungültig/zu groß)
function addDataUrl(dataUrl) {
  if (typeof dataUrl !== 'string' || dataUrl.length > 80000) return null;
  const m = dataUrl.match(DATA_IMG_RE);
  if (!m || m[1] === 'svg+xml') return null; // kein SVG von Nutzern (Skripte)
  return addBlob(Buffer.from(m[2], 'base64'), `image/${m[1]}`);
}

function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      fs.mkdirSync(path.dirname(FILE), { recursive: true });
      const out = {};
      for (const [club, key] of byClub) {
        const b = blobs.get(key);
        if (b) out[club] = `data:${b.type};base64,${b.buf.toString('base64')}`;
      }
      fs.writeFileSync(FILE, JSON.stringify(out));
    } catch (e) { console.warn('Wappen: Speichern fehlgeschlagen', e.message); }
  }, 2000);
  saveTimer.unref?.();
}
function load() {
  try {
    const data = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    for (const [club, url] of Object.entries(data)) {
      const m = String(url).match(DATA_IMG_RE);
      if (m) byClub.set(club, addBlob(Buffer.from(m[2], 'base64'), `image/${m[1]}`));
    }
  } catch { /* noch keine Datei */ }
}
load();

// Vom Moderator mitgeschickte Wappen: für diesen Raum verwenden und – falls der Server
// für den Verein noch keins hat – in den gemeinsamen Bestand übernehmen.
function registerUploads(map) {
  const room = {};
  if (!map || typeof map !== 'object') return room;
  let changed = false;
  for (const [club, img] of Object.entries(map).slice(0, 800)) {
    const key = addDataUrl(img);
    if (!key) continue;
    const c = String(club).slice(0, 60);
    room[c] = key;
    if (KNOWN.has(c) && !byClub.has(c)) { byClub.set(c, key); changed = true; }
  }
  if (changed) save();
  return room;
}

// Link für einen Verein: eigenes Raum-Wappen > gemeinsamer Bestand
function urlFor(club, roomKeys) {
  const key = roomKeys?.[club] || byClub.get(club);
  return key ? `/crest/${key}` : '';
}
const index = () => Object.fromEntries([...byClub].map(([c, k]) => [c, k]));

// ---------- Automatisch von Wikipedia ----------
const UA = 'Votum-Partyspiel/1.0 (Wappen-Cache)';
const WIKI_API = 'https://en.wikipedia.org/w/api.php?format=json&action=query&prop=pageimages&piprop=thumbnail&pithumbsize=160&pilicense=any&redirects=1';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let fetching = false;
let lastRun = 0;

async function wikiThumbs(titles) {
  const r = await fetch(`${WIKI_API}&titles=${encodeURIComponent(titles.join('|'))}`, { headers: { 'User-Agent': UA } });
  if (!r.ok) throw new Error(`Wikipedia ${r.status}`);
  const q = (await r.json()).query || {};
  const hop = new Map([...(q.normalized || []), ...(q.redirects || [])].map((x) => [x.from, x.to]));
  const byTitle = new Map(Object.values(q.pages || {}).filter((pg) => pg.thumbnail).map((pg) => [pg.title, pg.thumbnail.source]));
  const out = new Map();
  for (const t of titles) {
    let x = t;
    for (let i = 0; i < 4 && hop.has(x); i++) x = hop.get(x);
    if (byTitle.has(x)) out.set(t, byTitle.get(x));
  }
  return out;
}

// Fehlende Wappen im Hintergrund nachladen (höchstens alle 6 Stunden ein Durchlauf)
async function fillMissing() {
  if (fetching || Date.now() - lastRun < 6 * 60 * 60 * 1000) return;
  const todo = CLUB_DATA.clubs.filter((c) => !byClub.has(c));
  if (!todo.length) return;
  fetching = true;
  lastRun = Date.now();
  let added = 0;
  try {
    const found = [];
    for (let i = 0; i < todo.length; i += 50) {
      const part = todo.slice(i, i + 50);
      const th = await wikiThumbs(part.map((c) => CLUB_DATA.wiki[c] || c));
      for (const c of part) { const src = th.get(CLUB_DATA.wiki[c] || c); if (src) found.push([c, src]); }
      await sleep(300);
    }
    for (const [club, src] of found) {
      try {
        const r = await fetch(src, { headers: { 'User-Agent': UA } });
        const type = (r.headers.get('content-type') || '').split(';')[0];
        if (!r.ok || !/^image\/(png|jpeg|webp|gif)$/.test(type)) continue;
        const buf = Buffer.from(await r.arrayBuffer());
        if (buf.length > 200000) continue;
        byClub.set(club, addBlob(buf, type));
        added++;
      } catch { /* einzelnes Bild übersprungen */ }
      await sleep(120);
    }
  } catch (e) {
    console.warn('Wappen: Wikipedia nicht erreichbar –', e.message);
    lastRun = Date.now() - 6 * 60 * 60 * 1000 + 20 * 60 * 1000; // in 20 Minuten nochmal versuchen
  }
  fetching = false;
  if (added) { console.log(`Wappen: ${added} neu geladen (${byClub.size}/${CLUB_DATA.clubs.length})`); save(); }
}

// ---------- Fremde Bild-Links (vom Moderator eingetragen) ----------
// Der Server lädt sie einmal selbst und liefert sie als /crest/<key> aus. So sehen alle Handys dasselbe
// Bild, auch wenn die fremde Seite Handys blockiert oder nur auf dem Moderator-Gerät erreichbar wäre.
const remote = new Map(); // url -> key | 'wait' | 'fail'
const PRIVATE_HOST = /^(localhost|.*\.local|.*\.internal|\d+\.\d+\.\d+\.\d+|\[.*\])$/i;
async function fetchRemote(url) {
  remote.set(url, 'wait');
  try {
    const u = new URL(url);
    if (!/^https?:$/.test(u.protocol) || PRIVATE_HOST.test(u.hostname)) throw new Error('Host');
    const ctl = new AbortController();
    const t = setTimeout(() => ctl.abort(), 8000);
    const r = await fetch(u, { headers: { 'User-Agent': UA }, signal: ctl.signal, redirect: 'follow' });
    clearTimeout(t);
    const type = (r.headers.get('content-type') || '').split(';')[0].trim();
    if (!r.ok || !/^image\/(png|jpeg|webp|gif)$/.test(type)) throw new Error('Typ');
    const buf = Buffer.from(await r.arrayBuffer());
    if (!buf.length || buf.length > 400000) throw new Error('Größe');
    remote.set(url, addBlob(buf, type));
    return true;
  } catch {
    remote.set(url, 'fail');
    return false;
  }
}
// Alle Links eines Raums vorab holen; onDone (z. B. neu senden), sobald neue Bilder da sind
function prefetch(urls, onDone) {
  const todo = [...new Set(urls)].filter((x) => typeof x === 'string' && /^https?:\/\//i.test(x) && !remote.has(x)).slice(0, 300);
  if (!todo.length) return;
  (async () => {
    let any = false;
    for (let i = 0; i < todo.length; i += 6) any = (await Promise.all(todo.slice(i, i + 6).map(fetchRemote))).some(Boolean) || any;
    if (any) onDone?.();
  })();
}
// /crest/<key> für einen fremden Link, sobald der Server ihn hat – sonst ''
function remoteUrl(url) {
  const k = remote.get(url);
  return k && k !== 'wait' && k !== 'fail' ? `/crest/${k}` : '';
}

function mount(app) {
  app.get('/api/crests', (req, res) => {
    res.set('Cache-Control', 'no-cache').json({ total: CLUB_DATA.clubs.length, crests: index() });
  });
  app.get('/crest/:key', (req, res) => {
    const b = blobs.get(String(req.params.key));
    if (!b) return res.status(404).end();
    res.set({ 'Content-Type': b.type, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' });
    res.send(b.buf);
  });
}

module.exports = { mount, registerUploads, urlFor, fillMissing, index, KNOWN, prefetch, remoteUrl };
