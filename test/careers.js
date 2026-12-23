// Prüft alle Karriere-Timelines: Reihenfolge stimmt, jede Leihe hat einen Stammverein davor,
// „Verpflichtet“ steht direkt vor einer Leihe, eine Leihe ersetzt nie den kaufenden Verein.
const fs = require('fs'); const vm = require('vm'); const path = require('path');
const dir = path.join(__dirname, '../public');
const ctx = {};
vm.runInNewContext(`${fs.readFileSync(path.join(dir, 'careers-more.js'), 'utf8')}\n${fs.readFileSync(path.join(dir, 'careers.js'), 'utf8')}\n;this.C = CAREERS; this.Y = careerYears;`, ctx);
const bad = [];
const ok = (c, m) => { if (!c) bad.push(m); };
for (const p of ctx.C) {
  let last = -Infinity, owner = null;
  p.stints.forEach((s, i) => {
    const y = ctx.Y(s.years);
    if (y) { ok(y.from >= last, `${p.name}: Reihenfolge bei ${s.years} ${s.club}`); last = y.from; }
    if (s.kind === 'signed') ok(p.stints[i + 1]?.loan, `${p.name}: „Verpflichtet“ ohne folgende Leihe (${s.club})`);
    if (s.loan) {
      ok(!owner || owner.club !== s.club, `${p.name}: Leihe ${s.club} an eigenen Verein`);
      ok(!!owner || i === 0, `${p.name}: Leihe ${s.club} ohne Stammverein davor`);
    } else owner = s;
  });
}
// Konkrete Fälle
const st = (n) => ctx.C.find((p) => p.name === n).stints.map((s) => `${s.years} ${s.club}${s.loan ? ' (L)' : s.signed ? ' (V)' : ''}`).join(' > ');
const expect = (n, txt) => ok(st(n) === txt, `${n}: erwartet\n  ${txt}\n  bekommen\n  ${st(n)}`);
expect('Julián Alvarez', '2018–2022 River Plate > 2022 Manchester City (V) > 2022 River Plate (L) > 2022–2024 Manchester City > 2024– Atlético Madrid');
// Synthetisch: Kauf, zwei Leihen nacheinander, Rückkehr; Leihe vor Stammverein in den Rohdaten
const t = ctx.C.constructor === Array ? null : null;
vm.runInNewContext(`this.T = splitLoans([
  { years: '2015–2020', club: 'A', loan: false, fee: '' }, { years: '2015–2016', club: 'B', loan: true }, { years: '2016–2017', club: 'C', loan: true }]);
  this.U = splitLoans([{ years: '2019', club: 'D', loan: true }, { years: '2019–2023', club: 'E', loan: false, fee: '' }]);`, ctx);
const fmt = (l) => l.map((s) => `${s.years} ${s.club}${s.loan ? ' (L)' : s.signed ? ' (V)' : ''}`).join(' > ');
ok(fmt(ctx.T) === '2015 A (V) > 2015–2016 B (L) > 2016–2017 C (L) > 2017–2020 A', `Mehrere Leihen: ${fmt(ctx.T)}`);
ok(fmt(ctx.U) === '2019 E (V) > 2019 D (L) > 2019–2023 E', `Leihe vor Stammverein: ${fmt(ctx.U)}`);
for (const b of bad) console.log('✗', b);
console.log(bad.length ? `✗ ${bad.length} Probleme in den Karrieren` : `✓ Karrieren: ${ctx.C.length} Timelines geprüft`);
process.exit(bad.length ? 1 : 0);
