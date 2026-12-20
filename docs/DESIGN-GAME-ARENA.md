# Votum-Design „Game Arena“ (Standard)

Game Arena ist das einzige und verbindliche Design der App (Host-Ansicht `index.html` und Handy-Ansicht `play.html`).
`public/style.css` liefert die Basis-Komponenten, `public/arena.css` das Designsystem darüber.
`<html data-skin="arena">` ist in beiden Seiten fest gesetzt; einen Design-Umschalter gibt es nicht mehr.

## Sicherung des früheren Designs „Premium Clean“
- Git-Branch **`design/original-premium-clean`** (Commit 6e13057)
- Dateikopie: **`design-archive/original-premium-clean/`**

## Eigene Bildsprache
- **App-Icon:** Sprechblase (Party, miteinander reden) mit Abstimm-Haken in V-Form und drei Spieler-Punkten im Orbit
  (Gruppe). `public/icon.svg`, daraus erzeugt: `icon-180.png` (iOS), `icon-192.png`, `icon-512.png`, `icon-maskable-512.png`.
- **Spiel-Logos** (`public/logos/*.svg`): eine Familie – Bühnen-Kachel mit Lichtstrahlen, Glanzkante, weißes Motiv,
  ein goldener Akzent. Klassisch = Spotlight auf eine Person der Runde, Fragen-Mix = gemischte Fragekarten,
  Wer hat’s gesagt? = Zitat-Blase mit Verdacht, Impostor = Kapuze mit glühenden Augen,
  Wer fliegt? = brechendes Herz, Wer ist der Spieler? = Trikot mit Fragezeichen und Ball.
- **Icons statt Emojis** (`GLYPHS` in `common.js`): eigenes Linien-Set im 24er-Raster mit dezent gefüllter Fläche und
  fester Farbe je Thema. `glyph(key)` = nacktes Icon, `gicon(key)` = Icon auf farbiger Kachel. Kategorien und Decks
  bringen in den Daten weiter ihr Emoji mit; `EMOJI_GLYPH` bildet es zentral auf ein eigenes Icon ab.
  Statisches HTML: `data-gl="dice"` (Icon vor dem Text) bzw. `data-gi="check"` (große Kachel).
- **Arena-Schnitt:** schräge Kante als wiederkehrendes Detail – Bildbereich der Spielkarten, Abschnitts-Marke.
- **Ruhige Flächen:** Karten nur mit zarter Lichtkante, Schatten nur bei überlagernden Ebenen (Sheets, Menüs);
  Verlauf + Leuchten nur für die Hauptaktion, Nebenaktionen flach.

## Designrichtung
- **Bühne:** tiefes Indigo (#07051A), weiches Bühnenlicht (Violett, Türkis, Pink) im Hintergrund.
- **Farben:** Violett #8B5CF6 als Marke, Türkis #22D3EE/Blau als Licht-Akzente, Pink #F472B6/Orange #FB923C nur für Highlights
  (Gewinner, „Neu“, aktive Auswahl). Neon nur an aktiven Elementen, Stärke über `--neon` (hell schwächer).
- **Schrift:** Lexend für Überschriften und Zahlen (gut lesbar, modern), Inter für Text. Schriftzug „votum“ in Sora.
- **Spielkarten:** am Handy breite Karten (Bild links, Text vollständig rechts, Play-Knopf in der Spielfarbe), ab 1000 px drei Spalten mit Bild oben. Bildbereich mit eigener Identität – Klassisch = Party-Konfetti, Fragen-Mix = Blau/Türkis,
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
