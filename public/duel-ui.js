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
function duScoresHTML(s, { compact = false, myTeam = null } = {}) {
  const d = s.duel;
  const playing = s.phase === 'duel';
  const order = d.teams.map((t, i) => i).filter((i) => d.teamMode === 'solo' || d.teams[i].members.length || d.teams[i].score);
  return `<div class="du-scores${compact ? ' compact' : ''}" style="--n:${order.length}">${order.map((i) => {
    const t = d.teams[i];
    const active = playing && i === d.turn && !['roundEnd', 'tie', 'tiebreak', 'tiebreakDone'].includes(d.stage);
    const stealing = playing && d.cur?.stealTeam === i && d.stage === 'question';
    const next = playing && i === d.next && !active && order.length > 2;
    const tag = stealing ? (compact ? 'Stehlen' : 'Darf stehlen') : active ? 'Ist dran' : next ? (compact ? 'Danach' : 'Als Nächstes') : '';
    const from = duShown.has(i) ? duShown.get(i) : t.score;
    return `<div class="du-team${active ? ' active' : ''}${stealing ? ' steal' : ''}${myTeam === i ? ' mine' : ''}" style="--tc:${t.color}">
      ${tag ? `<span class="du-tag">${tag}</span>` : ''}
      <div class="du-tname">${esc(t.name)}${myTeam === i ? ' <small>(du)</small>' : ''}</div>
      <div class="du-tscore" data-team="${i}" data-from="${from}" data-to="${t.score}">${duPts(from)}</div>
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
function duBoardHTML(s, { clickable = false } = {}) {
  const d = s.duel;
  if (!d.board) return '';
  const cols = d.board.length;
  const head = d.board.map((c) => `<div class="du-cat" style="--cc:${c.color}">${gicon(c.icon)}<span>${esc(c.name)}</span></div>`).join('');
  let cells = '';
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < cols; col++) {
      const c = d.board[col], x = c.cells[row];
      if (!x) { cells += '<div></div>'; continue; }
      const cur = d.cur && d.cur.col === col && d.cur.row === row;
      const st = x.state;
      const by = x.by != null ? duTeam(s, x.by) : null;
      const can = clickable && st === 'open';
      const inner = st === 'done'
        ? (by ? `<span class="du-won" style="--tc:${by.color}">${glyph('check')}<small>${esc(by.name)}</small></span>` : `<span class="du-miss">${glyph('x')}</span>`)
        : `<b>${duPts(x.v)}</b><span class="du-cpips">${[1, 2, 3, 4, 5].map((i) => `<i class="${i <= x.lvl ? 'on' : ''}"></i>`).join('')}</span>`;
      cells += `<${can ? 'button type="button"' : 'div'} class="du-cell s-${st}${cur ? ' cur' : ''}" style="--cc:${c.color};--lc:${DU_LVL[x.lvl]?.c || '#888'}" data-col="${col}" data-row="${row}" aria-label="${esc(c.name)} ${x.v}">${inner}</${can ? 'button' : 'div'}>`;
    }
  }
  return `<div class="du-board" style="--cols:${cols}">${head}${cells}</div>`;
}

// ---------- Fragen ----------
const duYouTube = (u) => { const m = String(u).match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/); return m ? m[1] : null; };
function duMediaHTML(q, cur) {
  if (!q) return '';
  switch (q.type) {
    case 'image':
      if (!q.img) return duImgWait(q);
      return `<div class="du-media du-img${q.crop ? ' crop' : ''}"><img src="${esc(q.img)}" alt="" /></div>`;
    case 'pixel': {
      const full = cur?.fullImg;
      if (full) return `<div class="du-media du-img revealed"><img src="${esc(full)}" alt="" /></div>`;
      if (!q.img) return duImgWait(q);
      return `<div class="du-media du-img"><canvas class="du-pix" data-src="${esc(q.img)}" data-blocks="${q.blocks}" width="480" height="480"></canvas></div>`;
    }
    case 'outline':
      return `<div class="du-media du-shape"><svg viewBox="0 0 240 240" role="img" aria-label="Länderumriss"><path d="${esc(q.shape)}"/></svg></div>`;
    case 'career':
      return `<div class="du-media du-career">${q.pos ? `<div class="du-pos">${esc(q.pos)}</div>` : ''}<ol>${(q.stints || []).map((st) => `<li class="${st.loan ? 'loan' : ''}"><span class="yr">${esc(st.years)}</span><b>${esc(st.club)}</b>${st.loan ? '<span class="tl-loan">Leihe</span>' : ''}</li>`).join('')}</ol></div>`;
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
    img.src = cv.dataset.src;
  }
}

function duQuestionHTML(s, { forHost = false } = {}) {
  const d = s.duel, c = d.cur;
  if (!c?.question) return '';
  const q = c.question;
  const tb = d.stage === 'tiebreak' || d.stage === 'tiebreakDone';
  return `<div class="du-q" style="--cc:${c.cat.color}">
    <div class="du-q-head">
      <span class="du-q-cat">${gicon(c.cat.icon)}${esc(c.cat.name)}</span>
      ${tb ? '<span class="du-q-val tb">Stechfrage</span>' : `<span class="du-q-val">${duPts(c.value)}</span>`}
      ${duLvlBadge(q.lvl)}
    </div>
    ${duMediaHTML(q, c)}
    <div class="du-q-text${q.q.length > 90 ? ' long' : ''}">${esc(q.q)}</div>
    ${duWhoHTML(s)}
    ${c.answer != null ? duSolutionHTML(s) : ''}
  </div>`;
}
// Wer antwortet gerade? (Team, ggf. Person)
function duWhoHTML(s) {
  const d = s.duel, c = d.cur;
  if (!c || !['question'].includes(d.stage)) return '';
  const t = c.attempt === 'steal' ? c.stealTeam : c.team;
  const team = duTeam(s, t);
  const person = c.answerer != null ? s.options[c.answerer] : null;
  const what = c.attempt === 'steal' ? 'darf stehlen' : 'antwortet';
  return `<div class="du-who" style="--tc:${team.color}"><span class="dot"></span>${person ? `<b>${esc(person)}</b> (${esc(team.name)}) ${what}` : `<b>${esc(team.name)}</b> ${what}${d.answerMode === 'team' && d.teamMode === 'teams' ? ' – gemeinsam beraten' : ''}`}</div>`;
}
function duSolutionHTML(s) {
  const c = s.duel.cur;
  const est = c.estimate;
  return `<div class="du-sol"><div class="small">Lösung</div><div class="du-sol-a">${esc(c.answer)}</div>${est && est.tol ? `<div class="du-sol-x">Gilt als richtig: ${duNum(est.value - est.tol)} bis ${duNum(est.value + est.tol)}${est.unit ? ` ${esc(est.unit)}` : ''}</div>` : ''}${c.explain ? `<div class="du-sol-x">${esc(c.explain)}</div>` : ''}</div>`;
}
const duNum = (n) => Number(n).toLocaleString('de-DE', { maximumFractionDigits: 2 });

// Ergebnis-Banner nach der Wertung
function duResultHTML(s) {
  const c = s.duel.cur, r = c?.result;
  if (!r) return '';
  if (r.tiebreak) {
    if (r.team == null) return '<div class="du-result neutral"><div class="small">Stechfrage</div><div class="name">Aufgelöst</div></div>';
    const t = duTeam(s, r.team);
    return `<div class="du-result ok win" style="--tc:${t.color}"><div class="small">Stechfrage gewonnen</div><div class="name">${esc(t.name)}</div></div>`;
  }
  const t = duTeam(s, r.team);
  const person = r.answerer != null ? s.options[r.answerer] : null;
  const prev = r.prev && !r.prev.ok ? duTeam(s, r.prev.team) : null;
  return `${prev ? `<div class="du-result-prev">${esc(prev.name)} lag falsch (${duSigned(r.prev.delta)})</div>` : ''}
  <div class="du-result ${r.ok ? 'ok win' : 'no'}" style="--tc:${t.color}">
    <div class="small">${r.ok ? (r.steal ? 'Gestohlen!' : 'Richtig!') : 'Falsch'}</div>
    <div class="name">${esc(person ? `${person} · ${t.name}` : t.name)}</div>
    <div class="du-delta">${duSigned(r.delta)}</div>
  </div>`;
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
