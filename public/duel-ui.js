// Quiz-Duell: gemeinsame Darstellung für Moderator (index.html) und Handy (play.html)
// Board, Punktetafel, Fragen mit Medien (Bild, Pixel, Umriss, Karriere, Clip), Auflösung, Endscreen.

const DU_LVL = [null,
  { name: 'Leicht', c: '#22C55E' }, { name: 'Mittel', c: '#3B82F6' }, { name: 'Knifflig', c: '#A855F7' },
  { name: 'Schwer', c: '#F97316' }, { name: 'Profi', c: '#EF4444' }];
const duTeam = (s, i) => s.duel.teams[i] || { name: '?', color: '#888' };
const duPts = (n) => `${n < 0 ? '−' : ''}${Math.abs(n).toLocaleString('de-DE')}`;
const duSigned = (n) => (n > 0 ? `+${duPts(n)}` : n < 0 ? duPts(n) : '±0');

function duLvlBadge(l) {
  const L = DU_LVL[l];
  if (!L) return '';
  return `<span class="du-lvl" style="--lc:${L.c}"><span class="du-pips">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= l ? 'on' : ''}"></i>`).join('')}</span>${L.name}</span>`;
}

// ---------- Punktetafel ----------
// Animiertes Hochzählen: zuletzt gezeigte Werte je Team merken
const duShown = new Map();
// Rolle jedes Teams: nur „Am Zug“ wird beschriftet; wer bei der Frage schon falsch lag, wird abgeblendet
function duRoles(s) {
  const d = s.duel, c = d.cur, roles = {};
  if (s.phase !== 'duel') return roles;
  const st = d.stage;
  if (st === 'board') { roles[d.turn] = 'turn'; return roles; }
  if (!c || !['picked', 'question', 'stealReady', 'steal'].includes(st)) return roles;
  for (const i of c.tried || []) roles[i] = 'out';
  if (st === 'picked') roles[c.team] = 'turn';
  if (st === 'question') roles[c.attempt === 'steal' ? c.stealTeam : c.team] = 'turn';
  return roles;
}
const DU_ROLE = { turn: ['Am Zug', 'Am Zug'] };
// Punkteänderungen der aktuellen Frage je Team (auch mehrere Versuche: falsch → Steal)
function duDeltas(s) {
  const d = s.duel, out = {};
  if (s.phase !== 'duel' || !['question', 'stealReady', 'steal', 'reveal'].includes(d.stage)) return out;
  for (let r = d.cur?.result; r; r = r.prev) if (r.team != null && !(r.team in out)) out[r.team] = r.delta;
  return out;
}
// Animationen nur beim ersten Erscheinen abspielen – die Ansicht wird bei jedem Update neu gezeichnet
const duOnce = new Set();
function duFresh(k) { if (duOnce.has(k)) return false; duOnce.add(k); return true; }
const duBuzzKey = (s) => { const d = s.duel, c = d.cur || {}; return `${d.round}|${c.col}|${c.row}|${(c.tried || []).length}|${c.stealTeam}`; };

// Eine einzige Statuszeile über der Frage: wer ist am Zug bzw. Buzzer frei
function duStatusLineHTML(s, { myTeam = null } = {}) {
  const d = s.duel, c = d.cur;
  if (!c) return '';
  const solo = d.teamMode === 'solo';
  if (d.stage === 'steal' || d.stage === 'stealReady') {
    return `<div class="du-line live">${glyph('bolt')}<b>Frage freigegeben!</b></div>`;
  }
  if (d.stage !== 'question' && d.stage !== 'picked') return '';
  const steal = c.attempt === 'steal';
  const t = steal ? c.stealTeam : c.team;
  const tm = duTeam(s, t);
  const mine = myTeam != null && myTeam === t;
  const who = mine ? (solo ? 'Du bist am Zug' : 'Ihr seid am Zug') : `${esc(tm.name)} ist am Zug`;
  const person = d.stage === 'question' && c.answerer != null && !solo ? s.options[c.answerer] : null;
  return `<div class="du-line" style="--tc:${tm.color}"><span class="sw"></span><b>${who}</b>${person ? `<span class="who">${esc(person)} antwortet</span>` : ''}${steal ? '<span class="tag">Geklaut</span>' : ''}</div>`;
}

// Kurze Einblendung + Sound bei Spielereignissen (Falsch, Geklaut, Richtig, Keine Antwort).
// Jedes Ereignis hat eine laufende Nummer – es erscheint genau einmal und verschwindet von selbst.
let duFxSeen = null, duFxTimer = 0;
function duFx(s, { myTeam = null } = {}) {
  const d = s.duel, f = d?.fx, n = f?.n || 0;
  if (duFxSeen == null || n < duFxSeen) { duFxSeen = n; return; } // beim Laden nichts nachspielen
  if (n === duFxSeen || !f) return;
  duFxSeen = n;
  const tm = f.team != null ? duTeam(s, f.team) : null;
  const name = tm ? esc(tm.name) : '';
  const r = d.cur?.result;
  const MSG = {
    wrong: { cls: 'no', icon: 'x', title: `${name}: Falsch!`, sound: 'wrong' },
    right: { cls: 'ok', icon: 'check', title: 'Richtig!', sub: r && r.team === f.team ? `${name} ${duSigned(r.delta)}` : name, sound: 'right' },
    steal: { cls: 'gold', icon: 'bolt', title: 'Geklaut!', sound: 'buzz' },
    none: { cls: 'muted', icon: 'hourglass', title: 'Keine Antwort', sound: 'timeup' },
    pick: { sound: 'pick' },
  }[f.kind];
  if (!MSG) return;
  duSfx?.play(MSG.sound);
  if (f.kind === 'wrong' && d.stage === 'steal') arenaSfx.play('steal', 0.6); // Buzzer frei für die anderen
  if (f.kind === 'steal' && myTeam != null && myTeam === f.team && navigator.vibrate) navigator.vibrate([80, 50, 80]);
  if (!MSG.title) return;
  let el = document.getElementById('duFlash');
  if (!el) { el = document.createElement('div'); el.id = 'duFlash'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
  el.className = `du-flash ${MSG.cls}`;
  // Großer Moment in der Bildmitte für Richtig/Falsch (eindeutiges Feedback), danach die kleine Zeile oben
  const big = (f.kind === 'right' || f.kind === 'wrong') && !matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (big) duBigFx(f.kind === 'right', f.kind === 'right' ? (MSG.sub || '') : name, r && r.team === f.team ? r.delta : null);
  el.style.setProperty('--tc', tm?.color || 'var(--qs-gold)');
  el.innerHTML = `${glyph(MSG.icon)}<div><b>${MSG.title}</b>${MSG.sub ? `<span>${MSG.sub}</span>` : ''}</div>`;
  if (big) { el.classList.add('sr-only-flash'); return; } // Text bleibt für Screenreader, sichtbar ist das große Feedback
  void el.offsetWidth; el.classList.add('show');
  clearTimeout(duFxTimer);
  duFxTimer = setTimeout(() => el.classList.remove('show'), 1700);
}

function duBigFx(ok, who, delta) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.getElementById('duBig')?.remove();
  const el = document.createElement('div');
  el.id = 'duBig';
  el.className = `du-big ${ok ? 'ok' : 'no'}`;
  el.setAttribute('aria-hidden', 'true');
  el.innerHTML = `<div class="du-big-in">${glyph(ok ? 'check' : 'x')}<b>${ok ? 'Richtig!' : 'Falsch!'}</b>${delta != null && delta !== 0 ? `<span class="pts">${duSigned(delta)}</span>` : ''}${who && !ok ? `<span class="who">${who}</span>` : ''}</div>`;
  document.body.appendChild(el);
  setTimeout(() => el.classList.add('out'), 1050);
  setTimeout(() => el.remove(), 1500);
}

function duScoresHTML(s, { compact = false, myTeam = null } = {}) {
  const d = s.duel;
  const roles = duRoles(s), deltas = duDeltas(s);
  const order = d.teams.map((t, i) => i).filter((i) => d.teamMode === 'solo' || d.teams[i].members.length || d.teams[i].score);
  return `<div class="du-scores${compact ? ' compact' : ''}" style="--n:${order.length}">${order.map((i) => {
    const t = d.teams[i];
    const role = roles[i];
    const hot = role === 'turn';
    const from = duShown.has(i) ? duShown.get(i) : t.score;
    const dl = deltas[i];
    return `<div class="du-team${hot ? ' active' : ''}${role ? ` r-${role}` : ''}${myTeam === i ? ' mine' : ''}" style="--tc:${t.color}">
      ${DU_ROLE[role] ? `<span class="du-tag">${DU_ROLE[role][compact ? 1 : 0]}</span>` : ''}
      <div class="du-tname">${esc(t.name)}${myTeam === i ? ' <small>(du)</small>' : ''}</div>
      <div class="du-tline"><span class="du-tscore" data-team="${i}" data-from="${from}" data-to="${t.score}">${duPts(from)}</span>${dl != null ? `<span class="du-dchip ${dl > 0 ? 'up' : dl < 0 ? 'down' : 'zero'}">${duSigned(dl)}</span>` : ''}</div>
      ${compact ? '' : `<div class="du-tstat"><span class="ok">${glyph('check')}${t.right}</span><span class="no">${glyph('x')}${t.wrong}</span>${d.teamMode === 'teams' ? `<span class="mem">${t.members.length} Spieler</span>` : ''}</div>`}
    </div>`;
  }).join('')}</div>`;
}
// Nach dem Einfügen: Zahlen weich auf den neuen Stand zählen
function duAnimateScores(root) {
  for (const el of root.querySelectorAll('.du-tscore[data-to]')) {
    const i = +el.dataset.team, from = +el.dataset.from, to = +el.dataset.to;
    duShown.set(i, to);
    if (from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = duPts(to); continue; }
    const t0 = performance.now(), dur = 900;
    el.classList.add(to > from ? 'up' : 'down');
    const step = (t) => {
      const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3);
      el.textContent = duPts(Math.round(from + (to - from) * e));
      if (k < 1) requestAnimationFrame(step); else setTimeout(() => el.classList.remove('up', 'down'), 400);
    };
    requestAnimationFrame(step);
  }
}

// ---------- Board ----------
// Quizshow-Spielbrett: Kategorien als Kopfzeile, darunter rechteckige Felder mit Punktwert
function duBoardHTML(s, { clickable = false } = {}) {
  const d = s.duel;
  if (!d.board) return '';
  const cols = d.board.length;
  // Platz im Raster für beide Ansichten: breit = Kategorien als Spalten, Handy = Kategorien als Zeilen (voller Name lesbar)
  const pos = (col, row) => `--gc:${col + 1};--gr:${row + 2}`;
  const done = (c) => c.cells.every((x) => !x || x.state === 'done');
  const head = d.board.map((c, col) => `<div class="du-cat${done(c) ? ' all-done' : ''}" style="--cc:${c.color};--gc:${col + 1};--gr:1"><span>${esc(c.name)}</span></div>`).join('');
  let cells = '';
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < cols; col++) {
      const c = d.board[col], x = c.cells[row];
      if (!x) { cells += `<div style="${pos(col, row)}"></div>`; continue; }
      const cur = d.cur && d.cur.col === col && d.cur.row === row && ['picked', 'question', 'stealReady', 'steal'].includes(d.stage);
      const st = x.state;
      const by = x.by != null ? duTeam(s, x.by) : null;
      const can = clickable && st === 'open';
      const inner = st === 'done'
        ? (by ? `<span class="du-won" style="--tc:${by.color}"><i></i><small>${esc(by.name)}</small></span>` : '<span class="du-miss"></span>')
        : `<b>${duPts(x.v)}</b>`;
      cells += `<${can ? 'button type="button"' : 'div'} class="du-cell s-${st}${cur ? ' cur' : ''}" style="--cc:${c.color};${pos(col, row)}" data-col="${col}" data-row="${row}" aria-label="${esc(c.name)} ${x.v}${st === 'done' ? ' – gespielt' : ''}">${inner}</${can ? 'button' : 'div'}>`;
    }
  }
  return `<div class="du-stage"><div class="du-board" style="--cols:${cols};--rows:5">${head}${cells}</div></div>`;
}

// ---------- Fragen ----------
const duYouTube = (u) => { const m = String(u).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/); return m ? m[1] : null; };
function duMediaHTML(q, cur) {
  if (!q) return '';
  switch (q.type) {
    case 'image':
      if (!q.img) return duImgWait(q);
      return `<div class="du-media du-img${q.crop ? ' crop' : ''}"><img src="${esc(q.img)}" alt="" decoding="async" onerror="duImgRetry(this)" /></div>`;
    case 'pixel': {
      const full = cur?.fullImg;
      if (full) return `<div class="du-media du-img revealed"><img src="${esc(full)}" alt="" /></div>`;
      if (!q.img) return duImgWait(q);
      return `<div class="du-media du-img"><canvas class="du-pix" data-src="${esc(q.img)}" data-blocks="${q.blocks}" width="480" height="480"></canvas></div>`;
    }
    case 'flag':
      return `<div class="du-media du-flag"><img src="${esc(q.flag)}" alt="Flagge" /></div>`;
    case 'outline':
      return `<div class="du-media du-shape"><svg viewBox="0 0 240 240" role="img" aria-label="Länderumriss"><path d="${esc(q.shape)}"/></svg></div>`;
    case 'career':
      return `<div class="du-media du-career">${q.pos ? `<div class="du-pos">${esc(q.pos)}</div>` : ''}<ol>${(q.stints || []).map((st) => `<li class="${st.loan ? 'loan' : st.signed ? 'signed' : ''}"><span class="yr">${esc(st.years)}</span><b>${esc(st.club)}</b>${st.loan ? '<span class="tl-loan">Leihe</span>' : st.signed ? '<span class="tl-loan tl-signed">Verpflichtet</span>' : ''}</li>`).join('')}</ol></div>`;
    case 'estimate':
      return `<div class="du-media du-est">${glyph('scale')}<span>Schätzfrage${q.unit ? ` · Antwort in <b>${esc(q.unit)}</b>` : ''}</span></div>`;
    case 'video': {
      const yt = duYouTube(q.media);
      if (yt) return `<div class="du-media du-video"><iframe src="https://www.youtube-nocookie.com/embed/${yt}?rel=0&modestbranding=1" title="Video" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen></iframe></div>`;
      return `<div class="du-media du-video"><video src="${esc(q.media)}" controls playsinline preload="metadata"></video></div>`;
    }
    case 'audio':
      return `<div class="du-media du-audio">${glyph('music')}<audio src="${esc(q.media)}" controls preload="metadata"></audio></div>`;
    default: return '';
  }
}
// Bild kurz nicht erreichbar (Funkloch, Server neu gestartet): bis zu dreimal neu anfordern
function duImgRetry(img) {
  const n = +(img.dataset.retry || 0);
  if (n >= 3) { img.closest('.du-media')?.classList.add('wait'); return; }
  img.dataset.retry = n + 1;
  setTimeout(() => { const u = img.getAttribute('src').replace(/[?&]r=\d+$/, ''); img.src = `${u}${u.includes('?') ? '&' : '?'}r=${n + 1}`; }, 600 * (n + 1));
}
// Vorladen: Bilder der kommenden Fragen schon in den Browser-Cache holen
const duPreloaded = new Set();
function duPreload(urls) { for (const u of urls || []) if (u && !duPreloaded.has(u)) { duPreloaded.add(u); const i = new Image(); i.decoding = 'async'; i.src = u; } }
function duImgWait(q) {
  const failed = q.imgStatus === 'failed';
  return `<div class="du-media du-img wait">${failed ? '<span>Bild nicht verfügbar</span>' : '<span class="du-spin"></span><span>Bild lädt …</span>'}</div>`;
}
// Verpixeln im Browser: Bild winzig zeichnen und ohne Glättung hochskalieren
function duPixelate(root = document) {
  for (const cv of root.querySelectorAll('canvas.du-pix:not([data-done])')) {
    cv.dataset.done = '1';
    const img = new Image();
    img.onload = () => {
      const w = img.naturalWidth, h = img.naturalHeight;
      const W = 480, H = Math.round(480 * h / w);
      cv.width = W; cv.height = H;
      const bx = Math.max(4, +cv.dataset.blocks || 16), by = Math.max(4, Math.round(bx * h / w));
      const tmp = document.createElement('canvas');
      tmp.width = bx; tmp.height = by;
      tmp.getContext('2d').drawImage(img, 0, 0, bx, by);
      const ctx = cv.getContext('2d');
      ctx.imageSmoothingEnabled = false;
      ctx.drawImage(tmp, 0, 0, bx, by, 0, 0, W, H);
    };
    img.onerror = () => {
      const n = +(cv.dataset.retry || 0);
      if (n >= 3) return;
      cv.dataset.retry = n + 1;
      setTimeout(() => { img.src = `${cv.dataset.src}?r=${n + 1}`; }, 600 * (n + 1));
    };
    img.src = cv.dataset.src;
  }
}

// Große Fragekarte: oben Kategorie + Wert, Mitte Frage, darunter (nur Moderator) die Lösung
function duQuestionHTML(s, { forHost = false, info = null } = {}) {
  const d = s.duel, c = d.cur;
  if (!c?.question) return '';
  const q = c.question;
  const tb = d.stage === 'tiebreak' || d.stage === 'tiebreakDone';
  return `<div class="du-q" style="--cc:${c.cat.color}">
    <div class="du-q-head">
      <span class="du-q-cat"><i></i>${esc(c.cat.name)}</span>
      ${duLvlBadge(q.lvl)}
      ${tb ? '<span class="du-q-val tb">Stechfrage</span>' : `<span class="du-q-val">${duPts(c.value)}</span>`}
    </div>
    <div class="du-q-body">
      ${duMediaHTML(q, c)}
      <div class="du-q-text${q.q.length > 90 ? ' long' : ''}">${esc(q.q)}</div>
    </div>
    ${c.answer != null ? duSolutionHTML(s) : forHost ? duHostSolutionHTML(info) : ''}
  </div>`;
}
// Lösung für den Moderator – kommt aus dem Host-Kanal, nie aus dem öffentlichen Zustand
function duHostSolutionHTML(info) {
  if (!info || info.answer == null) return '';
  const est = info.estimate;
  const hide = !!info.hide;
  return `<div class="du-sol host${hide ? ' hidden-ans' : ''}" data-act="peek">
    <div class="du-sol-head"><span class="small">Lösung · nur für dich</span><button type="button" class="du-eye" data-act="hide" aria-label="${hide ? 'Lösung zeigen' : 'Lösung verdecken'}">${hide ? 'Zeigen' : 'Verdecken'}</button></div>
    <div class="du-sol-a">${esc(info.answer)}</div>
    ${est ? `<div class="du-sol-x">Exakt ${duNum(est.value)}${est.unit ? ` ${esc(est.unit)}` : ''} · richtig von <b>${duNum(est.value - est.tol)}</b> bis <b>${duNum(est.value + est.tol)}</b></div>` : ''}
    ${info.explain ? `<div class="du-sol-x">${esc(info.explain)}</div>` : ''}
  </div>`;
}
function duSolutionHTML(s) {
  const c = s.duel.cur;
  const est = c.estimate;
  return `<div class="du-sol"><div class="du-sol-head"><span class="small">Lösung</span></div><div class="du-sol-a">${esc(c.answer)}</div>${est && est.tol ? `<div class="du-sol-x">Gilt als richtig: ${duNum(est.value - est.tol)} bis ${duNum(est.value + est.tol)}${est.unit ? ` ${esc(est.unit)}` : ''}</div>` : ''}${c.explain ? `<div class="du-sol-x">${esc(c.explain)}</div>` : ''}</div>`;
}
const duNum = (n) => Number(n).toLocaleString('de-DE', { maximumFractionDigits: 2 });

// Ergebnis-Zeile nach der Wertung: alle Versuche dieser Frage mit Punkteänderung
function duResultHTML(s) {
  const c = s.duel.cur, r = c?.result;
  if (!r) return '';
  if (r.tiebreak) {
    if (r.team == null) return '<div class="du-result neutral"><span class="lbl">Stechfrage aufgelöst</span></div>';
    const t = duTeam(s, r.team);
    return `<div class="du-result ok win" style="--tc:${t.color}"><span class="lbl">Stechfrage gewonnen</span><b class="nm">${esc(t.name)}</b></div>`;
  }
  const chain = [];
  for (let x = r; x; x = x.prev) chain.unshift(x);
  return `<div class="du-results">${chain.map((x) => {
    const t = duTeam(s, x.team);
    const person = x.answerer != null ? s.options[x.answerer] : null;
    return `<div class="du-result ${x.ok ? 'ok' : 'no'}${x.ok ? ' win' : ''}" style="--tc:${t.color}">
      <span class="lbl">${x.ok ? 'Richtig' : 'Falsch'}</span>
      <b class="nm">${esc(t.name)}${person ? ` <small>· ${esc(person)}</small>` : ''}${x.steal ? ' <small class="stl">geklaut</small>' : ''}</b>
      <span class="du-delta">${duSigned(x.delta)}</span>
    </div>`;
  }).join('')}</div>`;
}

// ---------- Rangliste / Ende ----------
function duRanking(s) {
  const d = s.duel;
  return d.teams.map((t, i) => ({ ...t, i })).filter((t) => d.teamMode === 'solo' || t.members.length || t.score).sort((a, b) => b.score - a.score);
}
function duStandingsHTML(s) {
  const rk = duRanking(s);
  let place = 0, last = null;
  return `<div class="du-rank">${rk.map((t, k) => {
    if (t.score !== last) { place = k + 1; last = t.score; }
    return `<div class="du-rank-row" style="--tc:${t.color}"><span class="pl">${place}.</span><span class="sw"></span><b>${esc(t.name)}</b><span class="rw"><span class="ok">${glyph('check')}${t.right}</span><span class="no">${glyph('x')}${t.wrong}</span></span><span class="pts">${duPts(t.score)}</span></div>`;
  }).join('')}</div>`;
}
function duPlayerStatsHTML(s) {
  const d = s.duel;
  const rows = Object.entries(d.stats || {}).map(([n, x]) => ({ n: +n, ...x })).filter((x) => s.options[x.n]).sort((a, b) => b.pts - a.pts || b.right - a.right);
  if (!rows.length) return '';
  return `<div class="du-pstats"><div class="sec-label">Einzelwertung</div>${rows.map((x) => {
    const t = d.teams.findIndex((tm) => tm.members.includes(x.n));
    return `<div class="du-rank-row small" style="--tc:${t >= 0 && d.teamMode === 'teams' ? d.teams[t].color : 'var(--brand)'}"><span class="sw"></span><b>${esc(s.options[x.n])}</b><span class="rw"><span class="ok">${glyph('check')}${x.right}</span><span class="no">${glyph('x')}${x.wrong}</span></span><span class="pts">${duPts(x.pts)}</span></div>`;
  }).join('')}</div>`;
}
function duEndHTML(s) {
  const d = s.duel;
  const win = d.winner || [];
  let head;
  if (win.length === 1) {
    const t = duTeam(s, win[0]);
    head = `<div class="du-winner win" style="--tc:${t.color}"><div class="du-crown">${glyph('crown')}</div><div class="small">${d.teamMode === 'solo' ? 'Gewinner' : 'Siegerteam'}${d.tiebreakWinner != null ? ' · per Stechfrage' : ''}</div><div class="name">${esc(t.name)}</div><div class="sub2">${duPts(t.score)} Punkte</div>
      ${d.teamMode === 'teams' && t.members.length ? `<div class="du-members">${t.members.map((n) => esc(s.options[n] || '')).join(' · ')}</div>` : ''}</div>`;
  } else if (win.length > 1) {
    head = `<div class="du-winner neutral"><div class="small">Unentschieden</div><div class="name">${win.map((i) => esc(duTeam(s, i).name)).join(' & ')}</div><div class="sub2">je ${duPts(duTeam(s, win[0]).score)} Punkte</div></div>`;
  } else head = '';
  return `${head}<div class="scoreboard"><div class="sec-label">Endstand</div>${duStandingsHTML(s)}</div>${duPlayerStatsHTML(s)}`;
}
