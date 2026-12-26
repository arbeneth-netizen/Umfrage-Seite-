// Quiz-Duell – Handy-Ansicht: Team wählen, Feld wählen (nur wenn dran), Frage sehen, Auflösung.
// Nutzt die globalen Helfer aus play.html ($, socket, me, toast) und duel-ui.js.

function duPlayLobbyHTML(s) {
  const d = s.duel;
  if (d.teamMode === 'solo') return '<div class="du-solo-note">Jeder spielt für sich – du sammelst deine eigenen Punkte.</div>';
  const mine = me.duelTeam;
  return `<div class="sec-label">Wähle dein Team</div>
    <div class="du-pick-teams">${d.teams.map((t, i) => `<button type="button" class="du-pick-team${mine === i ? ' on' : ''}" data-team="${i}" style="--tc:${t.color}">
      <span class="sw"></span><b>${esc(t.name)}</b><span class="ct">${t.members.length} ${t.members.length === 1 ? 'Spieler' : 'Spieler'}</span>
      <span class="mem">${t.members.map((n) => esc(s.options[n] || '')).join(', ') || 'noch leer'}</span>
      ${mine === i ? `<span class="du-check">${glyph('check')}</span>` : ''}</button>`).join('')}</div>
    <p class="hint" style="margin:8px 0 0">${mine == null ? 'Tippe auf ein Team. Bis zum Start kannst du wechseln.' : 'Du kannst bis zum Start noch wechseln.'}</p>`;
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('.du-pick-team');
  if (!b) return;
  socket.emit('player:duelTeam', { team: +b.dataset.team }, (res) => { if (res?.error) toast(res.error); else if (navigator.vibrate) navigator.vibrate(15); });
});

let duPlayKey = '';
let duPlayStage = '';
let duBuzzSent = ''; // Frage-Kennung, für die schon gebuzzert wurde
function duBuzz() {
  const d = state?.duel;
  if (!d || d.stage !== 'steal') return;
  const k = `${d.round}|${d.cur?.col}|${d.cur?.row}|${(d.cur?.tried || []).length}`;
  if (duBuzzSent === k) return;
  duBuzzSent = k;
  const btn = document.querySelector('.du-buzzer');
  if (btn) btn.classList.add('pressed');
  if (navigator.vibrate) navigator.vibrate(40);
  socket.emit('player:duelBuzz', {}, (res) => {
    if (res?.error) { if (!res.late) { toast(res.error); duBuzzSent = ''; } }
    else if (navigator.vibrate) navigator.vibrate([60, 40, 60]);
  });
}
function duBuzzerHTML(s) {
  const d = s.duel;
  if (!me.duelCanBuzz) return '';
  if (d.stage !== 'steal') return '';
  return '<button type="button" class="du-buzzer live" aria-label="Buzzer – Frage klauen"><span class="ring"></span><span class="cap">BUZZ!</span></button>';
}
function duPlayRender(s) {
  const d = s.duel, c = d.cur;
  const root = $('vDuelPlay');
  if (!root.dataset.built) {
    root.dataset.built = '1';
    root.innerHTML = '<div id="dpScores"></div><div id="dpStatus"></div><div id="dpBuzz"></div><div id="dpMain"></div>';
    root.addEventListener('click', (e) => {
      const cell = e.target.closest('button.du-cell');
      if (!cell) return;
      socket.emit('player:duelPick', { col: +cell.dataset.col, row: +cell.dataset.row }, (res) => {
        if (res?.error) toast(res.error);
        else if (navigator.vibrate) navigator.vibrate(25);
      });
    });
    // Buzzer reagiert schon beim Berühren, nicht erst beim Loslassen
    root.addEventListener('pointerdown', (e) => { if (e.target.closest('.du-buzzer.live')) { e.preventDefault(); duBuzz(); } });
  }
  const mine = me.duelTeam;
  $('dpScores').innerHTML = duScoresHTML(s, { compact: true, myTeam: mine });
  duAnimateScores($('dpScores'));
  duFx(s, { myTeam: me.duelTeam });

  // Eine Statuszeile: wer ist dran bzw. was passiert gerade – sonst nichts
  const turn = duTeam(s, d.turn);
  const myTurn = mine != null && mine === d.turn;
  const solo = d.teamMode === 'solo';
  let st = '';
  if (d.stage === 'board') st = myTurn ? `<div class="du-line mine" style="--tc:${turn.color}"><span class="sw"></span><b>${solo ? 'Du bist am Zug' : 'Ihr seid am Zug'}</b><span class="who">Feld wählen</span></div>`
    : `<div class="du-line" style="--tc:${turn.color}"><span class="sw"></span><b>${esc(turn.name)} ist am Zug</b></div>`;
  else if (['picked', 'question', 'steal', 'stealReady'].includes(d.stage)) st = duStatusLineHTML(s, { myTeam: mine });
  else if (d.stage === 'roundEnd') st = '<div class="du-line"><b>Runde beendet</b></div>';
  else if (d.stage === 'tie') st = '<div class="du-line"><b>Gleichstand!</b></div>';
  st = `<div class="du-statusrow">${st || '<span></span>'}</div>`;
  $('dpStatus').innerHTML = st;
  const bz = duBuzzerHTML(s);
  if ($('dpBuzz').dataset.k !== `${bz.length}|${d.stage}`) { $('dpBuzz').innerHTML = bz; $('dpBuzz').dataset.k = `${bz.length}|${d.stage}`; if (bz && d.stage === 'steal' && navigator.vibrate) navigator.vibrate([20, 30, 20]); }

  const showQ = ['question', 'stealReady', 'steal', 'reveal', 'tiebreak', 'tiebreakDone'].includes(d.stage);
  const key = showQ ? `q|${d.round}|${c?.col}|${c?.row}|${c?.question?.q}|${c?.question?.img}|${c?.question?.blocks}|${c?.answer}|${c?.stealTeam}|${c?.answerer}|${d.stage}|${JSON.stringify(c?.result)}`
    : `${d.stage}|${JSON.stringify(d.board)}|${c?.col}|${c?.row}|${myTurn}|${d.stage === 'roundEnd' || d.stage === 'tie' ? d.seq : ''}`;
  if (key === duPlayKey) return;
  duPlayKey = key;
  let html;
  if (showQ) html = duQuestionHTML(s) + (['reveal', 'tiebreakDone'].includes(d.stage) ? duResultHTML(s) : '');
  else if (d.stage === 'roundEnd') html = `<div class="card"><div class="eyebrow">Runde ${d.round} von ${d.roundsTotal}</div><h2>Zwischenstand</h2>${duStandingsHTML(s)}</div>`;
  else if (d.stage === 'tie') html = `<div class="card">${duStandingsHTML(s)}</div>`;
  else html = `<div class="du-board-wrap${myTurn && d.stage === 'board' ? ' can' : ''}">${duBoardHTML(s, { clickable: myTurn && d.stage === 'board' })}</div>`;
  $('dpMain').innerHTML = html;
  const qSame = showQ && ['question', 'stealReady', 'steal', 'reveal'].includes(duPlayStage);
  if (duPlayStage !== d.stage && !qSame) { $('dpMain').classList.remove('du-enter'); void $('dpMain').offsetWidth; $('dpMain').classList.add('du-enter'); }
  duPlayStage = d.stage;
  duPixelate($('dpMain'));
  duPreload(d.preload);
  if (d.stage === 'board' && myTurn && navigator.vibrate) navigator.vibrate([30, 40, 30]);
}
