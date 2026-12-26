// Bilder fürs Quiz-Duell (Superhelden, „Wer ist das?“)
//
// Der Server holt das Seitenbild eines Wikipedia-Artikels einmal, legt es unter einem
// neutralen Schlüssel ab und liefert es unter /qimg/<key> aus. Handys sehen so nie den
// Artikelnamen (= die Lösung), sondern nur eine zufällig wirkende Adresse.

const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const FILE = path.join(__dirname, 'data', 'duel-img.json');
// Mitgelieferte Bilder (im Repo): funktionieren auch ohne Internet und ohne Wikipedia-Ausfall
const BUNDLE = path.join(__dirname, 'duel-img');
const UA = 'Votum-Partyspiel/1.0 (Quiz-Bilder)';
const API = 'https://en.wikipedia.org/w/api.php?format=json&action=query&prop=pageimages&piprop=thumbnail&pithumbsize=480&pilicense=any&redirects=1';
const blobs = new Map(); // key -> { buf, type }
const byTitle = new Map(); // Titel -> key
const failed = new Map(); // Titel -> Zeitpunkt des letzten Fehlversuchs
const waiting = new Set(); // Titel, die gerade geladen werden
let saveTimer = null;

const keyOf = (buf) => crypto.createHash('sha1').update(buf).digest('hex').slice(0, 18);

function loadBundle() {
  try {
    const idx = JSON.parse(fs.readFileSync(path.join(BUNDLE, 'index.json'), 'utf8'));
    for (const [title, v] of Object.entries(idx)) {
      try {
        const buf = fs.readFileSync(path.join(BUNDLE, v.f));
        const key = keyOf(buf);
        blobs.set(key, { buf, type: v.t });
        byTitle.set(title, key);
      } catch { /* Datei fehlt – wird zur Laufzeit geladen */ }
    }
  } catch { /* kein Bündel */ }
}
function load() {
  loadBundle();
  try {
    const data = JSON.parse(fs.readFileSync(FILE, 'utf8'));
    for (const [title, v] of Object.entries(data)) {
      if (byTitle.has(title)) continue;
      const buf = Buffer.from(v.b, 'base64');
      const key = keyOf(buf);
      blobs.set(key, { buf, type: v.t });
      byTitle.set(title, key);
    }
  } catch { /* noch keine Datei */ }
}
load();

function save() {
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => {
    try {
      fs.mkdirSync(path.dirname(FILE), { recursive: true });
      const out = {};
      for (const [title, key] of byTitle) { const b = blobs.get(key); if (b) out[title] = { t: b.type, b: b.buf.toString('base64') }; }
      fs.writeFileSync(FILE, JSON.stringify(out));
    } catch (e) { console.warn('Quiz-Bilder: Speichern fehlgeschlagen', e.message); }
  }, 3000);
  saveTimer.unref?.();
}

const sleep = (ms) => new Promise((res) => setTimeout(res, ms));
// Abruf mit Wiederholung bei 429/5xx/Netzfehler (kurzes Zurückweichen)
async function getRetry(url, tries = 3) {
  let last;
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(12000) });
      if (r.ok) return r;
      last = new Error(`HTTP ${r.status}`);
      if (r.status !== 429 && r.status < 500) return r;
    } catch (e) { last = e; }
    if (i < tries - 1) await sleep(700 * (i + 1) * (i + 1));
  }
  throw last;
}
// Ausweichweg: REST-Zusammenfassung liefert ebenfalls das Seitenbild
async function restThumb(title) {
  try {
    const r = await getRetry(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`, 2);
    if (!r.ok) return null;
    const j = await r.json();
    return j.thumbnail?.source || j.originalimage?.source || null;
  } catch { return null; }
}
async function thumbs(titles) {
  const r = await getRetry(`${API}&titles=${encodeURIComponent(titles.join('|'))}`);
  if (!r.ok) throw new Error(`Wikipedia ${r.status}`);
  const q = (await r.json()).query || {};
  const hop = new Map([...(q.normalized || []), ...(q.redirects || [])].map((x) => [x.from, x.to]));
  const src = new Map(Object.values(q.pages || {}).filter((p) => p.thumbnail).map((p) => [p.title, p.thumbnail.source]));
  const out = new Map();
  for (const t of titles) {
    let x = t;
    for (let i = 0; i < 4 && hop.has(x); i++) x = hop.get(x);
    if (src.has(x)) out.set(t, src.get(x));
  }
  return out;
}

// Lädt fehlende Bilder; ruft onDone() auf, sobald etwas neu da ist (für einen frischen Spielstand)
async function ensure(titles, onDone) {
  const now = Date.now();
  const todo = [...new Set(titles)].filter((t) => t && !byTitle.has(t) && !waiting.has(t) && now - (failed.get(t) || 0) > 90 * 1000);
  if (!todo.length) return;
  for (const t of todo) waiting.add(t);
  let added = 0;
  try {
    for (let i = 0; i < todo.length; i += 40) {
      const part = todo.slice(i, i + 40);
      let found = new Map();
      try { found = await thumbs(part); } catch (e) { console.warn('Quiz-Bilder: API –', e.message); }
      for (const t of part) {
        const url = found.get(t) || await restThumb(t);
        if (!url) { failed.set(t, Date.now()); continue; }
        try {
          const r = await getRetry(url);
          const type = (r.headers.get('content-type') || '').split(';')[0];
          if (!r.ok || !/^image\/(png|jpeg|webp|gif)$/.test(type)) { failed.set(t, Date.now()); continue; }
          const buf = Buffer.from(await r.arrayBuffer());
          if (buf.length > 600000) { failed.set(t, Date.now()); continue; }
          const key = keyOf(buf);
          blobs.set(key, { buf, type });
          byTitle.set(t, key);
          failed.delete(t);
          added++;
        } catch { failed.set(t, Date.now()); }
      }
    }
  } catch (e) {
    console.warn('Quiz-Bilder: Wikipedia nicht erreichbar –', e.message);
    for (const t of todo) if (!byTitle.has(t)) failed.set(t, Date.now());
  } finally {
    for (const t of todo) waiting.delete(t);
  }
  if (added) save();
  onDone?.();
}

const urlFor = (title) => (byTitle.has(title) ? `/qimg/${byTitle.get(title)}` : '');
// 'ok' | 'loading' | 'failed'
const status = (title) => (byTitle.has(title) ? 'ok' : waiting.has(title) ? 'loading' : failed.has(title) ? 'failed' : 'loading');

function mount(app) {
  app.get('/qimg/:key', (req, res) => {
    const b = blobs.get(String(req.params.key));
    if (!b) return res.status(404).end();
    res.set({ 'Content-Type': b.type, 'Cache-Control': 'public, max-age=31536000, immutable', 'X-Content-Type-Options': 'nosniff' });
    res.send(b.buf);
  });
}

const has = (title) => byTitle.has(title);
module.exports = { ensure, urlFor, status, mount, has, _blobs: blobs, _byTitle: byTitle };
