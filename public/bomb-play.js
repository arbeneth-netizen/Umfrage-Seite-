// Bombenrunde – Spieler-Handy (play.html, Variante „Mehrere Geräte“).
// Nur wer die Bombe hält, sieht den großen WEITER-Knopf. Der Server prüft zusätzlich Zug-Nummer und Halter.

let boPassSent = -1; // Zug, für den schon „Weiter“ geschickt wurde (gegen Doppeltipps)
function boPlayPass() {
  const s = state, b = s?.bomb;
  if (!b || b.stage !== 'live' || b.holder !== me.myName || boPassSent === b.turn) return;
  boPassSent = b.turn;
  const word = $('bpWord')?.value || '';
  const btn = document.querySelector('#vBombPlay .bo-pass');
  if (btn) btn.disabled = true;
  socket.emit('player:bombPass', { turn: b.turn, word }, (res) => {
    if (res?.error) {
      if (!res.stale) toast(res.error);
      if (state?.bomb?.turn === b.turn) { boPassSent = -1; if (btn) btn.disabled = false; }
    } else if (navigator.vibrate) navigator.vibrate(30);
  });
}

function boPlayRender(s) {
  const b = s.bomb;
  const root = $('vBombPlay');
  if (!root.dataset.built) {
    root.dataset.built = '1';
    root.innerHTML = `<div class="bo-game bo-play">
      <div class="bo-top"><span class="bo-round" id="bpRound"></span><span id="bpSnd"></span></div>
      <div class="bo-tablewrap" id="bpTable"></div>
      <div class="bo-side" id="bpSide"></div>
    </div>`;
    // Reagiert schon beim Berühren – bei einer Bombe zählt jede Zehntelsekunde
    root.addEventListener('pointerdown', (e) => { if (e.target.closest('.bo-pass')) { e.preventDefault(); boPlayPass(); } });
    root.addEventListener('keydown', (e) => { if (e.key === 'Enter' && e.target.id === 'bpWord') { e.preventDefault(); boPlayPass(); } });
  }
  const mine = me.myName != null && b.holder === me.myName && b.stage === 'live';
  $('bpRound').innerHTML = b.round ? `Runde ${b.round}${b.roundsTotal ? `<small>/${b.roundsTotal}</small>` : ''}` : 'Bombenrunde';
  if (!$('bpSnd').innerHTML) $('bpSnd').innerHTML = boSoundBtnHTML();
  boTableMount($('bpTable'), s, { myName: me.myName });
  const holder = b.holder != null ? s.options[b.holder] : '';
  const meOut = me.myName != null && b.seats.find((x) => x.n === me.myName)?.out;
  const key = `${b.stage}|${b.turn}|${mine}|${b.task?.title}|${b.chain.length}|${b.final}|${meOut}`;
  if ($('bpSide').dataset.k !== key) {
    $('bpSide').dataset.k = key;
    let side = '';
    if (b.stage === 'ready') {
      side = `<div class="bo-ready"><div class="bo-ready-n">Runde ${b.round + 1}</div><p>${meOut ? 'Du bist raus – schau zu, wer als Nächstes knallt.' : 'Gleich wird die Bombe gezündet. Die Aufgabe erscheint hier.'}</p></div>`;
    } else if (b.stage === 'live') {
      const chain = b.task?.kind === 'chain';
      side = mine
        ? `${boTaskHTML(s)}<div class="bo-mine">Du hast die Bombe!</div>
          ${chain ? `<input id="bpWord" class="bo-word" maxlength="40" placeholder="Dein Wort (optional)" autocomplete="off" />` : ''}
          <button class="bo-pass" type="button"><span>WEITER</span><small>Antwort laut sagen, dann tippen</small></button>`
        : `${boTaskHTML(s)}<div class="bo-holder" style="--pc:${colorFor(b.holder)}"><span class="av">${esc(boInitials(holder))}</span><div><b>${esc(holder)}</b><span>hat die Bombe</span></div></div>`;
    } else if (b.stage === 'boom') {
      const lostMe = b.loser === me.myName;
      side = `<div class="bo-result${lostMe ? ' me' : ''}"><div class="bo-result-boom">BOOM!</div><div class="bo-result-who" style="--pc:${colorFor(b.loser)}">${lostMe ? 'Du hattest die Bombe!' : `${esc(s.options[b.loser])} hat die Bombe!`}</div>
        ${b.elim && b.final ? `<p class="muted" style="margin:4px 0 0">${esc(s.options[b.winner] ?? '')} gewinnt!</p>` : ''}
        <div class="bo-result-task">Aufgabe: ${esc(b.task?.title || '')}</div></div>${boRankHTML(s)}
        <p class="muted" style="text-align:center;margin:0">${b.final ? 'Gleich kommt das Ergebnis …' : 'Gleich geht’s weiter …'}</p>`;
    }
    $('bpSide').innerHTML = side;
    $('bpSide').className = `bo-side st-${b.stage}${mine ? ' mine' : ''}`;
    if (mine && navigator.vibrate) navigator.vibrate([60, 40, 60]);
  }
  document.body.classList.toggle('bo-holding', mine);
  boFx(s, { myName: me.myName });
  boFuse(s, mine);
  boKeepAwakePlay(true);
}

let boWakeP = null;
function boKeepAwakePlay(on) {
  try {
    if (on && !boWakeP && navigator.wakeLock) navigator.wakeLock.request('screen').then((w) => { boWakeP = w; w.addEventListener('release', () => (boWakeP = null)); }).catch(() => {});
    if (!on && boWakeP) { boWakeP.release(); boWakeP = null; }
  } catch { /* egal */ }
}
function boPlayLeave() {
  boSfx.fuse(false);
  boKeepAwakePlay(false);
  document.body.classList.remove('bo-holding');
}
