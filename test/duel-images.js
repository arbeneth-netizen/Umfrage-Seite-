// Test: Bildfragen, deren Bild nicht lädt, werden automatisch durch gleichwertige Fragen ersetzt –
// auf dem Board und bei einer bereits gewählten Frage (niemand wird durch einen technischen Fehler benachteiligt).
// Start: node test/duel-images.js
const images = require('../duel-images');
const duel = require('../duel-mode');
let fails = 0;
const check = (ok, msg) => { console.log(`${ok ? 'OK  ' : 'FAIL'} ${msg}`); if (!ok) fails++; };

const failed = new Set();
images.status = (t) => (failed.has(t) ? 'failed' : 'ok'); // Bildladung simulieren
images.ensure = () => {};
const imgCats = ['werist', 'helden', 'allgemein', 'geo', 'tiere']; // werist + helden nutzen Online-Bilder (Flaggen/Umrisse liegen lokal)
let swaps = 0, boards = 0;
for (let n = 0; n < 40; n++) {
  const room = { du: duel.initDuel({ duel: { catMode: 'manual', rounds: [{ values: [100, 200, 300, 400, 500], cats: imgCats }] } }) };
  room.du.roundIdx = 0; duel._test.buildBoard(room);
  const du = room.du;
  const imgCells = du.board.flatMap((c) => c.cells).filter((x) => x.q && (x.q.type === 'image' || x.q.type === 'pixel') && x.q.wiki);
  if (!imgCells.length) continue;
  boards++;
  const before = imgCells.map((x) => ({ cell: x, id: x.q.id, lvl: x.q.lvl, cat: x.q.cat }));
  for (const b of before) failed.add(b.cell.q.wiki);
  duel._test.healImages(room);
  for (const b of before) {
    const q = b.cell.q;
    if (q.id === b.id) { check(false, `Bild ${b.id} nicht ersetzt`); continue; }
    swaps++;
    if (q.wiki && failed.has(q.wiki)) check(false, `Ersatz ${q.id} hat selbst ein defektes Bild`);
    if (Math.abs(q.lvl - b.lvl) > 1) check(false, `Ersatz ${q.id} Stufe ${q.lvl} statt ${b.lvl}`);
  }
  const ids = du.board.flatMap((c) => c.cells).map((x) => x.q?.id);
  if (new Set(ids).size !== ids.length) check(false, 'doppelte Frage auf dem Board nach Ersatz');
  failed.clear();
}
check(boards > 0 && swaps > 0, `${swaps} defekte Bildfragen auf ${boards} Boards automatisch ersetzt, ohne Doppelte`);

// Bereits gewählte Frage: Bild fällt aus, bevor sie aufgelöst ist → Ersatz + Hinweis
{
  const room = { du: duel.initDuel({ duel: { catMode: 'manual', rounds: [{ values: [100, 200, 300, 400, 500], cats: imgCats }] } }) };
  room.du.roundIdx = 0; duel._test.buildBoard(room);
  const du = room.du;
  let ci = -1, ri = -1;
  du.board.forEach((c, i) => c.cells.forEach((x, j) => { if (ci < 0 && x.q?.wiki) { ci = i; ri = j; } }));
  const q0 = du.board[ci].cells[ri].q;
  du.cur = { col: ci, row: ri, q: q0, result: null };
  du.stage = 'question';
  failed.add(q0.wiki);
  duel._test.healImages(room);
  check(du.cur.q.id !== q0.id && du.board[ci].cells[ri].q.id === du.cur.q.id, 'laufende Bildfrage mit defektem Bild wird ersetzt (Board und aktuelle Frage)');
  check(!!du.swapNote, 'Moderator bekommt einen Hinweis zum automatischen Tausch');
}
if (fails) { console.log(`\n${fails} Fehler`); process.exit(1); }
console.log('\nDuell-Bilder: alle Tests bestanden');
