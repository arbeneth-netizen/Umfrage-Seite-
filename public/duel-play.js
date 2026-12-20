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
function duPlayRender(s) {
  const d = s.duel, c = d.cur;
  const root = $('vDuelPlay');
  if (!root.dataset.built) {
    root.dataset.built = '1';
    root.innerHTML = '<div id="dpScores"></div><div id="dpStatus"></div><div id="dpMain"></div>';
    root.addEventListener('click', (e) => {
      const cell = e.target.closest('button.du-cell');
      if (!cell) return;
      socket.emit('player:duelPick', { col: +cell.dataset.col, row: +cell.dataset.row }, (res) => {
        if (res?.error) toast(res.error);
        else if (navigator.vibrate) navigator.vibrate(25);
      });
    });
  }
  const mine = me.duelTeam;
  $('dpScores').innerHTML = duScoresHTML(s, { compact: true, myTeam: mine });
  duAnimateScores($('dpScores'));

  // Statuszeile: Wer ist dran, was passiert gerade
  const turn = duTeam(s, d.turn);
  const myTurn = mine != null && mine === d.turn;
  let st = '';
  if (d.stage === 'board') st = myTurn ? `<div class="du-status mine" style="--tc:${turn.color}"><b>${d.teamMode === 'solo' ? 'Du bist dran!' : 'Ihr seid dran!'}</b><span>Wählt ein Feld auf dem Board.</span></div>`
    : `<div class="du-status" style="--tc:${turn.color}"><span class="dot"></span><span><b>${esc(turn.name)}</b> wählt ein Feld …</span></div>`;
  else if (d.stage === 'picked') st = `<div class="du-status" style="--tc:${turn.color}"><span class="dot"></span><span><b>${esc(c.cat.name)}</b> für <b>${duPts(c.value)}</b> – gleich geht’s los</span></div>`;
  else if (d.stage === 'question') {
    const t = c.attempt === 'steal' ? c.stealTeam : c.team;
    const tm = duTeam(s, t);
    const meAns = c.answerer != null && c.answerer === me.myName;
    st = meAns ? `<div class="du-status mine" style="--tc:${tm.color}"><b>Du antwortest!</b><span>Sag deine Antwort laut.</span></div>`
      : mine === t ? `<div class="du-status mine" style="--tc:${tm.color}"><b>${c.attempt === 'steal' ? 'Ihr dürft stehlen!' : d.teamMode === 'solo' ? 'Deine Frage!' : 'Eure Frage!'}</b><span>${c.answerer != null ? `${esc(s.options[c.answerer] || '')} antwortet.` : d.teamMode === 'teams' ? 'Beratet euch und antwortet laut.' : 'Sag deine Antwort laut.'}</span></div>` : '';
  } else if (d.stage === 'roundEnd') st = '<div class="du-status"><span>Runde beendet – Zwischenstand</span></div>';
  else if (d.stage === 'tie') st = '<div class="du-status"><span>Gleichstand! Der Moderator entscheidet über eine Stechfrage.</span></div>';
  $('dpStatus').innerHTML = st;

  const showQ = ['question', 'reveal', 'tiebreak', 'tiebreakDone'].includes(d.stage);
  const key = showQ ? `q|${d.round}|${c?.col}|${c?.row}|${c?.question?.q}|${c?.question?.img}|${c?.question?.blocks}|${c?.answer}|${c?.stealTeam}|${c?.answerer}|${d.stage}|${c?.result?.delta}`
    : `${d.stage}|${JSON.stringify(d.board)}|${c?.col}|${c?.row}|${myTurn}|${d.stage === 'roundEnd' || d.stage === 'tie' ? d.seq : ''}`;
  if (key === duPlayKey) return;
  duPlayKey = key;
  let html;
  if (showQ) html = duQuestionHTML(s) + (['reveal', 'tiebreakDone'].includes(d.stage) ? duResultHTML(s) : '');
  else if (d.stage === 'roundEnd') html = `<div class="card"><div class="eyebrow">Runde ${d.round} von ${d.roundsTotal}</div><h2>Zwischenstand</h2>${duStandingsHTML(s)}</div>`;
  else if (d.stage === 'tie') html = `<div class="card">${duStandingsHTML(s)}</div>`;
  else html = `<div class="du-board-wrap${myTurn && d.stage === 'board' ? ' can' : ''}">${duBoardHTML(s, { clickable: myTurn && d.stage === 'board' })}</div>`;
  $('dpMain').innerHTML = html;
  if (duPlayStage !== d.stage) { $('dpMain').classList.remove('du-enter'); void $('dpMain').offsetWidth; $('dpMain').classList.add('du-enter'); }
  duPlayStage = d.stage;
  duPixelate($('dpMain'));
  if (d.stage === 'board' && myTurn && navigator.vibrate) navigator.vibrate([30, 40, 30]);
}
