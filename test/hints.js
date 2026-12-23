// Prüft alle Impostor-Hinweise: kein Hinweis darf das Wort selbst, einen Wortteil, den Wortstamm oder die Abkürzung enthalten.
const fs = require('fs');
const files = [require('path').join(__dirname, '../public/decks.js'), require('path').join(__dirname, '../public/decks-hints.js')];
const norm = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ß/g, 'ss').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim();
const STOP = new Set(['der','die','das','und','von','den','des','mit','the','of','and','ein','eine','im','in','am','zu','auf','fur','for','vom']);
const toks = (t) => norm(t).split(' ').filter((x) => x.length >= 3 && !STOP.has(x));
const out = [];
for (const f of files) {
  fs.readFileSync(f, 'utf8').split('\n').forEach((line, i) => {
    if (/^\s*(const|let|for|if)\b|=>/.test(line)) return;
    const m = line.match(/^([^=`/][^=]*?)\s=\s(.+)$/); if (!m) return;
    const w = m[1].trim(); const hs = m[2].split(',').map((x) => x.trim()).filter(Boolean);
    const wn = norm(w).replace(/ /g, ''); const wt = toks(w);
    const initials = norm(w).split(' ').filter(Boolean).map((x) => x[0]).join('');
    for (const h of hs) {
      const hn = norm(h).replace(/ /g, ''); const ht = toks(h);
      let why = '';
      if (hn === wn) why = 'gleich';
      else if (hn.length >= 3 && (wn.includes(hn) || hn.includes(wn))) why = 'enthält';
      else if (wt.some((a) => ht.some((b) => a === b || (a.length >= 5 && b.length >= 5 && (a.startsWith(b.slice(0, 5)) || b.startsWith(a.slice(0, 5))))))) why = 'gleicher Wortteil';
      else if (ht.some((b) => b.length >= 4 && wn.includes(b.length >= 6 ? b.slice(0, 5) : b)) || wt.some((a) => a.length >= 4 && hn.includes(a.length >= 6 ? a.slice(0, 5) : a))) why = 'Wortstamm';
      else if (initials.length >= 3 && hn === initials) why = 'Abkürzung';
      else if (wn.length <= 6 && ht.length >= 2 && ht.map((x) => x[0]).join('') === wn) why = 'Ausgeschrieben';
      if (why) out.push({ f: f.split('/').pop(), line: i + 1, w, h, why });
    }
  });
}
for (const o of out) console.log(`${o.f}:${o.line}\t${o.why}\t${o.w} → ${o.h}`);
console.log(out.length ? `✗ ${out.length} verräterische Hinweise` : '✓ Hinweise: keiner verrät das Wort');
process.exit(out.length ? 1 : 0);
