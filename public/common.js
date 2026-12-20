// Gemeinsame Helfer für Host- und Spieler-Seite

// Gut unterscheidbare Farben auf weißem Hintergrund – jede Antwort bekommt eine eigene
const COLORS = [
  '#E63946', '#1D7FE0', '#2A9D5C', '#F4A100', '#8E44AD',
  '#00A6A6', '#F26B1D', '#D6338A', '#4B5BD6', '#7CB518',
  '#8D5524', '#0F4C81', '#C0392B', '#16A085', '#B8860B',
  '#6C3483', '#FF5E78', '#2E86AB', '#5D6D7E', '#A3CB38',
  '#E17055', '#0984E3', '#6AB04C', '#BE2EDD', '#F9CA24',
  '#30336B', '#22A6B3', '#EB4D4B', '#95AFC0', '#535C68',
];
const colorFor = (i) => COLORS[i % COLORS.length];

const MODES = {
  host: { name: 'Klassisch', emoji: '🎤' },
  open: { name: 'Fragen-Mix', emoji: '✍️' },
  said: { name: 'Wer hat’s gesagt?', emoji: '🕵️' },
  impostor: { name: 'Impostor', emoji: '🎭' },
  quiz: { name: 'Wer fliegt?', emoji: '🧠' },
  career: { name: 'Wer ist der Spieler?', emoji: '⚽' },
};

// ---------- Spielerklärungen: EINE Quelle für Spielkarte, Einrichtung, Hilfe und Handy-Lobby ----------
// Jedes Spiel hat dieselbe Struktur: kurz (1 Satz) · so funktioniert's (4 Schritte) · ausführliche Regeln.
// Nur echte Regeln dieser App – nichts erfinden.
const GAME_INFO = {
  host: {
    title: 'Wer würde am ehesten …?',
    players: '3–30 Spieler',
    short: 'Geheim abstimmen, wer am ehesten … – und danach gemeinsam lachen.',
    steps: [
      'Du trägst die Namen eurer Runde ein und suchst Fragen aus.',
      'Alle scannen den QR-Code – abgestimmt wird am eigenen Handy.',
      'Zu jeder Frage tippt jeder geheim auf einen Namen.',
      'Das Kreisdiagramm zeigt, wen die Gruppe gewählt hat.',
    ],
    rules: [
      ['Vorbereitung', 'Trag die Namen ein, die zur Wahl stehen, und wähl Fragen aus über 500 Vorschlägen in Kategorien – oder schreib eigene. Die Reihenfolge kannst du jederzeit ändern oder mischen.'],
      ['Abstimmen', 'Jede Stimme ist anonym: Niemand sieht, wer wen gewählt hat – auch du als Host nicht. Bis zur Auflösung darf jeder seine Stimme noch ändern.'],
      ['Auflösung', 'Sobald alle abgestimmt haben, erscheint das Ergebnis automatisch (in den Einstellungen abschaltbar) – oder du löst selbst auf. Dann geht’s mit der nächsten Frage weiter.'],
      ['Mitspielen', 'Mit „Mitspielen“ stimmt auch das Host-Gerät mit ab. Wer später dazukommt, scannt einfach den QR-Code.'],
    ],
  },
  open: {
    title: 'Fragen-Mix',
    players: '3–30 Spieler',
    short: 'Ihr schreibt die Fragen selbst – der Host mischt sie ins Spiel.',
    steps: [
      'Alle scannen den QR-Code und tippen in der Lobby eigene Fragen ein.',
      'Du wählst als Host aus, welche Fragen ins Spiel kommen.',
      'Zu jeder Frage stimmt jeder geheim am Handy ab.',
      'Das Kreisdiagramm zeigt, wen die Gruppe gewählt hat.',
    ],
    rules: [
      ['Fragen sammeln', 'In der Lobby kann jeder so viele Fragen einreichen, wie ihm einfallen. Du siehst sie gesammelt und nimmst die besten ins Spiel – zusätzlich kannst du Fragen aus dem Katalog ergänzen.'],
      ['Namen', 'Wie beim Klassiker trägst du ein, wer zur Wahl steht.'],
      ['Abstimmen & Auflösen', 'Abgestimmt wird anonym. Sobald alle gewählt haben, kommt das Ergebnis als Diagramm – danach die nächste Frage.'],
    ],
  },
  said: {
    title: 'Wer hat’s gesagt?',
    players: '3–40 Spieler',
    short: 'Anonyme Aussagen, ein Verdacht: Wer hat das geschrieben?',
    steps: [
      'Jeder bekommt am Handy eine Meinungsfrage und antwortet ehrlich.',
      'Die App zieht 1–4 Aussagen und zeigt sie allen.',
      'Ihr diskutiert – dann stimmt jeder ab, von wem die Aussage stammt.',
      'Die Auflösung verrät, wer es wirklich war.',
    ],
    rules: [
      ['Schreiben', 'Jeder trägt sich mit seinem Namen ein und bekommt eine eigene Meinungsfrage. Die Antwort sieht erst mal niemand.'],
      ['Ziehen', 'Sobald alle geschrieben haben, werden Aussagen gezogen (automatisch oder per Knopf). Es werden nie alle aufgedeckt – der Rest bleibt geheim. Wie viele pro Runde (1–4), stellst du ein. Unpassende Aussagen kannst du vorher aussortieren.'],
      ['Raten', 'Zuerst wird diskutiert, dann gibst du die Abstimmung frei und alle tippen auf den vermuteten Autor. Danach wird aufgelöst.'],
      ['Eigene Fragen', 'Wenn du es erlaubst, können die Spieler in der Lobby auch eigene Meinungsfragen einreichen.'],
    ],
  },
  impostor: {
    title: 'Impostor',
    players: '2–40 Spieler',
    short: 'Alle kennen das Wort – nur einer nicht. Und der blufft.',
    steps: [
      'Jeder sieht am Handy das geheime Wort – der Impostor nur Hinweise.',
      'Reihum sagt jeder einen Begriff, der zum Wort passt.',
      'Dann stimmt ihr ab, wer rausfliegt.',
      'Die Crew gewinnt, wenn alle Impostor enttarnt sind.',
    ],
    rules: [
      ['Rollen', 'Alle bekommen dasselbe Wort aus den gewählten Decks. Die Impostor bekommen es nicht, sondern – je nach Stufe – 1 bis 3 Hinweiswörter. Wie viele Impostor es gibt, stellst du ein.'],
      ['Begriffe sagen', 'Reihum nennt jeder einen passenden Begriff – nicht zu offensichtlich, sonst hat der Impostor leichtes Spiel.'],
      ['Abstimmen', 'Die Gruppe stimmt ab, wer rausfliegt. Zu zweit entscheidet bei Gleichstand die Stimme der Crew.'],
      ['Wort reinrufen', 'Glaubt ein Impostor, das Wort zu kennen, ruft er es rein: richtig – die Impostor gewinnen; falsch – er fliegt.'],
      ['Gewinnen & Punkte', 'Die Crew gewinnt, wenn alle Impostor raus sind (+1 Punkt für jedes Crew-Mitglied). Die Impostor gewinnen, wenn sie in der Überzahl sind oder das Wort erraten (+2 Punkte für jeden Impostor).'],
    ],
  },
  quiz: {
    title: 'Wer fliegt?',
    players: '2–40 Spieler',
    short: 'Quizshow mit Leben: Wer patzt, muss zittern.',
    steps: [
      'Du moderierst: Du liest die Fragen vor und tippst Richtig oder Falsch.',
      'Alle starten mit gleich vielen Leben.',
      'Nach jeder Runde stimmt die Gruppe ab, wer ein Leben verliert.',
      'Die letzten zwei spielen das große Finale.',
    ],
    rules: [
      ['Moderation', 'Das Host-Gerät moderiert und spielt nicht mit. Die Fragen kommen aus den gewählten Stufen, die Lösung siehst nur du.'],
      ['Runden', 'Pro Runde stellst du reihum Fragen – entweder auf Zeit oder eine feste Anzahl pro Spieler. Du wertest jede Antwort mit Richtig oder Falsch.'],
      ['Wer verliert ein Leben?', 'Nach der Runde stimmen alle ab. Wer alles richtig hatte, ist geschützt – du kannst den Schutz aber aufheben. Wer keine Leben mehr hat, ist raus.'],
      ['Finale', 'Die letzten zwei beantworten 10 Fragen am eigenen Handy, du vergibst die Punkte. Wer vorne liegt, gewinnt.'],
    ],
  },
  career: {
    title: 'Wer ist der Spieler?',
    players: '2–40 Spieler',
    short: 'Station für Station: Erkennst du den Fußballer als Erster?',
    steps: [
      'Nach und nach erscheinen die Vereine eines Fußballers – chronologisch.',
      'Wer ihn erkennt, drückt am Handy den Buzzer.',
      'Richtig geraten bringt Punkte – je früher, desto mehr.',
      'Am Ende gewinnt, wer die meisten Fußballer erkannt hat.',
    ],
    rules: [
      ['Mit Moderator', 'Du siehst die komplette Karriere und schaltest Vereine in beliebiger Reihenfolge frei – bei den Spielern erscheinen sie chronologisch, ohne dass sie wissen, wie viele es insgesamt sind. Wer buzzert, sagt den Namen laut, du wertest. Nach dem Auflösen kannst du Bonuspunkte per +/– vergeben.'],
      ['Automatisch', 'Ohne Moderator: Alle 5, 8 oder 10 Sekunden kommt die nächste Station – oder jemand drückt „Nächste Mannschaft“. Wer zuerst buzzert, hält den Timer an und tippt den Namen ein. Die App prüft die Antwort (Nachname reicht, kleine Tippfehler sind okay). Falsch? Dann ist der Buzzer bis zur nächsten Station gesperrt.'],
      ['Punkte', '„Nach Vereinen“: Je weniger Stationen sichtbar sind, desto mehr Punkte. „1 Punkt“: Jeder erkannte Fußballer zählt gleich.'],
      ['Nur Wappen', 'Für Profis: Die Spieler sehen nur die Wappen, keine Vereinsnamen.'],
    ],
  },
};
// Einheitlicher Erklär-Block: Kurz · So funktioniert's · Button für die ausführlichen Regeln
function howToHTML(mode, { short = true } = {}) {
  const g = GAME_INFO[mode];
  if (!g) return '';
  return `<div class="howto">
    ${short ? `<p class="howto-short">${esc(g.short)}</p>` : ''}
    <div class="howto-label">So funktioniert’s</div>
    <ol class="howto-steps">${g.steps.map((t, i) => `<li><b>${i + 1}</b><span>${esc(t)}</span></li>`).join('')}</ol>
    <button type="button" class="ghost small howto-more" data-rules="${mode}">Spielregeln ansehen</button>
  </div>`;
}
// Ausführliche Regeln als Pop-up (Sheet) – gleich in Host-App und Handy-Ansicht
function openRules(mode) {
  const g = GAME_INFO[mode];
  if (!g) return;
  let ov = document.getElementById('rulesSheet');
  if (!ov) {
    ov = document.createElement('div');
    ov.id = 'rulesSheet';
    ov.className = 'overlay hidden';
    ov.setAttribute('role', 'dialog');
    ov.setAttribute('aria-modal', 'true');
    ov.addEventListener('click', (e) => { if (e.target === ov || e.target.closest('[data-close-rules]')) ov.classList.add('hidden'); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') ov.classList.add('hidden'); });
    document.body.appendChild(ov);
  }
  ov.style.setProperty('--accent', `var(--mc-${mode})`);
  ov.innerHTML = `<div class="sheet rules-sheet">
    <div class="rules-head"><img src="/logos/${mode}.svg" alt="" width="52" height="52" /><div><h2>${esc(g.title)}</h2><span class="muted">${esc(g.players)}</span></div>
      <button type="button" class="ghost icon-btn" data-close-rules aria-label="Schließen">✕</button></div>
    <p class="howto-short">${esc(g.short)}</p>
    <div class="howto-label">So funktioniert’s</div>
    <ol class="howto-steps">${g.steps.map((t, i) => `<li><b>${i + 1}</b><span>${esc(t)}</span></li>`).join('')}</ol>
    <div class="howto-label">Die Regeln im Detail</div>
    <div class="rules-list">${g.rules.map(([h, t]) => `<section><h3>${esc(h)}</h3><p>${esc(t)}</p></section>`).join('')}</div>
    <button type="button" class="big" data-close-rules>Alles klar</button>
  </div>`;
  ov.classList.remove('hidden');
}
document.addEventListener('click', (e) => { const b = e.target.closest('[data-rules]'); if (b) { e.preventDefault(); e.stopPropagation(); openRules(b.dataset.rules); } }, true);

// Logo: kleines Kreisdiagramm
const LOGO_SVG = `<svg class="logo-mark" viewBox="0 0 64 64" aria-hidden="true">
  <defs><linearGradient id="lgV" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8B6CFF"/><stop offset="1" stop-color="#5B3DF5"/></linearGradient></defs>
  <rect width="64" height="64" rx="18" fill="url(#lgV)"/>
  <path d="M19 21 L32 45 L45 21" fill="none" stroke="#fff" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
  <circle cx="45" cy="21" r="4.6" fill="#FFD25A"/>
</svg>`;

// Schlichte Linien-Icons
const ICON = (d) => `<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  next: ICON('<path d="M5 5l7 7-7 7"/><path d="M13 5l7 7-7 7"/>'),
  menu: ICON('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  close: ICON('<path d="M6 6l12 12M18 6L6 18"/>'),
  home: ICON('<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/>'),
  host: ICON('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
  open: ICON('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>'),
  said: ICON('<path d="M7 7h4v6H5V9a2 2 0 0 1 2-2zM17 7h4v6h-6V9a2 2 0 0 1 2-2z" transform="translate(-1 0)"/><path d="M6 13c0 2-1 4-3 4M16 13c0 2-1 4-3 4"/>'),
  archive: ICON('<rect x="3" y="4" width="18" height="4" rx="1"/><path d="M5 8v11h14V8M10 12h4"/>'),
  settings: ICON('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  help: ICON('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 4.9.8c0 1.7-2.4 2.2-2.4 3.7M12 17h.01"/>'),
  install: ICON('<path d="M12 3v12M7 10l5 5 5-5"/><path d="M5 21h14"/>'),
  play: ICON('<path d="M7 4l12 8-12 8z"/>'),
  quiz: ICON('<circle cx="12" cy="12" r="9"/><path d="M9.5 9a2.5 2.5 0 0 1 4.9.8c0 1.7-2.4 2.2-2.4 3.7M12 17h.01"/>'),
  ball: ICON('<circle cx="12" cy="12" r="9"/><path d="M12 7l4 3-1.5 4.5h-5L8 10z"/><path d="M12 3v4M16 10l4.5-1.5M14.5 14.5l2.5 4M9.5 14.5L7 18.5M8 10L3.5 8.5"/>'),
  user: ICON('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>'),
  impostor: ICON('<path d="M12 3c-4 0-7 3-7 7v9l2.5-2 2 2 2.5-2 2.5 2 2-2 2.5 2v-9c0-4-3-7-7-7z"/><path d="M9 10h.01M15 10h.01"/>'),
  cards: ICON('<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>'),
  back: ICON('<path d="M15 18l-6-6 6-6"/>'),
  eye: ICON('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  eyeOff: ICON('<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.7 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'),
  leave: ICON('<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>'),
  qr: ICON('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v.01M14 21h3M20 18v3h1"/>'),
};

// Spielerliste mit Verbindungsstatus. remove: 'all' = jeden entfernen (Lobby), 'offline' = nur Getrennte
// Wer neu dazukommt, wird einmal animiert (nicht bei jeder Aktualisierung alle Chips)
const rosterSeen = new Set();
function rosterHTML(s, mine, remove) {
  const list = (s.presence || []).map((p, i) => ({ p, i })).filter((x) => x.p >= 0);
  if (!list.length) return '';
  return list.map(({ p, i }) => {
    const rm = remove === 'all' || (remove === 'offline' && p === 0);
    const key = `${s.code}:${s.options[i]}`;
    const fresh = !rosterSeen.has(key);
    rosterSeen.add(key);
    return `<span class="r-chip${p ? ' on' : ' off'}${i === mine ? ' mine' : ''}${fresh ? ' new' : ''}" style="--c:${colorFor(i)}"><span class="r-dot"></span>${esc(s.options[i])}${p ? '' : '<small>getrennt</small>'}${rm ? `<button type="button" data-rm="${i}" aria-label="Entfernen">✕</button>` : ''}</span>`;
  }).join('');
}

// Sprachförderung: Erklärungen nach der Runde
function explainHTML(s) {
  const list = s.explains || [];
  if (!list.length) return '';
  return `<div class="explain"><div class="sec-label">Erklärungen</div>${list
    .map((x) => `<div class="ex-item${x.ok ? '' : ' no'}"><div class="ex-q"><span class="dot" style="background:${colorFor(x.who)}"></span>${esc(x.q)}</div>
      <div class="ex-a"><span class="mk">${x.ok ? '✓' : '✗'}</span> ${esc(x.a)}</div><div class="ex-e">${esc(x.e)}</div></div>`)
    .join('')}</div>`;
}
function esc(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
}

function toast(msg) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.textContent = msg;
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2200);
}

// Kreisdiagramm als SVG
function pieSVG(counts, size = 260) {
  const total = counts.reduce((a, b) => a + b, 0);
  const r = size / 2, R = r - 2;
  if (total === 0) {
    return `<svg viewBox="0 0 ${size} ${size}" class="pie"><circle cx="${r}" cy="${r}" r="${R}" style="fill:var(--soft)"/>
      <text x="${r}" y="${r}" text-anchor="middle" dominant-baseline="middle" fill="#888" font-size="16" font-family="Inter, sans-serif">Keine Stimmen</text></svg>`;
  }
  let angle = -Math.PI / 2;
  const parts = [], labels = [];
  counts.forEach((c, i) => {
    if (!c) return;
    const frac = c / total;
    if (frac === 1) {
      parts.push(`<circle cx="${r}" cy="${r}" r="${R}" fill="${colorFor(i)}"/>`);
      labels.push(`<text x="${r}" y="${r}" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-weight="800" font-size="${size / 9}" font-family="Inter, sans-serif">100%</text>`);
      return;
    }
    const a2 = angle + frac * 2 * Math.PI;
    const x1 = r + R * Math.cos(angle), y1 = r + R * Math.sin(angle);
    const x2 = r + R * Math.cos(a2), y2 = r + R * Math.sin(a2);
    parts.push(`<path d="M${r},${r} L${x1},${y1} A${R},${R} 0 ${frac > 0.5 ? 1 : 0} 1 ${x2},${y2} Z" fill="${colorFor(i)}" style="stroke:var(--surface)" stroke-width="3" stroke-linejoin="round"/>`);
    if (frac >= 0.07) {
      const mid = angle + frac * Math.PI;
      const tx = r + r * 0.62 * Math.cos(mid), ty = r + r * 0.62 * Math.sin(mid);
      labels.push(`<text x="${tx}" y="${ty}" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-weight="800" font-size="${size / 15}" font-family="Inter, sans-serif">${Math.round(frac * 100)}%</text>`);
    }
    angle = a2;
  });
  return `<svg viewBox="0 0 ${size} ${size}" class="pie" role="img">${parts.join('')}${labels.join('')}</svg>`;
}

// Diagramm + Liste "wer wie oft gewählt wurde"
function resultsHTML(options, counts) {
  const total = counts.reduce((a, b) => a + b, 0);
  const order = options.map((_, i) => i).sort((a, b) => counts[b] - counts[a]);
  const max = Math.max(...counts);
  const rows = order
    .map((i, n) => {
      const c = counts[i];
      const pct = total ? Math.round((c / total) * 100) : 0;
      const winner = c > 0 && c === max ? ' winner' : '';
      return `<li class="res-row${winner}${c ? '' : ' zero'}">
        <span class="bar" style="width:${pct}%;background:${colorFor(i)};animation-delay:${n * 60}ms"></span>
        <span class="dot" style="background:${colorFor(i)}"></span>
        <span class="res-name">${esc(options[i])}${winner ? ' 👑' : ''}</span>
        <span class="res-count">${c} ${c === 1 ? 'Stimme' : 'Stimmen'}</span>
        <span class="res-pct">${pct}%</span>
      </li>`;
    })
    .join('');
  return `<div class="results">
    <div class="pie-wrap">${pieSVG(counts)}</div>
    <ul class="res-list">${rows}<li class="res-total">${total} ${total === 1 ? 'Stimme' : 'Stimmen'} insgesamt</li></ul>
  </div>`;
}

// Auflösung bei "Wer hat's gesagt?"
function revealHTML(options, author, counts) {
  const total = counts.reduce((a, b) => a + b, 0);
  const right = counts[author] || 0;
  const verdict = !total ? 'Niemand hat abgestimmt.'
    : right === total ? 'Alle lagen richtig! 🎯'
    : right === 0 ? 'Keiner hat’s erraten – Pokerface! 😎'
    : `${right} von ${total} lagen richtig.`;
  return `<div class="reveal" style="--c:${colorFor(author)}">
    <div class="small">Gesagt hat es …</div>
    <div class="name">${esc(options[author])}</div>
    <div class="verdict">${verdict}</div>
  </div>`;
}

// Großes Zitat in der Mitte (Raten-Phase)
function bigQuoteHTML(prompt, quote) {
  return `<div class="quote-stage"><div class="qs-prompt">${esc(prompt)}</div><div class="qs-quote">„${esc(quote)}“</div></div>`;
}
function quoteHTML(prompt, quote) {
  return `<div class="prompt-small">${esc(prompt)}</div><blockquote class="quote">${esc(quote)}</blockquote>`;
}

// ---------- Impostor ----------
function kickedHTML(options, k) {
  if (!k) return '';
  if (k.tie) return `<div class="verdict neutral"><div class="small">Abstimmung</div><div class="name">Unentschieden</div><div class="sub2">Niemand fliegt raus.</div></div>`;
  const who = esc(options[k.name]);
  if (k.guessed && k.correct) return `<div class="verdict bad"><div class="small">Wort erraten</div><div class="name">${who}</div><div class="sub2">war Impostor und kannte das Wort.</div></div>`;
  const title = k.guessed ? 'Falsches Wort – raus' : 'Rausgeworfen';
  return `<div class="verdict ${k.wasImpostor ? 'good' : 'bad'}" style="--c:${colorFor(k.name)}">
    <div class="small">${title}</div><div class="name">${who}</div>
    <div class="sub2">${k.wasImpostor ? 'war ein Impostor ✓' : 'war unschuldig ✗'}</div></div>`;
}
function impResultHTML(options, r) {
  if (!r) return '';
  const imps = r.impostors.map((i) => `<span class="p-chip in" style="background:${colorFor(i)}">${esc(options[i])}</span>`).join('');
  const head = r.winner === 'crew' ? 'Die Crew gewinnt' : r.winner === 'impostor' ? 'Die Impostor gewinnen' : 'Runde aufgelöst';
  return `<div class="result-box ${r.winner || 'none'}">
    <div class="result-head">${head}</div>
    <div class="muted">${esc(r.reason)}</div>
    <div class="result-grid">
      <div><div class="sec-label">Das Wort</div><div class="result-word">${esc(r.word)}</div><div class="muted" style="font-size:14px">${esc(r.deck)}</div></div>
      <div><div class="sec-label">${r.impostors.length === 1 ? 'Impostor' : 'Impostor'}</div><div class="players-row">${imps}</div></div>
    </div>
  </div>`;
}
function scoreboardHTML(options, scores) {
  if (!scores || !scores.length) return '';
  return `<div class="scoreboard"><div class="sec-label">Punktestand</div>${scores
    .map((x, n) => `<div class="score-row"><span class="rank">${n + 1}</span><span class="dot" style="background:${colorFor(x.name)}"></span><b>${esc(options[x.name])}</b><span class="pts">${x.pts}</span></div>`)
    .join('')}</div>`;
}

// Zusammenfassung am Spielende
// Werdegang als Liste (chronologisch)
// Eigenes Wappen-Schild aus Vereinsfarben (keine Original-Logos). badge = { colors, short, pat, img }
let crestSeq = 0;
const safeColor = (c, d) => (/^(#[0-9a-f]{3,8}|hsl\([\d .%]+\))$/i.test(String(c || '')) ? c : d);
function crestHTML(badge, opts = {}) {
  const b = badge || {};
  const size = opts.size || 40;
  if (b.img && /^(https?:\/\/|\/crest\/[0-9a-f]+$|data:image\/(png|jpeg|webp);base64,)/i.test(b.img)) return `<span class="crest" style="width:${size}px;height:${size * 1.2}px"><img src="${esc(b.img)}" alt="" loading="lazy" referrerpolicy="no-referrer"></span>`;
  const [c1, c2] = [safeColor(b.colors?.[0], '#888'), safeColor(b.colors?.[1], '#fff')];
  const id = 'cr' + ++crestSeq;
  const shape = 'M4 3H36V23C36 35 28 41.5 20 45.5C12 41.5 4 35 4 23Z';
  const pats = {
    stripes: `<rect x="10.4" y="0" width="6.4" height="48" fill="${c2}"/><rect x="23.2" y="0" width="6.4" height="48" fill="${c2}"/>`,
    halves: `<rect x="20" y="0" width="20" height="48" fill="${c2}"/>`,
    band: `<rect x="15" y="0" width="10" height="48" fill="${c2}"/>`,
    hoops: `<rect x="0" y="11" width="40" height="7" fill="${c2}"/><rect x="0" y="25" width="40" height="7" fill="${c2}"/><rect x="0" y="39" width="40" height="7" fill="${c2}"/>`,
    sash: `<path d="M-2 10L10 -2L42 34L30 46Z" fill="${c2}"/>`,
    cross: `<rect x="16" y="0" width="8" height="48" fill="${c2}"/><rect x="0" y="16" width="40" height="8" fill="${c2}"/>`,
  };
  const t = String(b.short || '');
  const fs = t.length >= 5 ? 6.2 : t.length === 4 ? 7.4 : 9;
  const label = opts.hideText || !t ? '' : `<rect x="7" y="18" width="26" height="12" rx="3" fill="#fff" fill-opacity=".93"/><text x="20" y="26.9" text-anchor="middle" font-size="${fs}" font-weight="800" font-family="system-ui,-apple-system,sans-serif" fill="#1a1a1a">${esc(t)}</text>`;
  return `<span class="crest" style="width:${size}px;height:${size * 1.2}px"><svg viewBox="0 0 40 48" aria-hidden="true"><defs><clipPath id="${id}"><path d="${shape}"/></clipPath></defs><g clip-path="url(#${id})"><rect width="40" height="48" fill="${c1}"/>${pats[b.pat] || ''}</g><path d="${shape}" fill="none" stroke="rgba(0,0,0,.22)" stroke-width="1.2"/>${label}</svg></span>`;
}

function careerListHTML(stints, withFee, crestOnly) {
  return `<div class="cp-list">${stints
    .map((st) => {
      const nameless = crestOnly && !st.club;
      return `<div class="cp-card${st.loan ? ' loan' : ''}${nameless ? ' crest-only' : ''}">${st.badge ? crestHTML(st.badge, { size: nameless ? 52 : 34, hideText: !st.club }) : ''}<span class="cp-txt"><span class="tl-years">${esc(st.years)}</span>${st.club ? `<b>${esc(st.club)}</b>` : ''}</span>${st.loan ? '<span class="tl-loan">Leihe</span>' : ''}${withFee && st.fee ? `<span class="tl-fee">${esc(st.fee)}</span>` : ''}</div>`;
    })
    .join('')}</div>`;
}

// Countdown-Ring (Wer ist der Spieler? – automatischer Modus)
function clockHTML(sec, totalSec, running, label, frac) {
  const C = 138.23;
  const f = frac == null ? (totalSec ? sec / totalSec : 0) : Math.max(0, Math.min(1, frac));
  return `<div class="clock${running ? '' : ' paused'}${running && sec <= 2 ? ' low' : ''}"><svg viewBox="0 0 52 52" aria-hidden="true"><circle class="clock-bg" cx="26" cy="26" r="22"/><circle class="clock-fg" cx="26" cy="26" r="22" stroke-dasharray="${C}" stroke-dashoffset="${(C * (1 - f)).toFixed(1)}"/></svg><b>${running || sec ? sec : '❚❚'}</b><small>${esc(label || '')}</small></div>`;
}
// Rangliste mit richtig/falsch – für Spielansicht und Endergebnis
function careerTableHTML(s) {
  const pts = new Map((s.scores || []).map((x) => [x.name, x.pts]));
  const st = new Map((s.stats || []).map((x) => [x.name, x]));
  const names = (s.claimed && s.claimed.length ? s.claimed : [...pts.keys()]).slice()
    .sort((a, b) => (pts.get(b) || 0) - (pts.get(a) || 0) || (st.get(b)?.right || 0) - (st.get(a)?.right || 0));
  if (!names.length) return '<p class="muted">Noch keine Spieler.</p>';
  const top = pts.get(names[0]) || 0;
  return `<div class="rank-table"><div class="rt-row rt-head"><span>#</span><span>Spieler</span><span title="Richtig">✓</span><span title="Falsch">✗</span><span>Pkt</span></div>${names
    .map((n, k) => {
      const x = st.get(n) || { right: 0, wrong: 0 };
      const lead = top > 0 && (pts.get(n) || 0) === top;
      return `<div class="rt-row${lead ? ' lead' : ''}" style="--c:${colorFor(n)}"><span class="rt-rank">${lead ? '👑' : k + 1}</span><span class="rt-name"><i class="rt-av"></i>${esc(s.options[n])}</span><span class="rt-ok">${x.right}</span><span class="rt-no">${x.wrong}</span><span class="rt-pts pts">${pts.get(n) || 0}</span></div>`;
    })
    .join('')}</div>`;
}

function summaryHTML(s) {
  if (s.mode === 'career') {
    const rounds = (s.summary || []).map((h) => `<div class="score-row"><span class="rank">${h.round}.</span><b>${esc(h.name)}</b><span class="pts" style="font-size:15px">${h.by != null ? `${esc(s.options[h.by])} +${h.pts}` : '–'}</span></div>`).join('');
    const sc = s.scores || [];
    const best = sc.length && sc[0].pts > 0 ? sc.filter((x) => x.pts === sc[0].pts) : [];
    const head = best.length === 1
      ? `<div class="verdict" style="--c:${colorFor(best[0].name)}"><div class="small">Gewinner</div><div class="name">${esc(s.options[best[0].name])}</div><div class="sub2">${best[0].pts} ${best[0].pts === 1 ? 'Punkt' : 'Punkte'}</div></div>`
      : best.length > 1 ? `<div class="verdict neutral"><div class="small">Gleichstand</div><div class="name">${best.map((x) => esc(s.options[x.name])).join(' & ')}</div></div>` : '';
    return head + `<div class="scoreboard"><div class="sec-label">Gesamtrangliste</div>${careerTableHTML(s)}</div>` + (rounds ? `<div class="scoreboard"><div class="sec-label">Gesuchte Spieler</div>${rounds}</div>` : '');
  }
  if (s.mode === 'quiz') {
    const name = (i) => esc(s.options[i]);
    let html = s.winner != null
      ? `<div class="verdict" style="--c:${colorFor(s.winner)}"><div class="small">Gewinner</div><div class="name">${name(s.winner)}</div>${s.finalScore ? `<div class="sub2">${s.finalScore[0]} : ${s.finalScore[1]} im Finale</div>` : ''}</div>`
      : `<div class="verdict neutral"><div class="small">Ergebnis</div><div class="name">Unentschieden</div>${s.finalScore ? `<div class="sub2">${s.finalScore[0]} : ${s.finalScore[1]}</div>` : ''}</div>`;
    if (s.finalRows) {
      const [a, b] = s.finalists;
      html += `<div class="final-table"><div class="ft-row ft-head"><span>${name(a)}</span><span>Lösung</span><span>${name(b)}</span></div>${s.finalRows
        .map((r, i) => {
          const ga = r.pt === 0 || r.pt === 'both', gb = r.pt === 1 || r.pt === 'both';
          return `<div class="ft-q">${i + 1}. ${esc(r.q)}</div><div class="ft-row"><span class="${ga ? 'won' : ''}">${esc(r.ans[0])}</span><span class="sol">${esc(r.a)}</span><span class="${gb ? 'won' : ''}">${esc(r.ans[1])}</span></div>`;
        })
        .join('')}</div>`;
    }
    if (s.outOrder && s.outOrder.length) {
      html += `<div class="scoreboard"><div class="sec-label">Rausgeflogen</div>${s.outOrder
        .map((n, k) => `<div class="score-row"><span class="rank">${k + 1}.</span><span class="dot" style="background:${colorFor(n)}"></span><b>${name(n)}</b></div>`)
        .join('')}</div>`;
    }
    return html;
  }
  if (s.mode === 'impostor') {
    const rounds = (s.summary || [])
      .map((h) => `<div class="summary-item"><div class="q-head">Runde ${h.round}</div>${impResultHTML(s.options, h)}</div>`)
      .join('');
    return scoreboardHTML(s.options, s.scores) + (rounds || '<p class="muted">Es wurde keine Runde gespielt.</p>');
  }
  if (!s.summary || !s.summary.length) return '<p class="muted">Es wurde nichts gespielt.</p>';
  if (s.mode === 'said') {
    return s.summary
      .map((x, i) => `<div class="summary-item"><div class="q-head">Aussage ${i + 1} · Runde ${x.round}</div>
        ${quoteHTML(x.prompt, x.quote)}
        <div class="author-line" style="color:${colorFor(x.author)}">→ ${esc(s.options[x.author])}</div>
        ${resultsHTML(s.options, x.counts)}</div>`)
      .join('');
  }
  return s.summary
    .map((x, i) => `<div class="summary-item"><h3>${i + 1}. ${esc(x.question)}</h3>${resultsHTML(s.options, x.counts)}</div>`)
    .join('');
}

// App installierbar machen
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}));
}

// Punktestände kurz „hüpfen“ lassen, wenn sich ein Wert ändert (leichtgewichtig, ein Durchlauf pro Frame).
(function animateScores() {
  if (typeof MutationObserver === 'undefined') return;
  const SEL = '.score-row .pts, .qp-score, .score-big, .duo span, .big-num, #claimCount, #vqVoted';
  let last = new Map(), queued = false;
  const keyOf = (el, i) => (el.id || '') + '|' + (el.closest('[data-name],[data-i],.score-row,.qp,.duo')?.textContent.split(/\d/)[0].trim() || i);
  function scan() {
    queued = false;
    const next = new Map();
    document.querySelectorAll(SEL).forEach((el, i) => {
      const k = el.className + keyOf(el, i), v = el.textContent.trim();
      next.set(k, v);
      if (last.has(k) && last.get(k) !== v) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
    });
    last = next;
  }
  const start = () => new MutationObserver(() => { if (!queued) { queued = true; requestAnimationFrame(scan); } })
    .observe(document.body, { childList: true, subtree: true, characterData: true });
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();

// ---------- Darstellung: Hell / Dunkel / Automatisch ----------
// Gespeichert in localStorage („votum-theme“). „auto“ folgt der Systemeinstellung des Geräts.
// Vergleichsansicht: ?look=arena|clean und ?theme=light|dark gelten nur für diese Seite
const LOOK_Q = new URLSearchParams(location.search);
const LOOK_THEME = ['light', 'dark'].includes(LOOK_Q.get('theme')) ? LOOK_Q.get('theme') : null;
const LOOK_SKIN = ['arena', 'clean'].includes(LOOK_Q.get('look')) ? LOOK_Q.get('look') : null;
function getTheme() { if (LOOK_THEME) return LOOK_THEME; try { return localStorage.getItem('votum-theme') || 'auto'; } catch { return 'auto'; } }
function applyTheme(t = getTheme()) {
  const root = document.documentElement;
  if (t === 'light' || t === 'dark') root.setAttribute('data-theme', t); else root.removeAttribute('data-theme');
  document.querySelectorAll('[data-theme-set]').forEach((b) => b.classList.toggle('on', b.dataset.themeSet === t));
}
function setTheme(t) {
  try { localStorage.setItem('votum-theme', t); } catch {}
  applyTheme(t);
}
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-theme-set]');
  if (b) setTheme(b.dataset.themeSet);
});
// Andere Tabs/eingebettete Spieler-Ansicht übernehmen die Wahl sofort
window.addEventListener('storage', (e) => { if (e.key === 'votum-theme') applyTheme(); if (e.key === 'votum-skin') applySkin(); });

// ---------- Design: „Premium Clean“ (Original) oder „Game Arena“ (Test) ----------
function getSkin() { if (LOOK_SKIN) return LOOK_SKIN; try { return localStorage.getItem('votum-skin') === 'arena' ? 'arena' : 'clean'; } catch { return 'clean'; } }
function applySkin(sk = getSkin()) {
  const root = document.documentElement;
  if (sk === 'arena') root.setAttribute('data-skin', 'arena'); else root.removeAttribute('data-skin');
  document.querySelectorAll('[data-skin-set]').forEach((b) => b.classList.toggle('on', b.dataset.skinSet === sk));
}
function setSkin(sk) { try { localStorage.setItem('votum-skin', sk); } catch {} applySkin(sk); }
document.addEventListener('click', (e) => { const b = e.target.closest('[data-skin-set]'); if (b) setSkin(b.dataset.skinSet); });
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => applySkin()); else applySkin();

// Erfolgs-Animation (nur Game Arena): kleines Konfetti, wenn ein Treffer/Gewinn eingeblendet wird.
// Läuft über einen Beobachter, damit die Spiellogik unverändert bleibt.
function celebrate(el) {
  if (document.documentElement.dataset.skin !== 'arena' || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const r = el.getBoundingClientRect();
  const box = document.createElement('div');
  box.className = 'confetti';
  box.style.left = `${r.left + r.width / 2}px`; box.style.top = `${r.top + Math.min(r.height, 120) / 2}px`;
  const cols = ['#A78BFA', '#22D3EE', '#F472B6', '#FB923C', '#FACC15', '#34D399'];
  for (let i = 0; i < 26; i++) {
    const p = document.createElement('i');
    const a = (Math.PI * 2 * i) / 26 + Math.random() * .4, d = 70 + Math.random() * 90;
    p.style.setProperty('--x', `${Math.cos(a) * d}px`); p.style.setProperty('--y', `${Math.sin(a) * d - 40}px`);
    p.style.setProperty('--r', `${Math.random() * 540 - 270}deg`); p.style.background = cols[i % cols.length];
    p.style.animationDelay = `${Math.random() * 80}ms`;
    box.appendChild(p);
  }
  document.body.appendChild(box);
  setTimeout(() => box.remove(), 1300);
}
let lastCheer = { key: '', t: 0 };
const CELEBRATE_SEL = '.verdict:not(.neutral), .win'; // .win = jemand hat richtig geraten
new MutationObserver((list) => {
  for (const m of list) for (const n of m.addedNodes) {
    if (n.nodeType !== 1) continue;
    const hit = n.matches?.(CELEBRATE_SEL) ? n : n.querySelector?.(CELEBRATE_SEL);
    if (!hit || !hit.offsetParent) continue;
    // Ansichten werden bei jedem Update neu gezeichnet – derselbe Treffer jubelt nur einmal
    const key = hit.textContent.trim().slice(0, 80);
    if (key === lastCheer.key && Date.now() - lastCheer.t < 20000) continue;
    lastCheer = { key, t: Date.now() };
    celebrate(hit);
  }
}).observe(document.documentElement, { childList: true, subtree: true });
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => applyTheme()); else applyTheme();
