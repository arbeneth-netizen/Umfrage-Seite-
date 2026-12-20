// Prüft die Fragenbank ohne Server: eindeutige IDs, gültige Flaggen,
// Schwierigkeitsstufen 1–5 in jeder Kategorie und keine doppelten Antworten auf einem Board.
const fs = require('fs');
const path = require('path');
const { BANK, catalog } = require('../duel-bank');
const { initDuel } = require('../duel-mode');
let fail = 0;
const ok = (c, m) => { console.log((c ? 'OK   ' : 'FAIL ') + m); if (!c) fail++; };

const cats = Object.values(BANK);
const all = cats.flatMap((c) => c.questions || c.q || []);
ok(cats.length >= 30, `${cats.length} Kategorien`);
ok(all.length >= 700, `${all.length} Fragen`);
const ids = new Set(all.map((q) => q.id));
ok(ids.size === all.length, 'alle Frage-IDs eindeutig');
const texts = new Map();
let dupText = 0;
for (const q of all) { const k = `${q.q}|${q.a}`.toLowerCase(); if (texts.has(k)) dupText++; texts.set(k, 1); }
ok(dupText === 0, 'keine identischen Frage/Antwort-Paare');
const flags = all.filter((q) => q.type === 'flag');
ok(flags.length >= 60, `${flags.length} Flaggenfragen`);
ok(flags.every((q) => fs.existsSync(path.join(__dirname, '..', 'public', q.flag))), 'alle Flaggen-SVGs vorhanden');
for (const c of cats) {
  const qs = c.questions || c.q || [];
  const lv = new Set(qs.map((q) => q.lvl ?? q.level));
  if (![1, 2, 3, 4, 5].every((l) => lv.has(l))) ok(false, `Kategorie ${c.name || c.id} hat nicht alle Stufen`);
}
ok(typeof catalog === 'function' || Array.isArray(catalog) || typeof catalog === 'object', 'Katalog exportiert');

// 4 Runden zufällige Kategorien, 50 Mal: keine Frage und keine Lösung doppelt im Spiel
const { _test } = require('../duel-mode');
let repId = 0, repAns = 0;
for (let n = 0; n < 50; n++) {
  const du = initDuel({ duel: { rounds: [{}, {}, {}, {}] } });
  const room = { du };
  const seenId = new Set(), seenAns = new Set();
  for (let r = 0; r < 4; r++) {
    du.roundIdx = r; _test.buildBoard(room);
    for (const col of du.board) for (const cell of col.cells) {
      if (seenId.has(cell.q.id)) repId++; seenId.add(cell.q.id);
      const k = _test.answerKey(cell.q); if (k) { if (seenAns.has(k)) repAns++; seenAns.add(k); }
    }
  }
}
ok(repId === 0, 'keine Frage wiederholt sich über 4 Runden (50 Spiele)');
ok(repAns === 0, 'keine Lösung doppelt über 4 Runden (50 Spiele)');
process.exit(fail ? 1 : 0);
