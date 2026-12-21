// Bombenrunde – gemeinsame Darstellung für Moderator (index.html) und Handy (play.html):
// Pixel-Bombe, runder Tisch mit wandernder Markierung, Aufgabe, Explosion, Ergebnis.

// ---------- Pixel-Bombe (24×24 Raster, wird einmal erzeugt) ----------
const BO_BOMB_SVG = (() => {
  const C = { o: '#120E24', base: '#2E2758', shade: '#1D1840', light: '#463C85', hi: '#7568C9', shine: '#EDE9FF', cap: '#8E95AD', capHi: '#C7CCDA', fuse: '#D8B06A', fuseD: '#8E6A3A' };
  const px = [];
  const put = (x, y, c) => px.push(`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${c}"/>`);
  const cx = 11.5, cy = 14.6, r = 8.7;
  for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) {
    const dx = x + 0.5 - cx, dy = y + 0.5 - cy, d = Math.hypot(dx, dy);
    if (d > r) continue;
    if (d > r - 1.15) { put(x, y, C.o); continue; }
    const v = (dx * -0.6 + dy * -0.8) / r;
    put(x, y, v > 0.55 ? C.hi : v > 0.22 ? C.light : v < -0.42 ? C.shade : C.base);
  }
  for (const [x, y] of [[7, 10], [8, 9], [7, 11]]) put(x, y, C.shine);
  // Kappe
  for (let y = 4; y <= 6; y++) for (let x = 9; x <= 14; x++) put(x, y, x === 9 || x === 14 || y === 4 ? C.o : y === 5 ? C.capHi : C.cap);
  // Zündschnur
  for (const [x, y] of [[12, 3], [13, 2], [14, 2], [15, 1], [16, 1], [17, 1]]) put(x, y, C.fuse);
  for (const [x, y] of [[12, 4], [13, 3], [14, 3], [15, 2], [16, 2]]) put(x, y, C.fuseD);
  return `<svg class="bo-bomb-svg" viewBox="0 0 24 24" shape-rendering="crispEdges" aria-hidden="true">${px.join('')}</svg>`;
})();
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
      ${seats.map((x, i) => { const p = boSeatPos(i, n, 41); return `<div class="bo-seat${x.n === myName ? ' me' : ''}" data-n="${x.n}" style="left:${p.x}%;top:${p.y}%;--pc:${colorFor(x.n)}">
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
  const snd = b.sfx ? (k) => boSfx.play(k) : () => {};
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
  boSfx.fuse(!!(b?.sfx && here && s.phase === 'bomb' && b.stage === 'live'), b?.heat || 0);
}
function boSoundBtnHTML() {
  const on = boSfx.enabled();
  const ico = on ? '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12"/>' : '<path d="M4 9v6h4l5 4V5L8 9H4z"/><path d="M17 9l5 6M22 9l-5 6"/>';
  return `<button type="button" class="bo-snd${on ? ' on' : ''}" aria-pressed="${on}" aria-label="Sound ${on ? 'ausschalten' : 'einschalten'}"><svg viewBox="0 0 24 24" aria-hidden="true">${ico}</svg></button>`;
}
document.addEventListener('click', (e) => {
  const btn = e.target.closest('.bo-snd');
  if (!btn) return;
  boSfx.set(!boSfx.enabled());
  btn.outerHTML = boSoundBtnHTML();
  if (state?.bomb) boFuse(state, true);
});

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
