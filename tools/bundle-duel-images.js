// Lädt alle Bilder der Quiz-Duell-Bildfragen einmal herunter und legt sie im Projekt ab (duel-img/).
// So hängt das Spiel nicht mehr davon ab, dass Wikipedia während des Spiels erreichbar ist.
//   node tools/bundle-duel-images.js          fehlende Bilder holen
//   node tools/bundle-duel-images.js --check  nur prüfen, welche fehlen (Exit-Code 1, wenn welche fehlen)
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const { BANK } = require('../duel-bank');

const DIR = path.join(__dirname, '..', 'duel-img');
const IDX = path.join(DIR, 'index.json');
const UA = 'Votum-Partyspiel/1.0 (Quiz-Bilder, einmaliger Abruf)';
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function get(url, tries = 4) {
  for (let i = 0; i < tries; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': UA }, signal: AbortSignal.timeout(15000) });
      if (r.ok) return r;
      if (r.status !== 429 && r.status < 500) return null;
    } catch { /* erneut */ }
    await sleep(1500 * (i + 1));
  }
  return null;
}
async function thumbUrl(title) {
  const r = await get(`https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`);
  if (!r) return null;
  const j = await r.json();
  const src = j.thumbnail?.source || j.originalimage?.source;
  if (!src) return null;
  // Einheitliche Breite (480 px), falls die Adresse eine Vorschaugröße enthält
  return src.replace(/\/(\d+)px-([^/]+)$/, '/480px-$2');
}

(async () => {
  const titles = [...new Set(BANK.flatMap((c) => c.questions.filter((q) => q.wiki).map((q) => q.wiki)))];
  fs.mkdirSync(DIR, { recursive: true });
  const idx = fs.existsSync(IDX) ? JSON.parse(fs.readFileSync(IDX, 'utf8')) : {};
  const missing = titles.filter((t) => !idx[t] || !fs.existsSync(path.join(DIR, idx[t].f)));
  if (process.argv.includes('--check')) {
    console.log(`${titles.length - missing.length}/${titles.length} Bilder im Projekt`);
    if (missing.length) { console.log('Fehlend:', missing.join(', ')); process.exit(1); }
    return;
  }
  const fail = [];
  for (const t of missing) {
    const url = await thumbUrl(t);
    const r = url && await get(url);
    const type = r ? (r.headers.get('content-type') || '').split(';')[0] : '';
    if (!r || !/^image\/(png|jpeg|webp|gif)$/.test(type)) { fail.push(t); console.log('✗', t); continue; }
    const buf = Buffer.from(await r.arrayBuffer());
    const f = `${crypto.createHash('sha1').update(t).digest('hex').slice(0, 12)}.${type.split('/')[1].replace('jpeg', 'jpg')}`;
    fs.writeFileSync(path.join(DIR, f), buf);
    idx[t] = { f, t: type };
    console.log('✓', t, `${Math.round(buf.length / 1024)} KB`);
    await sleep(250);
  }
  for (const t of Object.keys(idx)) if (!titles.includes(t)) { try { fs.unlinkSync(path.join(DIR, idx[t].f)); } catch {} delete idx[t]; }
  fs.writeFileSync(IDX, `${JSON.stringify(idx, null, 1)}\n`);
  console.log(`Fertig: ${Object.keys(idx).length}/${titles.length} Bilder, ${fail.length} fehlgeschlagen${fail.length ? `: ${fail.join(', ')}` : ''}`);
  process.exitCode = fail.length ? 1 : 0;
})();
