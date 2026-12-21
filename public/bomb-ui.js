// Bombenrunde – gemeinsame Darstellung für Moderator (index.html) und Handy (play.html):
// Bombe, runder Tisch mit wandernder Markierung, Aufgabe, Explosion, Ergebnis.

// ---------- Bombe (Vektor, gestochen scharf in jeder Größe) ----------
const BO_BOMB_SVG = `<svg class="bo-bomb-svg" viewBox="0 0 24 24" aria-hidden="true">
  <defs>
    <radialGradient id="boBody" cx=".34" cy=".3" r=".78"><stop offset="0" stop-color="#6A5CC4"/><stop offset=".42" stop-color="#2E2660"/><stop offset="1" stop-color="#0D0922"/></radialGradient>
    <linearGradient id="boCap" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E6E9F4"/><stop offset="1" stop-color="#7E849E"/></linearGradient>
  </defs>
  <path d="M13.2 5.2c.9-2.2 2.4-3.6 4.6-4" fill="none" stroke="#3A2A12" stroke-width="1.5" stroke-linecap="round"/>
  <path d="M13.2 5.2c.9-2.2 2.4-3.6 4.6-4" fill="none" stroke="#E6C07A" stroke-width=".85" stroke-linecap="round" stroke-dasharray="1 .7"/>
  <circle cx="11.5" cy="14.6" r="8.7" fill="url(#boBody)"/>
  <circle cx="11.5" cy="14.6" r="8.7" fill="none" stroke="#07050f" stroke-opacity=".7" stroke-width=".45"/>
  <rect x="9.3" y="4.2" width="5.2" height="3.4" rx=".9" transform="rotate(18 11.9 5.9)" fill="url(#boCap)"/>
  <rect x="9.3" y="4.2" width="5.2" height="1" rx=".5" transform="rotate(18 11.9 5.9)" fill="#fff" opacity=".55"/>
  <ellipse cx="7.9" cy="10.6" rx="2.7" ry="1.7" transform="rotate(-38 7.9 10.6)" fill="#fff" opacity=".28"/>
  <circle cx="7" cy="9.8" r=".85" fill="#fff" opacity=".9"/>
</svg>`;
// Funken + Rauch an der Zündschnur – reine CSS-Animation
function boBombHTML(heat = 0, { lit = true, big = false } = {}) {
  return `<div class="bo-bomb heat-${heat}${lit ? ' lit' : ''}${big ? ' big' : ''}">
    <div class="bo-bomb-body">${BO_BOMB_SVG}</div>
    ${lit ? '<span class="bo-spark"><i></i><i></i><i></i><i></i><i></i><i></i></span><span class="bo-smoke"><i></i><i></i><i></i></span>' : ''}
  </div>`;
}
const boInitials = (name) => String(name || '?').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();

// ---------- Runder Tisch ----------
// Wird nur neu gebaut, wenn sich die Sitzordnung ändert – sonst wandern Markierung und Mini-Bombe weich weiter.
function boSeatPos(i, n, R) {
  const a = (-90 + (i * 360) / n) * Math.PI / 180;
  return { x: 50 + R * Math.cos(a), y: 50 + R * Math.sin(a), deg: -90 + (i * 360) / n };
}
function boTableMount(el, s, { myName = null } = {}) {
  const b = s.bomb;
  const seats = b.seats;
  const n = seats.length;
  const key = seats.map((x) => `${x.n}:${s.options[x.n]}`).join('|') + `|${myName}`;
  if (el.dataset.key !== key) {
    el.dataset.key = key;
    const size = n > 12 ? 'xs' : n > 8 ? 'sm' : '';
    el.innerHTML = `<div class="bo-table ${size}">
      <div class="bo-felt"></div>
      ${seats.map((x, i) => { const p = boSeatPos(i, n, 41); return `<div class="bo-seat${x.n === myName ? ' me' : ''}" data-n="${x.n}" style="left:${p.x}%;top:${p.y}%;--pc:${colorFor(x.n)};--deg:${p.deg + 90}deg"><span class="chair" aria-hidden="true"></span>
        <span class="av">${esc(boInitials(s.options[x.n]))}</span><span class="nm">${esc(s.options[x.n])}${x.n === myName ? ' <small>(du)</small>' : ''}</span><span class="lz"></span></div>`; }).join('')}
      <div class="bo-arrow"><i></i></div>
      <div class="bo-center"></div>
      <div class="bo-token">${BO_BOMB_SVG}</div>
    </div>`;
  }
  const tbl = el.querySelector('.bo-table');
  const idx = seats.findIndex((x) => x.n === b.holder);
  const showHolder = idx >= 0 && b.stage !== 'ready';
  tbl.classList.toggle('has-holder', showHolder);
  tbl.classList.toggle('boom', b.stage === 'boom');
  for (const seat of tbl.querySelectorAll('.bo-seat')) {
    const x = seats.find((y) => y.n === +seat.dataset.n);
    seat.classList.toggle('hold', showHolder && b.stage === 'live' && x.n === b.holder);
    seat.classList.toggle('out', !!x.out);
    seat.classList.toggle('off', !x.on);
    seat.classList.toggle('lost', b.stage === 'boom' && x.n === b.loser);
    seat.querySelector('.lz').innerHTML = x.losses ? `<span class="bo-loss" title="${x.losses}× explodiert">${BO_BOMB_SVG}${x.losses > 1 ? `<b>${x.losses}</b>` : ''}</span>` : '';
  }
  if (showHolder) {
    const p = boSeatPos(idx, n, 26);
    const tok = tbl.querySelector('.bo-token');
    if (tok.dataset.at !== String(idx)) { if (tok.dataset.at != null) { tok.classList.remove('fly'); void tok.offsetWidth; tok.classList.add('fly'); } tok.dataset.at = idx; }
    tok.style.left = `${p.x}%`; tok.style.top = `${p.y}%`;
    // Pfeil dreht sich auf dem kürzesten Weg (über 360° hinweg weiterzählen)
    const ar = tbl.querySelector('.bo-arrow');
    const prev = +ar.dataset.deg || p.deg;
    let deg = p.deg;
    while (deg - prev > 180) deg -= 360;
    while (deg - prev < -180) deg += 360;
    ar.dataset.deg = deg;
    ar.style.transform = `translate(-50%, -50%) rotate(${deg + 90}deg)`;
  }
  const center = tbl.querySelector('.bo-center');
  const ck = `${b.stage}|${b.heat}`;
  if (center.dataset.k !== ck) { center.dataset.k = ck; center.innerHTML = b.stage === 'boom' ? '<div class="bo-crater"></div>' : boBombHTML(b.heat, { lit: b.stage === 'live' }); }
}

// ---------- Aufgabe ----------
function boTaskHTML(s, { compact = false } = {}) {
  const b = s.bomb, t = b.task;
  if (!t) return '';
  if (t.kind === 'chain') {
    const L = b.chainLetter;
    return `<div class="bo-task chain${compact ? ' compact' : ''}">
      <div class="bo-task-head"><span class="bo-theme">Buchstaben-Kette</span></div>
      <div class="bo-task-row"><div><div class="bo-task-title">${esc(t.title)}</div>
        <div class="bo-task-rule">Jede Antwort beginnt mit dem <b>letzten Buchstaben</b> der vorigen. Nichts doppelt.</div></div>
        ${L ? `<div class="bo-glyph" title="Nächster Anfangsbuchstabe">${esc(L)}</div>` : ''}</div>
      ${b.chain.length ? `<div class="bo-chainlist">${b.chain.map((w) => `<span>${esc(w)}</span>`).join('<i>→</i>')}${L ? `<i>→</i><span class="nx">${esc(L)} …</span>` : ''}</div>` : t.ex ? `<div class="bo-chainlist ex">z. B. ${esc(t.ex)}</div>` : ''}
    </div>`;
  }
  return `<div class="bo-task ${t.kind}${compact ? ' compact' : ''}">
    <div class="bo-task-head"><span class="bo-theme">${esc(t.theme || '')}</span></div>
    <div class="bo-task-row"><div class="bo-task-title">${esc(t.title)}</div>${t.big ? `<div class="bo-glyph">${esc(t.big)}</div>` : ''}</div>
  </div>`;
}

// ---------- Explosion ----------
function boExplode(name) {
  let el = document.getElementById('boBoom');
  if (el) el.remove();
  el = document.createElement('div');
  el.id = 'boBoom';
  el.setAttribute('role', 'alert');
  const bits = Array.from({ length: 26 }, (_, i) => {
    const a = (i / 26) * Math.PI * 2 + Math.random() * 0.3, d = 30 + Math.random() * 30;
    const c = ['#FFD23F', '#FF7A1A', '#FF3D2E', '#2E2758', '#FFF3B0'][i % 5];
    return `<i style="--dx:${(Math.cos(a) * d).toFixed(1)}vmin;--dy:${(Math.sin(a) * d).toFixed(1)}vmin;--c:${c};--s:${(0.8 + Math.random() * 1.6).toFixed(2)}"></i>`;
  }).join('');
  el.innerHTML = `<div class="bo-flash"></div><div class="bo-blast"></div><div class="bo-bits">${bits}</div>
    <div class="bo-boomtxt"><b>BOOM!</b>${name ? `<span>${esc(name)} hat die Bombe!</span>` : ''}</div>`;
  document.body.appendChild(el);
  document.body.classList.remove('bo-shake'); void document.body.offsetWidth; document.body.classList.add('bo-shake');
  setTimeout(() => el.classList.add('out'), 1900);
  setTimeout(() => { el.remove(); document.body.classList.remove('bo-shake'); }, 2400);
}

// ---------- Ereignisse: Sound, Vibration, Explosion – jedes genau einmal ----------
let boFxSeen = null;
function boFx(s, { myName = null } = {}) {
  const b = s.bomb, f = b?.fx, n = f?.n || 0;
  if (boFxSeen == null || n < boFxSeen) { boFxSeen = n; return; }
  if (n === boFxSeen || !f) return;
  boFxSeen = n;
  const snd = (k) => boSfx.play(k);
  switch (f.kind) {
    case 'start': snd('start'); if (f.to === myName) { setTimeout(() => snd('turn'), 350); navigator.vibrate?.([40, 40, 40]); } break;
    case 'pass': snd('pass'); if (f.to === myName) { setTimeout(() => snd('turn'), 160); navigator.vibrate?.([30, 30, 30]); } break;
    case 'wrong': snd('wrong'); boToast('Falsch – nochmal!', 'no'); if (f.who === myName) navigator.vibrate?.([60, 40, 60]); break;
    case 'task': snd('task'); boToast('Neue Aufgabe', ''); break;
    case 'boom': snd('boom'); boExplode(s.options[f.who]); navigator.vibrate?.(f.who === myName ? [300, 80, 300] : [120]); break;
    default: break;
  }
}
let boToastT = 0;
function boToast(text, cls) {
  let el = document.getElementById('boToast');
  if (!el) { el = document.createElement('div'); el.id = 'boToast'; el.setAttribute('role', 'status'); el.setAttribute('aria-live', 'polite'); document.body.appendChild(el); }
  el.className = `bo-toast ${cls}`;
  el.textContent = text;
  void el.offsetWidth; el.classList.add('show');
  clearTimeout(boToastT); boToastT = setTimeout(() => el.classList.remove('show'), 1500);
}
// Zündschnur-Zischen: nur wo es Sinn ergibt (Moderator-Gerät bzw. Handy des Halters)
function boFuse(s, here) {
  const b = s.bomb;
  boSfx.fuse(!!(here && s.phase === 'bomb' && b?.stage === 'live'), b?.heat || 0);
}
// ---------- Ergebnis nach der Explosion und am Ende ----------
function boRankHTML(s) {
  const b = s.bomb;
  const rows = b.seats.slice().sort((x, y) => (x.out - y.out) || x.losses - y.losses);
  return `<div class="bo-rank">${rows.map((x) => `<div class="bo-rank-row${x.out ? ' out' : ''}${x.n === b.winner ? ' win' : ''}" style="--pc:${colorFor(x.n)}">
    <span class="av">${esc(boInitials(s.options[x.n]))}</span><b>${esc(s.options[x.n])}</b>
    <span class="bo-rank-l">${x.out ? '<span class="tag">raus</span>' : ''}${x.losses ? `<span class="bo-loss">${BO_BOMB_SVG}<b>${x.losses}</b></span>` : '<span class="muted">0</span>'}</span></div>`).join('')}</div>`;
}
function boEndHTML(s) {
  const b = s.bomb;
  let win = [], min = 0;
  if (b.winner != null) win = [b.winner];
  else if (b.history.length) {
    const live = b.seats.filter((x) => !x.out);
    min = Math.min(...live.map((x) => x.losses));
    win = live.filter((x) => x.losses === min).map((x) => x.n);
  }
  const head = win.length === 1
    ? `<div class="verdict" style="--c:${colorFor(win[0])}"><div class="small">${b.elim ? 'Letzter Überlebender' : 'Am wenigsten explodiert'}</div><div class="name">${esc(s.options[win[0]])}</div></div>`
    : win.length > 1 ? `<div class="verdict neutral"><div class="small">Gleichstand – ${min ? `je ${min}× explodiert` : 'nie explodiert'}</div><div class="name">${win.map((i) => esc(s.options[i])).join(' & ')}</div></div>` : '';
  const hist = b.history.slice().reverse().map((h) => `<div class="score-row"><span class="rank">${h.round}.</span><b>${esc(s.options[h.loser])}</b><span class="muted" style="font-size:13px;text-align:right">${esc(h.task)}</span></div>`).join('');
  return `${head}<div class="scoreboard"><div class="sec-label">Explosionen</div>${boRankHTML(s)}</div>${hist ? `<div class="scoreboard"><div class="sec-label">Runden</div>${hist}</div>` : ''}`;
}
