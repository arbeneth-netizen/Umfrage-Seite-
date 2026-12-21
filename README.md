# Votum – „Wer würde am ehesten …?“

Live-Abstimmungsspiel für die Gruppe: Du richtest Überschrift, Namen und Fragen ein,
startest die Lobby, alle scannen den QR-Code und stimmen anonym am Handy ab.
Nach jeder Frage gibt es ein Kreisdiagramm und eine Liste, wer wie viele Stimmen bekommen hat.

## Spielmodi

| Modus | So geht's |
|---|---|
| 🎤 **Abstimmung · Klassisch** | Eine von drei Varianten der Abstimmung (Klassisch, Fragen-Mix, Wer hat’s gesagt?) – umschaltbar oben in der Einrichtung. Du wählst vorher die Fragen. Alle stimmen anonym ab, wer am ehesten … – danach Kreisdiagramm. |
| ✍️ **Abstimmung · Fragen-Mix** | Jeder tippt in der Lobby anonym eigene Fragen ein. Du nimmst davon so viele ins Spiel, wie du willst – plus Vorschläge und Archiv. |
| 🧠 **Wer fliegt?** | Quiz mit Moderator (das Host-Gerät spielt nicht mit). Jeder hat Leben (1–5). Pro Runde stellt der Moderator reihum (Reihenfolge in der Lobby einstellbar) Fragen – auf Zeit (frei einstellbar, Timer mit Start/Pause/+30 s) oder mit fester Anzahl pro Spieler. Er sieht immer Frage, Lösung, Schwierigkeit und an wen sie geht, und tippt Richtig/Falsch. Falsche Antworten stehen beim jeweiligen Spieler. Wer alles richtig hatte, ist vor dem Voting geschützt (manuell umschaltbar). Danach stimmen alle ab; wer die meisten Stimmen hat, verliert ein Leben (Gleichstand: Moderator entscheidet). Die letzten zwei spielen ein Finale mit 10 Fragen am Handy; der Moderator sieht Antwort links, Lösung in der Mitte, Antwort rechts und vergibt die Punkte. Über 2.800 Fragen in 5 Stufen (leicht, mittel, schwer, unmöglich, Fangfrage) plus eigene Fragen, dazu 136 eigene Finalfragen (Geschichte, Jahreszahlen, Allgemeinwissen). Das Host-Gerät merkt sich gestellte Fragen und bevorzugt neue – auch über mehrere Spiele. „Nochmal spielen“ startet am Ende sofort ein neues Spiel mit denselben Spielern. |
| ⚽ **Wer ist der Spieler?** | Moderator sieht den Werdegang eines Fußballers (über 440 Spieler, ab dem ersten Herrenjahr, Leihen und Rückkehrer getrennt) und schaltet Vereine in beliebiger Reihenfolge frei – bei den Spielern erscheinen sie chronologisch, ohne Gesamtzahl. Spieler haben einen großen Buzzer: nach dem Buzzern gesperrt, bis alle einmal gebuzzert haben (oder automatisch nach 5–20 s, oder manuell freigeben). Richtig = (versteckte Vereine + 1) Punkte. Nach dem Auflösen Bonus (Position, Land, Ablösen) per +/–. Ende jederzeit. |
| 🏆 **Quiz-Duell** | Jeopardy-Board mit 5 Kategorien × 5 Werten (100–500, je Zeile eine Schwierigkeitsstufe: Leicht → Profi). Teams (2–6, beliebig groß, Spieler wählen ihr Team in der Lobby; der Moderator benennt um und verschiebt) oder jeder für sich. Das Team am Zug wählt am Handy ein Feld, der Moderator öffnet die Frage, sieht Lösung und Erklärung (nie auf den Handys vor der Wertung) und tippt RICHTIG/FALSCH. Nach einem Fehler: Feld schließen, offen lassen oder per Buzzer klauen – nach „Falsch“ ist der Buzzer sofort für die anderen Teams frei (nie während der normalen Antwort), das erste gültige Buzzern (serverseitig) darf antworten; drückt niemand, tippt der Moderator „Keine Antwort“. Kurze Einblendungen („Team Blau: Falsch!“, „Geklaut!“, „Richtig!“, „Keine Antwort“) verschwinden nach gut einer Sekunde, dauerhaft steht nur eine Statuszeile („Team Rot ist am Zug“). Dezente Soundeffekte (Feld gewählt, Buzzer, Richtig, Falsch, Keine Antwort) werden im Browser erzeugt; **TV-Ansicht** (`/tv.html?r=CODE`, Knopf „TV-Ansicht“ beim Moderator): Spielbrett, Fragen, Teams, Punkte und Einblendungen groß für Fernseher/Beamer – die Lösung bekommt dieser Bildschirm vom Server erst bei der Auflösung; der Moderator kann über „Mitspielen“ selbst in einem Team spielen (seine Lösung ist dann verdeckt); optional dürfen nach einem Fehler beim Klauen die übrigen Teams erneut buzzern. Minuspunkte getrennt für normale Fehler und Fehler beim Klauen (½ Wert, voller Wert, 50/100/200 oder eigener Wert). Antworten im Team oder einzeln (reihum oder vom Moderator bestimmt). 1–6 Runden mit je neuem Board und eigenen Punktwerten (Vorlagen), Kategorien zufällig oder selbst gewählt. 33 Kategorien mit rund 780 Fragen: Länderumrisse, Flaggen (68 Länder, lokale Bilder), Hauptstädte, Fußball (mit Karrierestationen), Superhelden (Bilder), „Wer ist das?“ (verpixelt, schärfer per Knopf), Schätzfragen (mit Toleranz), Rätsel & Logik, Kuriose Fakten, Politik, Internet, Weltraum, Olympia, „Wer bin ich?“, „Was verbindet sie?“ u. v. m. Keine Frage und keine Lösung kommt in einem Spiel doppelt vor, auch nicht über mehrere Runden. Eigene Kategorien per Text, auch mit Bild-, Video- (YouTube) und Audio-Links. Rückgängig, Zug überspringen, Punkte korrigieren, Siegerbildschirm, Gleichstand mit Stechfrage, Revanche. |
| 💣 **Bomb It** | Eine Bombe wandert im Uhrzeigersinn um den Tisch: Wer sie hat, nennt eine passende Antwort und tippt WEITER. Der Zünder ist geheim, zufällig (ca. 15 s – 3 min), läuft serverseitig die ganze Runde durch und wird beim Weitergeben nie neu gestartet. Wer beim Knall die Bombe hält, verliert. Zwei Varianten: **Ein Handy** (Namen vorher eintragen, Gerät wird weitergereicht, riesiger WEITER-Knopf, keine Lobby) oder **Jeder sein Handy** (QR-Beitritt, Sitzordnung in der Lobby, nur der Halter sieht WEITER). Runder Tisch mit Sitzplätzen, Pixel-Bombe mit Funken, Rauch und Glut, die gegen Ende sichtbar nervöser wird; Pfeil und Mini-Bombe wandern zum Halter; Explosion mit Blitz, Splittern, Bildschirmwackeln und „BOOM! X hat die Bombe!“. Moderator: „Falsche Antwort“ holt die Bombe zurück (+3 s heimlich), neue Aufgabe, für jemanden weitergeben. Aufgaben: Buchstaben, Endungen, Buchstaben-Kette (letzter Buchstabe = nächster Anfang, Umlaute zählen als Grundbuchstabe, keine Doppelten), über 20 Themen (Fußball, Film, Musik, Gaming, Essen, Tiere, Marken, …) mit Vorlagen und Themenfilter; eigene Aufgaben zusätzlich. Optional Ausscheiden bis zum Letzten, sonst 3/5/10/∞ Runden. Synthetische Sounds (Zischen, Übergabe, Knistern, Explosion). Themen pro Runde frei festlegbar („Runde 1: Automarken“), leere Runden werden zufällig gefüllt. |
| 🎭 **Impostor** | Jeder wählt seinen Namen. Alle bekommen dasselbe Wort, nur die Impostor nicht (1–3 einstellbar, optional mit Tipp wie „Länder · Asien“). Wort ansehen, verdecken, reihum Begriffe sagen. Dann stimmt jeder ab, wer rausfliegt – die Rolle wird gezeigt. Kennt ein Impostor das Wort, ruft er es rein: der Host markiert richtig (Impostor gewinnen) oder falsch (er fliegt). 15 Wort-Decks mit über 2.000 Wörtern, eigene Decks und Wörter im Spiel bearbeitbar. Punktestand über mehrere Runden. |
| 🕵️ **Abstimmung · Wer hat's gesagt?** | Jeder wählt beim Beitreten seinen Namen und bekommt eine eigene Meinungsfrage (über 220 Vorschläge, auch heikle Themen und Fragen, bei denen man konkret werden muss – Spieler können auch eigene einreichen). Vor dem Schreiben gibt es einen kurzen Hinweis: ehrlich sein, konkret werden, übertreiben erlaubt. Der Host sieht, wer welche Frage hat und schon beantwortet hat (nie den Text). Nach dem Schreiben werden 1–4 Aussagen (vorher einstellbar) zufällig gezogen: Frage oben, Aussage als Zitat darunter. Die Gruppe diskutiert, tippt anonym, wer es war – dann wird der Autor aufgelöst. Beliebig viele Runden. |

## Party, Offline, TV

**🎉 Party:** „Party erstellen“ auf der Startseite – Link teilen, QR scannen lassen oder den 5-stelligen Code nennen.
Mitspieler treten einmal bei (gespeicherter Name ist vorausgefüllt, ein Tipp genügt). Die Party bleibt über mehrere Spiele bestehen:
startet der Moderator ein Spiel aus der Party, springen alle Handys automatisch hinein (Name wird automatisch eingetragen);
nach dem Spiel holt „Zurück zur Party“ alle wieder in die Party-Lobby. Einzelspiele ohne Party gehen weiterhin direkt.

**📴 Offline auf einem Gerät:** Nach der Spielauswahl fragt die App „Online mit mehreren Geräten“ oder „Offline auf einem Gerät“.
Offline läuft alles ohne Server im Browser (`/offline.html`): Abstimmung (3 Varianten), Impostor, Wer fliegt?, Wer ist der Spieler?,
Quiz-Duell und Bomb It. Geheimes (Rolle, Wort, Antwort, Stimme) sieht nur, wer gerade seine Namenskarte öffnet; geöffnete Karten sind
durchgestrichen, erneutes Ansehen nur nach Bestätigung. Spielstand liegt im Gerät – Neuladen setzt fort. Der Service Worker legt App,
Fragen, Logos und Offline-Inhalte beim ersten Besuch ab; ohne Netz landet die Startseite automatisch bei den Offline-Spielen.

**📺 TV-Ansicht (Quiz-Duell):** eigener Link ohne Steuerung, nur öffentlicher Spielstand – nie die Lösung vor der Auflösung (serverseitig).

**🔊 Sounds:** fester Teil der App (kein Aus-Schalter), leise, im Browser erzeugt; auf iPhone/Android nach der ersten Berührung freigeschaltet.

**⚙️ Einstellungen:** Profil (Name, Farbe – wird überall vorausgefüllt), Darstellung (Hell/Dunkel/Auto, Schriftgröße, Animationen),
Bedienung (Erfahrenen-Modus blendet Erklärungen aus, Schulmodus: ruhig, gut lesbar, nur altersgerechte Kategorien). Spielspezifische
Schalter (Host spielt mit, Fragen einreichen, automatisch aufdecken/ziehen) stehen in der jeweiligen Spiel-Einrichtung.

## So läuft ein Spiel

1. Startseite öffnen (`/`), Modus wählen.
2. **Überschrift** und **Namen** eintragen (jeder Name bekommt eine eigene Farbe).
3. **Fragen** auswählen: Vorschläge in Kategorien (über 220 Abstimmungsfragen, über 220 Meinungsfragen),
   Suche, eigene Fragen, Archiv. Alles bleibt im Browser gespeichert.
4. **Lobby starten** → QR-Code erscheint (antippen = groß anzeigen). Mitspieler scannen ihn
   oder öffnen `/play.html` und geben den Code ein.
5. Spielen – am Ende gibt es eine Übersicht über alle Ergebnisse.

**📚 Archiv:** Jede eingetippte Frage (von dir oder den Spielern) wird automatisch gespeichert,
sortiert nach Session. Über „Archiv“ wählst du eine Session und übernimmst einzelne oder alle Fragen.
Das Archiv liegt im Browser des Host-Geräts – nutze also immer dasselbe Gerät als Host.

**Anonymität:** Der Server merkt sich nur eine zufällige Geräte-ID, damit jeder pro Frage einmal abstimmt.
An die Geräte gehen ausschließlich Summen – niemand sieht, wer wen gewählt hat.
Bei „Wer hat's gesagt?“ wird nur der Autor einer *gezogenen* Aussage aufgelöst; alle anderen Aussagen bleiben geheim.

**Host spielt mit:** Oben auf „Mitspielen“ tippen (oder in der Einrichtung einschalten) – das Host-Gerät bekommt zusätzlich eine eigene Spieler-Ansicht (auf großen Bildschirmen daneben, auf dem Handy über Tabs).

**Navigation:** unten Spielen · Party · Beitreten · Einstellungen; im Menü (☰) zusätzlich laufendes Spiel, Offline spielen, Archiv, Wort-Decks, Hilfe.

**Als App installieren:** Seite auf dem Handy öffnen → Teilen → „Zum Home-Bildschirm“ (iPhone)
bzw. Menü → „App installieren“ (Android).

## Lokal starten

```bash
npm install
npm start
# → http://localhost:3000
```

Damit Handys den QR-Code nutzen können, müssen sie den Server erreichen. Im selben WLAN:
Öffne die Host-Seite über die IP deines Rechners (z. B. `http://192.168.0.23:3000`), nicht über `localhost`.

## Online stellen (kostenlos, z. B. Render)

1. Auf [render.com](https://render.com) anmelden → **New → Blueprint** → dieses Repository wählen
   (die Datei `render.yaml` ist schon vorhanden).
2. Nach dem Deploy die angezeigte Adresse öffnen – fertig.

Hinweis: Spiele werden nur im Arbeitsspeicher gehalten. Startet der Server neu, ist ein laufendes Spiel weg
(deine eingetragenen Namen und Fragen bleiben im Browser gespeichert).
