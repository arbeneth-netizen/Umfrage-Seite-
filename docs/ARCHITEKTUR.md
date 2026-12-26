# Multiplayer-Architektur – Bestandsaufnahme, Plan, Umsetzung, Tests

## 1. Bestandsaufnahme (wie es funktioniert)

| Frage | Antwort |
|---|---|
| **Spielräume** | Node.js + Express + Socket.io. Alle Räume liegen im Arbeitsspeicher (`rooms`-Map). Der Host erstellt mit `host:create` einen Raum mit 4-stelligem Code und erhält ein geheimes **Host-Token**. Räume werden nach 12 h Inaktivität gelöscht. |
| **Teilnehmer-Identität** | Jedes Handy bekommt beim ersten Besuch eine zufällige **Geräte-ID** (`localStorage: umfrage-pid`). Name, Rolle, Stimmen und Punkte hängen an dieser ID, nicht an der Verbindung. Darum gehen beim Neuladen oder bei einem neuen Socket keine Daten verloren. |
| **Spielstand** | Nur der Server hat den Spielstand. Er ist die einzige Wahrheit („server-authoritative“). Clients senden nur Absichten (`player:vote`, `host:next` …). |
| **Kommunikation** | Drei Kanäle: `state` (öffentlich, an alle im Raum), `hostinfo` (nur Moderator: Lösungen, Zuordnungen), `private` (pro Gerät: eigene Rolle, eigenes Wort, eigene Stimme). |
| **Abstimmungen** | `player:vote` mit `key` (Nummer der aktuellen Abstimmung) und Option. Gespeichert als `Map(Geräte-ID → Option)`. Erneutes Abstimmen überschreibt die Stimme, statt sie doppelt zu zählen. Eine Stimme mit altem `key` wird abgelehnt. |
| **Verbindungsabbrüche** | Offene Verbindungen werden pro Gerät gezählt. Nach dem Abbruch gilt ein Spieler noch **10 s** als da (Handy kurz gesperrt). Danach erscheint er beim Moderator als „getrennt“ und zählt bei „x/y abgestimmt“ nicht mehr mit. Das Spiel wartet nie auf getrennte Spieler. |
| **Phasen-Synchronisation** | Nur der Moderator schaltet Phasen weiter. `host:next` hat einen `from`-Schutz: Ein Doppelklick schaltet nicht zwei Phasen weiter. |
| **Gleichzeitige Aktionen** | Node verarbeitet Ereignisse nacheinander (Single-Thread), deshalb gibt es keine Race Conditions im Speicher. Map-Schlüssel pro Gerät verhindern doppelte Stimmen. Beim Buzzer zählt die Reihenfolge des Eingangs. |

## 2. Gefundene Ursachen für Verzögerungen und Fehler

1. **Update-Sturm.** Jede einzelne Aktion schickte den kompletten Zustand an alle, zusätzlich ein Einzelpaket an jeden Spieler. Bei 40 Spielern waren das pro Frage rund 40 × 41 ≈ **1.600 Pakete**. Schwache Handys und WLANs bekamen Rückstau, deshalb kam die Anzeige verzögert an.
2. **Verlorene Stimmen im Funkloch.** Wer während eines Abbruchs abstimmte, dessen Stimme puffert Socket.io und sendet sie nach dem Wiederverbinden. Sie kam aber an, *bevor* das Handy sich wieder im Raum angemeldet hatte, und wurde mit „Nicht im Spiel“ abgelehnt.
3. **Veraltete Pakete.** Nach dem Wiederverbinden konnten ältere Zustände nach neueren ankommen. Dann zeigte ein Gerät kurz einen falschen Stand.
4. **Langsame Erkennung toter Verbindungen.** Mit den Standardwerten von Socket.io (Ping 25 s, Timeout 20 s) dauerte es bis zu 45 s, bis ein weggebrochenes Handy als getrennt galt.
5. **Keine Rückmeldung bei Paketverlust.** Kam die Bestätigung einer Stimme nicht an, passierte für den Nutzer einfach nichts.

## 3. Verbesserungsplan → Umsetzung

| Problem | Lösung (umgesetzt) |
|---|---|
| Update-Sturm | **Gebündelte Updates.** Änderungen werden pro Raum gesammelt und höchstens alle 40 ms verschickt. Es wird nur gesendet, was sich wirklich geändert hat (Vergleich mit dem zuletzt gesendeten Stand). Private Pakete gehen nur an Geräte, deren Daten sich geändert haben. |
| Verlorene Stimmen | **Anmeldung schon beim Verbindungsaufbau.** Das Handy schickt Code und Geräte-ID im Handshake (`auth`) mit, und der Server ordnet es sofort wieder zu. Gepufferte Aktionen landen so im richtigen Raum. Gilt auch für den Moderator (Host-Token). |
| Veraltete Pakete | **Versionsnummer (`rev`).** Jeder Zustand bekommt eine fortlaufende Nummer. Geräte ignorieren Pakete mit kleinerer Nummer, deshalb zeigen alle Geräte denselben Stand. |
| Langsame Erkennung | `pingInterval: 10 s`, `pingTimeout: 8 s`. Weggebrochene Verbindungen werden nach etwa 18 s erkannt. |
| Keine Rückmeldung | **Zuverlässiges Senden.** Stimmen werden mit 5 s Zeitlimit gesendet und bei Ausbleiben der Antwort einmal wiederholt (das ist gefahrlos, weil Abstimmen idempotent ist). Sonst erscheint der Hinweis „Keine Verbindung – bitte nochmal tippen“. |

Unverändert gut und beibehalten:
- Identität über die Geräte-ID; „Spieler übernehmen“ bei Gerätewechsel.
- Schonfrist von 10 s.
- Moderator-Kontrolle über alle Phasen; Schutz vor Doppelklicks.
- Ablehnung verspäteter Aktionen.

## 4. Belastungstest

`npm test` startet einen eigenen Server und simuliert **40 Handys** (`test/stress.js`, Anzahl über `PLAYERS=…` änderbar):
- Alle 40 treten **gleichzeitig** bei.
- 4 Abstimmungsrunden. Pro Runde gibt es zufällig verteilt:
  - Doppelklicks,
  - geänderte Stimmen,
  - **Verbindungsabbruch während des Abstimmens**,
  - **Seite neu laden** (neuer Socket, gleiche Geräte-ID),
  - normales Abstimmen,
  - alles gleichzeitig.
- Verspätete Stimme aus der Vorrunde → muss abgelehnt werden.
- Moderator lädt neu → Spiel läuft weiter.
- Die Hälfte der Spieler verliert die Verbindung endgültig → Runde darf nicht blockieren.
- Impostor: 12 Namen gleichzeitig, doppelter Name, Rolle und Name nach Wiederverbinden.

**Geprüft wird:**
- Stimmenzahl = erwartete Stimmen (keine verloren, keine doppelt).
- Ergebnis exakt korrekt.
- **Alle 40 Geräte haben dieselbe Versionsnummer und dasselbe Ergebnis wie der Moderator.**

Ergebnis: alle Prüfungen bestanden.

## 5. Bekannte Grenze

Räume liegen im Arbeitsspeicher. Startet der Server neu (z. B. bei einem Deploy auf Render oder wenn ein kostenloser Render-Dienst einschläft), sind laufende Runden weg. Für den Spielabend heißt das: **nicht während einer laufenden Runde deployen.** Eine dauerhafte Speicherung (z. B. Redis) wäre der nächste Schritt, falls nötig.

## 6. Automatischer Modus („Wer ist der Spieler?“)

**Zeitbasis nur auf dem Server.** Der Server hält `tick = { running, endsAt, remaining, total }` und einen
einzigen `setTimeout` für die nächste Mannschaft. Jeder Zustand enthält `now` (Server-Zeit); die Geräte berechnen
daraus nur die Anzeige (`offset = now − Date.now()`), schalten aber selbst nie etwas weiter.

**Buzzer mit genau einem Gewinner.** Node verarbeitet Socket-Ereignisse nacheinander. Der erste `player:buzz`,
der ankommt, setzt `queueBuzz` und pausiert den Timer (`remaining` wird eingefroren); jeder weitere Buzz bekommt
„X war schneller.“ Nur der Gewinner darf `player:crAnswer` senden.

**Antwort.** Geprüft wird auf dem Server (`isCorrect`): Groß/Klein, Akzente, ß/ss und Bindestriche sind egal,
der Nachname reicht, kleine Tippfehler werden toleriert (1 bei 5–7 Zeichen, 2 ab 8). Richtig → Punkte und Auflösung,
nach 10 s automatisch der nächste Fußballer. Falsch → Meldung für alle, der Spieler ist bis zur nächsten Mannschaft
gesperrt und der Timer läuft mit der Restzeit weiter. Keine Antwort in 20 s zählt als falsch.

**Doppelklicks.** „Nächste Mannschaft“ schickt mit, wie viele Mannschaften das Gerät gesehen hat (`seen`),
„Weiter“ die Runde (`round`). Kommen mehrere Klicks gleichzeitig an, wirkt nur der erste.

**Wiederverbinden.** Der Zustand hängt an der Geräte-ID, nicht an der Verbindung: wer beim Antworten neu lädt,
behält das Antwortrecht, der Timer bleibt pausiert. Alle Timer-Callbacks prüfen, ob die Runde noch dieselbe ist,
damit nach Auflösung, Rundenwechsel oder Spielende nichts nachläuft.

**Test:** `node test/auto.js` (läuft auch bei `npm test` mit) – bis zu 30 gleichzeitige Buzzer, Pause/Restzeit,
Überspringen, falsche/richtige Antwort, Neuladen beim Antworten, Auto-Weiter, Impostor mit 2 Spielern.

## 7. Quiz-Duell

**Dateien.** `duel-mode.js` (Spiellogik, Socket-Ereignisse), `duel-bank.js` (Kategorien und Fragen als Textzeilen
`Stufe | Frage | Antwort | Erklärung`, Medien per Präfix `[img:…]`, `[pix:…]`, `[est:Wert:Toleranz:Einheit]`,
`[career:Name]`, `[video:URL]`, `[audio:URL]`), `duel-outlines.js` (vorberechnete Länderumrisse als SVG-Pfade),
`duel-images.js` (Bilder von Wikipedia, serverseitig geholt und unter `/qimg/:key` ausgeliefert).
Neue Kategorie = neuer Eintrag in `CATS` in `duel-bank.js` oder `duel-bank-more.js`, sonst nichts. Flaggen kommen aus
`duel-flags.js` (Ländercode, Name, Stufe) mit SVGs in `public/flags/` (flag-icons, MIT). Frage-IDs sind ein Hash aus
Kategorie und Zeilentext – neue Zeilen verschieben also keine bestehenden IDs. Beim Board-Bau gilt: zuerst unbenutzte
Frage mit noch nicht vorgekommener Lösung (`answerKey`), dann unbenutzte Frage, erst zur Not Wiederholung.
`test/duel-bank.js` prüft eindeutige IDs, Flaggen-Dateien, alle Stufen und Wiederholungsfreiheit über 4 Runden.

**Punkte nur auf dem Server.** Wertung, Abzug, Klauen, Rundenwechsel und Sieger berechnet ausschließlich der Server.
Lösung, Erklärung und Schätzwert gehen nur an den Moderator-Kanal (`code:host`); im öffentlichen Zustand
erscheinen sie erst, wenn das Feld gewertet und geschlossen ist.

**Genau ein Zug.** Jede Moderator-Aktion schickt die Versionsnummer `seq` mit; ein zweiter Klick mit alter `seq`
wird abgelehnt. Ein Feld wählen darf nur das Team am Zug, und nur solange kein Feld gewählt ist – gleichzeitige
Klicks verschiedener Geräte führen zu genau einem gewählten Feld.

**Klauen per Buzzer.** Nach einer falschen Antwort (mit `afterWrong: 'steal'`) geht die Frage direkt in `steal` – während
`question` gibt es nie einen Buzzer. Der erste `player:duelBuzz` eines berechtigten Teams (nicht das ursprüngliche,
nicht schon versucht) setzt `stealTeam` und schaltet zurück auf `question` – weil Node Ereignisse nacheinander
verarbeitet, gewinnt immer genau ein Team. `host:duelSteal {action:'end'}` („Keine Antwort“) schließt das Feld.
Minuspunkte getrennt: `penWrong` bzw. `penSteal` (`{ on, kind: half|full|fixed, amount }`). Die Stufe `stealReady`
(Freigabe durch den Moderator) wird nicht mehr betreten, bleibt aber für alte Zustände lesbar.

**Ereignisse für Einblendung und Ton.** Der Server setzt bei Feldwahl, Wertung, Buzzer-Gewinn und „Keine Antwort“
`du.fx = { n, kind: pick|right|wrong|steal|none, team }`. Jedes Gerät zeigt ein Ereignis genau einmal (laufende
Nummer `n`; beim Laden wird nichts nachgespielt) als kurze Einblendung (`duFx` in `duel-ui.js`) und spielt den Ton
aus `duel-sound.js` (Web Audio, synthetisch, keine Dateien; entsperrt beim ersten Tippen; pro Gerät abschaltbar).

**Verbindung.** Teams hängen am Namen (Geräte-ID → Name), nicht an der Verbindung. Wer neu lädt, landet wieder
in seinem Team; Nachzügler kommen ins kleinste Team (Einzelmodus: eigenes Team). Abbrüche blockieren nichts.

**Test:** `node test/duel.js` (läuft bei `npm test` mit) – Teams wählen/wechseln, Umbenennen, Zuordnen, Zugreihenfolge,
gleichzeitige Feldwahl, keine Lösung auf Handys, Steal-Buzzer (gleichzeitiges Buzzern, niemand buzzert, erneutes Klauen), alle Minuspunkt-Kombinationen, Doppelwertung, Abzüge, Klauen, Rückgängig, Überspringen,
Nachzügler, Wiederverbinden, mehrere Runden ohne Wiederholung, eigene Kategorien, Gleichstand mit Stechfrage, Revanche.

## 8. Bombenrunde

**Dateien.** `bomb-mode.js` (Spiellogik, Zünder, Socket-Ereignisse), `bomb-tasks.js` (Buchstaben, Endungen, Ketten,
Themen, Vorlagen). Client: `public/bomb-ui.js` (Pixel-Bombe, Tisch, Aufgabe, Explosion – gemeinsam für beide Seiten),
`public/bomb-host.js` (Einrichtung, Lobby-Sitzordnung, Moderator-/Ein-Handy-Ansicht), `public/bomb-play.js`
(Spieler-Handy), `public/bomb-sound.js` (Web Audio, synthetisch), `public/bomb.css`. Katalog für die Einrichtung:
`GET /api/bomb/catalog`.

**Zünder.** `explodeAt` liegt nur im Server-Speicher und wird nie an Clients geschickt. Beim Zünden wird eine zufällige
Dauer gezogen (gewichtet, 15–180 s; `BOMB_FIXED_MS` erzwingt für Tests eine feste Dauer). Weitergeben ändert den
Zeitpunkt nicht. „Falsche Antwort“ setzt `explodeAt += 3000` und plant den Timer neu. Clients bekommen nur eine grobe
Hitzestufe 0–3; die Schwellen werden pro Runde zufällig gewählt, damit man aus der Stufe nicht die Restzeit ablesen kann.

**Eindeutigkeit.** Jede Übergabe trägt die Zugnummer `turn`; der Server nimmt nur `turn === bo.turn` vom aktuellen
Halter an (`player:bombPass`) bzw. vom Moderator (`host:bombPass`). Doppeltipps und verspätete Klicks laufen damit ins
Leere. Node verarbeitet Ereignisse nacheinander: Kommt der Knall vor der Übergabe, ist die Runde schon `boom` und die
Übergabe wird abgelehnt – der bisherige Halter verliert. Kommt die Übergabe zuerst, hält der Nächste die Bombe.

**Verbindung.** Spieler hängen am Namen (Geräte-ID → Name). Neu laden beendet keine Runde; der Halter bekommt seinen
WEITER-Knopf zurück. Bei mehreren Handys werden Spieler ohne Verbindung beim Weitergeben übersprungen (nie der Halter
selbst). Ereignisse (`bo.fx = { n, kind: start|pass|wrong|task|boom }`) spielt jedes Gerät genau einmal ab.

**Socket-Ereignisse.** Host: `host:bombNext {stage}`, `host:bombPass {turn, word}`, `host:bombWrong {turn}`,
`host:bombNewTask`, `host:bombOrder {order}`, `host:bombRestart`, `host:bombEnd`. Spieler: `player:bombPass {turn, word}`.

**Test:** `node test/bomb.js` (läuft bei `npm test` mit) – beide Varianten, Uhrzeigersinn, Doppel-Übergabe, Falsch +3 s,
geheimer Zünder, Knall während einer Übergabe, Ausscheiden, eigene Aufgaben, Kette, Reconnect, Neustart, kein Timer-Leck.

## 9. Party (`party.js`)

- Eigene Map `parties` (5-stelliger Code, Moderator-Token). Mitglieder: Geräte-ID → Name; Verbindungen werden gezählt (online/offline).
- Ereignisse: `party:create|resume|peek|join|leave|kick|rename|back|close`. Gleicher Name wird nur übernommen, wenn das andere Gerät getrennt ist;
  derselbe Beitritt zweimal erzeugt keinen zweiten Eintrag.
- `host:create` mit `party: {code, token}` verknüpft das neue Spiel (`room.party`). Alle Party-Sockets bekommen `party` mit `game` und springen hinein;
  `party:back` schickt `partyBack` an den Spielraum → Handys verlassen das Spiel und zeigen wieder die Party.
- Test: `node test/party.js` (Beitritt, Duplikate, Wiederverbinden, Gerätewechsel, Spiel starten/zurück, Rechte, Beenden).

## 10. TV-Ansicht (`public/tv.html`)

- `tv:join {code}` tritt nur dem öffentlichen Raum bei (kein Spieler, keine Host-/Privatkanäle). Der öffentliche Zustand enthält beim Quiz-Duell
  die Lösung erst nach der Wertung (`answer: solved ? … : null`) – die Sperre liegt also auf dem Server, nicht im CSS.
- `test/duel.js` prüft: TV erhält nie die Lösung vorher, keine `hostinfo`/`private`, zählt nicht als Spieler, kann nicht werten.

## 11. Offline-Modus (`public/offline.html`, `offline.js`, `sw.js`)

- Eigene Ein-Gerät-Spiellogik ohne Server; Zustand in `localStorage` (`votum-offline-v1`), Namen in `votum-offline-names`.
- Hotseat: Namenskarten → „Nur X schaut hin“ → Inhalt → schließen (Karte erledigt, erneutes Öffnen mit Bestätigung).
- Inhalte: Fragen/Decks/Quiz/Werdegänge kommen aus den vorhandenen Datendateien; Bomb-It-Aufgaben und Quiz-Duell-Textfragen liefert
  `/offline-data.js` (aus `bomb-tasks.js` und `duel-bank.js` erzeugt).
- Service Worker: „Netz zuerst, sonst abgelegte Kopie“; Socket.io, `/api/` und QR-Codes werden nie abgelegt. Ohne Socket.io legt die
  Startseite einen Platzhalter für `io` an (kein Umleiten mehr); „Auf einem Gerät“ nutzt dann die Ein-Gerät-Engine.

## 12. Überarbeitung: Lebenszyklus, Lobby, Profilbilder

- **Spiel-Lebenszyklus (Host, `index.html`):** `leaveGame(abort)` ist der einzige Weg aus einem Spiel – optional `host:end`, bei
  Party-Spielen `party:back`, danach Sitzung/Zustand gelöscht. `show()` schließt ein beendetes Spiel automatisch, sobald man die
  Ergebnisse verlässt; `host:resume` öffnet beendete Spiele nach dem Neuladen nicht wieder und springt nur von der Startseite aus ins
  Spiel (vorher landete man aus der Einrichtung heraus wieder im alten Spiel). `openSetup` beendet ein laufendes Spiel, bevor ein
  neues entsteht.
- **TV-Link:** In installierten Apps (`display-mode: standalone`) öffnet `window.open` die Seite im selben Fenster ohne Zurück – daher
  dort standardmäßig eine Vollbild-Ebene (`iframe` + „Zurück zur Steuerung“, `history.pushState` für die Zurück-Geste, `postMessage`
  vom „← Zurück“ der TV-Seite). Im Browser: neuer Tab, bei Pop-up-Sperre automatisch die Ebene.
- **Einheitlicher Start (überholt, siehe Abschnitt 13).**
- **Profilbilder:** `pickAvatar()`/`cropAvatar()` (common.js) erzeugen ein 128-px-JPEG; `party.js` prüft `cleanAvatar` (Data-URL,
  Typ, ≤ 16 000 Zeichen). Spiel-Räume übertragen keine Bilder (Zustand wird oft gesendet) – `avatarFor(name)` nimmt sie aus der Party.

## 13. Ein Ablauf, ein Gerät, Qualitäts-Rebuild

- **Start:** Einrichtung → `#startOffline` „Auf einem Gerät“ → `startLocal()`, `#startLobby` „Mit mehreren Geräten“ → `createGame(false)`.
  `cfg.lastStart` merkt sich den Weg (Schnellstart nutzt ihn). `starting` + `lockStart()` verhindern Doppelstarts; `host:create` hat 8 s Timeout.
- **Kaboom/Quiz-Duell lokal = Server-Raum:** `createGame(true)` sendet `local:true` + `localNames`. Kaboom nutzt die Variante „local“
  (`pass` = Mit/Ohne Weitergeben; ohne Weitergeben endet die Zeit in Stufe `hit`, der Moderator tippt an, wen es erwischt hat →
  `host:bombHit`). Quiz-Duell: `room.local` mit virtuellen Spielern (`local:i`), Teams reihum verteilt; geklaut wird per
  `host:duelBuzzAs {team}`. Ohne Verbindung → Ein-Gerät-Engine.
- **Andere Spiele lokal:** `startLocalEngine(m)` übersetzt `cfg` in die Engine-Optionen und übergibt mit `go:true` – die Engine startet
  sofort, ihre Einrichtung erscheint nur, wenn etwas fehlt. `back` führt zurück zur Einrichtung bzw. Party.
- **Wer ist der Spieler?:** `autoSec` frei 2–60 s (Schnellwahl 5/8/12/20 + eigenes Feld), lokal und online identisch. Lokal zeigt
  `.cr-pitch` die Laufbahn auf einem Rasen mit Wappen (`crestHTML`, hochgeladene Wappen über `/crest/file`, vom Service Worker abgelegt).
- **Pixel-Bombe** (`BO_BOMB_SVG`, 24×24-Raster, `crispEdges`) ist wieder die Referenz – online wie lokal.
- **Einstellungen:** Info-Knöpfe in Schalterzeilen sind `<span role="button">` statt `<button>` – ein Button in einem `<label>` fing jeden
  Tipp ab, die Schalter ließen sich nicht umlegen. Lautstärke Normal/Leise/Aus gilt sofort.
- **Beitreten:** Code wird bereinigt (4 = Spiel, 5 = Party), Lade-Zustand „Prüfe Code …“, 9-s-Timeout mit Meldung, klare Fehler für
  unbekannte Codes, zu kurze und doppelte Namen. Die Tab-Leiste „Beitreten“ öffnet direkt die Code-Eingabe.
- **Startseite:** dunkle Arena-Bühne (`.arena-stage`: Scheinwerfer, Ring, Logo-Orbit), auch auf dem Handy.

## 14. Korrektur-Runde (Karriere, Wappen, Impostor, Quiz-Duell, Kaboom)

- **Icons:** alle Spiel-Icons in `public/logos/*.svg` als Pixel-Art im Stil der Kaboom-Bombe; Quelle/Generator `tools/pixicons.py`.
- **Wer ist der Spieler? auf einem Gerät** (`ENG_CAREER` in `offline.js`): `opt.mod` = mit Moderator (Lösung sichtbar, verdeckbar;
  nicht freigeschaltete Stationen gedimmt; Punkte jederzeit per Antippen eines Namens oder ±, ohne vorher aufzulösen) bzw. ohne
  Moderator (Lösung verborgen bis „Auflösen“, „Erraten!“-Dialog). `opt.rounds` = Spieleranzahl der Partie (1–100); nach der
  letzten Runde Endstand. Online: `careerState.rounds`, `startRound` beendet nach `c.rounds` Runden (`phase: 'end'`).
- **Wappen auf allen Geräten:** `crests.prefetch()` lädt externe Wappen beim Erstellen eines Raums serverseitig (nur http(s),
  keine privaten Hosts, 8 s, Bildtypen, ≤ 400 KB) und liefert sie unter `/crest/<hash>` aus. Der Service Worker legt sie dauerhaft
  im Cache `votum-crests` ab. `crestHTML` rendert immer einen Ersatz-Schild, der bei einem Ladefehler (`img-fail`) erscheint.
- **Einmal konfigurieren:** Kaboom hat nur noch „Auf einem Gerät“ / „Auf mehreren Geräten“ (Weitergeben = Einstellung „Handy
  weitergeben“). Abstimmungsspiele: der Moderator spielt nicht mehr selbst mit (`NO_HOSTPLAY`), Gruppen bleiben.
- **Impostor:** `decks.js` neu – 13 Decks × leicht/mittel/schwer, jedes Wort mit 3 eigenen Hinweisen (`hs`); `decks-hints.js`
  liefert nur noch Ersatz-Hinweise. Schwierigkeit über `cfg.impLevel`, Hinweis-Anzahl 0–3, `votum-imp-recent` vermeidet Wiederholungen.
- **Große Karten:** `.hs-card` im Spielkarten-Format (5:7, Eck-Indizes), 2 Spalten auf dem Handy.
- **Quiz-Duell:** Brett auf dem Handy mit Kategorien als Zeilen (`--mgc/--mgr`), breit als Spalten (`--gc/--gr`); großes
  Richtig/Falsch-Feedback `duBigFx`. Fragen überarbeitet (unklare/zu schwere ersetzt, Stufen angepasst, Doppelungen entfernt,
  13 kaum lösbare Umrisse gestrichen).
- **Kaboom-Aufgaben:** über 500 Themenaufgaben in 22 Themen (neu: „Freundeskreis & Lustiges“, viele Fußball-Aufgaben),
  23 Buchstaben-Themen, Schnellauswahl „Freunde & Spaß“.

## 15. Ein-Gerät-Modus = gleiches Spiel (Funktionsgleichheit)

Grundsatz: Auf einem Gerät läuft dasselbe Spiel wie mit mehreren Geräten. Nur die Kommunikation zwischen
Geräten wird durch lokale Logik bzw. Moderator-Eingaben ersetzt.

| Spiel | Ein Gerät (online) | Ohne Internet (`offline.js`) | Ersetzt wird |
|---|---|---|---|
| Wer fliegt? | Server-Logik lokal (`local:true`, virtuelle Spieler): Timer, Leben 1–5, Runde auf Zeit/Anzahl, Überspringen, Runde beenden, Leben ±, Zur-Wahl, Finale, Neustart | gleiche Regeln nachgebaut (Timer, ±, Abstimmung, Finale 10 Fragen) | Abstimmung → Moderator tippt Verlierer an (`host:quizLoser`); Finale → mündlich, Moderator vergibt Punkte |
| Quiz-Duell, Kaboom | Server-Logik lokal (wie bisher) | eigene Engine | Buzzer/Weitergabe per Antippen |
| Impostor | – | 1–3 Impostor, mehrere Abstimmungen, Wort raten, Punkte (Crew +1, Impostor +2) | Stimmen → Gruppe stimmt laut ab |
| Spotlight | – | Auto-Auflösen, Frage überspringen | – |
| Wer hat's gesagt? | – | Aussagen pro Runde (nie alle), automatisch ziehen | Einreichen von Fragen (nur mehrere Geräte) |

- „Moderator spielt mit“ (Wer fliegt?) steht gut sichtbar in der Spielerliste; der Moderator wählt seinen Namen.
  Ist er selbst dran, ist die Lösung verdeckt (antippen zum Aufdecken), sonst steht sie immer offen da.
- Kaboom „Handy weitergeben“: AN = das Handy wandert von Hand zu Hand, kein Weiter-Knopf (Server `pass:false`,
  beim Knall „Wen hat's erwischt?“). AUS = Weiter-Knopf. Der Startspieler (`bomb.starter`) steht schon vor dem Zünden fest.
- Geheime Karte (`privateSheet`): Karte folgt dem Finger, wird nie abgeschnitten (Box `overflow: visible`, Begrenzung am
  oberen Rand), Inhalt liegt darunter, aufgedeckt bleibt sie als Streifen oben; runterziehen verdeckt, „Fertig“ schließt.
- Wappen: `common.js → prefetchCrests()` holt beim App-Start die Liste (`/api/crests`), merkt sie in localStorage
  (`votum-crest-index`) und legt fehlende Bilder im Cache `votum-crests` ab (gedrosselt, Leerlauf). Offline nutzt
  „Wer ist der Spieler?“ diese Liste.
- Profilbild: Ursache des Fehlers war `button { min-height: 44px }` (Chip wurde 40×44) plus nicht greifende
  Bildhöhe im Grid. Jetzt feste quadratische Größe, Bild absolut mit `object-fit: cover`.
- Beitreten: `joinSheet()` folgt `visualViewport` (Code + Knopf über der Tastatur, Schrift ≥ 16 px gegen iOS-Zoom),
  prüft den Code vorab (`room:peek` / `party:peek`), sperrt Doppelversuche, Zeitlimit mit klarer Meldung.
- Party: „Party“ öffnet erst das Party-Menü (erstellen mit Namen / beitreten per Code, Link oder QR).
- Impostor-Hinweise: `test/hints.js` prüft alle Einträge (gleich, enthalten, Wortstamm, Abkürzung) und läuft in `npm test`.
- Einstellungen: selten genutzte Optionen liegen eingeklappt unter „Weitere Einstellungen“ – keine fällt weg.

## 16. Nachbesserung: Karriere-Ereignisse, Auto-Wiedergabe, Wer fliegt?, Karte

- **Karriere-Timeline (`careers.js → splitLoans`)**: drei Ereignistypen pro Station (`kind`):
  `club` (Vertrag + spielt dort), `signed` (verpflichtet/gekauft und sofort verliehen) und `loan` (Leihe).
  Beginnt eine Leihe im Jahr der Verpflichtung, steht davor „Verein · Verpflichtet“. Leihen, die in den Rohdaten
  vor ihrem Stammverein stehen, werden dahinter einsortiert. Datenkennung `V:` für Vereine, die einen Spieler nur
  verpflichtet und sofort verliehen haben (z. B. Aubameyang/AC Mailand). `test/careers.js` prüft alle Timelines.
- **Automatische Wiedergabe mit Moderator** (`career-mode.js`): `autoPlay` + `autoSec` (2–60 s, freie Eingabe).
  Genau ein Server-Timer (`runTick` löscht immer den alten). Buzzern pausiert, „Falsch“ setzt mit Restzeit fort,
  manuelles Aufdecken/„Nächste Station“ startet die Zeit neu, `seen`-Prüfung verhindert Doppel-Überspringen,
  nach der letzten Station löst nur der Moderator auf. `host:crPlay {on}` = Pause/Weiter/Einschalten.
  Ein Gerät (`offline.js`): eine Uhr pro „Spieler k, Station step“, Pause-Knopf, Dialoge halten an. Test: `test/autoplay.js`.
- **Wer fliegt?**: falsch beantwortete Fragen erscheinen nicht mehr während der Runde, sondern gesammelt
  (`#qzWrongSum` / `ENG_QUIZ.wrongSum`) sobald die Runde vorbei ist und im Voting. Frage und Lösung haben feste
  Mindesthöhen, damit die Knöpfe nicht springen.
- **Geheime Karte v2** (`privateSheet`): nur `transform` (translate + scale + rotateX). Der angefasste Punkt bleibt
  unter dem Finger, die Karte schrumpft stufenlos in die Parkposition, Gummiband an den Enden, Entscheidung nach
  Weg und Schwung (letzte 120 ms), Inhalt im kartengroßen Fach (clip-path), oben verankertes Fenster.

## 17. Quiz-Überarbeitung: Bilder, Schwierigkeit, Fragenpool

**Quiz-Duell – Fragen.** Die Fragen liegen jetzt als Textdateien in `duel-fragen/<kategorie>.txt`
(`Stufe | Frage | Antwort | Erklärung`, Zeilen mit `#` sind Kommentare; Präfixe `[img:]`, `[pix:]`, `[est:]`, `[career:]`).
`duel-bank.js` liest sie ein. 2306 Fragen in 33 Kategorien (vorher 768), alle neu eingestuft (1 = Einfach … 5 = Unmöglich).
Alternative Schreibweisen stehen in Klammern hinter der Antwort (der Moderator wertet).

**Wiederholungsschutz.** Innerhalb eines Spiels: keine Frage und keine Lösung doppelt. Über Spielabende: das Moderator-Gerät
merkt sich gespielte Fragen (`localStorage` `votum-duel-seen`, offline `votum-duel-seen-off`) und schickt sie beim Start mit;
`pickQuestion` nimmt zuerst nie gespielte Fragen, dann ältere.

**Bilder.** `duel-images.js`: mitgelieferte Bilder aus `duel-img/` (falls vorhanden, erzeugt mit `node tools/bundle-duel-images.js`),
sonst Wikipedia-API mit Wiederholung bei 429/5xx und REST-Ausweichweg. Alle Bilder eines Boards werden beim Aufbau vorgeladen
(Server) und die Bild-URLs an die Geräte geschickt (`preload`, Browser lädt vor). Im Browser zweiter Ladeversuch bei Fehler.
Defektes Bild → `healImages` ersetzt die Frage durch eine gleichwertige (gleiche Kategorie/Stufe, sonst Nachbarkategorie).
Feste Obergrenze: ist das Bild 6 s nach dem Öffnen nicht da (`DUEL_IMG_DEADLINE_MS`), wird sofort getauscht; der Moderator sieht
„Bild war nicht ladbar – automatisch gleichwertige Ersatzfrage“. Test: `test/duel-images.js`.

**Wer fliegt?** Neue Stufe `sehrschwer` („Sehr schwer“) in `QUIZ_LEVELS`. Alle Fragen der allgemeinen Stufen neu eingestuft,
Jahreszahlen-/Nischenfragen und Dubletten entfernt, ~420 neue Fragen zu Alltag, Logik und Allgemeinwissen.
Verteilung: Leicht 24,5 % · Mittel 41 % · Schwer 23,8 % · Sehr schwer 8,3 % · Unmöglich 2,4 %.
Gespeicherte Auswahl mit „Schwer“/„Unmöglich“ bekommt „Sehr schwer“ einmalig automatisch dazu.

**Qualitätsprüfung.** `test/questions.js` (Teil von `npm test`): Stufen, doppelte und umformulierte Fragen (beide Modi),
Schätzwerte, Karriere-/Bildzeilen, Entwurfsreste, Verteilung bei Wer fliegt? (±3 %). „Antwort im Fragetext?“ sind nur Hinweise
(meist gewollte Entweder-oder-Fragen).
