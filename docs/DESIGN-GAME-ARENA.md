# Design-Experiment „Game Arena“ (Testversion)

## Sicherung des Originals „Premium Clean“
- Git-Branch **`design/original-premium-clean`** (Stand vor dem Experiment, Commit 6e13057)
- Dateikopie im Projekt: **`design-archive/original-premium-clean/`** (Stylesheet, Seiten, common.js, Icons, Spiele-Logos, Doku, Anleitung)
- Das Original-Stylesheet `public/style.css` ist weiter die Basis und wurde nicht ersetzt.
  Einzige Änderung daran: ein Lesbarkeits-Fix (weiße Schrift auf hellem Grund bei „… antwortet“ im hellen Modus).

## So funktioniert die Testversion
- `public/arena.css` enthält das komplette neue Design. Es greift **nur**, wenn `<html data-skin="arena">` gesetzt ist.
- Umschalten: Einstellungen → **Design** (Premium Clean / Game Arena), am Handy im Menü → Design.
  Gespeichert pro Gerät (`localStorage votum-skin`).
- Startet jemand im Arena-Design ein Spiel, enthält der QR-Code `&skin=arena` – die Handys übernehmen das Design.
- **Vergleich:** `/vergleich.html` zeigt beide Designs nebeneinander (echte App, Start/Einrichtung/Einstellungen/Hilfe,
  hell/dunkel, Handy/Desktop). Parameter `?look=arena|clean&theme=dark|light` gelten nur für die jeweilige Seite.

## Designrichtung
- **Bühne:** tiefes Indigo (#07051A), Aurora-Licht (Violett, Türkis, Pink) und feines Arena-Raster im Hintergrund.
- **Farben:** Violett #8B5CF6 als Marke, Türkis #22D3EE/Blau als Licht-Akzente, Pink #F472B6/Orange #FB923C nur für Highlights
  (Gewinner, „Neu“, aktive Auswahl). Neon nur an aktiven Elementen, Stärke über `--neon` (hell schwächer).
- **Schrift:** Lexend für Überschriften und Zahlen (gut lesbar, modern), Inter für Text. Das Hauptlogo (votum-Zeichen + Schriftzug in Sora) bleibt unverändert.
- **Spielkarten:** Bildbereich mit eigener Identität – Klassisch = Party-Konfetti, Fragen-Mix = Blau/Türkis,
  Wer hat’s gesagt? = Violett-Punkte, Impostor = Nebel mit roter Glut und Scanlines, Wer fliegt? = Quiz-Show-Türkis,
  Wer ist der Spieler? = Rasen mit Mittelkreis und Flutlicht.
- **Kategorien:** Alle · Party · Bluff · Quiz · Fußball.
- **Gaming-Elemente:** schwebende Logos, umlaufende Lichtkante am Arena-Banner und QR-Code, animierte Avatare in der Lobby,
  Punkte-Sprung, Gold-Rahmen für Führende, Arcade-Buzzer, Konfetti bei Treffern, Ladeanimation am Handy,
  Zoom-Übergänge. Alles respektiert „Bewegung reduzieren“.
- **Navigation (Handy):** schwebende Bottom-Leiste mit leuchtendem aktiven Tab.

## Vollständig übernehmen (wenn es überzeugt)
Am einfachsten: Standard auf Arena stellen – im Kopf-Skript von `index.html`/`play.html` und in `getSkin()` (common.js)
`'arena'` als Vorgabe statt `'clean'`. Das Original bleibt dann weiter wählbar. Später kann `arena.css` in `style.css` aufgehen.

## Feinschliff (Design, UX, Lesbarkeit)

- **App-Gefühl am Handy:** kein seitliches Wischen mehr (die Ursache war die Kategorie-Leiste auf der Startseite), keine sichtbaren Scrollbalken. Pop-ups öffnen als Bottom-Sheet mit Griff, „Lobby starten“ hat auf dem Handy die volle Breite. Geprüft bei 320, 360 und 390 px.
- **Einheitliche Spiel-Erklärung** (`GAME_INFO` / `howToHTML` / `openRules` in `common.js`): ein Kurzsatz auf der Karte, „So funktioniert’s“ in 4 Schritten (Einrichtung, Hilfe, Handy-Lobby) und „Spielregeln ansehen“ als Pop-up mit den Regeln im Detail.
- **Fragen-Auswahl:** Tabs „Kategorien | Ausgewählt“, Kategorie-Karten mit Fortschritt, Kategorie-Ansicht mit Zurück-Knopf und „Alle auswählen/abwählen“, Fragen als Karten mit Haken, Suchtreffer mit Kategorie-Label.
- **Typografie:** Lexend statt Unbounded, kräftigerer Kontrast bei Nebentexten, keine Großbuchstaben-Labels mehr.
- **Ruhigere Knöpfe:** Das Leuchten gibt es nur noch bei der Hauptaktion. Gewählte Decks sind farbig getönt und tragen einen Haken statt eines weißen Blocks.
