# Votum Designsystem

**Konzept „Spielabend-Lounge“:** ruhige Oberflächen, eine Markenfarbe (Votum-Violett `#6A4CFF`) und pro Spiel genau **eine** Akzentfarbe. Farbe erscheint nur dort, wo sie etwas bedeutet: Aktion, Spieler, Ergebnis.

## Farben
- **Marke:** Violett `#6A4CFF` / `#8B6CFF`, Akzent-Gold `#FFC94A` (Logo, Platz 1).
- **Spiele:**
  - Klassisch `#F2557A`
  - Fragen-Mix `#3D8BFF`
  - Wer hat's gesagt? `#A768F5`
  - Impostor `#E5484D`
  - Wer fliegt? `#1FB884`
  - Wer ist der Spieler? `#FF8A3D`
- **Flächen (Hell / Dunkel):**

  | Token | Hell | Dunkel |
  |---|---|---|
  | `--bg` | `#EEEFF4` | `#0B0B11` |
  | `--surface` | `#FAFAFC` | `#14141C` |
  | `--surface-2` | `#F1F2F6` | `#1B1B25` |
  | `--surface-3` | `#E6E7EE` | `#252532` |

  Kein reines Weiß im hellen Modus, kein reines Schwarz im dunklen.
- **Text:** `--text`, `--text-2`, `--muted` – Kontrast in beiden Modi mindestens AA.
- **Spielerfarben:** eigene Palette, nur als Avatar-Punkt bzw. Namens-Pille.

## Typografie
- **Überschriften:** *Sora* 600–700 (eigenständig, technisch-modern).
- **Text und Bedienung:** *Inter* 400–700.
- **Größen:** 12 / 14 / 16 / 18 / 22 px; Titel fließend mit `clamp()`.

## Abstände, Radien, Schatten
- 4er-Raster (`--s1` … `--s8`).
- **Radien:** 10 (klein), 14 (Buttons/Felder), 20 (Karten), 26 (große Karten, Sheets).
- **Schatten:** drei Stufen (`--shadow-sm`, `--shadow`, `--shadow-lg`), im dunklen Modus dunkler und weicher.

## Komponenten
- **Buttons – drei Stufen:**
  - primär: Verlauf in Akzentfarbe;
  - sekundär `.ghost`: Fläche mit Rand;
  - Text `.back`.
  - Größen `.small` und `.big`.
- **Karten:** `.card`, `.panel`, `.scoreboard`.
- **Auswahl:** `.segmented`, `.switch`, `.q-item`, `.deck`, `.theme-opt`.
- **Spieler:**
  - `.r-chip` (Avatar + Online-Punkt);
  - `.vote-btn` (neutrale Karte, Spielerfarbe als Avatar, Haken bei Auswahl).
- **Navigation:** Kopfzeile, Tab-Leiste unten (Handy), Seitenmenü, Menü-Popover (Spieler).
- **Rückmeldungen:** `.toast`, `.conn-banner`, `.reveal` / `.verdict` (Auflösung mit Glanzeffekt).

## Bewegung
- Kurz und funktional: 140–600 ms; Easing `cubic-bezier(.2,.8,.2,1)`, für Pop-Effekte mit leichtem Überschwingen.
- **Eingesetzt bei:**
  - Seitenwechsel;
  - Spieler tritt bei;
  - Auswahl bestätigt;
  - Punkte hüpfen;
  - Ergebnisbalken wachsen;
  - Auflösung mit Glanz;
  - QR blendet ein;
  - Pulsring um den QR in der Lobby.
- `prefers-reduced-motion` schaltet alle Animationen ab.

## Hell / Dunkel / Automatisch
- **Umschalten:** in den Einstellungen (Host) und im Menü (Spieler).
- **Speicherung:** `localStorage: votum-theme`.
- **Vor dem ersten Zeichnen** wird der Modus per Inline-Skript gesetzt, deshalb blitzt nichts auf.
- **„Automatisch“** folgt `prefers-color-scheme`.
- **Andere Tabs und die eingebettete Spieler-Ansicht** übernehmen die Wahl sofort.

## Spiele-Logos

Jedes Spiel hat ein eigenes Logo als SVG unter `public/logos/<modus>.svg`
(`host`, `open`, `said`, `impostor`, `quiz`, `career`).

- **Gemeinsamer Stil:** 64×64-Squircle (Radius 18) mit Verlauf in der Modusfarbe,
  glänzende Kante oben, feine weiße Innenkontur, weißes Symbol und goldener Akzent (`#FFD25A`).
- **Symbole:** Klassisch = drei Personen mit Haken · Fragen-Mix = zwei Sprechblasen mit „?“ ·
  Wer hat’s gesagt? = Zitat-Blase · Impostor = Kapuze mit goldenen Augen ·
  Wer fliegt? = gebrochenes Herz · Wer ist der Spieler? = Trikot mit „?“ und Ball.
- **Einsatz:** Startseite (Hero und Spielbibliothek), Menü, Hilfe, Spiel einrichten, Spielkopf in Lobby und Endstand,
  Modus-Anzeige in der Kopfleiste, Handy-Spielkopf.
- Die Logos haben einen eigenen Hintergrund und funktionieren deshalb auf hellen und dunklen Flächen, auch klein (18 px).

## Automatischer Modus – Bausteine

- `clockHTML()` – Countdown-Ring (Anzeige-Gerät); orange = läuft, gelb = pausiert, rot = letzte 2 Sekunden.
- `.cp-timebar` – kompakter Countdown-Balken am Handy.
- `.ca-club` – die aktuelle Mannschaft, groß und animiert eingeblendet; `.cp-card.latest` hebt sie am Handy hervor.
- `careerTableHTML()` – Rangliste mit richtig/falsch/Punkten, 👑 für die Führenden.
