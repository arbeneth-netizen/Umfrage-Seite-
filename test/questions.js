// Qualitätsprüfung der Fragenpools (Quiz-Duell + Wer fliegt?).
// Prüft: Stufenbelegung, doppelte/umformulierte Fragen, Antwort im Fragetext,
// Schätzwerte passend zur Antwort, Karriere-Namen, Entwurfsreste, Verteilung bei Wer fliegt?.
// Aufruf: node test/questions.js   (Exit-Code 1 bei Fehlern)
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const errors = [];
const warns = [];
const err = (m) => errors.push(m);
const warn = (m) => warns.push(m);

const STOP = new Set('der die das ein eine einer eines einem einen und oder ist sind war wie was wer wo welche welcher welches welchen heißt hieß hat haben in im am an auf aus von zu zum zur mit für bei als den dem des es sich nicht man wird wurde viele vielen gibt ungefähr rund etwa beim nach land landes kommt stammt stadt steht stehen buchstabe nächstes gewann welchem welcher welche zahl folgt durch'.split(' '));
const norm = (s) => String(s).toLowerCase().replace(/\[[^\]]*\]/g, ' ').replace(/\([^)]*\)/g, ' ').replace(/[^a-z0-9äöüß ]+/g, ' ').trim();
const toks = (s) => new Set(norm(s).split(/\s+/).filter((w) => w.length > 2 && !STOP.has(w)));
const jacc = (a, b) => { if (!a.size || !b.size) return 0; let n = 0; for (const x of a) if (b.has(x)) n++; return n / (a.size + b.size - n); };
const ansKey = (s) => norm(s).split(/\s+/).filter(Boolean).slice(0, 3).join(' ');

// ---------- Quiz-Duell ----------
const bank = require(path.join(ROOT, 'duel-bank'));
let total = 0;
const all = [];
for (const c of bank.BANK) {
  const per = [0, 0, 0, 0, 0, 0];
  for (const q of c.questions) {
    per[q.lvl]++; total++;
    all.push(q);
    if (!(q.lvl >= 1 && q.lvl <= 5)) err(`${c.id}: ungültige Stufe ${q.lvl} – ${q.q}`);
    if (!q.a || !String(q.a).trim()) err(`${c.id}: leere Antwort – ${q.q}`);
    const txt = `${q.q} | ${q.x || ''}`;
    if (/\b(nein|pardon|moment|hmm)\b\s*[:–-]/i.test(txt) || /– nein/i.test(txt) || /\bhmm\b/i.test(txt)) err(`${c.id}: Entwurfsrest – ${q.q}`);
    if (q.type === 'text' || q.type === 'estimate') {
      const a = norm(q.a).split(/\s+/).filter((w) => w.length > 3);
      const qn = ` ${norm(q.q)} `;
      if (a.length === 1 && qn.includes(` ${a[0]} `) && !/\?$/.test(a[0])) warn(`${c.id}: Antwort steht im Fragetext? „${q.a}“ – ${q.q}`);
    }
    if (q.type === 'estimate') {
      const num = (s) => Number(String(s).replace(/\./g, '').replace(',', '.').match(/-?\d+(\.\d+)?/)?.[0]);
      const av = num(q.a);
      const m = String(q.a).match(/milliarden|mrd/i) ? 1e9 : String(q.a).match(/millionen|mio/i) ? 1e6 : 1;
      if (Number.isFinite(av) && q.est && Number.isFinite(q.est.value)) {
        const cand = [av, av * m, av / 1e6, av / 1e9, av * 1000];
        if (!cand.some((v) => Math.abs(v - q.est.value) <= Math.max(q.est.tol || 0, Math.abs(q.est.value) * 0.05))) err(`${c.id}: Schätzwert ${q.est.value} passt nicht zur Antwort „${q.a}“ – ${q.q}`);
      }
    }
  }
  for (let l = 1; l <= 5; l++) if (per[l] < 4) err(`${c.id}: Stufe ${l} hat nur ${per[l]} Fragen`);
}

// Karriere-Fragen: jede [career:]-Zeile muss als echte Karriere-Frage ankommen (sonst fehlt der Name in careers.js)
for (const f of fs.readdirSync(path.join(ROOT, 'duel-fragen'))) {
  const raw = fs.readFileSync(path.join(ROOT, 'duel-fragen', f), 'utf8').split('\n').filter((l) => !l.trim().startsWith('#')).join('\n');
  const n = (raw.match(/\[career:/g) || []).length;
  const cat = f.replace(/\.txt$/, '');
  const got = all.filter((q) => q.cat === cat && q.type === 'career').length;
  if (n !== got) err(`${cat}: ${n} Karriere-Zeilen, aber nur ${got} gültige Karriere-Fragen (Name fehlt in careers.js?)`);
  const ni = (raw.match(/\[(img|pix):/g) || []).length;
  const gi = all.filter((q) => q.cat === cat && (q.type === 'image' || q.type === 'pixel')).length;
  if (ni !== gi) err(`${cat}: ${ni} Bild-Zeilen, aber ${gi} Bildfragen`);
}

// Duplikate: gleiche Frage oder sehr ähnliche Frage mit gleicher Antwort (auch kategorieübergreifend)
const txtQs = all.filter((q) => q.type === 'text' || q.type === 'estimate');
const seen = new Map();
for (const q of txtQs) {
  const k = norm(q.q);
  if (seen.has(k)) err(`Doppelte Frage: „${q.q}“ (${seen.get(k).cat} / ${q.cat})`);
  else seen.set(k, q);
}
const byAns = new Map();
for (const q of txtQs) { const k = ansKey(q.a); if (!k) continue; if (!byAns.has(k)) byAns.set(k, []); byAns.get(k).push(q); }
for (const [k, list] of byAns) {
  if (list.length < 2 || /^\d+$/.test(k)) continue;
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const s = jacc(toks(list[i].q), toks(list[j].q));
    if (s >= 0.3) err(`Umformulierung (${s.toFixed(2)}): „${list[i].q}“ [${list[i].cat}] ≈ „${list[j].q}“ [${list[j].cat}] → ${list[i].a}`);
  }
}
// Zahl-Antworten: nur bei hoher Ähnlichkeit
for (const [k, list] of byAns) {
  if (list.length < 2 || !/^\d+$/.test(k)) continue;
  for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
    const s = jacc(toks(list[i].q), toks(list[j].q));
    if (s >= 0.5) err(`Umformulierung (${s.toFixed(2)}): „${list[i].q}“ [${list[i].cat}] ≈ „${list[j].q}“ [${list[j].cat}] → ${list[i].a}`);
  }
}
const nImg = all.filter((q) => q.wiki).length;

// ---------- Wer fliegt? ----------
const QZ_FILES = ['quiz-more.js', 'quiz-more2.js', 'quiz-more3.js', 'quiz-more4.js', 'quiz-school.js', 'quiz-sprache.js', 'quiz-more5.js', 'quiz-final.js', 'quiz.js'];
const ctx = { window: {}, document: { addEventListener() {}, getElementById() { return null; }, querySelector() { return null; } }, console, localStorage: { getItem() { return null; }, setItem() {} } };
ctx.self = ctx.window; vm.createContext(ctx);
for (const f of QZ_FILES) {
  const p = path.join(ROOT, 'public', f);
  if (!fs.existsSync(p)) continue;
  try { vm.runInContext(fs.readFileSync(p, 'utf8').replace(/^(\s*)(const|let) /gm, '$1var '), ctx, { filename: f }); } catch (e) { err(`Wer fliegt?: ${f} lädt nicht – ${e.message}`); }
}
const QL = ctx.QUIZ_LEVELS || ctx.window.QUIZ_LEVELS;
const QZ = ctx.QUIZ || ctx.window.QUIZ;
const qzCounts = {};
const GENERAL = ['leicht', 'mittel', 'schwer', 'sehrschwer', 'unmoeglich'];
if (QL && QZ) {
  const ids = QL.map((l) => l.id);
  for (const l of GENERAL) if (!ids.includes(l)) err(`Wer fliegt?: Stufe ${l} fehlt in QUIZ_LEVELS`);
  // Rohdaten: exakt doppelte Zeilen innerhalb der allgemeinen Stufen (QUIZ würde sie still verwerfen)
  const SRC = ['QUIZ_SOURCE', 'QUIZ_MORE', 'QUIZ_MORE2', 'QUIZ_MORE3', 'QUIZ_MORE4', 'QUIZ_SCHOOL', 'QUIZ_SPRACHE', 'QUIZ_MORE5'];
  const rawSeen = new Map();
  for (const name of SRC) {
    const obj = ctx[name];
    if (!obj) continue;
    for (const [lvl, text] of Object.entries(obj)) {
      if (!ids.includes(lvl)) err(`Wer fliegt?: unbekannte Stufe „${lvl}“ in ${name}`);
      for (const line of String(text).split('\n')) {
        if (!line.includes(' | ')) continue;
        const [q, a] = line.split(' | ').map((x) => x.trim());
        if (!q || !a) { err(`Wer fliegt? [${lvl}] unvollständige Zeile: ${line}`); continue; }
        const k = norm(q);
        if (GENERAL.includes(lvl) && rawSeen.has(k)) err(`Wer fliegt?: doppelt „${q}“ (${rawSeen.get(k)} / ${lvl})`);
        if (GENERAL.includes(lvl)) rawSeen.set(k, lvl);
      }
    }
  }
  for (const q of QZ) qzCounts[q.d] = (qzCounts[q.d] || 0) + 1;
  // Umformulierungen in den allgemeinen Stufen: sehr ähnliche Frage mit gleicher Antwort
  const gen = QZ.filter((q) => GENERAL.includes(q.d));
  const byA = new Map();
  for (const q of gen) { const k = ansKey(q.a); if (!k) continue; if (!byA.has(k)) byA.set(k, []); byA.get(k).push(q); }
  for (const [k, list] of byA) {
    if (list.length < 2) continue;
    const lim = /^\d+$/.test(k) ? 0.75 : 0.6;
    for (let i = 0; i < list.length; i++) for (let j = i + 1; j < list.length; j++) {
      const s = jacc(toks(list[i].q), toks(list[j].q));
      if (s >= lim) err(`Wer fliegt? Umformulierung (${s.toFixed(2)}): „${list[i].q}“ [${list[i].d}] ≈ „${list[j].q}“ [${list[j].d}] → ${list[i].a}`);
    }
  }
  const sum = GENERAL.reduce((n, l) => n + (qzCounts[l] || 0), 0);
  if (sum) {
    const pct = Object.fromEntries(GENERAL.map((l) => [l, Math.round(((qzCounts[l] || 0) / sum) * 1000) / 10]));
    const target = { leicht: 25, mittel: 40, schwer: 25, sehrschwer: 8, unmoeglich: 2 };
    for (const l of GENERAL) if (Math.abs(pct[l] - target[l]) > 3) err(`Wer fliegt?: Anteil ${l} = ${pct[l]} % (Ziel ${target[l]} % ±3)`);
    qzCounts._pct = pct;
  }
} else err('Wer fliegt?: QUIZ_LEVELS/QUIZ nicht gefunden');

// ---------- Ausgabe ----------
console.log(`Quiz-Duell: ${total} Fragen in ${bank.BANK.length} Kategorien (${nImg} mit Bild/Pixel).`);
console.log('Wer fliegt?:', JSON.stringify(qzCounts));
if (warns.length) { console.log(`\n${warns.length} Hinweise:`); warns.slice(0, 60).forEach((w) => console.log('  ~', w)); }
if (errors.length) { console.log(`\n${errors.length} FEHLER:`); errors.forEach((e) => console.log('  ✗', e)); process.exit(1); }
console.log('\nquestions: alle Prüfungen bestanden');
