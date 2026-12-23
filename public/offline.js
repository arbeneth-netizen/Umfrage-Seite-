// Offline-Modus: alle Spiele auf EINEM Gerät, ohne Server.
// Zustand liegt im Gerät (localStorage) – Neuladen oder App schließen setzt das Spiel fort.
// Geheimes (Rollen, Antworten, Stimmen) sieht immer nur, wer gerade seine Karte geöffnet hat.
const $ = (id) => document.getElementById(id);
const APP = $('app');
const OFF_KEY = 'votum-offline-v1';
const NAMES_KEY = 'votum-offline-names';
$('logoMark').innerHTML = LOGO_SVG;
$('offMenu').innerHTML = ICONS.menu;

// ---------- Hilfen ----------
const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pick = (a) => a[Math.floor(Math.random() * a.length)];
const rnd = (a, b) => a + Math.random() * (b - a);
const sfx = (k, d) => { try { arenaSfx.play(k, d); } catch {} };
const buzz = (p) => { try { navigator.vibrate && navigator.vibrate(p); } catch {} };
const store = {
  get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
  del(k) { try { localStorage.removeItem(k); } catch {} },
};
let S = store.get(OFF_KEY, null);
const save = () => { if (S) store.set(OFF_KEY, S); else store.del(OFF_KEY); };
const savedNames = () => store.get(NAMES_KEY, []);

// Offline-Spiele (Klassisch + Fragen-Mix = Abstimmung mit unterschiedlichen Fragen)
const OFF_GAMES = {
  vote: { name: 'Spotlight', logo: 'host', min: 3, desc: 'Wer würde am ehesten …? Klassisch, eigene Fragen oder „Wer hat’s gesagt?“.' },
  said: { name: 'Wer hat’s gesagt?', logo: 'said', min: 3, desc: 'Jeder antwortet geheim – dann wird geraten.', variant: true },
  impostor: { name: 'Impostor', logo: 'impostor', min: 3, desc: 'Alle kennen das Wort – nur einer nicht.' },
  quiz: { name: 'Wer fliegt?', logo: 'quiz', min: 2, desc: 'Reihum Quizfragen – wer keine Leben mehr hat, fliegt.' },
  career: { name: 'Wer ist der Spieler?', logo: 'career', min: 2, desc: 'Stationen nacheinander aufdecken – wer errät ihn?' },
  duel: { name: 'Quiz-Duell', logo: 'duel', min: 2, desc: 'Teams, Spielbrett, 100–500 Punkte.' },
  bomb: { name: 'Kaboom', logo: 'bomb', min: 2, desc: 'Antworten, bevor es knallt – mit oder ohne Weitergeben.' },
};
const MODE_MAP = { host: 'vote', open: 'vote', said: 'said', impostor: 'impostor', quiz: 'quiz', career: 'career', duel: 'duel', bomb: 'bomb' };

// ---------- Darstellung ----------
let lastKey = '';
function paint(html, key) {
  APP.innerHTML = html;
  fillGlyphs(APP);
  if (key !== lastKey) { APP.classList.remove('view'); void APP.offsetWidth; APP.classList.add('view'); lastKey = key; }
}
function render() {
  bombLoop(false);
  if (!S || S.mode !== 'bomb' || S.phase === 'end' || S.phase === 'setup') document.body.classList.remove('bo-local');
  $('offClose')?.classList.toggle('hidden', !S || S.phase === 'setup');
  if (!S) return hubView();
  document.body.dataset.mode = S.mode;
  const G = ENGINES[S.mode];
  if (!G) { S = null; save(); return hubView(); }
  if (S.phase === 'setup') return setupView();
  G.view();
  if (S.mode === 'bomb' && S.phase === 'live') bombLoop(true);
}
const head = (title, sub = '') => `<div class="off-head"><img src="/logos/${OFF_GAMES[S.mode].logo}.svg" alt="" width="40" height="40" /><div><div class="eyebrow">${esc(OFF_GAMES[S.mode].name)}</div><h1>${title}</h1>${sub ? `<div class="muted">${sub}</div>` : ''}</div></div>`;
const btn = (act, label, cls = '', extra = '') => `<button type="button" class="${cls}" data-act="${act}" ${extra}>${label}</button>`;

// ---------- Startübersicht ----------
function hubView() {
  delete document.body.dataset.mode;
  paint(`<div class="off-head"><span class="pt-ico" data-gl="phone"></span><div><div class="eyebrow">Lokal</div><h1>Auf einem Gerät spielen</h1><div class="muted">Gerade kein Internet – alle Spiele laufen trotzdem, das Handy wird geteilt.</div></div></div>
    <div class="off-games">${Object.entries(OFF_GAMES).filter(([, g]) => !g.variant).map(([id, g]) => `<button type="button" class="off-game" data-act="pick" data-m="${id}"><img src="/logos/${g.logo}.svg" alt="" width="48" height="48" /><span><b>${esc(g.name)}</b><small>${esc(g.desc)}</small></span></button>`).join('')}</div>
    <p class="hint center" style="margin-top:16px"><a href="/">Zur Startseite</a></p>`, 'hub');
}

// ---------- Einrichtung (für alle gleich: Namen + ein paar Optionen) ----------
function newGame(mode, opt) {
  S = { mode, phase: 'setup', names: savedNames(), opt: Object.assign({}, ENGINES[mode].defaults(), opt || {}) };
  save(); render();
}
function namesHTML() {
  const min = OFF_GAMES[S.mode].min;
  const own = S.mode === 'duel';
  return `<div class="card"><div class="sec-row"><h2 style="margin:0">${own ? 'Teams' : 'Mitspieler'}</h2><span class="muted">${own ? '' : `mind. ${min}`}</span></div>
    ${own ? duelTeamsHTML() : `<form class="off-add" data-form="name"><input type="text" id="offName" maxlength="20" placeholder="Name eingeben" autocomplete="off" autocapitalize="words" enterkeyhint="done" /><button type="submit" class="small">Hinzufügen</button></form>
    <div class="chips off-chips">${S.names.map((n, i) => `<span class="chip" style="--c:${colorFor(i)}"><span class="chip-av">${esc(n.slice(0, 1).toUpperCase())}</span>${esc(n)}<button type="button" data-act="rmname" data-i="${i}" aria-label="${esc(n)} entfernen">✕</button></span>`).join('') || '<span class="muted">Noch niemand eingetragen.</span>'}</div>`}</div>`;
}
function setupView() {
  const G = ENGINES[S.mode];
  const variant = S.mode === 'vote' ? (S.opt.src === 'own' ? 'open' : 'host') : S.mode === 'said' ? 'said' : null;
  const varHTML = variant ? `<div class="card"><div class="sec-label">Variante</div><div class="segmented" data-variant-seg>${[['host', 'Klassisch'], ['open', 'Fragen-Mix'], ['said', 'Wer hat’s gesagt?']].map(([v, t]) => `<button type="button" data-act="variant" data-v="${v}" class="${v === variant ? 'on' : ''}">${t}</button>`).join('')}</div></div>` : '';
  const opts = G.setupHTML ? G.setupHTML() : '';
  // Aus der normalen Einrichtung übernommen: nur noch Spieler prüfen und los – Einstellungen bleiben eingeklappt
  const lobby = S.handoff;
  paint(`${head(lobby ? 'Fast startklar' : 'Auf einem Gerät', lobby ? 'Es fehlt noch etwas – dann geht’s sofort los.' : esc(OFF_GAMES[S.mode].desc))}${lobby ? '' : varHTML}${namesHTML()}
    ${lobby && opts ? `<details class="card off-more"><summary>Einstellungen <span class="muted">übernommen</span></summary>${varHTML}${opts}</details>` : varHTML && lobby ? '' : opts}
    <p class="err" id="offErr"></p>
    <button type="button" class="big" data-act="start">Spiel starten</button>
    <div class="toolbar" style="justify-content:center;margin-top:10px">${btn('hub', 'Anderes Spiel', 'ghost small')}</div>`, 'setup-' + S.mode);
}
function addName(raw) {
  const n = String(raw || '').replace(/\s+/g, ' ').trim().slice(0, 20);
  if (n.length < 1) return;
  if (S.names.some((x) => x.toLowerCase() === n.toLowerCase())) { toast('Den Namen gibt es schon.'); return; }
  S.names.push(n); store.set(NAMES_KEY, S.names); sfx('tap'); save(); render();
  setTimeout(() => $('offName')?.focus(), 20);
}
const segHTML = (key, opts, val) => `<div class="segmented" data-seg="${key}">${opts.map(([v, t]) => `<button type="button" data-v="${v}" class="${String(val) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
const optRow = (label, inner) => `<div class="off-opt"><span>${label}</span>${inner}</div>`;

// ---------- Geheime Karte (Hotseat) ----------
// Schritt 1: „Gib das Handy an …“ – Schritt 2: Inhalt nur für diese Person – Schließen markiert die Karte als erledigt.
function privateSheet({ name, body, doneLabel = 'Karte schließen', onMount, onDone, canDone }) {
  const el = document.createElement('div');
  el.className = 'hs-sheet';
  const ci = S.names.indexOf(name);
  el.innerHTML = `<div class="hs-box" style="--c:${colorFor(ci >= 0 ? ci : 0)}"><div class="hs-step1"><h2>Nur ${esc(name)} schaut hin</h2>
    <button type="button" class="hs-bigcard" data-hs="show" aria-label="Karte aufdecken"><span class="hs-c-av">${esc(name.slice(0, 1).toUpperCase())}</span><b>${esc(name)}</b><small>Antippen oder hochwischen</small></button>
    <button type="button" class="ghost small" data-hs="cancel">Abbrechen</button></div>
    <div class="hs-step2 hidden"><div class="hs-body"></div><button type="button" class="big" data-hs="done">${doneLabel}</button></div></div>`;
  document.body.appendChild(el);
  requestAnimationFrame(() => el.classList.add('in'));
  // Hochwischen auf der Karte deckt auf
  const bc = el.querySelector('.hs-bigcard');
  let y0 = null;
  bc.addEventListener('pointerdown', (e) => { y0 = e.clientY; });
  bc.addEventListener('pointermove', (e) => { if (y0 == null) return; const d = Math.min(0, e.clientY - y0); bc.style.transform = `translateY(${d}px) rotate(${d / 30}deg)`; if (d < -70) { y0 = null; bc.click(); } });
  const reset = () => { y0 = null; bc.style.transform = ''; };
  bc.addEventListener('pointerup', reset); bc.addEventListener('pointercancel', reset);
  const close = () => { el.classList.remove('in'); el.classList.add('out'); setTimeout(() => el.remove(), 200); };
  el.addEventListener('click', (e) => {
    const b = e.target.closest('[data-hs]');
    if (!b) return;
    if (b.dataset.hs === 'cancel') close();
    if (b.dataset.hs === 'show') {
      el.querySelector('.hs-step1').classList.add('hidden');
      const s2 = el.querySelector('.hs-step2');
      s2.classList.remove('hidden');
      s2.querySelector('.hs-body').innerHTML = body();
      fillGlyphs(s2);
      sfx('flip');
      onMount?.(s2);
    }
    if (b.dataset.hs === 'done') {
      if (canDone && !canDone(el)) return;
      onDone?.(el);
      close();
      sfx('ok');
      save(); render();
    }
  });
  return el;
}
// Spielkarten: Rückseite mit Muster + Name, erledigt = umgedreht mit Haken
const cardsHTML = (doneSet, label) => `<div class="hs-cards">${S.names.map((n, i) => {
  const done = doneSet.includes(i);
  return `<button type="button" class="hs-card${done ? ' done' : ''}" data-act="card" data-i="${i}" style="--c:${colorFor(i)}" aria-label="${esc(n)}${done ? ` – ${label}` : ''}">
    <span class="hs-c-idx tl">${esc(n.slice(0, 1).toUpperCase())}</span><span class="hs-c-idx br">${esc(n.slice(0, 1).toUpperCase())}</span>
    <span class="hs-c-back"><span class="hs-c-av">${done ? glyph('check') : esc(n.slice(0, 1).toUpperCase())}</span></span>
    <b>${esc(n)}</b><small>${done ? label : 'Antippen'}</small></button>`;
}).join('')}</div>`;
async function openCard(i, doneSet, open) {
  if (doneSet.includes(i) && !(await appConfirm('Karte wirklich erneut ansehen?', { ok: 'Ja, ansehen' }))) return;
  open();
}

// ======================= ABSTIMMUNG (Klassisch / Fragen-Mix) =======================
const voteCats = () => (typeof CATEGORIES !== 'undefined' ? CATEGORIES : []).filter(schoolOk);
const ENG_VOTE = {
  defaults: () => ({ src: 'cats', cats: voteCats().map((c) => c.id), count: 10, own: '' }),
  setupHTML() {
    const o = S.opt;
    return `<div class="card"><h2 style="margin:0 0 10px">Fragen</h2>
      ${optRow('Woher', segHTML('src', [...(o.list?.length ? [['list', `Ausgewählt (${o.list.length})`]] : []), ['cats', 'Vorschläge'], ['own', 'Eigene Fragen']], o.src))}
      ${o.src === 'list' ? '' : o.src === 'cats' ? `<div class="chips off-catchips">${voteCats().map((c) => `<button type="button" class="off-cat${o.cats.includes(c.id) ? ' on' : ''}" data-act="cat" data-id="${c.id}">${esc(c.name)}</button>`).join('')}</div>
        ${optRow('Anzahl', segHTML('count', [[5, '5'], [10, '10'], [15, '15']], o.count))}`
        : `<textarea id="offOwn" rows="5" placeholder="Eine Frage pro Zeile, z. B.\nWer würde am ehesten verschlafen?">${esc(o.own)}</textarea>`}</div>`;
  },
  check() {
    const o = S.opt;
    if (o.src === 'list') return o.list?.length ? '' : 'Keine Fragen übernommen.';
    if (o.src === 'own') { o.own = $('offOwn')?.value || o.own; if (!o.own.split('\n').some((x) => x.trim())) return 'Bitte mindestens eine Frage eintragen.'; }
    else if (!o.cats.length) return 'Bitte mindestens eine Kategorie wählen.';
    return '';
  },
  start() {
    const o = S.opt;
    const qs = o.src === 'list' ? o.list.slice() : o.src === 'own' ? o.own.split('\n').map((x) => x.trim()).filter(Boolean) : shuffle(voteCats().filter((c) => o.cats.includes(c.id)).flatMap((c) => c.questions)).slice(0, o.count);
    Object.assign(S, { phase: 'vote', qs, k: 0, votes: {}, hist: [] });
  },
  view() {
    const q = S.qs[S.k];
    if (S.phase === 'vote') {
      const done = Object.keys(S.votes).map(Number);
      const all = done.length >= S.names.length;
      return paint(`${head(`Frage ${S.k + 1} von ${S.qs.length}`)}<div class="card off-q">${esc(q)}</div>
        <div class="sec-label">Jeder tippt auf seinen Namen und stimmt geheim ab</div>${cardsHTML(done, 'Abgestimmt')}
        ${all ? btn('result', 'Ergebnis zeigen', 'big') : done.length ? `<div class="toolbar" style="justify-content:center">${btn('result', `Schon auswerten (${done.length}/${S.names.length})`, 'ghost small')}</div>` : ''}`, `vote-${S.k}`);
    }
    if (S.phase === 'result') {
      const counts = S.names.map((_, i) => Object.values(S.votes).filter((v) => v === i).length);
      return paint(`${head(`Frage ${S.k + 1} von ${S.qs.length}`)}<div class="card off-q small">${esc(q)}</div><div class="card">${resultsHTML(S.names, counts)}</div>
        ${btn('next', S.k + 1 < S.qs.length ? 'Nächste Frage' : 'Zum Ergebnis', 'big')}`, `res-${S.k}`);
    }
    if (S.phase === 'end') {
      return paint(`${head('Fertig!')}<div class="card"><div class="sec-label">Alle Fragen</div>${S.hist.map((h) => `<div class="off-hist"><span>${esc(h.q)}</span><b>${h.top.length ? h.top.map((i) => esc(S.names[i])).join(', ') : '–'}</b></div>`).join('')}</div>${endButtons()}`, 'end');
    }
  },
  card(i) {
    const done = Object.keys(S.votes).map(Number);
    openCard(i, done, () => {
      let choice = S.votes[i] ?? null;
      privateSheet({
        name: S.names[i], doneLabel: 'Stimme abgeben',
        body: () => `<div class="off-q small">${esc(S.qs[S.k])}</div><div class="off-votes">${S.names.map((n, j) => `<button type="button" class="vote-btn${choice === j ? ' chosen' : ''}" data-v="${j}" style="--c:${colorFor(j)}">${esc(n)}</button>`).join('')}</div>`,
        onMount: (el) => el.addEventListener('click', (e) => { const b = e.target.closest('[data-v]'); if (!b) return; choice = +b.dataset.v; el.querySelectorAll('[data-v]').forEach((x) => x.classList.toggle('chosen', x === b)); sfx('vote'); }),
        canDone: () => { if (choice == null) { toast('Bitte erst jemanden antippen.'); return false; } return true; },
        onDone: () => { S.votes[i] = choice; },
      });
    });
  },
  act(a) {
    if (a === 'result') { S.phase = 'result'; sfx('reveal'); }
    if (a === 'next') {
      const counts = S.names.map((_, i) => Object.values(S.votes).filter((v) => v === i).length);
      const max = Math.max(...counts);
      S.hist.push({ q: S.qs[S.k], top: max > 0 ? counts.map((c, i) => (c === max ? i : -1)).filter((i) => i >= 0) : [] });
      S.votes = {};
      if (S.k + 1 < S.qs.length) { S.k++; S.phase = 'vote'; sfx('turn'); } else { S.phase = 'end'; sfx('win'); }
    }
  },
};

// ======================= WER HAT'S GESAGT? =======================
const saidPrompts = () => (typeof PROMPT_CATEGORIES !== 'undefined' ? PROMPT_CATEGORIES : []).filter(schoolOk).flatMap((c) => c.questions);
const ENG_SAID = {
  defaults: () => ({}),
  start() {
    const ps = shuffle(S.opt.prompts?.length ? S.opt.prompts : saidPrompts());
    Object.assign(S, { phase: 'write', prompts: S.names.map((_, i) => ps[i % ps.length]), answers: {}, order: [], k: 0, shown: false, round: (S.round || 0) + 1 });
  },
  view() {
    if (S.phase === 'write') {
      const done = Object.keys(S.answers).map(Number);
      return paint(`${head('Geheim antworten', 'Jeder bekommt eine eigene Frage')}${cardsHTML(done, 'Beantwortet')}
        ${done.length >= S.names.length ? btn('eval', 'Auswertung starten', 'big') : ''}`, 'write');
    }
    if (S.phase === 'eval') {
      const i = S.order[S.k];
      return paint(`${head(`Aussage ${S.k + 1} von ${S.order.length}`)}<div class="card off-quote"><div class="muted">${esc(S.prompts[i])}</div><blockquote>„${esc(S.answers[i])}“</blockquote></div>
        ${S.shown ? `<div class="card off-author win" style="--c:${colorFor(i)}"><span class="hs-c-av">${esc(S.names[i].slice(0, 1).toUpperCase())}</span><div><small>Gesagt hat es</small><b>${esc(S.names[i])}</b></div></div>${btn('nextq', S.k + 1 < S.order.length ? 'Nächste Aussage' : 'Fertig', 'big')}`
        : `<p class="center muted">Wer hat das geschrieben? Erst raten, dann auflösen.</p>${btn('show', 'Auflösen', 'big')}`}`, `eval-${S.k}`);
    }
    if (S.phase === 'end') {
      return paint(`${head('Alle Aussagen')}<div class="card">${S.order.map((i) => `<div class="off-hist"><span>„${esc(S.answers[i])}“</span><b>${esc(S.names[i])}</b></div>`).join('')}</div>
        ${btn('again', 'Neue Runde (neue Fragen)', 'big')}${endButtons(true)}`, 'end');
    }
  },
  card(i) {
    const done = Object.keys(S.answers).map(Number);
    openCard(i, done, () => {
      privateSheet({
        name: S.names[i], doneLabel: 'Bestätigen',
        body: () => `<div class="sec-label">Deine Frage</div><div class="off-q small">${esc(S.prompts[i])}</div><textarea class="hs-input" maxlength="300" rows="4" placeholder="Deine ehrliche Antwort">${esc(S.answers[i] || '')}</textarea><p class="hint">Bleibt anonym, bis aufgelöst wird.</p>`,
        onMount: (el) => setTimeout(() => el.querySelector('textarea')?.focus(), 50),
        canDone: (el) => { const v = el.querySelector('textarea').value.trim(); if (v.length < 2) { toast('Bitte eine Antwort schreiben.'); return false; } return true; },
        onDone: (el) => { S.answers[i] = el.querySelector('textarea').value.trim().slice(0, 300); },
      });
    });
  },
  act(a) {
    if (a === 'eval') { S.order = shuffle(Object.keys(S.answers).map(Number)); S.k = 0; S.shown = false; S.phase = 'eval'; sfx('start'); }
    if (a === 'show') { S.shown = true; sfx('reveal'); setTimeout(() => celebrate(document.querySelector('.off-author')), 50); }
    if (a === 'nextq') { if (S.k + 1 < S.order.length) { S.k++; S.shown = false; sfx('turn'); } else { S.phase = 'end'; sfx('win'); } }
    if (a === 'again') ENG_SAID.start();
  },
};

// ======================= IMPOSTOR =======================
// Hinweise zu einem Wort: eigene Hinweiswörter (decks-hints.js) > Oberbegriff > Deckname – nie leer, nie „undefined“
function impHints(w, group, deck) {
  const own = typeof DECK_HINTS === 'object' && DECK_HINTS[w] ? DECK_HINTS[w].split(',').map((t) => t.trim()).filter(Boolean) : [];
  for (const x of [group, deck]) if (x && own.length < 3 && !own.includes(x)) own.push(x);
  return own.slice(0, 3);
}
// Zuletzt gespielte Wörter (geräteübergreifend über mehrere Spiele) – damit nicht ständig dieselben kommen
const IMP_RECENT = 'votum-imp-recent';
const ENG_IMP = {
  // hint: 0 = kein Hinweis, 1–3 = so viele Hinweiswörter
  defaults: () => ({ decks: (typeof DECKS !== 'undefined' ? DECKS : []).slice(0, 4).map((d) => d.id), imps: 1, hint: 0 }),
  setupHTML() {
    const o = S.opt;
    return `<div class="card"><h2 style="margin:0 0 10px">Wörter</h2><div class="chips off-catchips">${DECKS.map((d) => `<button type="button" class="off-cat${o.decks.includes(d.id) ? ' on' : ''}" data-act="deck" data-id="${d.id}">${esc(d.name)}</button>`).join('')}</div>
      ${optRow('Impostor', segHTML('imps', [[1, '1'], [2, '2']], o.imps))}
      ${optRow('Hinweise für Impostor', segHTML('hint', [[0, 'Keine'], [1, '1'], [2, '2'], [3, '3']], +o.hint || 0))}</div>`;
  },
  check() { if (!S.opt.decks.length && !S.opt.words?.length) return 'Bitte mindestens ein Deck wählen.'; if (S.opt.imps >= S.names.length - 1) return 'Zu wenige Spieler für 2 Impostor.'; return ''; },
  start() { S.used = S.used || []; S.score = S.score || {}; ENG_IMP.round(); },
  round() {
    const norm = (w, h, deck, hs) => ({ w, h: h || '', deck: deck || '', hs: (Array.isArray(hs) && hs.filter(Boolean).length ? hs.filter(Boolean) : impHints(w, h, deck)).slice(0, 3) });
    const words = (S.opt.words?.length ? S.opt.words.map((x) => norm(x.w, x.h, x.d, x.hs)) : DECKS.filter((d) => S.opt.decks.includes(d.id)).flatMap((d) => d.words.map((x) => norm(x.w, x.h, d.name, x.hs)))).filter((x) => x.w);
    const recent = store.get(IMP_RECENT, []);
    let pool = words.filter((w) => !S.used.includes(w.w) && !recent.includes(w.w));
    if (!pool.length) pool = words.filter((w) => !S.used.includes(w.w));
    if (!pool.length) { S.used = []; pool = words; }
    const w = pick(pool);
    S.used.push(w.w);
    store.set(IMP_RECENT, [w.w, ...recent.filter((x) => x !== w.w)].slice(0, Math.min(150, Math.floor(words.length / 2))));
    Object.assign(S, { phase: 'cards', word: w, imps: shuffle(S.names.map((_, i) => i)).slice(0, S.opt.imps), seen: [], starter: Math.floor(Math.random() * S.names.length), suspect: null });
  },
  view() {
    if (S.phase === 'cards') {
      const all = S.seen.length >= S.names.length;
      return paint(`${head('Karten ansehen', 'Jeder schaut geheim auf seine Karte')}${cardsHTML(S.seen, 'Gesehen')}${all ? btn('talk', 'Alle haben geschaut – los geht’s', 'big') : ''}`, 'cards');
    }
    if (S.phase === 'talk') {
      return paint(`${head('Reihum beschreiben')}<div class="card center off-big"><small>Es beginnt</small><b>${esc(S.names[S.starter])}</b><p class="muted">Jeder sagt ein Wort zum Begriff. Danach wird diskutiert.</p></div>${btn('vote', 'Abstimmen: Wer ist der Impostor?', 'big')}`, 'talk');
    }
    if (S.phase === 'vote') {
      return paint(`${head('Wer ist der Impostor?', 'Einigt euch und tippt auf den Verdächtigen')}<div class="off-votes">${S.names.map((n, i) => `<button type="button" class="vote-btn" data-act="suspect" data-i="${i}" style="--c:${colorFor(i)}">${esc(n)}</button>`).join('')}</div>`, 'vote');
    }
    if (S.phase === 'reveal') {
      const caught = S.imps.includes(S.suspect);
      return paint(`${head(caught ? 'Erwischt!' : 'Daneben!')}<div class="card center off-big ${caught ? 'win' : ''}"><small>${caught ? `${esc(S.names[S.suspect])} war Impostor` : `${esc(S.names[S.suspect])} war es nicht`}</small>
        <b>${S.imps.map((i) => esc(S.names[i])).join(' & ')}</b><p class="muted">${S.imps.length > 1 ? 'waren die Impostor' : 'war der Impostor'} · Das Wort: <b>${esc(S.word.w)}</b></p></div>
        ${btn('again', 'Nächste Runde', 'big')}${endButtons(true)}`, 'reveal');
    }
  },
  card(i) {
    openCard(i, S.seen, () => {
      const imp = S.imps.includes(i);
      privateSheet({
        name: S.names[i],
        body: () => imp
          ? `<div class="hs-role imp">${ICONS.impostor}<b>Du bist der Impostor</b>${impHintHTML()}</div>`
          : `<div class="hs-role"><small>Dein Wort</small><b>${esc(S.word.w)}</b>${S.word.deck ? `<small>${esc(S.word.deck)}</small>` : ''}</div>`,
        onDone: () => { if (!S.seen.includes(i)) S.seen.push(i); },
      });
    });
  },
  act(a, b) {
    if (a === 'talk') { S.phase = 'talk'; sfx('start'); }
    if (a === 'vote') { S.phase = 'vote'; sfx('turn'); }
    if (a === 'suspect') { S.suspect = +b.dataset.i; S.phase = 'reveal'; const c = S.imps.includes(S.suspect); sfx(c ? 'win' : 'lose'); if (c) setTimeout(() => celebrate(document.querySelector('.off-big')), 50); }
    if (a === 'again') ENG_IMP.round();
  },
};

function impHintHTML() {
  const n = S.opt.hint === true ? 1 : Math.min(3, Math.max(0, +S.opt.hint || 0));
  const list = (S.word.hs || []).filter((x) => x && x !== 'undefined').slice(0, n);
  if (!n || !list.length) return '<small>Lass dir nichts anmerken.</small>';
  return `<div class="hs-hints"><small>${list.length === 1 ? 'Dein Hinweis' : 'Deine Hinweise'}</small><div>${list.map((h) => `<span>${esc(h)}</span>`).join('')}</div></div>`;
}

// ======================= WER FLIEGT? =======================
const quizLevels = () => (typeof QUIZ_LEVELS !== 'undefined' ? QUIZ_LEVELS : []);
const ENG_QUIZ = {
  defaults: () => ({ lives: 2, levels: isSchool() ? ['schule'] : ['leicht', 'mittel'] }),
  setupHTML() {
    const o = S.opt;
    return `<div class="card"><h2 style="margin:0 0 10px">Fragen</h2><div class="chips off-catchips">${quizLevels().map((l) => `<button type="button" class="off-cat${o.levels.includes(l.id) ? ' on' : ''}" data-act="level" data-id="${l.id}">${esc(l.name)}</button>`).join('')}</div>
      ${optRow('Leben', segHTML('lives', [[1, '1'], [2, '2'], [3, '3']], o.lives))}</div>`;
  },
  check() { return S.opt.levels.length ? '' : 'Bitte mindestens eine Stufe wählen.'; },
  start() { Object.assign(S, { phase: 'ask', lives: S.names.map(() => S.opt.lives), turn: 0, used: [], showA: false, last: null }); ENG_QUIZ.nextQ(); },
  nextQ() {
    let pool = QUIZ.filter((q) => S.opt.levels.includes(q.d) && !S.used.includes(q.q));
    if (!pool.length) { S.used = []; pool = QUIZ.filter((q) => S.opt.levels.includes(q.d)); }
    S.q = pick(pool); S.used.push(S.q.q); S.showA = false;
  },
  alive: () => S.lives.map((l, i) => (l > 0 ? i : -1)).filter((i) => i >= 0),
  view() {
    const hearts = `<div class="off-lives">${S.names.map((n, i) => `<span class="${S.lives[i] > 0 ? '' : 'out'}${i === S.turn && S.phase === 'ask' ? ' turn' : ''}" style="--c:${colorFor(i)}"><b>${esc(n)}</b><i>${'♥'.repeat(S.lives[i])}${'♡'.repeat(Math.max(0, S.opt.lives - S.lives[i]))}</i></span>`).join('')}</div>`;
    if (S.phase === 'ask') {
      return paint(`${head(`Frage an ${esc(S.names[S.turn])}`)}${hearts}<div class="card off-q">${esc(S.q.q)}</div>
        <div class="off-sol${S.showA ? ' on' : ''}" data-act="sol">${S.showA ? `<small>Lösung</small><b>${esc(S.q.a)}</b>` : 'Lösung zeigen (nur Moderator)'}</div>
        <div class="off-judge">${btn('wrong', `${glyph('x')}Falsch`, 'danger')}${btn('right', `${glyph('check')}Richtig`, 'ok')}</div>`, `ask-${S.used.length}`);
    }
    if (S.phase === 'out') {
      return paint(`${head(`${esc(S.names[S.last])} fliegt!`)}${hearts}<div class="card center off-big"><small>Richtige Antwort</small><b>${esc(S.q.a)}</b></div>${btn('cont', 'Weiter', 'big')}`, 'out');
    }
    if (S.phase === 'end') {
      const w = ENG_QUIZ.alive()[0];
      return paint(`${head('Gewonnen!')}<div class="card center off-big win"><small>Als Letzte(r) übrig</small><b>${esc(S.names[w] ?? '–')}</b></div>${endButtons()}`, 'end');
    }
  },
  advance() {
    const alive = ENG_QUIZ.alive();
    if (alive.length <= 1) { S.phase = 'end'; sfx('win'); setTimeout(() => celebrate(document.querySelector('.off-big')), 60); return; }
    let t = S.turn;
    do t = (t + 1) % S.names.length; while (S.lives[t] <= 0);
    S.turn = t; S.phase = 'ask'; ENG_QUIZ.nextQ();
  },
  act(a) {
    if (a === 'sol') { S.showA = !S.showA; return; }
    if (a === 'right') { sfx('right'); buzz(20); ENG_QUIZ.advance(); }
    if (a === 'wrong') {
      sfx('wrong'); buzz([40, 30, 40]);
      S.lives[S.turn]--;
      if (S.lives[S.turn] <= 0) { S.last = S.turn; S.phase = 'out'; sfx('lose', 0.3); } else ENG_QUIZ.advance();
    }
    if (a === 'cont') ENG_QUIZ.advance();
  },
};

// ======================= WER IST DER SPIELER? =======================
const ENG_CAREER = {
  // mod: true = Moderator bedient das Handy und sieht die Lösung die ganze Zeit · false = alle gemeinsam, Lösung erst beim Auflösen
  defaults: () => ({ rounds: 10, mod: true, auto: false, autoSec: 8, scoring: 'clubs', crestOnly: false, crests: {} }),
  setupHTML() {
    const o = S.opt;
    return `<div class="card">${optRow('Moderator', segHTML('mod', [['true', 'Mit Moderator'], ['false', 'Ohne Moderator']], String(o.mod)))}
      ${optRow('Runden', `<input type="number" class="sec-in" data-opt="rounds" min="1" max="100" value="${o.rounds || 10}" inputmode="numeric" />`)}
      ${optRow('Nächste Station', segHTML('auto', [['false', 'Antippen'], ['true', 'Automatisch']], String(o.auto)))}
      ${o.auto ? optRow('Sekunden pro Station', `<input type="number" class="sec-in" data-opt="autoSec" min="2" max="60" value="${o.autoSec || 8}" inputmode="numeric" />`) : ''}</div>`;
  },
  start() {
    const n = Math.min(CAREERS.length, Math.max(1, Math.round(+S.opt.rounds) || 10));
    Object.assign(S, { phase: 'clue', pool: shuffle(CAREERS.map((_, i) => i)).slice(0, n), k: 0, step: 1, score: S.names.map(() => 0), solved: null, gain: 0, hideSol: false, log: [] });
    // Wappen dieser Spieler jetzt (mit Netz) laden – der Service Worker legt sie ab, damit sie auch ohne Internet da sind
    if (navigator.onLine) for (const club of new Set(S.pool.flatMap((i) => CAREERS[i].stints.map((st) => st.club)))) { const u = crestUrl(club); if (u && u.startsWith('/')) fetch(u).catch(() => {}); }
  },
  view() {
    const c = CAREERS[S.pool[S.k]];
    const total = c.stints.length;
    const mod = S.opt.mod !== false;
    const shown = S.phase === 'clue' ? S.step : total;
    const station = (st, i, isNew) => `<li class="cr-st${st.loan ? ' loan' : ''}${isNew ? ' new' : ''}">${careerCrest(st.club)}<span class="cr-club">${S.opt.crestOnly && S.phase === 'clue' && !mod ? '' : `<b>${esc(st.club)}</b>`}<span>${esc(st.years || '')}${st.loan ? ' · Leihe' : ''}</span></span></li>`;
    // Moderator sieht alle Stationen (verdeckte gedimmt), die Gruppe nur die aufgedeckten
    const list = c.stints.map((st, i) => (i < shown ? station(st, i, i === shown - 1 && S.phase === 'clue')
      : S.phase !== 'clue' ? '' : mod ? `<li class="cr-st mod-next">${careerCrest(st.club)}<span class="cr-club"><b>${esc(st.club)}</b><span>${esc(st.years || '')} · noch verdeckt</span></span></li>`
      : `<li class="cr-st hidden-st"><span class="cr-q">?</span><span class="cr-club"><b>Station ${i + 1}</b></span></li>`)).join('');
    const pts = careerPts(c);
    const roundTxt = `Spieler ${S.k + 1} von ${S.pool.length}`;
    // Punkte: jederzeit vergeben – Name antippen = richtig erraten (+ aktuelle Punkte), ± korrigiert ohne aufzulösen
    const board = `<div class="cr-board">${S.names.map((n, i) => `<div class="cr-pl" style="--c:${colorFor(i)}">
        <button type="button" class="cr-pl-main" data-act="award" data-i="${i}" ${S.phase !== 'clue' ? 'disabled' : ''}><b>${esc(n)}</b><i>${S.score[i]}</i></button>
        <span class="cr-pl-adj"><button type="button" data-act="adj" data-i="${i}" data-d="-1" aria-label="${esc(n)} minus 1">−</button><button type="button" data-act="adj" data-i="${i}" data-d="1" aria-label="${esc(n)} plus 1">+</button></span></div>`).join('')}</div>`;
    if (S.phase === 'clue') {
      const sol = mod ? `<div class="cr-sol${S.hideSol ? ' veiled' : ''}"><div><small>Gesucht · nur für den Moderator</small><b>${S.hideSol ? '••••••' : esc(c.name)}</b>${S.hideSol ? '' : `<span>${esc(c.pos)} · ${esc(c.nation)}</span>`}</div>${btn('veil', S.hideSol ? 'Zeigen' : 'Verdecken', 'ghost small')}</div>` : '';
      return paint(`${head(roundTxt, `${esc(c.pos)} · Station ${S.step} von ${total} · jetzt ${pts} ${pts === 1 ? 'Punkt' : 'Punkte'}`)}${sol}
        <div class="sec-label cr-board-label">${mod ? 'Richtig geraten? Namen antippen = +' + pts : 'Punkte'}</div>${board}
        ${S.opt.auto && S.step < total ? `<div class="cr-tick" style="--sec:${S.opt.autoSec || 8}s"><i></i></div>` : ''}<ol class="off-career cr-pitch${mod ? ' mod' : ''}">${list}</ol>
        <div class="off-judge">${S.step < total ? btn('more', 'Nächste Station', mod ? '' : 'ghost') : ''}${mod ? '' : btn('guess', `${glyph('check')}Erraten!`, 'ok')}</div>
        <div class="toolbar" style="justify-content:center">${btn('reveal', mod ? 'Niemand weiß es – auflösen' : 'Auflösen', 'ghost small')}</div>`, `clue-${S.k}`);
    }
    if (S.phase === 'solved') {
      const last = S.k + 1 >= S.pool.length;
      return paint(`${head(esc(c.name), `${roundTxt} · ${esc(c.pos)} · ${esc(c.nation)}`)}
        ${S.solved != null ? `<div class="card center off-big win"><small>Erraten von</small><b>${esc(S.names[S.solved])}</b><p class="muted">+${S.gain} ${S.gain === 1 ? 'Punkt' : 'Punkte'}</p></div>` : `<div class="card center off-big"><small>Niemand hat ihn erraten</small><b>${esc(c.name)}</b>${btn('lateaward', 'Doch erraten – Punkte geben', 'ghost small')}</div>`}
        <div class="sec-label cr-board-label">Punkte korrigieren</div>${board}<ol class="off-career cr-pitch">${list}</ol>
        ${btn('nextc', last ? 'Zum Endstand' : 'Nächster Spieler', 'big')}`, `solved-${S.k}`);
    }
    if (S.phase === 'end') {
      return paint(`${head('Endstand', `${S.pool.length} ${S.pool.length === 1 ? 'Runde' : 'Runden'} gespielt`)}<div class="card">${scoreboardHTML(S.names, S.names.map((_, i) => ({ name: i, pts: S.score[i] })).sort((a, b) => b.pts - a.pts))}</div>${endButtons()}`, 'end');
    }
  },
  act(a, el) {
    const c = CAREERS[S.pool[S.k]];
    const solve = (i) => {
      S.solved = i; S.gain = careerPts(c); S.score[i] += S.gain; S.phase = 'solved';
      S.log.push({ k: S.k, by: i, pts: S.gain });
      sfx('right'); save(); render(); setTimeout(() => celebrate(document.querySelector('.off-big')), 60);
    };
    if (a === 'more' && S.step < c.stints.length) { S.step++; careerTimer = 0; sfx('flip'); }
    if (a === 'veil') S.hideSol = !S.hideSol;
    if (a === 'reveal') { S.solved = null; S.gain = 0; S.phase = 'solved'; sfx('reveal'); }
    if (a === 'award' && S.phase === 'clue') return solve(+el.dataset.i);
    if (a === 'adj') { const i = +el.dataset.i; S.score[i] = Math.max(-999, S.score[i] + (+el.dataset.d)); sfx('tap'); }
    if (a === 'guess' || a === 'lateaward') {
      const pts = a === 'lateaward' ? 1 : careerPts(c);
      appDialog({ title: 'Wer hat ihn erraten?', text: `+${pts} ${pts === 1 ? 'Punkt' : 'Punkte'}`, actions: [...S.names.map((n, i) => ({ id: i, label: n, kind: 'ghost' })), { id: null, label: 'Abbrechen', kind: 'ghost' }] }).then((i) => {
        if (i == null) return;
        if (a === 'guess') return solve(i);
        S.solved = i; S.gain = pts; S.score[i] += pts; S.log.push({ k: S.k, by: i, pts }); sfx('right'); save(); render();
      });
      return;
    }
    if (a === 'nextc') { if (S.k + 1 < S.pool.length) { S.k++; S.step = 1; S.solved = null; S.gain = 0; S.phase = 'clue'; careerTimer = 0; sfx('turn'); } else { S.phase = 'end'; sfx('win'); } }
  },
};
let careerTimer = 0;
setInterval(() => {
  if (!S || S.mode !== 'career' || S.phase !== 'clue' || !S.opt.auto || document.querySelector('.app-dialog-bg')) { careerTimer = 0; return; }
  careerTimer += 1;
  if (careerTimer >= (S.opt.autoSec || 8)) { careerTimer = 0; const c = CAREERS[S.pool[S.k]]; if (S.step < c.stints.length) { S.step++; sfx('flip'); save(); render(); } }
}, 1000);

// Wappen: dieselben wie online (zentral auf dem Server, eigene Uploads aus diesem Gerät)
const crestImgs = store.get('career-crest-img', {});
const crestUrl = (club) => crestImgs[club] || S.opt.crests?.[club] || '';
const careerCrest = (club) => (typeof crestHTML === 'function' && typeof clubStyle === 'function' ? crestHTML({ ...clubStyle(club), img: crestUrl(club) }, { size: 40 }) : '');
const careerPts = (c) => (S.opt.scoring === 'one' ? 1 : Math.max(1, c.stints.length - S.step + 1));

// ======================= QUIZ-DUELL =======================
const DUEL_COLORS = [['Blau', '#3B82F6'], ['Rot', '#EF4444'], ['Grün', '#22C55E'], ['Gelb', '#EAB308'], ['Lila', '#A855F7'], ['Orange', '#F97316'], ['Türkis', '#14B8A6'], ['Pink', '#EC4899']];
const duelCats = () => (typeof OFFLINE_DUEL !== 'undefined' ? OFFLINE_DUEL : []);
function duelTeamsHTML() {
  const t = S.opt.teams;
  return `${optRow('Anzahl Teams', segHTML('teamCount', [[2, '2'], [3, '3'], [4, '4']], t.length))}
    <div class="off-teams">${t.map((name, i) => `<label class="off-team" style="--c:${DUEL_COLORS[i][1]}"><span class="sw"></span><input type="text" data-team="${i}" maxlength="24" value="${esc(name)}" /></label>`).join('')}</div>`;
}
const ENG_DUEL = {
  defaults: () => ({ teams: ['Team Blau', 'Team Rot'], teamMode: 'teams', rounds: null, pen: null }),
  check() { return duelCats().length >= 5 ? '' : 'Die Quiz-Inhalte sind noch nicht geladen – einmal online öffnen.'; },
  // Dieselben Einstellungen wie online: Teams oder jeder für sich, Runden mit eigenen Punktwerten, gewählte Kategorien, Minuspunkte
  start() {
    if (!S.players) S.players = S.names.slice();
    S.names = S.opt.teamMode === 'solo' && S.players.length >= 2 ? S.players.slice(0, 8) : S.opt.teams.slice();
    S.rIdx = 0; S.usedQ = [];
    ENG_DUEL.board();
    Object.assign(S, { phase: 'board', turn: 0, scores: S.names.map(() => 0), cur: null, showA: false, wrongOnce: false });
  },
  rounds: () => (Array.isArray(S.opt.rounds) && S.opt.rounds.length ? S.opt.rounds : [{ values: [100, 200, 300, 400, 500], cats: [] }]),
  board() {
    const R = ENG_DUEL.rounds()[S.rIdx];
    const all = duelCats();
    const chosen = (R.cats || []).map((id) => all.find((c) => c.id === id)).filter(Boolean);
    const cats = [...chosen, ...shuffle(all.filter((c) => !chosen.includes(c)))].slice(0, 5);
    const used = new Set(S.usedQ);
    S.board = cats.map((c) => ({ name: c.name, color: c.color, cells: [1, 2, 3, 4, 5].map((lvl, r) => {
      const q = shuffle(c.qs.filter((x) => x.l === lvl && !used.has(x.q)))[0] || shuffle(c.qs.filter((x) => !used.has(x.q)))[0] || c.qs[0];
      used.add(q.q);
      return { q: q.q, a: q.a, x: q.x, v: R.values?.[r] || lvl * 100, by: -1, done: false };
    }) }));
    S.usedQ = [...used];
  },
  penalty(v) { const p = S.opt.pen; if (!p || !p.on) return 0; return p.kind === 'half' ? Math.round(v / 2) : p.kind === 'full' ? v : Math.max(0, +p.amount || 0); },
  view() {
    const scores = `<div class="off-score">${S.names.map((n, i) => `<span class="${i === S.turn ? 'turn' : ''}" style="--c:${DUEL_COLORS[i][1]}"><b>${esc(n)}</b><i>${S.scores[i]}</i></span>`).join('')}</div>`;
    if (S.phase === 'board') {
      return paint(`${scores}<div class="off-turn" style="--c:${DUEL_COLORS[S.turn][1]}"><b>${esc(S.names[S.turn])}</b> ist am Zug</div>
        <div class="off-board">${S.board.map((c) => `<div class="ob-h" style="--cc:${c.color}">${esc(c.name)}</div>`).join('')}
        ${[0, 1, 2, 3, 4].map((r) => S.board.map((c, ci) => { const x = c.cells[r]; return `<button type="button" class="ob-c${x.done ? ' done' : ''}" data-act="cell" data-c="${ci}" data-r="${r}" ${x.done ? 'disabled' : ''} style="${x.by >= 0 ? `--tc:${DUEL_COLORS[x.by][1]}` : ''}">${x.done ? '' : x.v}</button>`; }).join('')).join('')}</div>`, 'board');
    }
    if (S.phase === 'q') {
      const c = S.board[S.cur.c], x = c.cells[S.cur.r];
      const steal = S.wrongOnce;
      return paint(`${scores}<div class="card off-dq" style="--cc:${c.color}"><div class="odq-h"><span>${esc(c.name)}</span><b>${x.v}</b></div><div class="odq-q">${esc(x.q)}</div></div>
        <div class="off-sol${S.showA ? ' on' : ''}" data-act="sol">${S.showA ? `<small>Lösung</small><b>${esc(x.a)}</b>${x.x ? `<span>${esc(x.x)}</span>` : ''}` : 'Lösung zeigen (nur Moderator)'}</div>
        ${steal ? `<div class="sec-label center">Falsch! Wer klaut?</div><div class="off-votes">${S.names.map((n, i) => (i === S.turn ? '' : `<button type="button" class="vote-btn" data-act="steal" data-i="${i}" style="--c:${DUEL_COLORS[i][1]}">${esc(n)} richtig</button>`)).join('')}<button type="button" class="vote-btn" data-act="steal" data-i="-1">Niemand</button></div>`
        : `<div class="off-turn" style="--c:${DUEL_COLORS[S.turn][1]}"><b>${esc(S.names[S.turn])}</b> antwortet</div><div class="off-judge">${btn('dwrong', `${glyph('x')}Falsch`, 'danger')}${btn('dright', `${glyph('check')}Richtig`, 'ok')}</div>`}`, `q-${S.cur.c}-${S.cur.r}`);
    }
    if (S.phase === 'roundEnd') {
      return paint(`${head(`Runde ${S.rIdx + 1} geschafft`)}${scores}${btn('nextround', `Runde ${S.rIdx + 2} starten`, 'big')}`, `re-${S.rIdx}`);
    }
    if (S.phase === 'end') {
      const order = S.names.map((_, i) => i).sort((a, b) => S.scores[b] - S.scores[a]);
      return paint(`${head('Endstand')}<div class="card center off-big win" style="--c:${DUEL_COLORS[order[0]][1]}"><small>Gewinner</small><b>${esc(S.names[order[0]])}</b><p class="muted">${S.scores[order[0]]} Punkte</p></div>
        <div class="card">${order.map((i, k) => `<div class="off-hist"><span>${k + 1}. ${esc(S.names[i])}</span><b>${S.scores[i]}</b></div>`).join('')}</div>${endButtons()}`, 'end');
    }
  },
  finish(winner) {
    const x = S.board[S.cur.c].cells[S.cur.r];
    x.done = true; x.by = winner;
    if (winner >= 0) S.scores[winner] += x.v;
    S.turn = (S.turn + 1) % S.names.length;
    S.cur = null; S.wrongOnce = false; S.showA = false;
    const full = S.board.every((c) => c.cells.every((y) => y.done));
    S.phase = !full ? 'board' : S.rIdx + 1 < ENG_DUEL.rounds().length ? 'roundEnd' : 'end';
    if (S.phase === 'end') { sfx('win', 0.4); setTimeout(() => celebrate(document.querySelector('.off-big')), 80); }
  },
  act(a, b) {
    if (a === 'cell') { S.cur = { c: +b.dataset.c, r: +b.dataset.r }; S.phase = 'q'; S.showA = false; S.wrongOnce = false; sfx('pick'); }
    if (a === 'sol') { S.showA = !S.showA; return; }
    if (a === 'dright') { sfx('right'); toast('Richtig!'); ENG_DUEL.finish(S.turn); }
    if (a === 'dwrong') { sfx('wrong'); if (!S.wrongOnce) S.scores[S.turn] -= ENG_DUEL.penalty(S.board[S.cur.c].cells[S.cur.r].v); S.wrongOnce = true; if (S.names.length < 2) ENG_DUEL.finish(-1); }
    if (a === 'nextround') { S.rIdx++; ENG_DUEL.board(); S.phase = 'board'; sfx('start'); }
    if (a === 'steal') { const i = +b.dataset.i; if (i >= 0) { sfx('steal'); toast('Geklaut!'); } else sfx('timeup'); ENG_DUEL.finish(i); }
  },
};

// ======================= BOMB IT =======================
function bombTask() {
  const B = typeof OFFLINE_BOMB !== 'undefined' ? OFFLINE_BOMB : null;
  const own = (S.opt.plan || [])[S.round - 1];
  if (own) return { t: own, s: `Runde ${S.round}` };
  if (!B) return { t: 'Nenne ein Tier', s: '' };
  const types = S.opt.types?.length ? S.opt.types : ['letter', 'ending', 'chain', 'topic'];
  const type = pick(types.flatMap((t) => (t === 'letter' || t === 'topic' ? [t, t] : [t])));
  if (type === 'letter') { const x = pick(B.LETTER_SUBJECTS); return { t: `Nenne ${x.s} mit ${pick(x.letters.split(''))}`, s: 'Buchstabe' }; }
  if (type === 'ending') return { t: `Nenne ein Wort, das auf „-${pick(B.ENDINGS)}“ endet`, s: 'Wortende' };
  if (type === 'chain') { const c = pick(B.CHAINS); return { t: `Buchstaben-Kette: ${c.name}`, s: `z. B. ${c.ex}` }; }
  const themes = S.opt.themes?.length ? B.THEMES.filter((t) => S.opt.themes.includes(t.id)) : B.THEMES;
  const th = pick(themes.length ? themes : B.THEMES); return { t: pick(th.tasks), s: th.name };
}
// Kaboom auf einem Gerät: „Mit Weitergeben“ (Handy wandert) oder „Ohne Weitergeben“ (Handy liegt in der Mitte)
const ENG_BOMB = {
  defaults: () => ({ rounds: 5, pass: true, types: [], themes: [], plan: [] }),
  setupHTML() { return `<div class="card">${optRow('Ablauf', segHTML('pass', [['true', 'Mit Weitergeben'], ['false', 'Ohne Weitergeben']], String(S.opt.pass !== false)))}${optRow('Runden', segHTML('rounds', [[3, '3'], [5, '5'], [10, '10']], S.opt.rounds))}<p class="hint" style="margin:8px 0 0">Die Reihenfolge der Namen ist die Sitzordnung im Uhrzeigersinn.</p></div>`; },
  start() { Object.assign(S, { round: 0, strikes: S.names.map(() => 0), start: Math.floor(Math.random() * S.names.length), hist: [] }); ENG_BOMB.round(); },
  round() {
    S.round++;
    const dur = rnd(20, 55) * 1000;
    Object.assign(S, { phase: 'ready', holder: (S.start + S.round - 1) % S.names.length, task: bombTask(), dur, ends: 0, hit: null, heat: 0 });
  },
  // Gleiche Darstellung wie Kaboom mit dem Server: runder Tisch, Pixel-Bombe wandert, Explosion
  fake() {
    const pass = S.opt.pass !== false;
    const loser = S.phase === 'boom' ? (pass ? S.holder : S.hit) : null;
    return { options: S.names, bomb: {
      seats: S.names.map((_, i) => ({ n: i, out: false, on: true, losses: S.strikes[i] })),
      holder: pass ? S.holder : null, stage: S.phase === 'live' ? 'live' : S.phase === 'boom' ? 'boom' : 'ready', loser,
      task: { kind: S.task.chain ? 'chain' : 'topic', title: S.task.t, theme: S.task.s }, chain: [], history: [], heat: S.heat || 0,
    } };
  },
  view() {
    const pass = S.opt.pass !== false;
    if (S.phase === 'end') {
      const min = Math.min(...S.strikes);
      const win = S.names.filter((_, i) => S.strikes[i] === min);
      return paint(`${head('Endstand')}<div class="card center off-big win"><small>${win.length > 1 ? 'Gewinner (gleichauf)' : 'Gewinner'}</small><b>${win.map(esc).join(' & ')}</b><p class="muted">${min}× explodiert</p></div>
        <div class="scoreboard"><div class="sec-label">Explosionen</div>${boRankHTML(Object.assign(ENG_BOMB.fake(), {}))}</div>${endButtons()}`, 'end');
    }
    let root = $('offBo');
    if (!root) {
      paint(`<div class="bo-game off-bo" id="offBo"><div class="bo-top"><span class="bo-round" id="offBoRound"></span></div>
        <div class="bo-grid"><div class="bo-tablewrap" id="offTable"></div><div class="bo-side" id="offSide"></div></div></div>`, 'bomb');
      root = $('offBo');
    }
    document.body.classList.add('bo-local');
    $('offBoRound').innerHTML = `Runde ${S.round}<small>/${S.opt.rounds}</small>`;
    const f = ENG_BOMB.fake();
    boTableMount($('offTable'), f);
    const key = `${S.phase}|${S.round}|${S.holder}|${S.hit}`;
    const side = $('offSide');
    if (side.dataset.k === key) return;
    side.dataset.k = key;
    const task = `<div class="bo-task topic"><div class="bo-task-head"><span class="bo-theme">${esc(S.task.s || '')}</span></div><div class="bo-task-row"><div class="bo-task-title">${esc(S.task.t)}</div></div></div>`;
    let h = '';
    if (S.phase === 'ready') {
      h = `<div class="bo-ready"><div class="bo-ready-n">Runde ${S.round}</div><p>${pass ? `${esc(S.names[S.holder])} beginnt. Die Aufgabe erscheint, sobald die Bombe brennt.` : 'Legt das Handy in die Mitte. Die Aufgabe erscheint, sobald die Bombe brennt.'}</p>
        <button class="bo-go" data-act="light">Bombe zünden</button></div>`;
    } else if (S.phase === 'live') {
      const nx = (S.holder + 1) % S.names.length;
      h = `${task}${pass ? `<div class="bo-holder" style="--pc:${colorFor(S.holder)}"><span class="av">${esc(boInitials(S.names[S.holder]))}</span><div><b>${esc(S.names[S.holder])}</b><span>hat die Bombe</span></div></div>
        <button class="bo-pass" data-act="pass"><span>WEITER</span><small>an ${esc(S.names[nx])}</small></button>`
        : `<div class="bo-holder mid"><span class="av">${BO_BOMB_SVG}</span><div><b>Handy in die Mitte</b><span>Reihum antworten – wer zögert, hat Pech.</span></div></div>`}`;
    } else if (S.phase === 'boom') {
      if (!pass && S.hit == null) {
        h = `<div class="bo-result"><div class="bo-result-boom">BOOM!</div><div class="bo-result-who">Wen hat's erwischt?</div></div>
          <div class="bo-hit">${S.names.map((n, i) => `<button type="button" class="bo-hitbtn" data-act="hit" data-i="${i}" style="--pc:${colorFor(i)}"><span class="av">${esc(boInitials(n))}</span>${esc(n)}</button>`).join('')}</div>`;
      } else {
        const who = pass ? S.holder : S.hit;
        h = `<div class="bo-result"><div class="bo-result-boom">BOOM!</div><div class="bo-result-who" style="--pc:${colorFor(who)}">${esc(S.names[who])} hat die Bombe!</div>
          <div class="bo-result-task">Aufgabe: ${esc(S.task.t)}</div></div>${boRankHTML(f)}
          <button class="bo-go" data-act="nextr">${S.round < S.opt.rounds ? 'Nächste Runde' : 'Zum Ergebnis'}</button>`;
      }
    }
    side.innerHTML = h;
    side.className = `bo-side st-${f.bomb.stage}`;
  },
  act(a, b) {
    if (a === 'light') { S.phase = 'live'; S.ends = Date.now() + S.dur; bsnd('start'); buzz(30); }
    if (a === 'pass') { S.holder = (S.holder + 1) % S.names.length; bsnd('pass'); buzz(15); }
    if (a === 'hit') { S.hit = +b.dataset.i; S.strikes[S.hit]++; sfx('tap'); }
    if (a === 'nextr') { if (S.round < S.opt.rounds) ENG_BOMB.round(); else { S.phase = 'end'; sfx('win'); setTimeout(() => celebrate(document.querySelector('.off-big')), 60); } }
  },
};
const bsnd = (k) => { try { if (typeof boSfx !== 'undefined') boSfx.play(k); else sfx(k === 'start' ? 'ignite' : k); } catch {} };
// Geheimer Zünder: läuft im Hintergrund, Zischen wird schneller, Zeit wird nie angezeigt
let bombTick = 0;
function bombLoop(on) {
  clearInterval(bombTick);
  if (!on) { try { if (typeof boSfx !== 'undefined') boSfx.fuse(false, 0); else arenaSfx.fuse(false); } catch {} return; }
  bombTick = setInterval(() => {
    if (!S || S.mode !== 'bomb' || S.phase !== 'live') { bombLoop(false); return; }
    const left = S.ends - Date.now();
    const f = Math.min(1, Math.max(0, 1 - left / S.dur));
    const heat = f > 0.86 ? 3 : f > 0.7 ? 2 : f > 0.48 ? 1 : 0;
    try { if (typeof boSfx !== 'undefined') boSfx.fuse(true, heat); else arenaSfx.fuse(true, f); } catch {}
    if (heat !== S.heat) { S.heat = heat; const t = document.querySelector('#offTable .bo-table'); if (t) t.dataset.heat = heat; for (const x of document.querySelectorAll('#offBo .bo-bomb')) x.className = x.className.replace(/heat-\d/, `heat-${heat}`); }
    if (left <= 0) {
      bombLoop(false);
      if (S.opt.pass !== false) S.strikes[S.holder]++;
      S.phase = 'boom'; save();
      bsnd('boom'); buzz([200, 80, 300]);
      boExplode(S.opt.pass !== false ? S.names[S.holder] : '');
      render();
    }
  }, 200);
}

const ENGINES = { vote: ENG_VOTE, said: ENG_SAID, impostor: ENG_IMP, quiz: ENG_QUIZ, career: ENG_CAREER, duel: ENG_DUEL, bomb: ENG_BOMB };
const endButtons = (minor) => `<div class="toolbar off-endbar">${minor ? '' : btn('replay', 'Nochmal', 'small')}${btn('setup', 'Einstellungen', 'ghost small')}${btn('hub', 'Anderes Spiel', 'ghost small')}</div>`;

// ---------- Eingaben ----------
APP.addEventListener('submit', (e) => {
  const f = e.target.closest('[data-form="name"]');
  if (!f) return;
  e.preventDefault();
  addName($('offName').value);
});
APP.addEventListener('input', (e) => {
  const t = e.target;
  if (t.dataset.team != null && S) { S.opt.teams[+t.dataset.team] = t.value; save(); }
  if (t.id === 'offOwn' && S) { S.opt.own = t.value; save(); }
  if (t.dataset.opt && S) { const [lo, hi, d] = t.dataset.opt === 'rounds' ? [1, 100, 10] : [2, 60, 8]; S.opt[t.dataset.opt] = Math.max(lo, Math.min(hi, Math.round(+t.value) || d)); save(); }
});
APP.addEventListener('click', async (e) => {
  const seg = e.target.closest('[data-seg] [data-v]');
  if (seg && S) {
    const k = seg.parentElement.dataset.seg, v = seg.dataset.v;
    if (k === 'teamCount') { const n = +v; S.opt.teams = Array.from({ length: n }, (_, i) => S.opt.teams[i] || `Team ${DUEL_COLORS[i][0]}`); }
    else S.opt[k] = v === 'true' ? true : v === 'false' ? false : (isNaN(+v) ? v : +v);
    sfx('tap'); save(); render(); return;
  }
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const a = b.dataset.act;
  if (a === 'pick') { sfx('select'); newGame(b.dataset.m); return; }
  if (a === 'hub') { if (S && !['setup', 'end'].includes(S.phase) && !(await appConfirm('Laufendes Spiel beenden?'))) return; if (S?.handoff) return backToApp(S.back === 'party' ? 'party' : 'home'); S = null; save(); render(); return; }
  if (!S) return;
  const G = ENGINES[S.mode];
  if (a === 'variant') { const v = b.dataset.v; sfx('tap'); newGame(v === 'said' ? 'said' : 'vote', v === 'said' ? null : { src: v === 'open' ? 'own' : 'cats' }); return; }
  if (a === 'rmname') { S.names.splice(+b.dataset.i, 1); store.set(NAMES_KEY, S.names); save(); render(); return; }
  const toggle = (key, id) => { const l = S.opt[key]; S.opt[key] = l.includes(id) ? l.filter((x) => x !== id) : [...l, id]; sfx('tap'); save(); render(); };
  if (a === 'cat') return toggle('cats', b.dataset.id);
  if (a === 'deck') return toggle('decks', b.dataset.id);
  if (a === 'level') return toggle('levels', b.dataset.id);
  if (a === 'start') {
    const min = OFF_GAMES[S.mode].min;
    if (S.mode === 'duel') { S.opt.teams = S.opt.teams.map((t, i) => t.trim() || `Team ${DUEL_COLORS[i][0]}`); S.players = S.names.slice(); }
    else if (S.names.length < min) { $('offErr').textContent = `Bitte mindestens ${min} Namen eintragen.`; sfx('error'); return; }
    const err = G.check ? G.check() : '';
    if (err) { $('offErr').textContent = err; sfx('error'); return; }
    G.start(); sfx('start'); save(); render(); return;
  }
  if (a === 'replay') { G.start(); sfx('start'); save(); render(); return; }
  if (a === 'setup' && S.handoff) return backToApp('setup');
  if (a === 'setup') { S.phase = 'setup'; if (S.mode === 'duel') S.names = savedNames(); save(); render(); return; }
  if (a === 'card') { G.card(+b.dataset.i); return; }
  G.act(a, b);
  save(); render();
});
$('offClose').innerHTML = ICONS.close;
$('offClose').onclick = async () => {
  if (!S) return;
  if (S.phase !== 'end') {
    const a = await appDialog({ title: 'Spiel wirklich beenden?', actions: [{ id: null, label: 'Weiter spielen', kind: 'ghost' }, { id: 'end', label: 'Spiel beenden', kind: 'danger' }] });
    if (a !== 'end') return;
  }
  bombLoop(false);
  if (S.handoff) return backToApp(S.back);
  S.phase = 'setup'; save(); render();
};
$('offMenu').onclick = async () => {
  const pick2 = await appDialog({ title: 'Menü', actions: [
    ...(S && S.phase !== 'setup' ? [{ id: 'end', label: 'Spiel beenden', kind: 'ghost' }] : []),
    { id: 'online', label: 'Zur Startseite', kind: 'ghost' }, { id: null, label: 'Schließen', kind: 'primary' }] });
  if (pick2 === 'end' && (await appConfirm('Spiel wirklich beenden?'))) { S.phase = 'setup'; save(); render(); }
  if (pick2 === 'hub') { S = null; save(); render(); }
  if (pick2 === 'online') { if (S && S.phase !== 'end' && S.phase !== 'setup' && !(await appConfirm('Spiel verlassen?'))) return; S = null; save(); location.href = '/'; }
};

// Aus der gemeinsamen Einrichtung gekommen? Dann führen „Einstellungen“/„Anderes Spiel“/X dorthin zurück.
function backToApp(where) {
  const src = S?.src || '';
  S = null; save();
  location.href = where === 'party' ? '/?view=party' : where === 'home' ? '/' : `/?view=setup&m=${src}`;
}

// ---------- Start ----------
// ?m=duel öffnet direkt die Einrichtung dieses Spiels (aus der Startseite „Offline auf einem Gerät“)
{
  const q = new URLSearchParams(location.search);
  const m = MODE_MAP[q.get('m')];
  const own = q.get('m') === 'open';
  const h = q.get('handoff') ? store.get('votum-offline-handoff', null) : null;
  store.del('votum-offline-handoff');
  if (m && h) {
    // Aus der gemeinsamen Einrichtung: dieselben Einstellungen + Spieler, Spiel startet sofort (keine zweite Einrichtung)
    S = { mode: m, phase: 'setup', handoff: true, back: h.back || 'setup', src: h.mode, names: h.names?.length ? h.names.slice(0, 20) : savedNames(), opt: Object.assign({}, ENGINES[m].defaults(), h.opt || {}) };
    const G = ENGINES[m];
    const err = S.names.length < OFF_GAMES[m].min && m !== 'duel' ? `Bitte mindestens ${OFF_GAMES[m].min} Spieler eintragen.` : G.check ? G.check() : '';
    if (h.go && !err) { G.start(); sfx('start'); }
    save(); render();
    if (err) setTimeout(() => { const e = $('offErr'); if (e) e.textContent = err; }, 30);
  } else if (m && !(S && S.mode === m && S.phase !== 'setup')) newGame(m, m === 'vote' ? { src: own ? 'own' : 'cats' } : null);
  else render();
  history.replaceState(null, '', '/offline.html');
}
