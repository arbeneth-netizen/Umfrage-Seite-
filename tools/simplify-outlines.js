const data = require('./outlines.js');
for (const c of data) {
  const rings = c.d.split('Z').filter(Boolean);
  const res = [];
  for (const r of rings) {
    const pts = r.replace(/^M/, '').split('L').map((s) => s.split(',').map(Number));
    const kept = [pts[0]];
    for (const p of pts.slice(1)) { const q = kept[kept.length - 1]; if (Math.hypot(p[0] - q[0], p[1] - q[1]) >= 1.4) kept.push(p); }
    if (kept.length < 4) continue;
    res.push('M' + kept.map((p) => `${Math.round(p[0])},${Math.round(p[1])}`).join('L') + 'Z');
  }
  c.d = res.join('');
}
console.error(JSON.stringify(data).length);
console.log('// Generiert aus world-atlas (Natural Earth, gemeinfrei) – Länderumrisse fürs Quiz-Duell. Pfad im 240×240-Raster.\nmodule.exports = ' + JSON.stringify(data).replace(/\},\{/g, '},\n{') + ';');
