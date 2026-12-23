// Bombenrunde – Moderator-Gerät (index.html): Einrichtung, Lobby-Reihenfolge, Spielansicht.
// Bei „Ein Handy“ ist dieses Gerät gleichzeitig das Spielgerät, das am Tisch weitergereicht wird.

// Wird vor dem Haupt-Skript geladen: cfg erst bei Bedarf ergänzen
function boDefaults() { cfg.bomb = Object.assign({ variant: 'local', pass: true, names: [], preset: 'alles', types: ['letter', 'ending', 'chain', 'topic'], themes: [], custom: '', useCustom: true, rounds: 5, elim: false, sfx: true, plan: [] }, cfg.bomb || {}); if (!Array.isArray(cfg.bomb.plan)) cfg.bomb.plan = []; return cfg.bomb; }
const boPlanRows = (c) => (c.elim ? Math.max(5, Math.min(12, c.plan.filter(Boolean).length + 1)) : c.rounds);
function boPlanInfo(c) {
  const own = c.plan.slice(0, boPlanRows(c)).filter(Boolean).length, n = boPlanRows(c);
  if (c.elim) return own ? `${own} eigene Themen, danach zufällig` : 'Alle Runden zufällig';
  return own === 0 ? 'Alle Runden zufällig' : own === n ? 'Alle Runden selbst gewählt' : `${own} eigene, ${n - own} zufällig`;
}
let boCatalog = null;
function boLoadCatalog() {
  if (boCatalog) return;
  fetch('/api/bomb/catalog').then((r) => r.json()).then((d) => { boCatalog = d; if (current === 'setup' && cfg.mode === 'bomb') boSetupRender(); }).catch(() => {});
}
const BO_TYPES = [
  ['letter', 'Buchstaben', 'Nenne ein Tier mit K'],
  ['ending', 'Endungen', 'Wort auf „-ung“'],
  ['chain', 'Buchstaben-Kette', 'Letzter Buchstabe = nächster Anfang'],
  ['topic', 'Kategorien', 'Nenne einen Bundesliga-Verein'],
];
const BO_PRESETS = [
  ['alles', 'Alles gemischt'], ['buchstaben', 'Buchstaben'], ['endungen', 'Endungen'], ['kette', 'Buchstaben-Kette'],
  ['kategorien', 'Kategorien'], ['fussball', 'Fußball'], ['unterhaltung', 'Unterhaltung'], ['freunde', 'Freunde & Spaß'],
];
const BO_PRESET_DEF = {
  alles: { types: ['letter', 'ending', 'chain', 'topic'], themes: [] },
  buchstaben: { types: ['letter'], themes: [] }, endungen: { types: ['ending'], themes: [] }, kette: { types: ['chain'], themes: [] },
  kategorien: { types: ['topic'], themes: [] }, fussball: { types: ['topic'], themes: ['fussball'] },
  unterhaltung: { types: ['topic'], themes: ['film', 'helden', 'musik', 'gaming', 'promis'] },
  freunde: { types: ['topic'], themes: ['freunde', 'alltag', 'kreativ'] },
};

function boSetupRender() {
  boLoadCatalog();
  const c = boDefaults();
  const local = c.variant === 'local';
  const themes = boCatalog?.themes || [];
  const typeOn = (t) => c.types.includes(t);
  $('bombSetup').innerHTML = `
    ${true ? `<div class="panel">
      <div class="sec-row"><div class="sec-label">Spieler <span class="muted">(${cfg.names.length})</span></div>
        ${cfg.names.length > 1 ? '<button type="button" class="ghost small" data-bset="shuffle">Mischen</button>' : ''}</div>
      <form class="add-row" id="boNameForm"><input type="text" id="boNameIn" maxlength="24" placeholder="Name hinzufügen …" autocomplete="off" />
        <button type="submit" class="icon-only dark" aria-label="Hinzufügen">＋</button></form>
      <ol class="bo-order">${cfg.names.map((nm, i) => `<li style="--pc:${colorFor(i)}"><span class="av">${esc(boInitials(nm))}</span><b>${esc(nm)}</b>
        <button type="button" class="ghost small" data-bset="up" data-i="${i}" ${i ? '' : 'disabled'} aria-label="Nach oben">↑</button>
        <button type="button" class="ghost small" data-bset="del" data-i="${i}" aria-label="Entfernen">✕</button></li>`).join('')}</ol>
      <p class="hint" style="margin:8px 0 0">${cfg.names.length < 2 ? 'Mindestens 2 Spieler – für „Auf einem Gerät“. Mit mehreren Handys tragen sich alle selbst ein.' : 'So sitzt ihr am Tisch – die Bombe wandert im Uhrzeigersinn von oben nach unten.'}</p>
    </div>` : ''}

    <div class="panel">
      <div class="sec-row"><div class="sec-label">Runden</div>
        <div class="segmented">${[3, 5, 10].map((n) => `<button type="button" class="${!c.elim && c.rounds === n ? 'on' : ''}" data-bset="rounds" data-v="${n}">${n}</button>`).join('')}<button type="button" class="${c.elim ? 'on' : ''}" data-bset="elimmode">Bis einer übrig</button></div></div>
      <ol class="bo-plan">${Array.from({ length: boPlanRows(c) }, (_, i) => `<li><span class="n">${i + 1}</span>
        <input type="text" data-plan="${i}" maxlength="60" value="${esc(c.plan[i] || '')}" placeholder="Zufällig" autocomplete="off" enterkeyhint="next" />
        ${c.plan[i] ? `<button type="button" class="ghost small" data-bset="planclear" data-i="${i}" aria-label="Runde ${i + 1} zufällig">✕</button>` : ''}</li>`).join('')}</ol>
      <div class="bo-plan-foot"><span class="muted">${boPlanInfo(c)}</span>${c.plan.some(Boolean) ? '<button type="button" class="ghost small" data-bset="planreset">Alle zufällig</button>' : ''}</div>
      <div class="setting" style="margin-top:12px"><span class="txt"><b>Handy weitergeben</b><span>${c.pass !== false ? 'Das Handy wandert von Hand zu Hand – kein Tippen nötig. Beim Knall tippt ihr an, wen es erwischt hat.' : 'Das Handy bleibt bei einer Person – nach jeder Antwort „Weiter“ tippen.'} Gilt nur auf einem Gerät.</span></span>
        <div class="segmented"><button type="button" class="${c.pass !== false ? 'on' : ''}" data-bset="pass" data-v="1">Ja</button><button type="button" class="${c.pass === false ? 'on' : ''}" data-bset="pass" data-v="0">Nein</button></div></div>
    </div>

    <details class="panel bo-random"${c.preset !== 'alles' ? ' open' : ''}>
      <summary><span class="sec-label" style="margin:0">Zufällige Runden</span><span class="muted">${esc(BO_PRESETS.find((x) => x[0] === c.preset)?.[1] || 'Eigene Auswahl')}</span></summary>
      <div class="bo-presets" style="margin-top:12px">${BO_PRESETS.map(([id, nm]) => `<button type="button" class="chip-btn${c.preset === id ? ' on' : ''}" data-bset="preset" data-v="${id}">${nm}</button>`).join('')}</div>
      <div class="sec-label" style="margin-top:14px">Aufgabenarten</div>
      <div class="bo-types">${BO_TYPES.map(([id, nm, ex]) => `<button type="button" class="bo-type${typeOn(id) ? ' on' : ''}" data-bset="type" data-v="${id}"><b>${nm}</b><span>${ex}</span></button>`).join('')}</div>
      ${typeOn('topic') ? `<div class="sec-label" style="margin-top:14px">Themen <span class="muted">${c.themes.length ? `(${c.themes.length})` : '(alle)'}</span></div>
        <div class="bo-themes">${themes.map((t) => `<button type="button" class="chip-btn${c.themes.includes(t.id) ? ' on' : ''}" data-bset="theme" data-v="${t.id}" title="${esc(t.sample.join(' · '))}">${esc(t.name)} <small>${t.count}</small></button>`).join('') || '<span class="muted">Lädt …</span>'}</div>` : ''}
    </details>
    </div>`;
  $('boNameForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const v = $('boNameIn').value.trim().slice(0, 24);
    if (!v) return;
    if (cfg.names.some((x) => x.toLowerCase() === v.toLowerCase())) return toast('Den Namen gibt es schon.');
    if (cfg.names.length >= 16) return toast('Maximal 16 Spieler an einem Handy.');
    cfg.names.push(v); save(); boSetupRender(); setTimeout(() => $('boNameIn')?.focus(), 0);
  });
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-bset]');
  if (!b || !$('bombSetup').contains(b) || b.tagName === 'INPUT') return;
  const c = boDefaults(), v = b.dataset.v, k = b.dataset.bset;
  if (k === 'variant') c.variant = v;
  else if (k === 'pass') c.pass = v === '1';
  else if (k === 'shuffle') cfg.names = shuffle(cfg.names.slice());
  else if (k === 'up') { const i = +b.dataset.i; [cfg.names[i - 1], cfg.names[i]] = [cfg.names[i], cfg.names[i - 1]]; }
  else if (k === 'del') cfg.names.splice(+b.dataset.i, 1);
  else if (k === 'preset') { c.preset = v; c.types = BO_PRESET_DEF[v].types.slice(); c.themes = BO_PRESET_DEF[v].themes.slice(); }
  else if (k === 'type') { c.types = c.types.includes(v) ? c.types.filter((x) => x !== v) : [...c.types, v]; c.preset = 'eigene'; }
  else if (k === 'theme') { c.themes = c.themes.includes(v) ? c.themes.filter((x) => x !== v) : [...c.themes, v]; c.preset = 'eigene'; }
  else if (k === 'rounds') { c.rounds = +v; c.elim = false; }
  else if (k === 'elimmode') c.elim = true;
  else if (k === 'planclear') c.plan[+b.dataset.i] = '';
  else if (k === 'planreset') c.plan = [];
  else return;
  save(); boSetupRender();

});
// Runden-Themen: direkt beim Tippen speichern, beim Verlassen neu zeichnen (Zähler, ✕)
document.addEventListener('input', (e) => {
  const i = e.target.closest('#bombSetup input[data-plan]');
  if (!i) return;
  const c = boDefaults(); c.plan[+i.dataset.plan] = i.value.slice(0, 60); save();
});
document.addEventListener('focusout', (e) => {
  const i = e.target.closest?.('#bombSetup input[data-plan]');
  if (!i) return;
  setTimeout(() => { if (!document.activeElement?.closest?.('#bombSetup input[data-plan]')) boSetupRender(); }, 0);
});
document.addEventListener('keydown', (e) => {
  const i = e.target.closest?.('#bombSetup input[data-plan]');
  if (!i || e.key !== 'Enter') return;
  e.preventDefault();
  const nx = document.querySelector(`#bombSetup input[data-plan="${+i.dataset.plan + 1}"]`);
  if (nx) nx.focus(); else i.blur();
});
document.addEventListener('change', (e) => {
  const i = e.target.closest('input[data-bset]');
  if (!i || !$('bombSetup').contains(i)) return;
  boDefaults()[i.dataset.bset] = i.checked; save();
  if (i.dataset.bset === 'elim') boSetupRender();
});
let boLocalStart = false;
function boSetupError() {
  const c = boDefaults();
  if (boLocalStart && cfg.names.length < 2) return 'Bitte mindestens 2 Spieler eintragen.';
  const n = boPlanRows(c);
  if (!c.types.length && c.plan.slice(0, n).filter(Boolean).length < n) return 'Bitte eine Aufgabenart für die zufälligen Runden wählen – oder alle Runden selbst ausfüllen.';
  return '';
}
function boPayload() {
  const c = boDefaults();
  return { variant: c.variant, pass: c.pass === false, names: cfg.names, types: c.types, themes: c.themes, custom: '', useCustom: false, rounds: c.elim ? 0 : c.rounds, elim: c.elim, plan: c.plan.slice(0, boPlanRows(c)).map((x) => (x || '').trim()) };
}

// ---------- Lobby (mehrere Geräte): Sitzordnung ----------
function boRenderLobby(s) {
  const b = s.bomb;
  const seats = b.seats;
  $('bombLobbyCard').innerHTML = `<div class="sec-row"><h2 style="margin:0">Sitzordnung</h2>${seats.length > 1 ? '<button type="button" class="ghost small" data-bact="shuffle">Mischen</button>' : ''}</div>
    <p class="hint" style="margin:6px 0 10px">${seats.length ? 'Im Uhrzeigersinn – so wandert die Bombe. Setzt euch am besten auch so hin.' : 'Sobald jemand beitritt, erscheint er hier.'}</p>
    <ol class="bo-order">${seats.map((x, i) => `<li style="--pc:${colorFor(x.n)}"><span class="av">${esc(boInitials(s.options[x.n]))}</span><b>${esc(s.options[x.n])}</b>
      <button type="button" class="ghost small" data-bact="up" data-i="${i}" ${i ? '' : 'disabled'} aria-label="Nach oben">↑</button></li>`).join('')}</ol>`;
}

// ---------- Spiel ----------
let boWake = null;
function boKeepAwake(on) {
  try {
    if (on && !boWake && navigator.wakeLock) navigator.wakeLock.request('screen').then((w) => { boWake = w; w.addEventListener('release', () => (boWake = null)); }).catch(() => {});
    if (!on && boWake) { boWake.release(); boWake = null; }
  } catch { /* egal */ }
}
function boNextName(s) {
  const b = s.bomb, seats = b.seats;
  const i = seats.findIndex((x) => x.n === b.holder);
  for (let k = 1; k <= seats.length; k++) { const x = seats[(i + k) % seats.length]; if (!x.out && (x.on || b.variant === 'local')) return s.options[x.n]; }
  return '';
}
function boRenderGame() {
  const s = state;
  if (!s || s.mode !== 'bomb' || s.phase !== 'bomb') return;
  const b = s.bomb;
  const local = b.variant === 'local';
  const root = $('vBomb');
  if (!root.dataset.built) {
    root.dataset.built = '1';
    root.innerHTML = `<div class="bo-game">
      <div class="bo-top"><span class="bo-round" id="boRound"></span><span id="boSnd"></span></div>
      <div class="bo-grid"><div class="bo-tablewrap" id="boTable"></div><div class="bo-side" id="boSide"></div></div>
    </div>`;
    root.addEventListener('click', boGameClick);
    root.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'boWord') { e.preventDefault(); root.querySelector('[data-bact="pass"]')?.click(); } });
  }
  document.body.classList.toggle('bo-local', local);
  $('boRound').innerHTML = b.round ? `Runde ${b.round}${b.roundsTotal ? `<small>/${b.roundsTotal}</small>` : ''}${b.elim ? ` <span class="muted">· ${b.seats.filter((x) => !x.out).length} übrig</span>` : ''}` : 'Kaboom';
  boTableMount($('boTable'), s);
  const holder = b.holder != null ? s.options[b.holder] : '';
  const hc = b.holder != null ? colorFor(b.holder) : 'var(--accent)';
  let side = '';
  const sideKey = `${b.stage}|${b.turn}|${b.task?.title}|${b.chain.length}|${b.final}`;
  if ($('boSide').dataset.k === sideKey) { boFx(s); boFuse(s, true); return; }
  if (local && $('boSide').dataset.k && $('boSide').dataset.k.split('|')[0] !== b.stage) window.scrollTo({ top: 0, behavior: 'smooth' });
  $('boSide').dataset.k = sideKey;
  if (b.stage === 'ready') {
    side = `<div class="bo-ready"><div class="bo-ready-n">${b.round ? `Runde ${b.round + 1}` : 'Runde 1'}</div>
      ${b.starter != null ? boStarterHTML(s.options[b.starter], b.starter, !b.round) : ''}
      <p>${!local ? 'Alle bereit? Die Aufgabe erscheint auf allen Handys, sobald die Bombe brennt.' : b.pass === false ? `${esc(s.options[b.starter] ?? '')} nimmt das Handy. Wer geantwortet hat, gibt es einfach weiter – ohne Tippen.` : 'Das Handy bleibt in der Hand – nach jeder Antwort „Weiter“ tippen.'}</p>
      <button class="bo-go" data-bact="next" data-stage="ready">Bombe zünden</button></div>`;
  } else if (b.stage === 'live') {
    const chain = b.task?.kind === 'chain';
    const np = b.pass === false;
    side = `${boTaskHTML(s)}
      ${np ? `<div class="bo-holder mid" style="--pc:${colorFor(b.starter ?? 0)}"><span class="av">${BO_BOMB_SVG}</span><div><b>Handy weitergeben!</b><span>${b.starter != null ? `${esc(s.options[b.starter])} fängt an · ` : ''}Antwort sagen, Handy weiterreichen.</span></div></div>`
        : `<div class="bo-holder" style="--pc:${hc}"><span class="av">${esc(boInitials(holder))}</span><div><b>${esc(holder)}</b><span>hat die Bombe</span></div></div>`}
      ${local && !np ? `${chain ? `<input id="boWord" class="bo-word" maxlength="40" placeholder="Dein Wort (optional, für die Kette)" autocomplete="off" />` : ''}
        <button class="bo-pass" data-bact="pass" data-turn="${b.turn}"><span>WEITER</span><small>an ${esc(boNextName(s))}</small></button>` : ''}
      <div class="bo-mod">
        <button class="bo-wrong" data-bact="wrong" data-turn="${b.turn}">Falsche Antwort</button>
        ${local ? '' : `<button class="ghost small" data-bact="pass" data-turn="${b.turn}">Für ${esc(holder)} weitergeben</button>`}
        <button class="ghost small" data-bact="task">Neue Aufgabe</button>
      </div>
      <p class="bo-modhint">${b.passes ? '„Falsche Antwort“ holt die Bombe zum vorigen Spieler zurück – er muss nochmal.' : '„Falsche Antwort“: der Spieler muss nochmal.'}</p>`;
  } else if (b.stage === 'hit') {
    side = `<div class="bo-result"><div class="bo-result-boom">BOOM!</div><div class="bo-result-who">Wen hat's erwischt?</div></div>
      <div class="bo-hit">${b.seats.filter((x) => !x.out).map((x) => `<button type="button" class="bo-hitbtn" data-bact="hit" data-n="${x.n}" style="--pc:${colorFor(x.n)}"><span class="av">${esc(boInitials(s.options[x.n]))}</span>${esc(s.options[x.n])}</button>`).join('')}</div>`;
  } else if (b.stage === 'boom') {
    side = `<div class="bo-result"><div class="bo-result-boom">BOOM!</div><div class="bo-result-who" style="--pc:${colorFor(b.loser)}">${esc(s.options[b.loser])} hat die Bombe!</div>
      ${b.elim ? `<p class="muted" style="margin:4px 0 0">${b.final ? `${esc(s.options[b.winner] ?? '')} gewinnt!` : `${esc(s.options[b.loser])} ist raus.`}</p>` : ''}
      <div class="bo-result-task">Aufgabe: ${esc(b.task?.title || '')}</div></div>
      ${boRankHTML(s)}
      <button class="bo-go" data-bact="next" data-stage="boom">${b.final ? 'Zum Ergebnis' : 'Nächste Runde'}</button>`;
  }
  $('boSide').innerHTML = side;
  $('boSide').className = `bo-side st-${b.stage}`;
  boFx(s);
  boFuse(s, true);
  boKeepAwake(true);
}
async function boGameClick(e) {
  const b = e.target.closest('[data-bact]');
  if (!b) return;
  const a = b.dataset.bact;
  const quiet = (res) => { if (res?.error && !res.stale && !/Schon/.test(res.error)) toast(res.error); };
  switch (a) {
    case 'next': b.disabled = true; send('host:bombNext', { stage: b.dataset.stage }, quiet); break;
    case 'pass': b.disabled = true; send('host:bombPass', { turn: +b.dataset.turn, word: $('boWord')?.value || '' }, quiet); break;
    case 'wrong': b.disabled = true; send('host:bombWrong', { turn: +b.dataset.turn }, quiet); break;
    case 'task': send('host:bombNewTask', {}, quiet); break;
    case 'hit': for (const x of document.querySelectorAll('[data-bact="hit"]')) x.disabled = true; send('host:bombHit', { who: +b.dataset.n }, quiet); break;
    case 'end': if ((await appConfirm('Spiel beenden und Ergebnis zeigen?'))) send('host:bombEnd', {}, quiet); break;
    default: break;
  }
}
// Lobby-Reihenfolge
document.addEventListener('click', (e) => {
  const b = e.target.closest('#bombLobbyCard [data-bact]');
  if (!b || !state?.bomb) return;
  const order = state.bomb.seats.map((x) => x.n);
  if (b.dataset.bact === 'shuffle') shuffle(order);
  else if (b.dataset.bact === 'up') { const i = +b.dataset.i; [order[i - 1], order[i]] = [order[i], order[i - 1]]; }
  send('host:bombOrder', { order }, (res) => res?.error && toast(res.error));
});
// Leertaste = Weiter (Ein-Handy-Modus am Laptop)
document.addEventListener('keydown', (e) => {
  if (e.code !== 'Space' || state?.mode !== 'bomb' || state.phase !== 'bomb' || state.bomb.variant !== 'local' || /INPUT|TEXTAREA/.test(e.target.tagName)) return;
  const p = document.querySelector('#vBomb [data-bact="pass"]:not([disabled])');
  if (p) { e.preventDefault(); p.click(); }
});
