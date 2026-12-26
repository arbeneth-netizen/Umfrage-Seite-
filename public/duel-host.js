// Quiz-Duell – Moderator: Einrichtung, Team-Lobby, Spielsteuerung
// Nutzt die globalen Helfer aus index.html ($, cfg, save, send, state, toast) und duel-ui.js.

const DU_TEAM_PRESET = [['Blau', '#3B82F6'], ['Rot', '#EF4444'], ['Grün', '#22C55E'], ['Gelb', '#EAB308'], ['Lila', '#A855F7'], ['Orange', '#F97316'], ['Türkis', '#14B8A6'], ['Pink', '#EC4899']];
const DU_VALUE_PRESETS = {
  classic: { name: 'Klassisch', info: 'Jede Runde 100–500', values: () => [100, 200, 300, 400, 500] },
  rising: { name: 'Steigend', info: 'Runde 2 doppelt, Runde 3 dreifach …', values: (r) => [1, 2, 3, 4, 5].map((k) => k * 100 * (r + 1)) },
  big: { name: 'Große Werte', info: 'Jede Runde 200–1000', values: () => [200, 400, 600, 800, 1000] },
  finale: { name: 'Finale doppelt', info: 'Letzte Runde 200–1000, sonst 100–500', values: (r, n) => [1, 2, 3, 4, 5].map((k) => k * (r === n - 1 && n > 1 ? 200 : 100)) },
  custom: { name: 'Eigene Werte', info: 'Jede Runde frei festlegen' },
};
let duCatalog = [];
let duCatRound = 0; // Runden-Reiter bei der Kategorienwahl
let duinfo = null; // Host-Infos: Lösung der aktuellen Frage

function duDefaults() {
  cfg.duel = Object.assign({
    teamMode: 'teams', teamCount: 2, teamNames: [], answerMode: 'team', singlePick: 'rotate',
    penMode: null, penWrongKind: 'half', penWrongAmt: 100, penStealKind: '100', penStealAmt: 100, afterWrong: 'steal', stealAgain: false, catMode: 'random',
    roundCount: 2, preset: 'classic', customValues: [], cats: [], custom: '', hideAnswer: false,
  }, cfg.duel || {});
  const D = cfg.duel;
  if (D.penMode == null) { // alte Einstellung "Punktabzug" übernehmen
    const k = D.penaltyKind;
    D.penMode = k && k !== 'none' ? 'wrong' : 'none';
    if (k && k !== 'none') { D.penWrongKind = k; D.penWrongAmt = D.penaltyAmount || 100; }
  }
}
// Minuspunkte: Art → konkrete Zahl für einen Feldwert
const DU_PEN_KINDS = [['half', '½ Wert'], ['full', 'Voller Wert'], ['50', '50'], ['100', '100'], ['200', '200'], ['custom', 'Eigener']];
function duPenOf(kind, amt, value) {
  if (kind === 'half') return Math.round(value / 2);
  if (kind === 'full') return value;
  if (kind === 'custom') return Math.max(0, Math.round(+amt) || 0);
  return +kind || 0;
}
function duPenSpec(kind, amt) {
  if (kind === 'half' || kind === 'full') return { kind };
  return { kind: 'fixed', amount: duPenOf(kind, amt, 0) };
}
const duPenOn = (D, which) => D.penMode === 'both' || D.penMode === which;
fetch('/api/duel/catalog').then((r) => r.json()).then((d) => { duCatalog = d.cats || []; if (typeof current !== 'undefined' && current === 'setup' && cfg.mode === 'duel') duSetupRender(); }).catch(() => {});

function duRoundValues(r) {
  const D = cfg.duel, n = D.roundCount;
  if (D.preset === 'custom') {
    const v = D.customValues[r];
    return Array.isArray(v) && v.length === 5 ? v.map((x) => Math.max(1, Math.round(+x) || 0) || 100) : DU_VALUE_PRESETS.classic.values();
  }
  return DU_VALUE_PRESETS[D.preset].values(r, n);
}
const duCatName = (id) => duCatalog.find((c) => c.id === id)?.name || id;

// ---------- Einrichtung ----------
function duSetupRender() {
  duDefaults();
  const D = cfg.duel;
  const seg = (id, opts, val) => `<div class="segmented du-seg" data-k="${id}">${opts.map(([v, t]) => `<button type="button" data-v="${v}" class="${String(val) === String(v) ? 'on' : ''}">${t}</button>`).join('')}</div>`;
  const pen300 = { none: 0, half: 150, full: 300, custom: D.penaltyAmount }[D.penaltyKind];
  // Teams
  let html = `<div class="panel"><div class="sec-label">Spielweise</div>
    <div class="setting"><span class="txt"><b>Modus</b><span>${D.teamMode === 'teams' ? 'Teams gegeneinander – Spieler wählen ihr Team in der Lobby.' : 'Jeder spielt für sich: 1 gegen 1 oder alle gegen alle.'}</span></span>${seg('teamMode', [['teams', 'Teams'], ['solo', 'Einzel']], D.teamMode)}</div>`;
  if (D.teamMode === 'teams') {
    html += `<div class="setting"><span class="txt"><b>Anzahl Teams</b><span>Teams dürfen unterschiedlich groß sein.</span></span>${seg('teamCount', [2, 3, 4, 5, 6].map((n) => [n, n]), D.teamCount)}</div>
      <div class="du-names">${Array.from({ length: D.teamCount }, (_, i) => `<label class="du-name-in" style="--tc:${DU_TEAM_PRESET[i][1]}"><span class="sw"></span><input type="text" maxlength="24" data-team="${i}" value="${esc(D.teamNames[i] || '')}" placeholder="Team ${DU_TEAM_PRESET[i][0]}" /></label>`).join('')}</div>`;
  }
  html += `<div class="setting"><span class="txt"><b>Antworten</b><span>${D.answerMode === 'team' ? 'Das Team berät sich und antwortet gemeinsam.' : 'Pro Frage antwortet genau eine Person – ohne Teamberatung.'}</span></span>${seg('answerMode', [['team', 'Team berät'], ['single', 'Einzelantwort']], D.answerMode)}</div>`;
  if (D.answerMode === 'single') html += `<div class="setting"><span class="txt"><b>Wer antwortet?</b><span>${D.singlePick === 'rotate' ? 'Automatisch reihum innerhalb des Teams.' : 'Du bestimmst bei jeder Frage, wer antwortet.'}</span></span>${seg('singlePick', [['rotate', 'Reihum'], ['host', 'Ich wähle']], D.singlePick)}</div>`;
  html += '</div>';

  // Falsche Antworten, Steal, Minuspunkte
  const steal = D.afterWrong === 'steal';
  if (!steal && D.penMode === 'steal') D.penMode = 'none';
  if (!steal && D.penMode === 'both') D.penMode = 'wrong';
  const penRow = (k, label) => {
    const kind = D[`pen${k}Kind`], amt = D[`pen${k}Amt`];
    return `<div class="du-penrow"><span class="lbl">${label}</span><div class="segmented du-seg du-seg-sm" data-k="pen${k}Kind">${DU_PEN_KINDS.map(([v, t]) => `<button type="button" data-v="${v}" class="${kind === v ? 'on' : ''}">${t}</button>`).join('')}</div>
      ${kind === 'custom' ? `<input type="number" class="num-input" data-pen="${k}" min="0" max="100000" step="10" value="${amt}" aria-label="Eigene Minuspunkte" />` : ''}</div>`;
  };
  const ex = 300;
  const fmt = (n) => (n ? `−${n}` : '±0');
  const pW = duPenOn(D, 'wrong') ? duPenOf(D.penWrongKind, D.penWrongAmt, ex) : 0;
  const pS = duPenOn(D, 'steal') ? duPenOf(D.penStealKind, D.penStealAmt, ex) : 0;
  html += `<div class="panel"><div class="sec-label">Falsche Antworten</div>
    <div class="setting col"><span class="txt"><b>Nach einer falschen Antwort</b><span>${{ close: 'Feld ist gespielt, die Lösung wird gezeigt.', steal: 'Du gibst den Buzzer frei: das schnellste andere Team darf die Frage klauen.', open: 'Lösung bleibt geheim, das Feld kann später erneut gewählt werden.' }[D.afterWrong]}</span></span>${seg('afterWrong', [['close', 'Feld schließen'], ['steal', 'Klauen per Buzzer'], ['open', 'Feld bleibt offen']], D.afterWrong)}</div>
    ${steal ? `<div class="setting"><span class="txt"><b>Geklaute Frage falsch beantwortet</b><span>${D.stealAgain ? 'Die übrigen Teams dürfen erneut buzzern.' : 'Feld wird geschlossen – kein zweites Klauen.'}</span></span>${seg('stealAgain', [['false', 'Schließen'], ['true', 'Weiter klauen']], String(D.stealAgain))}</div>` : ''}
    <div class="setting col"><span class="txt"><b>Minuspunkte</b></span>${seg('penMode', steal
      ? [['none', 'Keine'], ['wrong', 'Nur normale Fehler'], ['steal', 'Nur beim Klauen'], ['both', 'Beide']]
      : [['none', 'Keine'], ['wrong', 'Bei falscher Antwort']], D.penMode)}</div>
    ${duPenOn(D, 'wrong') ? penRow('Wrong', steal ? 'Normale falsche Antwort' : 'Pro falscher Antwort') : ''}
    ${steal && duPenOn(D, 'steal') ? penRow('Steal', 'Falsch beim Klauen') : ''}
    <div class="du-rules"><div class="du-rules-h">So wird gewertet <span>Beispiel 300er-Frage</span></div>
      <div class="du-rule"><span>Richtig</span><b class="ok">+${ex}</b></div>
      <div class="du-rule"><span>Falsch</span><b class="${pW ? 'no' : 'zero'}">${fmt(pW)}</b></div>
      ${steal ? `<div class="du-rule"><span>Geklaut und richtig</span><b class="ok">+${ex}</b></div><div class="du-rule"><span>Geklaut und falsch</span><b class="${pS ? 'no' : 'zero'}">${fmt(pS)}</b></div>` : ''}
    </div>
  </div>`;

  // Runden & Werte
  const rounds = Array.from({ length: D.roundCount }, (_, r) => duRoundValues(r));
  html += `<div class="panel"><div class="sec-label">Runden &amp; Punktwerte</div>
    <div class="setting"><span class="txt"><b>Runden</b><span>Jede Runde: neues Board, 5 neue Kategorien, 25 neue Fragen.</span></span>${seg('roundCount', [1, 2, 3, 4, 5].map((n) => [n, n]), D.roundCount)}</div>
    <div class="du-presets">${Object.entries(DU_VALUE_PRESETS).map(([k, p]) => `<button type="button" class="du-preset${D.preset === k ? ' on' : ''}" data-preset="${k}"><b>${p.name}</b><span>${p.info}</span></button>`).join('')}</div>
    <div class="du-rvals">${rounds.map((vals, r) => `<div class="du-rval"><span class="rn">Runde ${r + 1}</span>${vals.map((v, i) => D.preset === 'custom'
      ? `<input type="number" min="1" max="100000" step="50" data-r="${r}" data-i="${i}" value="${v}" style="--lc:${DU_LVL[i + 1].c}" />`
      : `<span class="v" style="--lc:${DU_LVL[i + 1].c}">${v}</span>`).join('')}</div>`).join('')}</div>
    <p class="hint" style="margin:8px 0 0">Die Farbe zeigt die Schwierigkeit: ${[1, 2, 3, 4, 5].map((l) => `<span class="du-lvl-dot" style="--lc:${DU_LVL[l].c}"></span>${DU_LVL[l].name}`).join(' ')}</p>
  </div>`;

  // Kategorien
  html += `<div class="panel"><div class="sec-label">Kategorien</div>
    <div class="setting"><span class="txt"><b>Auswahl</b><span>${D.catMode === 'random' ? 'Pro Runde 5 zufällige Kategorien ohne Wiederholung.' : 'Du wählst bis zu 5 pro Runde – fehlende werden zufällig ergänzt.'}</span></span>${seg('catMode', [['random', 'Zufällig'], ['manual', 'Selbst wählen']], D.catMode)}</div>`;
  if (D.catMode === 'manual') {
    duCatRound = Math.min(duCatRound, D.roundCount - 1);
    const sel = D.cats[duCatRound] || [];
    const usedElsewhere = new Set(D.cats.filter((_, r) => r !== duCatRound && r < D.roundCount).flat());
    html += `${D.roundCount > 1 ? `<div class="segmented du-rtabs">${Array.from({ length: D.roundCount }, (_, r) => `<button type="button" data-cr="${r}" class="${r === duCatRound ? 'on' : ''}">Runde ${r + 1} <span class="tab-n">${(D.cats[r] || []).length}</span></button>`).join('')}</div>` : ''}
      <p class="hint" style="margin:8px 0">${sel.length}/5 gewählt${sel.length < 5 ? ` – ${5 - sel.length} ${5 - sel.length === 1 ? 'wird' : 'werden'} zufällig ergänzt` : ''}.</p>
      <div class="du-catgrid">${duCatalog.map((c) => {
        const on = sel.includes(c.id);
        return `<button type="button" class="du-catpick${on ? ' on' : ''}${usedElsewhere.has(c.id) ? ' used' : ''}" data-ducat="${c.id}" style="--cc:${c.color}">${gicon(c.icon)}<span class="nm">${esc(c.name)}</span><span class="ct">${c.count} Fragen${c.types.some((t) => ['image', 'pixel', 'outline', 'flag'].includes(t)) ? ' · Bilder' : ''}${usedElsewhere.has(c.id) ? ' · andere Runde' : ''}</span></button>`;
      }).join('') || '<p class="muted">Kategorien werden geladen …</p>'}</div>`;
  } else {
    html += `<div class="du-catlist">${duCatalog.map((c) => `<span class="du-catchip" style="--cc:${c.color}">${gicon(c.icon)}${esc(c.name)}</span>`).join('')}</div>`;
  }
  const ownLines = D.custom.split('\n').filter((l) => /^\s*[1-5]\s*\|/.test(l)).length;
  html += `<details class="sel-details du-own"${D.custom ? ' open' : ''}><summary>Eigene Kategorien &amp; Fragen <span>${ownLines ? `(${ownLines})` : ''}</span></summary>
      <p class="muted" style="font-size:14px;margin:8px 0">Überschrift mit <b>#</b>, darunter je Zeile <b>Stufe (1–5) | Frage | Antwort | Erklärung</b>. Medien vorne in eckigen Klammern: <code>[img:Bild-Link]</code>, <code>[pix:Bild-Link]</code> (verpixelt), <code>[video:YouTube-Link]</code>, <code>[audio:Link]</code>, <code>[est:Wert:Toleranz:Einheit]</code>. Eigene Kategorien kommen bevorzugt aufs Board.</p>
      <textarea id="duOwn" placeholder="# Unsere Clique&#10;1 | Wie heißt unser Hund? | Bello&#10;3 | [est:2017:1:] In welchem Jahr haben wir uns kennengelernt? | 2017&#10;4 | [video:https://youtu.be/…] Aus welchem Urlaub ist das Video? | Kroatien">${esc(D.custom)}</textarea>
    </details>
  </div>`;
  const root = $('duelSetup');
  root.innerHTML = html;
  // Übersichtlich gruppiert: aufklappbare Bereiche mit Kurzinfo, offen bleibt, was man zuletzt geöffnet hat
  const [pTeam, pWrong, pRounds, pCats] = root.querySelectorAll(':scope > .panel');
  const mk = (key, title, sum, panels) => {
    const d = document.createElement('details');
    d.className = 'panel du-grp'; d.dataset.g = key; d.open = duOpen.has(key);
    d.innerHTML = `<summary><span class="du-grp-t">${title}</span><span class="du-grp-s">${esc(sum)}</span></summary>`;
    for (const p of panels) { if (!p) continue; p.classList.replace('panel', 'du-sub'); d.appendChild(p); }
    return d;
  };
  const wrongTxt = { close: 'Feld schließen', steal: 'Klauen per Buzzer', open: 'Feld bleibt offen' }[D.afterWrong] || '';
  root.replaceChildren(
    mk('teams', 'Spieler & Teams', D.teamMode === 'teams' ? `${D.teamCount} Teams · ${D.answerMode === 'team' ? 'Team berät' : 'Einzelantwort'}` : 'Jeder für sich', [pTeam]),
    mk('cats', 'Kategorien & Fragen', `${D.catMode === 'random' ? 'Zufällig' : 'Selbst gewählt'}${ownLines ? ` · ${ownLines} eigene` : ''}`, [pCats]),
    mk('rules', 'Punkte & Spielregeln', `${D.roundCount} ${D.roundCount === 1 ? 'Runde' : 'Runden'} · ${DU_VALUE_PRESETS[D.preset]?.name || 'Eigene Werte'} · ${wrongTxt}`, [pRounds, pWrong]),
  );
}
const duOpen = new Set(['teams']);
document.getElementById('duelSetup').addEventListener('toggle', (e) => {
  const d = e.target.closest?.('.du-grp'); if (!d || e.target !== d) return;
  if (d.open) duOpen.add(d.dataset.g); else duOpen.delete(d.dataset.g);
}, true);

document.getElementById('duelSetup').addEventListener('click', (e) => {
  duDefaults();
  const D = cfg.duel;
  const b = e.target.closest('.du-seg button');
  if (b) {
    const k = b.parentElement.dataset.k, v = b.dataset.v;
    D[k] = ['teamCount', 'roundCount'].includes(k) ? +v : k === 'stealAgain' ? v === 'true' : v;
    save(); duSetupRender(); return;
  }
  const p = e.target.closest('[data-preset]');
  if (p) {
    if (p.dataset.preset === 'custom' && D.preset !== 'custom') D.customValues = Array.from({ length: 5 }, (_, r) => duRoundValues(r));
    D.preset = p.dataset.preset; save(); duSetupRender(); return;
  }
  const t = e.target.closest('[data-cr]');
  if (t) { duCatRound = +t.dataset.cr; duSetupRender(); return; }
  const c = e.target.closest("[data-ducat]");
  if (c) {
    const list = D.cats[duCatRound] = (D.cats[duCatRound] || []).slice();
    const i = list.indexOf(c.dataset.ducat);
    if (i >= 0) list.splice(i, 1);
    else if (list.length >= 5) return toast('Pro Runde höchstens 5 Kategorien.');
    else list.push(c.dataset.ducat);
    save(); duSetupRender();
  }
});
document.getElementById('duelSetup').addEventListener('change', (e) => { if (e.target.dataset.pen) duSetupRender(); });
document.getElementById('duelSetup').addEventListener('input', (e) => {
  duDefaults();
  const D = cfg.duel, el = e.target;
  if (el.dataset.team != null) { D.teamNames[+el.dataset.team] = el.value; save(); }
  else if (el.dataset.pen) { D[`pen${el.dataset.pen}Amt`] = Math.max(0, Math.round(+el.value) || 0); save(); }
  else if (el.dataset.r != null) { const r = +el.dataset.r; D.customValues[r] = D.customValues[r] || duRoundValues(r); D.customValues[r][+el.dataset.i] = Math.max(1, Math.round(+el.value) || 1); save(); }
  else if (el.id === 'duOwn') { D.custom = el.value; save(); }
});

function duPayload() {
  duDefaults();
  const D = cfg.duel;
  return {
    teamMode: D.teamMode, teamCount: D.teamCount, teamNames: D.teamNames.slice(0, D.teamCount),
    answerMode: D.answerMode, singlePick: D.singlePick,
    penWrong: { on: duPenOn(D, 'wrong'), ...duPenSpec(D.penWrongKind, D.penWrongAmt) },
    penSteal: { on: D.afterWrong === 'steal' && duPenOn(D, 'steal'), ...duPenSpec(D.penStealKind, D.penStealAmt) },
    afterWrong: D.afterWrong, stealAgain: !!D.stealAgain,
    catMode: D.catMode,
    rounds: Array.from({ length: D.roundCount }, (_, r) => ({ values: duRoundValues(r), cats: D.catMode === 'manual' ? (D.cats[r] || []) : [] })),
    custom: D.custom,
    seen: duSeenList(),
  };
}
// Gespielte Fragen merken (über Spielabende hinweg), damit der Server zuerst Neues zieht
function duSeenList() { try { return JSON.parse(localStorage.getItem('votum-duel-seen') || '[]'); } catch { return []; } }
function duRememberPlayed(ids) {
  if (!ids?.length) return;
  const list = duSeenList();
  const have = new Set(list);
  let add = false;
  for (const id of ids) if (!have.has(id)) { list.push(id); have.add(id); add = true; }
  if (add) try { localStorage.setItem('votum-duel-seen', JSON.stringify(list.slice(-6000))); } catch { /* voll */ }
}

// ---------- Lobby: Teams verwalten ----------
function duTeamsCardHTML(s, { inGame = false } = {}) {
  const d = s.duel;
  if (d.teamMode === 'solo') {
    const names = s.options.map((o, i) => i).filter((i) => s.presence[i] >= 0);
    return `<div class="sec-row"><h2 style="margin:0">Jeder für sich <small>(${names.length})</small></h2>${!inGame ? '<button class="ghost small" data-du="mode" data-v="teams">Lieber Teams</button>' : ''}</div>
      <p class="hint" style="margin:6px 0 10px">${names.length < 2 ? 'Mindestens 2 Spieler müssen beitreten.' : 'Jeder Spieler hat sein eigenes Punktekonto.'}</p>
      <div class="roster">${rosterHTML(s, null, 'all')}</div>`;
  }
  const col = (t, i) => `<div class="du-tcol" style="--tc:${t.color}">
      <div class="du-tcol-head"><span class="sw"></span><button type="button" class="du-rename" data-du="rename" data-team="${i}" title="Umbenennen">${esc(t.name)} ${glyph('pencil')}</button><span class="ct">${t.members.length}</span></div>
      <div class="du-mlist">${t.members.map((n) => duMemberHTML(s, n, i, inGame)).join('') || '<span class="muted du-empty">noch leer</span>'}</div>
    </div>`;
  const un = d.unassigned || [];
  return `<div class="sec-row"><h2 style="margin:0">Teams</h2>
      <div class="row" style="gap:6px">${!inGame ? `<div class="du-step"><button type="button" class="ghost small" data-du="count" data-v="-1" aria-label="Ein Team weniger">−</button><span>${d.teams.length}</span><button type="button" class="ghost small" data-du="count" data-v="1" aria-label="Ein Team mehr">+</button></div>
      <button class="ghost small" data-du="shuffle">Zufällig verteilen</button><button class="ghost small" data-du="mode" data-v="solo">Einzel</button>` : ''}</div></div>
    <p class="hint long-hint" style="margin:6px 0 10px">${inGame ? 'Spieler per Auswahl in ein anderes Team verschieben. Nachzügler landen automatisch im kleinsten Team.' : 'Spieler wählen ihr Team am Handy. Du kannst umbenennen und verschieben. Wer beim Start kein Team hat, kommt ins kleinste.'}</p>
    <div class="du-tcols">${d.teams.map(col).join('')}</div>
    ${!inGame && un.length ? `<div class="du-unassigned"><div class="sec-label">Noch ohne Team (${un.length})</div><div class="du-mlist">${un.map((n) => duMemberHTML(s, n, -1, inGame)).join('')}</div></div>` : ''}`;
}
function duMemberHTML(s, n, t, inGame) {
  const d = s.duel;
  const off = s.presence[n] === 0;
  const opts = (inGame ? [] : [[-1, 'ohne Team']]).concat(d.teams.map((tm, i) => [i, tm.name]));
  return `<span class="du-member${off ? ' off' : ''}"><span class="chip-av" style="--c:${t >= 0 ? d.teams[t].color : colorFor(n)}">${esc((s.options[n] || '?').slice(0, 1).toUpperCase())}</span><span class="nm">${esc(s.options[n] || '')}</span>
    <select data-du="move" data-name="${n}" aria-label="Team für ${esc(s.options[n] || '')}">${opts.map(([v, l]) => `<option value="${v}"${v === t ? ' selected' : ''}>${esc(l)}</option>`).join('')}</select></span>`;
}
function duTeamsClick(e) {
  const b = e.target.closest('[data-du]');
  if (!b || b.tagName === 'SELECT') return;
  const a = b.dataset.du;
  if (a === 'count') send('host:duelTeams', { count: state.duel.teams.length + +b.dataset.v }, duErr);
  if (a === 'shuffle') send('host:duelShuffle', {}, duErr);
  if (a === 'mode') { send('host:duelTeamMode', { mode: b.dataset.v }, duErr); cfg.duel.teamMode = b.dataset.v; save(); }
  if (a === 'rename') {
    const t = +b.dataset.team;
    appPrompt('Neuer Teamname:', state.duel.teams[t].name, { max: 24 }).then((name) => { if (name && name.trim()) send('host:duelRename', { team: t, name: name.trim() }, duErr); });
  }
}
function duTeamsChange(e) {
  const sel = e.target.closest('select[data-du="move"]');
  if (sel) send('host:duelAssign', { name: +sel.dataset.name, team: +sel.value }, duErr);
}
const duErr = (res) => { if (res?.error) toast(res.error); };
document.getElementById('duelLobbyCard').addEventListener('click', duTeamsClick);
document.getElementById('duelLobbyCard').addEventListener('change', duTeamsChange);

function duRenderLobby(s) {
  $('duelLobbyCard').innerHTML = duTeamsCardHTML(s);
  const d = s.duel;
  $('lobbyQs').textContent = d.roundsTotal;
  $('lobbyQsLabel').textContent = d.roundsTotal === 1 ? 'Runde' : 'Runden';
}

// ---------- Spiel ----------
let duMainKey = '';
let duLastStage = '';
const DU_Q_STAGES = ['question', 'stealReady', 'steal', 'reveal', 'tiebreak', 'tiebreakDone'];
function duPenText(d, steal, value) {
  const p = steal ? d.penSteal : d.penWrong;
  if (!p?.on) return 0;
  return p.kind === 'half' ? Math.round(value / 2) : p.kind === 'full' ? value : p.amount;
}
function duRenderGame() {
  const s = state;
  if (!s || s.mode !== 'duel' || s.phase !== 'duel') return;
  const d = s.duel, c = d.cur;
  const root = $('vDuel');
  if (!root.dataset.built) {
    root.dataset.built = '1';
    root.innerHTML = `<div class="du-top"><div class="du-round" id="duRound"></div><div id="duScores"></div></div>
      <div class="du-layout"><div class="du-main" id="duMain"></div><aside class="du-mod" id="duMod"></aside></div>
      <details class="card du-teams-ingame" id="duTeamsGame"><summary>Teams bearbeiten</summary><div id="duTeamsBody"></div></details>`;
    root.addEventListener('click', duGameClick);
    root.addEventListener('change', duTeamsChange);
  }
  $('duRound').innerHTML = `<span class="du-round-n">Runde ${d.round}<small>/${d.roundsTotal}</small></span>${d.board ? `<span class="muted">${d.board.flatMap((x) => x.cells).filter((x) => x.state === 'done').length}/25 gespielt</span>` : ''}
    `;
  $('duScores').innerHTML = duScoresHTML(s);
  duAnimateScores($('duScores'));

  // Hauptbereich nur neu zeichnen, wenn sich etwas geändert hat (Videos laufen sonst neu an)
  // Spielt der Moderator selbst mit, ist die Lösung zunächst verdeckt (Tippen zeigt sie kurz)
  const info = { ...(duinfo || {}), hide: !!cfg.duel?.hideAnswer || (typeof playing !== 'undefined' && playing) };
  const showQ = DU_Q_STAGES.includes(d.stage);
  const key = showQ ? `q|${d.round}|${c?.col}|${c?.row}|${c?.question?.q}|${c?.question?.img}|${c?.question?.blocks}|${c?.answer}|${c?.stealTeam}|${c?.answerer}|${c?.buzzedBy}|${d.stage}|${JSON.stringify(c?.result)}|${info.answer}|${info.hide}`
    : ['roundEnd', 'tie'].includes(d.stage) ? `${d.stage}|${d.seq}` : `b|${JSON.stringify(d.board)}|${d.stage}|${c?.col}|${c?.row}`;
  if (key !== duMainKey) {
    const animate = duLastStage !== d.stage && !(DU_Q_STAGES.includes(duLastStage) && showQ);
    duMainKey = key;
    let main = '';
    if (showQ) main = duStatusLineHTML(s) + duQuestionHTML(s, { forHost: true, info }) + (['reveal', 'tiebreakDone'].includes(d.stage) ? duResultHTML(s) : '');
    else if (d.stage === 'roundEnd') main = `<div class="card du-roundend"><div class="eyebrow">Runde ${d.round} geschafft</div><h2>Zwischenstand</h2>${duStandingsHTML(s)}${duPlayerStatsHTML(s)}</div>`;
    else if (d.stage === 'tie') main = `<div class="card du-roundend"><div class="du-winner neutral"><div class="small">Gleichstand</div><div class="name">${d.tie.teams.map((i) => esc(duTeam(s, i).name)).join(' & ')}</div><div class="sub2">je ${duPts(duTeam(s, d.tie.teams[0]).score)} Punkte</div></div>${duStandingsHTML(s)}</div>`;
    else main = duBoardHTML(s, { clickable: d.stage === 'board' });
    $('duMain').innerHTML = main;
    if (animate) { $('duMain').classList.remove('du-enter'); void $('duMain').offsetWidth; $('duMain').classList.add('du-enter'); }
    duPixelate($('duMain'));
  }
  duPreload(d.preload);
  duLastStage = d.stage;
  $('duMod').innerHTML = duModHTML(s);
  $('duMod').className = `du-mod card st-${d.stage}`;
  if ($('duTeamsGame').open || !$('duTeamsBody').innerHTML) $('duTeamsBody').innerHTML = duTeamsIngameHTML(s);
  duFx(s);
}

// Moderator-Pult: nur die Aktionen, die im aktuellen Zustand Sinn ergeben
function duModHTML(s) {
  const d = s.duel, c = d.cur;
  const info = duinfo || {};
  const head = (team, label) => `<div class="du-turn" style="--tc:${team.color}"><span class="dot"></span><span class="small">${label}</span><b>${esc(team.name)}</b></div>`;
  const tools = (list) => { const x = list.filter(Boolean).join(''); return x ? `<div class="du-tools">${x}</div>` : ''; };
  const undo = info.canUndo ? '<button class="ghost small" data-act="undo">Rückgängig</button>' : '';
  const imgNote = info.autoSwapped ? '<p class="hint du-note">Bild war nicht ladbar – automatisch gleichwertige Ersatzfrage.</p>' : info.imgStatus === 'failed' ? '<p class="err du-note">Bild nicht ladbar – Frage tauschen.</p>' : info.imgStatus === 'loading' ? '<p class="hint du-note">Bild lädt …</p>' : '';
  switch (d.stage) {
    case 'board': {
      const turn = duTeam(s, d.turn);
      const teams = d.teams.map((t, i) => [t, i]).filter(([t]) => d.teamMode === 'solo' || t.members.length);
      return `${head(turn, s.local ? 'Feld auf dem Brett antippen' : 'Wählt ein Feld')}
        <div class="du-turn-pick" aria-label="Zug vergeben">${teams.map(([t, i]) => `<button type="button" class="du-tp${i === d.turn ? ' on' : ''}" data-act="turn" data-team="${i}" style="--tc:${t.color}">${esc(t.name)}</button>`).join('')}</div>
        ${tools(['<button class="ghost small" data-act="skip">Nächstes Team</button>', '<button class="ghost small" data-act="endround">Runde beenden</button>'])}`;
    }
    case 'picked':
      return `${head(duTeam(s, c.team), `${esc(c.cat.name)} · ${duPts(c.value)}`)}
        <button class="du-act primary" data-act="open">Frage öffnen</button>
        ${tools(['<button class="ghost small" data-act="cancel">Anderes Feld</button>', '<button class="ghost small" data-act="swap">Frage tauschen</button>'])}`;
    case 'question': {
      const st = c.attempt === 'steal';
      const team = duTeam(s, st ? c.stealTeam : c.team);
      const pen = duPenText(d, st, c.value);
      const who = d.answerMode === 'single' && !st && team.members.length > 1
        ? `<div class="du-answerer">${team.members.map((n) => `<button type="button" class="du-tp${n === c.answerer ? ' on' : ''}" data-act="answerer" data-name="${n}" style="--tc:${team.color}">${esc(s.options[n] || '')}</button>`).join('')}</div>` : '';
      return `${imgNote}${who}
        <div class="du-judge">
          <button class="du-right" data-act="right">${glyph('check')}<span>Richtig</span><small>+${duPts(c.value)}</small></button>
          <button class="du-wrong" data-act="wrong">${glyph('x')}<span>Falsch</span><small>${pen ? `−${duPts(pen)}` : '±0'}</small></button>
        </div>
        ${tools([c.question?.type === 'pixel' ? '<button class="ghost small" data-act="unpix">Bild schärfer</button>' : '', !st && !c.result ? '<button class="ghost small" data-act="swap">Tauschen</button>' : '', '<button class="ghost small" data-act="close">Frage schließen</button>', undo])}`;
    }
    case 'stealReady':
    case 'steal': {
      const el = c.eligible || [];
      // Auf einem Gerät: wer zuerst ruft/klopft, wird hier angetippt
      if (s.local && d.stage === 'steal') return `<div class="du-buzzwait"><span class="small">Wer klaut? Wer zuerst ruft, wird angetippt.</span></div>
        <div class="du-buzzas">${el.map((i) => `<button class="du-buzzbtn" data-act="buzzas" data-team="${i}" style="--tc:${duTeam(s, i).color}">${glyph('bolt')}${esc(duTeam(s, i).name)}</button>`).join('')}</div>
        <button class="du-act stop" data-act="stealend">Keine Antwort</button>
        ${tools([undo])}`;
      return `<div class="du-buzzwait">
          <span class="small">Warten auf Buzzer</span>
          <div class="bp-teams">${el.map((i) => `<span class="bp-team" style="--tc:${duTeam(s, i).color}"><i></i>${esc(duTeam(s, i).name)}</span>`).join('')}</div>
        </div>
        ${d.stage === 'stealReady' ? `<button class="du-act steal" data-act="stealstart">${glyph('bolt')}Buzzer freigeben</button>` : ''}
        <button class="du-act stop" data-act="stealend">Keine Antwort</button>
        ${tools([undo])}`;
    }
    case 'reveal': {
      const done = d.board.every((x) => x.cells.every((y) => y.state === 'done'));
      const nt = duTeam(s, nextAfter(s, c.team));
      return `${c.answer == null ? '<p class="hint du-note">Feld bleibt offen, Lösung geheim.</p>' : ''}
        <button class="du-act primary" data-act="next">${done ? 'Runde abschließen' : `Nächste Frage <small>${esc(nt.name)}</small>`}</button>
        ${tools([undo])}`;
    }
    case 'roundEnd':
      return `<button class="du-act primary" data-act="next">${d.round < d.roundsTotal ? `Runde ${d.round + 1} starten` : 'Zum Endergebnis'}</button>`;
    case 'tie':
      return `<div class="du-stealinfo"><b>Gleichstand</b><span>Stechfrage oder unentschieden</span></div>
        <button class="du-act primary" data-act="tbstart">Stechfrage starten</button>${tools(['<button class="ghost small" data-act="draw">Unentschieden</button>'])}`;
    case 'tiebreak':
      return `<div class="du-stealinfo"><b>Stechfrage</b><span>Wer zuerst richtig antwortet, gewinnt</span></div>
        <div class="du-tbwin">${d.tie.teams.map((i) => `<button class="du-tp big-tp" data-act="tbwin" data-team="${i}" style="--tc:${duTeam(s, i).color}">${esc(duTeam(s, i).name)}</button>`).join('')}</div>
        ${tools(['<button class="ghost small" data-act="tbreveal">Keiner richtig</button>', '<button class="ghost small" data-act="swap">Tauschen</button>', '<button class="ghost small" data-act="draw">Unentschieden</button>'])}`;
    case 'tiebreakDone':
      return d.tiebreakWinner != null
        ? '<button class="du-act primary" data-act="next">Zum Endergebnis</button>'
        : `<button class="du-act primary" data-act="tbstart">Neue Stechfrage</button>${tools(['<button class="ghost small" data-act="draw">Unentschieden</button>'])}`;
    default: return '';
  }
}
function nextAfter(s, from) {
  const d = s.duel, n = d.teams.length;
  for (let k = 1; k <= n; k++) { const t = (from + k) % n; if (d.teamMode === 'solo' || d.teams[t].members.length) return t; }
  return from;
}
function duTeamsIngameHTML(s) {
  const d = s.duel;
  const vals = d.rounds[d.round - 1] || [100];
  const step = vals[0];
  return `<div class="du-adjust">${d.teams.map((t, i) => (d.teamMode === 'solo' || t.members.length || t.score) ? `<div class="du-adj-row" style="--tc:${t.color}"><span class="sw"></span><b>${esc(t.name)}</b><span class="pts">${duPts(t.score)}</span>
    <button class="ghost small" data-act="adj" data-team="${i}" data-d="${-step}">−${step}</button><button class="ghost small" data-act="adj" data-team="${i}" data-d="${step}">+${step}</button></div>` : '').join('')}</div>
    ${d.teamMode === 'teams' ? duTeamsCardHTML(s, { inGame: true }) : ''}`;
}

function duGameClick(e) {
  const cell = e.target.closest('button.du-cell');
  if (cell && state.duel.stage === 'board') return send('host:duelPick', { col: +cell.dataset.col, row: +cell.dataset.row }, duErr);
  const b = e.target.closest('[data-act]');
  if (!b) return duTeamsClick(e);
  const d = state.duel, a = b.dataset.act;
  const seq = d.seq;
  switch (a) {
    case 'open': send('host:duelOpen', { seq }, duErr); break;
    case 'cancel': send('host:duelCancel', {}, duErr); break;
    case 'right': case 'wrong':
      b.disabled = true;
      send('host:duelJudge', { right: a === 'right', seq }, duErr);
      if (navigator.vibrate) navigator.vibrate(a === 'right' ? 20 : [20, 60, 20]);
      break;
    case 'undo': send('host:duelUndo', {}, duErr); break;
    case 'close': send('host:duelClose', { seq }, duErr); break;
    case 'stealstart': b.disabled = true; send('host:duelSteal', { action: 'start', seq }, duErr); break;
    case 'stealend': b.disabled = true; send('host:duelSteal', { action: 'end', seq }, duErr); break;
    case 'buzzas': for (const x of document.querySelectorAll('[data-act="buzzas"]')) x.disabled = true; send('host:duelBuzzAs', { team: +b.dataset.team }, duErr); break;
    case 'next': send('host:next', { from: 'duel' }, duErr); break;
    case 'skip': send('host:duelSkip', {}, duErr); break;
    case 'turn': send('host:duelSkip', { team: +b.dataset.team }, duErr); break;
    case 'answerer': send('host:duelAnswerer', { name: +b.dataset.name }, duErr); break;
    case 'swap': send('host:duelSwap', {}, duErr); break;
    case 'unpix': send('host:duelUnpix', {}, duErr); break;
    case 'endround': appConfirm('Runde jetzt beenden? Offene Felder werden nicht mehr gespielt.').then((ok) => ok && send('host:duelEndRound', {}, duErr)); break;
    case 'adj': send('host:duelAdjust', { team: +b.dataset.team, delta: +b.dataset.d }, duErr); break;
    case 'tbstart': send('host:duelTiebreak', { action: 'start' }, duErr); break;
    case 'tbwin': send('host:duelTiebreak', { action: 'win', team: +b.dataset.team }, duErr); break;
    case 'tbreveal': send('host:duelTiebreak', { action: 'reveal' }, duErr); break;
    case 'draw': send('host:duelTiebreak', { action: 'draw' }, duErr); break;
    case 'hide': e.stopPropagation(); cfg.duel.hideAnswer = !cfg.duel.hideAnswer; save(); duRenderGame(); break;
    case 'peek': if (cfg.duel.hideAnswer || playing) { b.classList.toggle('peek'); } break;
    default: break;
  }
}
