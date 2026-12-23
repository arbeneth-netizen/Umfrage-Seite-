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
  host: { name: 'Spotlight', emoji: '🎤' },
  open: { name: 'Fragen-Mix', emoji: '✍️' },
  said: { name: 'Wer hat’s gesagt?', emoji: '🕵️' },
  impostor: { name: 'Impostor', emoji: '🎭' },
  quiz: { name: 'Wer fliegt?', emoji: '🧠' },
  career: { name: 'Wer ist der Spieler?', emoji: '⚽' },
  duel: { name: 'Quiz-Duell', emoji: '🏆' },
  bomb: { name: 'Kaboom', emoji: '💣' },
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
      ['Beitreten', 'Alle scannen den QR-Code und tragen ihren echten Namen selbst ein – auch nach dem Start ist das noch möglich.'],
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
      ['Beitreten', 'Alle scannen den QR-Code und tragen ihren echten Namen selbst ein – auch nach dem Start ist das noch möglich.'],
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
      ['Beitreten', 'Alle scannen den QR-Code und tragen ihren echten Namen selbst ein – auch nach dem Start ist das noch möglich.'],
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
      ['Beitreten', 'Alle scannen den QR-Code und tragen ihren echten Namen selbst ein – auch nach dem Start ist das noch möglich.'],
      ['Mit Moderator', 'Du siehst die komplette Karriere und schaltest Vereine in beliebiger Reihenfolge frei – bei den Spielern erscheinen sie chronologisch, ohne dass sie wissen, wie viele es insgesamt sind. Wer buzzert, sagt den Namen laut, du wertest. Nach dem Auflösen kannst du Bonuspunkte per +/– vergeben.'],
      ['Automatisch', 'Ohne Moderator: Alle 5, 8 oder 10 Sekunden kommt die nächste Station – oder jemand drückt „Nächste Mannschaft“. Wer zuerst buzzert, hält den Timer an und tippt den Namen ein. Die App prüft die Antwort (Nachname reicht, kleine Tippfehler sind okay). Falsch? Dann ist der Buzzer bis zur nächsten Station gesperrt.'],
      ['Punkte', '„Nach Vereinen“: Je weniger Stationen sichtbar sind, desto mehr Punkte. „1 Punkt“: Jeder erkannte Fußballer zählt gleich.'],
      ['Nur Wappen', 'Für Profis: Die Spieler sehen nur die Wappen, keine Vereinsnamen.'],
    ],
  },
  duel: {
    title: 'Quiz-Duell',
    players: '2–40 Spieler · Teams oder Einzel',
    short: 'Die Quizshow fürs Wohnzimmer: 5 Kategorien, 25 Felder, Teams gegeneinander.',
    steps: [
      'Alle scannen den QR-Code und wählen ihr Team – oder jeder spielt für sich.',
      'Das Team am Zug sucht sich Kategorie und Punktwert aus.',
      'Du öffnest die Frage, das Team antwortet, du wertest richtig oder falsch.',
      'Nach allen Runden gewinnt das Team mit den meisten Punkten.',
    ],
    rules: [
      ['Beitreten', 'Alle scannen den QR-Code und tragen ihren Namen ein. In der Lobby wählt jeder sein Team und kann bis zum Start wechseln. Du kannst Teams umbenennen und Spieler verschieben. Wer später kommt, landet automatisch im kleinsten Team.'],
      ['Das Board', 'Pro Runde 5 Kategorien mit je 5 Feldern. Höhere Werte sind wirklich schwerer – nicht nur mehr Punkte. Gespielte Felder sind gesperrt.'],
      ['Ein Zug', 'Nur das Team am Zug kann am Handy ein Feld wählen. Du öffnest es, alle sehen die Frage. Die Lösung siehst nur du – auf den Handys erscheint sie erst nach deiner Wertung.'],
      ['Wertung', 'Richtig: Punkte fürs Team. Falsch: je nach Einstellung keine Strafe, halber oder voller Wert abgezogen oder ein fester Betrag. Danach ist das nächste Team dran. Verklickt? „Rückgängig“ nimmt die Wertung zurück.'],
      ['Falsch beantwortet', 'Je nach Einstellung wird das Feld geschlossen, der Buzzer ist sofort für die anderen Teams frei oder das Feld bleibt für später offen. Wer zuerst buzzert, klaut die Frage und darf antworten. Drückt niemand, tippt der Moderator auf „Keine Antwort“.'],
      ['Minuspunkte', 'Vorher einstellbar: keine, nur bei normalen Fehlern, nur bei Fehlern beim Klauen oder bei beiden – jeweils ½ Wert, voller Wert, 50, 100, 200 oder ein eigener Wert.'],
      ['Antworten', 'Teamdiskussion: Das Team berät und antwortet gemeinsam. Einzelantwort: Pro Frage antwortet eine Person – reihum oder von dir bestimmt.'],
      ['Runden & Ende', 'Jede Runde bringt ein neues Board mit neuen Kategorien und Fragen. Am Ende gewinnt das Team mit den meisten Punkten. Bei Gleichstand kannst du eine Stechfrage starten.'],
    ],
  },
  bomb: {
    title: 'Kaboom',
    players: '2–16 an einem Handy · bis 40 mit eigenen Handys',
    short: 'Antwort sagen, Bombe weitergeben – wer sie beim Knall hält, verliert die Runde.',
    steps: [
      'Auf einem Handy: mit Weitergeben (Handy wandert) oder ohne (Handy liegt in der Mitte). Oder jeder mit eigenem Handy.',
      'Die Bombe wird gezündet und eine Aufgabe erscheint, z. B. „Tier mit K“.',
      'Wer die Bombe hat, nennt eine passende Antwort und tippt auf WEITER – im Uhrzeigersinn.',
      'Irgendwann knallt es. Wer die Bombe dann hält, verliert die Runde.',
    ],
    rules: [
      ['Der Zünder', 'Die Zeit ist geheim und zufällig – mal 15 Sekunden, mal drei Minuten. Sie läuft die ganze Runde durch und wird beim Weitergeben nicht neu gestartet. Niemand sieht sie, auch der Moderator nicht.'],
      ['Mit Weitergeben', 'Namen vorher eintragen, in Sitzreihenfolge. Das Handy wandert von Hand zu Hand – WEITER ist riesig, damit es auch in der Hektik klappt.'],
      ['Ohne Weitergeben', 'Das Handy liegt in der Mitte und zeigt nur Aufgabe und Bombe. Ihr antwortet reihum. Knallt es, tippt ihr an, wen es erwischt hat.'],
      ['Mehrere Handys', 'Alle treten per QR-Code bei. In der Lobby legst du die Sitzordnung fest. Nur wer die Bombe hat, kann weitergeben – auf allen anderen Handys ist der Knopf weg.'],
      ['Falsche Antwort', 'Der Moderator tippt auf „Falsche Antwort“: Die Bombe kommt zurück, der Spieler muss nochmal. Zur Strafe tickt die Bombe heimlich 3 Sekunden länger.'],
      ['Buchstaben-Kette', 'Das nächste Wort beginnt mit dem letzten Buchstaben des vorigen (Hund → Dachs → Schaf). Kein Wort doppelt. Ä, Ö, Ü zählen als A, O, U, ß als S.'],
      ['Aufgaben', 'Buchstaben, Endungen, Ketten und über 20 Themen von Fußball bis Gaming. Eigene Aufgaben kommen dazu, ohne die eingebauten zu ersetzen.'],
      ['Ausscheiden', 'Optional: Wer explodiert, ist raus – bis nur noch einer übrig ist. Sonst zählt am Ende, wer am seltensten die Bombe hatte.'],
    ],
  },
};
// Einheitlicher Erklär-Block: Kurz · So funktioniert's · Button für die ausführlichen Regeln
function howToHTML(mode, { short = true } = {}) {
  const g = GAME_INFO[mode];
  if (!g) return '';
  // Erfahren: Kurzfassung in einer Zeile + Regeln auf Knopfdruck (nichts Wichtiges verschwindet)
  if (getPrefs().expert) return `<div class="howto howto-min"><p class="howto-short">${esc(g.short)}</p><button type="button" class="ghost small howto-more" data-rules="${mode}">${ICONS.info || ''}Regeln</button></div>`;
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

// ---------- Votum-Icons: eigenes Set statt Emojis ----------
// Einheitlich: 24er-Raster, runde 1,9er-Linie, eine dezent gefüllte Fläche (.f), feste Farbe je Thema.
const GLYPHS = {
  chili: '<path class="f" d="M7 20c-2 0-3-1.5-2-3 3-1 6-4 7-8l4 1c-.5 6-4.5 10-9 10z"/><path d="M7 20c-2 0-3-1.5-2-3 3-1 6-4 7-8l4 1c-.5 6-4.5 10-9 10z"/><path d="M14 9.5c0-2 1-4 3-5M16 10c1.5-.5 3 0 3.5 1.5"/>',
  ball: '<circle class="f" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><path d="M12 8.2l3.6 2.6-1.4 4.2H9.8l-1.4-4.2z"/><path d="M12 3v5.2M15.6 10.8l4.8-1.6M14.2 15l3 4M9.8 15l-3 4M8.4 10.8 3.6 9.2"/>',
  cheers: '<path class="f" d="M5 4h6l-.6 6a2.4 2.4 0 0 1-4.8 0zM13 4h6l-.6 6a2.4 2.4 0 0 1-4.8 0z"/><path d="M5 4h6l-.6 6a2.4 2.4 0 0 1-4.8 0zM8 12.4V19M5.5 19h5M13 4h6l-.6 6a2.4 2.4 0 0 1-4.8 0zM16 12.4V19M13.5 19h5M5.4 7h5.2M13.4 7h5.2"/>',
  heart: '<path class="f" d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/><path d="M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/>',
  flame: '<path class="f" d="M12 21c-4 0-7-2.8-7-6.6 0-3.4 2.4-5.4 4-8 .4 2 1.4 3 2.6 3.4C11.4 6.6 13 4.2 15.5 3c-.4 3 1 5 2.4 7 .7 1.2 1.1 2.6 1.1 4.2C19 18 16 21 12 21z"/><path d="M12 21c-4 0-7-2.8-7-6.6 0-3.4 2.4-5.4 4-8 .4 2 1.4 3 2.6 3.4C11.4 6.6 13 4.2 15.5 3c-.4 3 1 5 2.4 7 .7 1.2 1.1 2.6 1.1 4.2C19 18 16 21 12 21z"/><path d="M12 21c-1.7 0-3-1.2-3-2.8 0-1.8 1.6-2.8 3-4.7 1.4 1.9 3 2.9 3 4.7 0 1.6-1.3 2.8-3 2.8z"/>',
  bolt: '<path class="f" d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/><path d="M13 3 5 13.5h6L10 21l8-10.5h-6z"/>',
  secret: '<path class="f" d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 3.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M5 5h14a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2h-7l-4.5 3.5V17H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/><path d="M8.5 11h.01M12 11h.01M15.5 11h.01" stroke-width="2.8"/>',
  grimace: '<circle class="f" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><path d="M9 9.5h.01M15 9.5h.01" stroke-width="2.8"/><rect x="7.5" y="13.3" width="9" height="3.6" rx="1.5"/><path d="M10.5 13.3v3.6M13.5 13.3v3.6"/>',
  coins: '<ellipse class="f" cx="10" cy="7" rx="6" ry="2.6"/><ellipse cx="10" cy="7" rx="6" ry="2.6"/><path d="M4 7v4c0 1.4 2.7 2.6 6 2.6s6-1.2 6-2.6V7M8 14.6V17c0 1.4 2.7 2.6 6 2.6s6-1.2 6-2.6v-4c0-1.2-1.9-2.2-4.5-2.5"/>',
  skull: '<path class="f" d="M12 3a8 8 0 0 0-8 8c0 2.6 1.2 4.4 3 5.5V20h10v-3.5c1.8-1.1 3-2.9 3-5.5a8 8 0 0 0-8-8z"/><path d="M12 3a8 8 0 0 0-8 8c0 2.6 1.2 4.4 3 5.5V20h10v-3.5c1.8-1.1 3-2.9 3-5.5a8 8 0 0 0-8-8zM10.5 20v-2.5M13.5 20v-2.5"/><circle cx="9" cy="11.5" r="1.7"/><circle cx="15" cy="11.5" r="1.7"/>',
  mask: '<path class="f" d="M4 5c5 1.5 11 1.5 16 0v6c0 5-3.6 9-8 9s-8-4-8-9z"/><path d="M4 5c5 1.5 11 1.5 16 0v6c0 5-3.6 9-8 9s-8-4-8-9zM7.6 10.6c.8-.8 2-.8 2.8 0M13.6 10.6c.8-.8 2-.8 2.8 0M9 14.5c1.6 1.6 4.4 1.6 6 0"/>',
  target: '<circle class="f" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>',
  people: '<circle class="f" cx="9" cy="8.5" r="3.5"/><circle cx="9" cy="8.5" r="3.5"/><path d="M2.5 20a6.5 6 0 0 1 13 0M15.5 5.2a3.5 3.5 0 0 1 0 6.6M18 14.2a6.3 6 0 0 1 3.5 5.8"/>',
  house: '<path class="f" d="M5 9.6 12 4l7 5.6V20H5z"/><path d="M3 11.2 12 4l9 7.2M5 9.6V20h14V9.6M10 20v-5h4v5"/>',
  scale: '<path class="f" d="M2.5 14 5 8l2.5 6a2.5 2.5 0 0 1-5 0zM16.5 14 19 8l2.5 6a2.5 2.5 0 0 1-5 0z"/><path d="M12 4v16M8 20h8M5 7h14M2.5 14 5 8l2.5 6M16.5 14 19 8l2.5 6M2.5 14h5M16.5 14h5"/>',
  swirl: '<circle class="f" cx="12" cy="12" r="9"/><path d="M12 12a1.5 1.5 0 1 1 1.5 1.5 3.5 3.5 0 1 1 2-5.5A6 6 0 1 1 8 17.8 8.6 8.6 0 1 1 20.6 12"/>',
  sparkle: '<path class="f" d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8z"/><path d="M11 3l1.8 5.2L18 10l-5.2 1.8L11 17l-1.8-5.2L4 10l5.2-1.8zM18 15l.8 2.2L21 18l-2.2.8L18 21l-.8-2.2L15 18l2.2-.8z"/>',
  phone: '<rect class="f" x="6" y="2.5" width="12" height="19" rx="3"/><rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/>',
  plane: '<path class="f" d="M21 4.5c-.8-.8-2.2-.6-3.2.4L14 8.7 5.5 6.5 4 8l7 3.8-3.4 3.6-2.6-.4L4 16l3.3 1.7L9 21l1-1-.4-2.6 3.6-3.4L17 21l1.5-1.5-2.2-8.5 3.8-3.8c1-1 1.2-2.4.4-3.2z"/><path d="M21 4.5c-.8-.8-2.2-.6-3.2.4L14 8.7 5.5 6.5 4 8l7 3.8-3.4 3.6-2.6-.4L4 16l3.3 1.7L9 21l1-1-.4-2.6 3.6-3.4L17 21l1.5-1.5-2.2-8.5 3.8-3.8c1-1 1.2-2.4.4-3.2z"/>',
  burger: '<path class="f" d="M4 10a8 5.5 0 0 1 16 0z"/><path d="M4 10a8 5.5 0 0 1 16 0zM3 13.5h18M4.5 17h15a2.5 2.5 0 0 1-2.5 2.5H7A2.5 2.5 0 0 1 4.5 17z"/>',
  gamepad: '<path class="f" d="M7 7h10a5 5 0 0 1 4.8 6.4l-1 3.4a2.6 2.6 0 0 1-4.4 1l-2-2.3H9.6l-2 2.3a2.6 2.6 0 0 1-4.4-1l-1-3.4A5 5 0 0 1 7 7z"/><path d="M7 7h10a5 5 0 0 1 4.8 6.4l-1 3.4a2.6 2.6 0 0 1-4.4 1l-2-2.3H9.6l-2 2.3a2.6 2.6 0 0 1-4.4-1l-1-3.4A5 5 0 0 1 7 7zM7.5 10.2v3.2M5.9 11.8h3.2"/><path d="M15.5 10.8h.01M17.6 12.8h.01" stroke-width="2.8"/>',
  briefcase: '<rect class="f" x="3" y="7.5" width="18" height="12" rx="2.5"/><rect x="3" y="7.5" width="18" height="12" rx="2.5"/><path d="M9 7.5V6a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1.5M3 12.5h18"/>',
  pin: '<path class="f" d="M12 21s-6.5-6-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 15 12 21 12 21z"/><path d="M12 21s-6.5-6-6.5-11.2a6.5 6.5 0 0 1 13 0C18.5 15 12 21 12 21z"/><circle cx="12" cy="9.8" r="2.4"/>',
  globe: '<circle class="f" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.6 2.6 3.8 5.6 3.8 9s-1.2 6.4-3.8 9c-2.6-2.6-3.8-5.6-3.8-9S9.4 5.6 12 3z"/>',
  city: '<path class="f" d="M3 21V10l5-3v14zM8 21V4h8v17zM16 21V11h5v10z"/><path d="M3 21V10l5-3M8 21V4h8v17M16 11h5v10M2 21h20M11 8h2M11 11.5h2M11 15h2"/>',
  paw: '<path class="f" d="M12 12.5c-3 0-6 3.4-6 5.8 0 1.6 1.2 2.4 2.8 2.2 1.2-.2 2-.8 3.2-.8s2 .6 3.2.8c1.6.2 2.8-.6 2.8-2.2 0-2.4-3-5.8-6-5.8z"/><path d="M12 12.5c-3 0-6 3.4-6 5.8 0 1.6 1.2 2.4 2.8 2.2 1.2-.2 2-.8 3.2-.8s2 .6 3.2.8c1.6.2 2.8-.6 2.8-2.2 0-2.4-3-5.8-6-5.8z"/><ellipse cx="5.6" cy="10.4" rx="1.8" ry="2.3"/><ellipse cx="9.3" cy="5.9" rx="1.8" ry="2.4"/><ellipse cx="14.7" cy="5.9" rx="1.8" ry="2.4"/><ellipse cx="18.4" cy="10.4" rx="1.8" ry="2.3"/>',
  star: '<path class="f" d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/><path d="M12 3.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L12 16.9l-5.2 2.7 1-5.8L3.5 9.7l5.9-.9z"/>',
  mic: '<rect class="f" x="9" y="3" width="6" height="11" rx="3"/><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M9 21h6"/>',
  tag: '<path class="f" d="M3.5 12.5v-8a1 1 0 0 1 1-1h8l8 8a1.4 1.4 0 0 1 0 2l-7 7a1.4 1.4 0 0 1-2 0z"/><path d="M3.5 12.5v-8a1 1 0 0 1 1-1h8l8 8a1.4 1.4 0 0 1 0 2l-7 7a1.4 1.4 0 0 1-2 0z"/><circle cx="8" cy="8" r="1.6"/>',
  hardhat: '<path class="f" d="M4 16a8 8 0 0 1 16 0z"/><path d="M4 16a8 8 0 0 1 16 0zM2.5 16h19v2.5h-19zM10 8.4V6.5a2 2 0 0 1 4 0v1.9"/>',
  clapper: '<rect class="f" x="3" y="9" width="18" height="11" rx="2"/><rect x="3" y="9" width="18" height="11" rx="2"/><path d="M3 9 19.6 4.4l-.7-2.4L2.4 6.6zM7.6 7.7l2.1-3.3M12.6 6.4l2.1-3.3"/>',
  trophy: '<path class="f" d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4.5v1.5a3 3 0 0 0 2.9 3M17 6h2.5v1.5a3 3 0 0 1-2.9 3M12 14v3.5M8.5 20.5h7l-.8-3H9.3z"/>',
  box: '<path class="f" d="M3.5 8 12 4l8.5 4v9L12 21l-8.5-4z"/><path d="M3.5 8 12 4l8.5 4v9L12 21l-8.5-4zM3.5 8 12 12l8.5-4M12 12v9"/>',
  pencil: '<path class="f" d="M15 4.5l4.5 4.5L9 19.5H4.5V15z"/><path d="M15 4.5l4.5 4.5L9 19.5H4.5V15zM13 6.5l4.5 4.5"/>',
  dice: '<rect class="f" x="3.5" y="3.5" width="17" height="17" rx="4"/><rect x="3.5" y="3.5" width="17" height="17" rx="4"/><path d="M8.5 8.5h.01M15.5 8.5h.01M12 12h.01M8.5 15.5h.01M15.5 15.5h.01" stroke-width="2.8"/>',
  popper: '<path class="f" d="M4 20.5 8.5 8l7.5 7.5z"/><path d="M4 20.5 8.5 8l7.5 7.5zM6.4 14.2l3.4 3.4M13 3.5V6M18.6 5.4l-1.8 1.8M20.5 11H18M14.5 9.5c.5-1.6 2-2.4 3.4-2"/>',
  quizq: '<circle class="f" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.4"/><path d="M12 16.8h.01" stroke-width="2.8"/>',
  crown: '<path class="f" d="M3.5 8l4.5 4 4-7 4 7 4.5-4-1.5 10h-14z"/><path d="M3.5 8l4.5 4 4-7 4 7 4.5-4-1.5 10h-14z"/>',
  bell: '<path class="f" d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.5 2h-15zM10 20.5a2 2 0 0 0 4 0"/>',
  lock: '<rect class="f" x="5" y="10.5" width="14" height="10" rx="2.5"/><rect x="5" y="10.5" width="14" height="10" rx="2.5"/><path d="M8 10.5V8a4 4 0 0 1 8 0v2.5M12 14.5v2"/>',
  trash: '<path class="f" d="M6.5 6.5h11l-1 13.5h-9z"/><path d="M4.5 6.5h15M9.5 6.5v-2h5v2M6.5 6.5l1 13.5h9l1-13.5M10 10.5v6M14 10.5v6"/>',
  camera: '<path class="f" d="M3 8.5a2 2 0 0 1 2-2h2.5L9 4h6l1.5 2.5H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 8.5a2 2 0 0 1 2-2h2.5L9 4h6l1.5 2.5H19a2 2 0 0 1 2 2V18a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><circle cx="12" cy="13" r="3.5"/>',
  check: '<circle class="f" cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="9"/><path d="M8 12.4l2.8 2.8 5.4-5.6"/>',
  flag: '<path class="f" d="M5 4h11l-2 4 2 4H5z"/><path d="M5 21V4h11l-2 4 2 4H5"/>',
  hand: '<path class="f" d="M7 12V6.5a1.5 1.5 0 0 1 3 0V11 4.5a1.5 1.5 0 0 1 3 0V11 5.5a1.5 1.5 0 0 1 3 0v8c0 4-2.6 7-6.5 7-2.4 0-4-1.2-5.2-3L3 13.5a1.5 1.5 0 0 1 2.4-1.8L7 13.5z"/><path d="M7 12V6.5a1.5 1.5 0 0 1 3 0V11 4.5a1.5 1.5 0 0 1 3 0V11 5.5a1.5 1.5 0 0 1 3 0v8c0 4-2.6 7-6.5 7-2.4 0-4-1.2-5.2-3L3 13.5a1.5 1.5 0 0 1 2.4-1.8L7 13.5z"/>',
  hush: '<path class="f" d="M2.5 12c1-2.5 4.5-7 9.5-7s8.5 4.5 9.5 7c-1 2.5-4.5 7-9.5 7s-8.5-4.5-9.5-7z"/><path d="M3 3l18 18M10.6 5.2A9.8 9.8 0 0 1 12 5c5 0 8.5 4.5 9.5 7a13 13 0 0 1-2.6 3.6M6.4 6.4C4.4 7.8 3 10 2.5 12c1 2.5 4.5 7 9.5 7 1.8 0 3.4-.6 4.8-1.4M9.9 9.9a3 3 0 0 0 4.2 4.2"/>',
  cards: '<rect class="f" x="8" y="5" width="12" height="16" rx="2.5"/><path d="M6 17.5 4.2 7.6a2 2 0 0 1 1.6-2.3L12 4.2"/><rect x="8" y="5" width="12" height="16" rx="2.5"/><path d="M12 13l2-3 2 3-2 3z"/>',
  hourglass: '<path class="f" d="M7 3.5h10c0 4-2.2 6-5 8.5-2.8-2.5-5-4.5-5-8.5zM7 20.5h10c0-3-2.2-4.8-5-6.5-2.8 1.7-5 3.5-5 6.5z"/><path d="M5.5 3.5h13M5.5 20.5h13M7 3.5c0 4 2.2 6 5 8.5 2.8-2.5 5-4.5 5-8.5M7 20.5c0-3 2.2-5 5-8.5 2.8 3.5 5 5.5 5 8.5"/>',
  x: '<path d="M7 7l10 10M17 7 7 17"/>',
  bulb: '<path class="f" d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3z"/><path d="M12 3a6 6 0 0 0-3.6 10.8c.7.6 1.1 1.4 1.1 2.2h5c0-.8.4-1.6 1.1-2.2A6 6 0 0 0 12 3zM9.5 19h5M10.5 21.5h3"/>',
  music: '<path class="f" d="M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3z"/><path d="M9 18V6l11-2v12M9 18a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM20 16a3 3 0 1 1-3-3 3 3 0 0 1 3 3zM9 9.5l11-2"/>',
  flask: '<path class="f" d="M9.5 3h5v5.5l5 9A2 2 0 0 1 17.7 21H6.3a2 2 0 0 1-1.8-3.5l5-9z"/><path d="M9.5 3h5v5.5l5 9A2 2 0 0 1 17.7 21H6.3a2 2 0 0 1-1.8-3.5l5-9zM8.5 3h7M7 15h10"/>',
  chip: '<rect class="f" x="6" y="6" width="12" height="12" rx="2"/><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9.5 9.5h5v5h-5zM9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
  castle: '<path class="f" d="M4 21V9h3v2h2V9h6v2h2V9h3v12z"/><path d="M4 21V9h3v2h2V9h6v2h2V9h3v12zM10 21v-4a2 2 0 0 1 4 0v4M7 6V3M17 6V3M7 3l2 1-2 1M17 3l2 1-2 1"/>',
  ballot: '<path class="f" d="M4 13h16v7H4z"/><path d="M4 13h16v7H4zM8 13V4h8v9M10.2 8.6l1.5 1.5 3-3"/>',
};
const GLYPH_COLOR = {
  chili: '#FF4D6A', ball: '#2EE59D', cheers: '#FACC15', heart: '#FF4D9D', flame: '#FF8A1F', bolt: '#FACC15', secret: '#A78BFA',
  grimace: '#FB923C', coins: '#FACC15', skull: '#C4B5FD', mask: '#C084FC', target: '#FF4D6A', people: '#22D3EE', house: '#60A5FA',
  scale: '#A78BFA', swirl: '#22D3EE', sparkle: '#F472B6', phone: '#3B82F6', plane: '#22D3EE', burger: '#FB923C', gamepad: '#A78BFA',
  briefcase: '#60A5FA', pin: '#FF4D6A', globe: '#2EE59D', city: '#60A5FA', paw: '#FB923C', star: '#FACC15', mic: '#F472B6',
  tag: '#22D3EE', hardhat: '#FACC15', clapper: '#C084FC', trophy: '#FACC15', box: '#FB923C', pencil: '#A78BFA', dice: '#22D3EE',
  popper: '#FF4D9D', quizq: '#14D9A8', crown: '#FACC15', bell: '#FACC15', lock: '#9CA3AF', trash: '#FF4D6A', camera: '#A78BFA',
  check: '#2EE59D', x: '#9CA3AF', hourglass: '#22D3EE', flag: '#22D3EE', hand: '#FACC15', hush: '#A78BFA', cards: '#A78BFA', ballot: '#8B5CF6',
  bulb: '#FACC15', music: '#F472B6', flask: '#22D3EE', chip: '#94A3B8', castle: '#FB923C',
};
// Inhalte (Kategorien, Decks) bringen ein Emoji mit – hier zentral auf ein eigenes Icon abgebildet
const EMOJI_GLYPH = {
  '🌶': 'chili', '⚽': 'ball', '🍻': 'cheers', '💘': 'heart', '🔞': 'flame', '🔥': 'bolt', '🤫': 'secret', '😬': 'grimace',
  '💰': 'coins', '🧟': 'skull', '🤡': 'mask', '🎯': 'target', '👥': 'people', '🏠': 'house', '⚖': 'scale', '🌀': 'swirl',
  '📱': 'phone', '✈': 'plane', '🍔': 'burger', '🎮': 'gamepad', '💼': 'briefcase', '📍': 'pin', '🌍': 'globe', '🏙': 'city',
  '🦁': 'paw', '⭐': 'star', '🎤': 'mic', '🏷': 'tag', '👷': 'hardhat', '🎬': 'clapper', '🏆': 'trophy', '🧰': 'box', '✏': 'pencil',
};
const glyphKey = (k) => (GLYPHS[k] ? k : EMOJI_GLYPH[String(k || '').replace(/[\uFE0F\u200D]/g, '')] || 'cards');
// glyph('ball') → nacktes Linien-Icon in Textfarbe; gicon('⚽') → Icon auf farbiger Kachel
function glyph(k, cls = '') { return `<svg class="gl ${cls}" viewBox="0 0 24 24" aria-hidden="true">${GLYPHS[glyphKey(k)]}</svg>`; }
// Statisches HTML: <button data-gl="dice">…</button> bekommt das Icon vorangestellt
function fillGlyphs(root = document) { root.querySelectorAll('[data-gi]:not([data-gl-done])').forEach((el) => { el.innerHTML = gicon(el.dataset.gi, 'gi-xl'); el.setAttribute('data-gl-done', ''); }); root.querySelectorAll('[data-gl]:not([data-gl-done])').forEach((el) => { el.insertAdjacentHTML('afterbegin', glyph(el.dataset.gl)); el.setAttribute('data-gl-done', ''); el.classList.add('btn-ico'); }); }
if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => fillGlyphs()); else fillGlyphs();
function gicon(k, cls = '') { const g = glyphKey(k); return `<span class="gi ${cls}" style="--gc:${GLYPH_COLOR[g]}">${glyph(g)}</span>`; }

// Logo: das Votum-Icon (Sprechblase + Abstimm-Haken + Spieler im Orbit)
const LOGO_SVG = '<img class="logo-mark" src="/icon.svg" alt="" width="30" height="30" />';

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
  users: ICON('<circle cx="9" cy="8" r="3.2"/><path d="M3 19.5c.6-3.4 3-5.3 6-5.3s5.4 1.9 6 5.3"/><path d="M15.5 5.2a3 3 0 0 1 0 5.6M17.5 14.6c1.9.6 3.2 2.3 3.5 4.9"/>'),
  impostor: ICON('<path d="M12 3c-4 0-7 3-7 7v9l2.5-2 2 2 2.5-2 2.5 2 2-2 2.5 2v-9c0-4-3-7-7-7z"/><path d="M9 10h.01M15 10h.01"/>'),
  cards: ICON('<rect x="3" y="6" width="13" height="15" rx="2"/><path d="M8 3h11a2 2 0 0 1 2 2v13"/>'),
  back: ICON('<path d="M15 18l-6-6 6-6"/>'),
  eye: ICON('<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>'),
  eyeOff: ICON('<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.2M6.6 6.6C3.7 8.4 2 12 2 12s3.5 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>'),
  leave: ICON('<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>'),
  phone: ICON('<rect x="6" y="2.5" width="12" height="19" rx="3"/><path d="M10.5 18.5h3"/>'),
  info: ICON('<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>'),
  camera: ICON('<path d="M4 8h3l2-2.5h6L17 8h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>'),
  qr: ICON('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3M21 14v.01M14 21h3M20 18v3h1"/>'),
};

// Spielerliste mit Verbindungsstatus. remove: 'all' = jeden entfernen (Lobby), 'offline' = nur Getrennte
// Wer neu dazukommt, wird einmal animiert (nicht bei jeder Aktualisierung alle Chips)
const rosterSeen = new Set();
// Profilbilder im Spiel: kommen aus der Party (Name → Bild); ohne Party bleibt der farbige Punkt
var avatarFor = null;
function rosterHTML(s, mine, remove) {
  const list = (s.presence || []).map((p, i) => ({ p, i })).filter((x) => x.p >= 0);
  if (!list.length) return '';
  return list.map(({ p, i }) => {
    const rm = remove === 'all' || (remove === 'offline' && p === 0);
    const key = `${s.code}:${s.options[i]}`;
    const fresh = !rosterSeen.has(key);
    rosterSeen.add(key);
    return `<span class="r-chip${p ? ' on' : ' off'}${i === mine ? ' mine' : ''}${fresh ? ' new' : ''}" style="--c:${colorFor(i)}">${(() => { const a = avatarFor && avatarFor(s.options[i]); return a ? `<img class="r-img" src="${esc(a)}" alt="" />` : '<span class="r-dot"></span>'; })()}${esc(s.options[i])}${p ? '' : '<small>getrennt</small>'}${rm ? `<button type="button" data-rm="${i}" aria-label="Entfernen">✕</button>` : ''}</span>`;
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

// ---------- App-Dialoge (statt Browser-alert/confirm/prompt) ----------
// appDialog liefert ein Promise: true/false bei Bestätigen, Text bzw. null bei Eingabe.
function appDialog({ title = '', text = '', ok = 'OK', cancel = 'Abbrechen', danger = false, input = null, actions = null } = {}) {
  // Erfahren + „Weniger Rückfragen“: einfache Ja/Nein-Rückfragen ohne Risiko werden übersprungen
  try { const p = getPrefs(); if (p.expert && p.fewConfirms && !actions && !input && !danger && cancel) return Promise.resolve(true); } catch { /* egal */ }
  return new Promise((resolve) => {
    const prevFocus = document.activeElement;
    const ov = document.createElement('div');
    ov.className = 'app-dialog-bg';
    const acts = actions || [...(cancel ? [{ id: false, label: cancel, kind: 'ghost' }] : []), { id: true, label: ok, kind: danger ? 'danger' : 'primary' }];
    ov.innerHTML = `<div class="app-dialog" role="dialog" aria-modal="true" aria-labelledby="adT">
      ${title ? `<h2 id="adT">${esc(title)}</h2>` : ''}${text ? `<p${title ? '' : ' id="adT"'}>${esc(text).replace(/\n/g, '<br>')}</p>` : ''}
      ${input ? `<input class="app-dialog-in" type="text" maxlength="${input.max || 200}" value="${esc(input.value || '')}" placeholder="${esc(input.placeholder || '')}" />` : ''}
      <div class="app-dialog-acts">${acts.map((a, i) => `<button type="button" class="ad-btn ${a.kind || 'ghost'}" data-i="${i}">${esc(a.label)}</button>`).join('')}</div></div>`;
    const inp = ov.querySelector('input');
    const done = (v) => {
      ov.classList.add('out');
      document.removeEventListener('keydown', key, true);
      setTimeout(() => ov.remove(), 160);
      try { prevFocus?.focus?.({ preventScroll: true }); } catch { /* egal */ }
      resolve(v);
    };
    const val = (a) => (input ? (a.id === true ? inp.value : null) : a.id);
    const key = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); done(input ? null : (actions ? null : false)); }
      else if (e.key === 'Enter' && (input || !actions)) { e.preventDefault(); done(input ? inp.value : true); }
    };
    ov.addEventListener('click', (e) => {
      const b = e.target.closest('.ad-btn');
      if (b) done(val(acts[+b.dataset.i]));
      else if (e.target === ov) done(input ? null : (actions ? null : false));
    });
    document.addEventListener('keydown', key, true);
    document.body.appendChild(ov);
    // Eingabefeld sofort fokussieren (noch im Tipp) – sonst öffnet iOS keine Tastatur
    if (inp) { try { inp.focus({ preventScroll: true }); } catch { /* egal */ } }
    if (typeof arenaSfx !== 'undefined') arenaSfx.play(danger ? 'warn' : 'pop');
    setTimeout(() => (inp || ov.querySelector('.ad-btn.primary, .ad-btn.danger, .ad-btn'))?.focus(), 30);
  });
}
const appConfirm = (text, o = {}) => appDialog({ text, ok: 'Ja', cancel: 'Abbrechen', ...o });
const appAlert = (text, o = {}) => appDialog({ text, ok: 'Alles klar', cancel: null, ...o });
const appPrompt = (text, value = '', o = {}) => appDialog({ title: text, text: o.text || '', input: { value, max: o.max || 200, placeholder: o.placeholder || '' }, ok: o.ok || 'Übernehmen' });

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
        <span class="res-name">${esc(options[i])}${winner ? ' ' + glyph('crown', 'gl-crown') : ''}</span>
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
    : right === total ? 'Alle lagen richtig!'
    : right === 0 ? 'Keiner hat’s erraten – Pokerface!'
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
  // Bild-Wappen: Seitenverhältnis bleibt (object-fit: contain). Lädt es nicht, erscheint das Farbschild – nie ein kaputtes Bild.
  if (b.img && /^(https?:\/\/|\/crest\/[0-9a-f]+$|data:image\/(png|jpeg|webp);base64,)/i.test(b.img)) {
    const fb = crestHTML({ ...b, img: '' }, opts).replace(/^<span class="crest"[^>]*>/, '').replace(/<\/span>$/, '').replace('<svg ', '<svg class="crest-fb" ');
    return `<span class="crest has-img" style="width:${size}px;height:${size * 1.2}px"><img src="${esc(b.img)}" alt="" decoding="async" referrerpolicy="no-referrer" onerror="this.parentNode.classList.add('img-fail')">${fb}</span>`;
  }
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
      return `<div class="cp-card${st.loan ? ' loan' : ''}${st.signed ? ' signed' : ''}${nameless ? ' crest-only' : ''}">${st.badge ? crestHTML(st.badge, { size: nameless ? 52 : 34, hideText: !st.club }) : ''}<span class="cp-txt"><span class="tl-years">${esc(st.years)}</span>${st.club ? `<b>${esc(st.club)}</b>` : ''}</span>${st.loan ? '<span class="tl-loan">Leihe</span>' : st.signed ? '<span class="tl-loan tl-signed">Verpflichtet</span>' : ''}${withFee && st.fee ? `<span class="tl-fee">${esc(st.fee)}</span>` : ''}</div>`;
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
      return `<div class="rt-row${lead ? ' lead' : ''}" style="--c:${colorFor(n)}"><span class="rt-rank">${lead ? glyph('crown', 'gl-crown') : k + 1}</span><span class="rt-name"><i class="rt-av"></i>${esc(s.options[n])}</span><span class="rt-ok">${x.right}</span><span class="rt-no">${x.wrong}</span><span class="rt-pts pts">${pts.get(n) || 0}</span></div>`;
    })
    .join('')}</div>`;
}

function summaryHTML(s) {
  if (s.mode === 'duel' && s.duel && typeof duEndHTML === 'function') return duEndHTML(s);
  if (s.mode === 'bomb' && s.bomb && typeof boEndHTML === 'function') return boEndHTML(s);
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
// ?theme=light|dark gilt nur für diese Seite (z. B. für Screenshots)
const LOOK_Q = new URLSearchParams(location.search);
const LOOK_THEME = ['light', 'dark'].includes(LOOK_Q.get('theme')) ? LOOK_Q.get('theme') : null;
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
window.addEventListener('storage', (e) => { if (e.key === 'votum-theme') applyTheme(); });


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

// Kein Pinch-Zoom (iOS ignoriert user-scalable=no) – die Schriftgröße ist in den Einstellungen wählbar
document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false });
document.addEventListener('touchmove', (e) => { if (e.touches.length > 1 && !e.target.closest('.crop-box')) e.preventDefault(); }, { passive: false });

// ---------- Persönliche App-Einstellungen (gelten auf diesem Gerät für die ganze App) ----------
const PREFS_KEY = 'votum-prefs';
const PREF_DEFAULTS = { name: '', color: -1, avatar: '', font: 'm', motion: 'full', expert: false, school: false, quick: false, fewConfirms: false, fast: false, volume: 'normal' };
function getPrefs() {
  let p = {};
  try { p = JSON.parse(localStorage.getItem(PREFS_KEY) || '{}') || {}; } catch { /* egal */ }
  p = Object.assign({}, PREF_DEFAULTS, p);
  if (!p.name) { try { p.name = localStorage.getItem('umfrage-name') || ''; } catch { /* egal */ } }
  return p;
}
function setPrefs(patch) {
  const p = Object.assign(getPrefs(), patch);
  try {
    localStorage.setItem(PREFS_KEY, JSON.stringify(p));
    if (patch.name != null) localStorage.setItem('umfrage-name', p.name);
  } catch { /* egal */ }
  applyPrefs();
  return p;
}
function applyPrefs() {
  const p = getPrefs(), r = document.documentElement;
  r.dataset.font = p.font;
  r.dataset.motion = p.school ? 'calm' : p.motion;
  r.classList.toggle('expert', !!p.expert);
  r.classList.toggle('fast', !!(p.expert && p.fast));
  r.classList.toggle('school', !!p.school);
}
applyPrefs();
const isExpert = () => getPrefs().expert;
const isSchool = () => getPrefs().school;
// Schulmodus: diese Fragen-Kategorien sind nicht altersgerecht und werden ausgeblendet
const SCHOOL_BLOCK = new Set(['heikel', 'party', 'dating', 'liebe', 'schamlos', 'hot', 'szenarien', 'konkret', 'peinlich']);
const schoolOk = (cat) => !isSchool() || !SCHOOL_BLOCK.has(cat.id);


// ---------- Kompakte Hinweise (Erfahrenenmodus) ----------
// Erklärtexte in Einstellungen verschwinden nicht, sondern wandern hinter ein kleines ⓘ.
function compactTips(root = document) {
  for (const sp of root.querySelectorAll('.setting .txt > span:not([id]):not(.keep):not([data-tip])')) {
    sp.dataset.tip = '1';
    // Kein <button>: in einem <label> würde der Browser jeden Tipp auf die Zeile an den ersten Knopf weiterleiten –
    // dann lässt sich der Schalter nicht mehr umlegen. Ein <span role="button"> ist nicht „beschriftbar“.
    const b = document.createElement('span');
    b.setAttribute('role', 'button'); b.tabIndex = 0; b.className = 'tip-btn'; b.setAttribute('aria-label', 'Info'); b.innerHTML = ICONS.info || 'i';
    const tog = (e) => { e.preventDefault(); e.stopPropagation(); sp.classList.toggle('tip-open'); };
    b.addEventListener('click', tog);
    b.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') tog(e); });
    sp.parentElement.querySelector('b')?.after(b);
  }
}
if (typeof document !== 'undefined') {
  const runTips = () => compactTips();
  document.addEventListener('DOMContentLoaded', () => {
    runTips();
    let t = 0;
    new MutationObserver(() => { clearTimeout(t); t = setTimeout(runTips, 60); }).observe(document.body, { childList: true, subtree: true });
  });
}

// ---------- Profilbild ----------
const avatarHTML = (name, avatar, cls = 'chip-av') => (avatar
  ? `<span class="${cls} has-img"><img src="${esc(avatar)}" alt="" /></span>`
  : `<span class="${cls}">${esc(String(name || '?').trim().slice(0, 1).toUpperCase() || '?')}</span>`);
// Bild aus Galerie/Kamera wählen, im Kreis zuschneiden (ziehen + zoomen), als kleines JPEG zurückgeben
function pickAvatar() {
  return new Promise((resolve) => {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'image/*';
    inp.onchange = () => {
      const f = inp.files?.[0];
      if (!f) return resolve(null);
      const url = URL.createObjectURL(f);
      const img = new Image();
      img.onload = () => cropAvatar(img).then((r) => { URL.revokeObjectURL(url); resolve(r); });
      img.onerror = () => { URL.revokeObjectURL(url); toast('Das Bild konnte nicht geladen werden.'); resolve(null); };
      img.src = url;
    };
    inp.click();
  });
}
function cropAvatar(img) {
  return new Promise((resolve) => {
    const V = 260; // Vorschaugröße
    const base = V / Math.min(img.width, img.height);
    let zoom = 1, x = 0, y = 0; // Verschiebung in Vorschau-Pixeln
    const ov = document.createElement('div');
    ov.className = 'app-dialog-bg';
    ov.innerHTML = `<div class="app-dialog crop-dlg" role="dialog" aria-modal="true"><h2>Profilbild zuschneiden</h2>
      <div class="crop-box" style="width:${V}px;height:${V}px"><img alt="" draggable="false" /><span class="crop-ring"></span></div>
      <input type="range" class="crop-zoom" min="1" max="4" step="0.01" value="1" aria-label="Zoom" />
      <div class="app-dialog-acts"><button type="button" class="ad-btn ghost" data-c="0">Abbrechen</button><button type="button" class="ad-btn primary" data-c="1">Speichern</button></div></div>`;
    const box = ov.querySelector('.crop-box'), im = ov.querySelector('img'), zr = ov.querySelector('.crop-zoom');
    im.src = img.src;
    const clamp = () => {
      const w = img.width * base * zoom, h = img.height * base * zoom;
      x = Math.min((w - V) / 2, Math.max(-(w - V) / 2, x));
      y = Math.min((h - V) / 2, Math.max(-(h - V) / 2, y));
      im.style.width = `${w}px`; im.style.height = `${h}px`;
      im.style.transform = `translate(${-w / 2 + V / 2 + x}px, ${-h / 2 + V / 2 + y}px)`;
    };
    clamp();
    let drag = null;
    box.addEventListener('pointerdown', (e) => { drag = { px: e.clientX, py: e.clientY, x, y }; box.setPointerCapture(e.pointerId); });
    box.addEventListener('pointermove', (e) => { if (!drag) return; x = drag.x + e.clientX - drag.px; y = drag.y + e.clientY - drag.py; clamp(); });
    box.addEventListener('pointerup', () => { drag = null; });
    box.addEventListener('wheel', (e) => { e.preventDefault(); zoom = Math.min(4, Math.max(1, zoom * (e.deltaY < 0 ? 1.08 : 0.93))); zr.value = zoom; clamp(); }, { passive: false });
    zr.oninput = () => { zoom = +zr.value; clamp(); };
    const done = (ok) => {
      let out = null;
      if (ok) {
        const S = 128, c = document.createElement('canvas');
        c.width = c.height = S;
        const k = base * zoom; // Vorschau-Pixel pro Bild-Pixel
        const w = img.width * k, h = img.height * k;
        const sx = (w / 2 - V / 2 - x) / k, sy = (h / 2 - V / 2 - y) / k, ss = V / k;
        c.getContext('2d').drawImage(img, sx, sy, ss, ss, 0, 0, S, S);
        out = c.toDataURL('image/jpeg', 0.82);
      }
      ov.classList.add('out'); setTimeout(() => ov.remove(), 160);
      resolve(out);
    };
    ov.addEventListener('click', (e) => { const b = e.target.closest('[data-c]'); if (b) done(b.dataset.c === '1'); });
    document.body.appendChild(ov);
  });
}

// ---------- Wappen im Hintergrund vorladen ----------
// Beim Öffnen der App: Wappen-Liste vom Server holen, lokal merken (für den Offline-Modus) und jedes Bild,
// das noch nicht im Gerätespeicher liegt, einmal laden. Läuft gedrosselt in Leerlaufzeiten, blockiert nie die Oberfläche.
const CREST_INDEX_KEY = 'votum-crest-index';
function crestIndexLocal() { try { return JSON.parse(localStorage.getItem(CREST_INDEX_KEY) || '{}') || {}; } catch { return {}; } }
async function prefetchCrests() {
  if (!navigator.onLine || window.__crestsPrefetched) return;
  window.__crestsPrefetched = true;
  try {
    const d = await (await fetch('/api/crests', { cache: 'no-store' })).json();
    const idx = d?.crests || {};
    try { localStorage.setItem(CREST_INDEX_KEY, JSON.stringify(idx)); } catch { /* voll – egal */ }
    window.dispatchEvent(new CustomEvent('crests:index', { detail: idx }));
    const urls = [...new Set(Object.values(idx))].map((k) => `/crest/${k}`);
    if (!urls.length || !('caches' in window)) return;
    const cache = await caches.open('votum-crests');
    const missing = [];
    for (const u of urls) if (!(await cache.match(u))) missing.push(u);
    const idle = (fn) => (window.requestIdleCallback ? requestIdleCallback(fn, { timeout: 3000 }) : setTimeout(fn, 200));
    let i = 0;
    const step = () => idle(async () => {
      const part = missing.slice(i, i + 6); i += 6;
      if (!part.length) return;
      await Promise.all(part.map(async (u) => {
        try { const r = await fetch(u); if (r.ok && /^image\//.test(r.headers.get('content-type') || '')) await cache.put(u, r.clone()); } catch { /* nächstes Mal */ }
      }));
      if (navigator.onLine) step();
    });
    step();
    window.__crestsMissing = missing.length;
  } catch { window.__crestsPrefetched = false; }
}
if (typeof window !== 'undefined') {
  const go = () => setTimeout(prefetchCrests, 1500);
  if (document.readyState === 'complete') go(); else window.addEventListener('load', go, { once: true });
  window.addEventListener('online', () => setTimeout(prefetchCrests, 1000));
}

// ---------- Beitreten-Dialog (Code) ----------
// Steht immer mittig im sichtbaren Bereich – auch wenn die Handy-Tastatur offen ist (visualViewport):
// Code und Knopf bleiben über der Tastatur, nichts verschiebt sich seitlich (iOS zoomt nicht, da Schrift ≥ 16 px).
// check(code) → Promise<{ ok } | { error }> prüft vorab beim Server; doppeltes Absenden ist gesperrt.
function joinSheet({ title = 'Beitreten', text = 'Code vom anderen Bildschirm eingeben.', lengths = [4, 5], value = '', check, onOk, extra = '' } = {}) {
  document.querySelector('.join-sheet')?.remove();
  const el = document.createElement('div');
  el.className = 'join-sheet';
  const max = Math.max(...lengths);
  el.innerHTML = `<div class="js-card" role="dialog" aria-modal="true" aria-labelledby="jsTitle">
    <button type="button" class="js-x" aria-label="Schließen">×</button>
    <h2 id="jsTitle">${esc(title)}</h2><p class="js-text">${esc(text)}</p>
    <form class="js-form" autocomplete="off" novalidate>
      <input class="js-code" inputmode="text" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go" maxlength="${max}" placeholder="${'•'.repeat(max)}" aria-label="Code" value="${esc(value)}" />
      <p class="js-err" role="alert" aria-live="assertive"></p>
      <button type="submit" class="big js-go">Beitreten</button>
    </form>${extra}</div>`;
  document.body.appendChild(el);
  document.documentElement.classList.add('js-open');
  const inp = el.querySelector('.js-code'), err = el.querySelector('.js-err'), go = el.querySelector('.js-go');
  const vv = window.visualViewport;
  const fit = () => {
    el.style.top = `${vv ? vv.offsetTop : 0}px`;
    el.style.height = `${vv ? vv.height : window.innerHeight}px`;
    el.classList.toggle('kb', !!vv && vv.height < window.innerHeight * 0.8);
  };
  fit();
  vv?.addEventListener('resize', fit); vv?.addEventListener('scroll', fit);
  let busy = false;
  const close = () => {
    vv?.removeEventListener('resize', fit); vv?.removeEventListener('scroll', fit);
    document.documentElement.classList.remove('js-open');
    el.classList.add('out'); setTimeout(() => el.remove(), 180);
  };
  const setBusy = (on) => { busy = on; go.disabled = on; inp.readOnly = on; go.textContent = on ? 'Prüfe Code …' : 'Beitreten'; };
  inp.addEventListener('input', () => { const c = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, max); if (c !== inp.value) inp.value = c; err.textContent = ''; el.classList.remove('bad'); });
  el.querySelector('.js-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (busy) return;
    const c = inp.value.toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (!lengths.includes(c.length)) {
      err.textContent = lengths.length > 1 ? `Der Code hat ${lengths.join(' oder ')} Zeichen (4 = Spiel, 5 = Party).` : `Der Code hat ${lengths[0]} Zeichen.`;
      el.classList.add('bad'); inp.focus(); return;
    }
    setBusy(true);
    let res;
    try {
      res = check ? await Promise.race([check(c), new Promise((r) => setTimeout(() => r({ error: 'Keine Antwort vom Server – bitte prüfe die Verbindung und tippe nochmal.' }), 8000))]) : { ok: true };
    } catch { res = { error: 'Das hat nicht geklappt – bitte nochmal versuchen.' }; }
    if (res?.error) { setBusy(false); err.textContent = res.error; el.classList.add('bad'); inp.focus(); inp.select(); return; }
    go.textContent = 'Verbinde …';
    onOk?.(c, res, close);
  });
  el.querySelector('.js-x').onclick = close;
  el.addEventListener('click', (e) => { if (e.target === el) close(); });
  setTimeout(() => inp.focus(), 60);
  return { el, close, input: inp };
}
