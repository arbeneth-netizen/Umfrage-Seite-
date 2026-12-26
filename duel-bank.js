// Fragenbank für das Quiz-Duell.
//
// Neue Kategorie anlegen = einen Eintrag in CATS ergänzen. Eine Zeile pro Frage:
//   Stufe | Frage | Antwort | Erklärung (optional)
// Stufe 1–5 ist die echte Schwierigkeit (1 = leicht … 5 = sehr schwer), unabhängig vom Punktwert.
// Medien stehen als Präfix vor der Frage:
//   [img:Wikipedia-Titel]     Bild (englische Wikipedia, Seitenbild)
//   [pix:Wikipedia-Titel]     verpixeltes Bild – je schwerer, desto gröber
//   [est:Wert:Toleranz:Einheit]  Schätzfrage – der Moderator sieht Lösung und Spielraum
//   [career:Spielername]      Karriere-Stationen aus careers.js (Leihen getrennt)
//   [video:URL] / [audio:URL] Clip (YouTube-Link oder direkte Datei)
// Die Kategorie "Länderumrisse" wird automatisch aus duel-outlines.js gebaut.

const fs = require('fs');
const path = require('path');
const OUTLINES = require('./duel-outlines');
const FLAGS = require('./duel-flags');
const crypto = require('crypto');
// Stabile Frage-ID aus Kategorie + Fragetext: neue Zeilen verschieben keine bestehenden IDs
const qid = (cat, text) => `${cat}-${crypto.createHash('sha1').update(text).digest('hex').slice(0, 10)}`;

const CATS = [
  { id: 'laender', name: 'Länderumrisse', color: '#14B8A6', icon: 'globe', src: '' },
  { id: 'fussball', name: 'Fußball', color: '#22C55E', icon: 'ball', src: `
1 | Wer wurde 2014 Fußball-Weltmeister? | Deutschland | Finale 1:0 n. V. gegen Argentinien, Tor: Mario Götze.
1 | Wie viele Spieler stehen pro Mannschaft auf dem Feld? | 11 | 10 Feldspieler und 1 Torwart.
1 | In welchem Stadion spielt der FC Bayern München? | Allianz Arena
1 | [career:Lionel Messi] Wessen Karriere ist das? | Lionel Messi
1 | In welchem Land fand die WM 2022 statt? | Katar | Weltmeister wurde Argentinien.
2 | Welches Land gewann die EM 2024? | Spanien | Finale 2:1 gegen England in Berlin.
2 | Wie heißt das Stadion von Borussia Dortmund offiziell? | Signal Iduna Park | Früher und im Volksmund: Westfalenstadion.
2 | [career:Robert Lewandowski] Wessen Karriere ist das? | Robert Lewandowski
2 | [est:8:0:Titel] Wie oft gewann Lionel Messi den Ballon d’Or? | 8 Mal | Rekord – mehr als jeder andere Spieler.
2 | Welcher Verein wurde 2024 ungeschlagen Deutscher Meister? | Bayer 04 Leverkusen | Unter Trainer Xabi Alonso.
3 | Wer ist Rekordtorschütze der WM-Geschichte? | Miroslav Klose | 16 WM-Tore zwischen 2002 und 2014.
3 | [career:Kevin De Bruyne] Wessen Karriere ist das? | Kevin De Bruyne
3 | Welcher Verein gewann die erste Champions-League-Saison 1992/93? | Olympique Marseille | 1:0 im Finale gegen den AC Mailand.
3 | Welches Land gewann die WM 2010? | Spanien | 1:0 n. V. gegen die Niederlande, Tor: Iniesta.
3 | [est:41:3:Tore] Wie viele Bundesliga-Tore schoss Robert Lewandowski in der Saison 2020/21? | 41 Tore | Rekord – er übertraf Gerd Müllers 40 Tore von 1971/72.
4 | Welches Land wurde 2004 überraschend Europameister? | Griechenland | 1:0 im Finale gegen Gastgeber Portugal.
4 | [career:Claudio Pizarro] Wessen Karriere ist das? | Claudio Pizarro
4 | Gegen wen verlor Deutschland bei der WM 2018 das letzte Gruppenspiel 0:2? | Südkorea | Deutschland schied als Titelverteidiger in der Vorrunde aus.
4 | Wer hat die meisten Bundesliga-Spiele absolviert? | Charly Körbel | 602 Spiele, alle für Eintracht Frankfurt.
4 | In welchem Jahr startete die erste Bundesliga-Saison? | 1963 | Erster Meister: 1. FC Köln.
5 | Welches Land gewann die erste Fußball-WM 1930? | Uruguay | 4:2 im Finale gegen Argentinien.
5 | Welcher Verein gilt als ältester noch bestehender Fußballverein der Welt? | Sheffield FC | Gegründet 1857.
5 | [career:Jay-Jay Okocha] Wessen Karriere ist das? | Jay-Jay Okocha
5 | Wer stand beim „Wunder von Bern“ 1954 im deutschen Tor? | Toni Turek | „Toni, du bist ein Fußballgott!“
5 | Wer erzielte das schnellste Tor der WM-Geschichte (nach 11 Sekunden)? | Hakan Şükür | 2002 im Spiel um Platz 3 gegen Südkorea.
` },
  { id: 'helden', name: 'Superhelden', color: '#EF4444', icon: 'bolt', src: `
1 | [img:Batman] Welcher Superheld ist das? | Batman | Alter Ego Bruce Wayne, DC Comics.
1 | [img:Spider-Man] Welcher Superheld ist das? | Spider-Man | Alter Ego Peter Parker, Marvel.
1 | [img:Superman] Welcher Superheld ist das? | Superman | Alter Ego Clark Kent, DC Comics.
1 | Wie heißt die Stadt, die Batman beschützt? | Gotham City
2 | [img:Wonder Woman] Welche Superheldin ist das? | Wonder Woman | Amazonenprinzessin Diana.
2 | [img:Hulk] Welcher Superheld ist das? | Hulk | Wissenschaftler Bruce Banner.
2 | Wer ist das Alter Ego von Iron Man? | Tony Stark
2 | Aus welchem Metall besteht Captain Americas Schild? | Vibranium
3 | [img:Black Panther (character)] Welcher Superheld ist das? | Black Panther | König T’Challa von Wakanda.
3 | [img:Wolverine (character)] Welcher Superheld ist das? | Wolverine | Mutant mit Adamantium-Krallen.
3 | Von welchem Planeten stammt Superman? | Krypton
3 | Wie heißt Thors Hammer? | Mjölnir
4 | [img:Silver Surfer] Welcher Superheld ist das? | Silver Surfer | Herold des Galactus.
4 | [img:Martian Manhunter] Welcher Superheld ist das? | Martian Manhunter | J’onn J’onzz, Gründungsmitglied der Justice League.
4 | Wie heißt das fiktive afrikanische Land von Black Panther? | Wakanda
4 | Wer spielte Wolverine in den X-Men-Filmen? | Hugh Jackman
5 | [img:Moon Knight] Welcher Superheld ist das? | Moon Knight | Marc Spector, Marvel.
5 | [img:Blue Beetle] Welcher Superheld ist das? | Blue Beetle | DC Comics.
5 | Wie lautet der bürgerliche Name von The Flash (in den meisten Geschichten)? | Barry Allen
5 | In welchem Jahr hatte Superman seinen ersten Comic-Auftritt? | 1938 | In „Action Comics #1“.
` },
  { id: 'werist', name: 'Wer ist das?', color: '#A855F7', icon: 'mask', src: `
1 | [pix:Albert Einstein] Wer ist das? | Albert Einstein
1 | [pix:Angela Merkel] Wer ist das? | Angela Merkel
1 | [pix:Barack Obama] Wer ist das? | Barack Obama
1 | [pix:Taylor Swift] Wer ist das? | Taylor Swift
2 | [pix:Elon Musk] Wer ist das? | Elon Musk
2 | [pix:Dwayne Johnson] Wer ist das? | Dwayne „The Rock“ Johnson
2 | [pix:Elizabeth II] Wer ist das? | Queen Elizabeth II.
2 | [pix:Cristiano Ronaldo] Wer ist das? | Cristiano Ronaldo
3 | [pix:Olaf Scholz] Wer ist das? | Olaf Scholz
3 | [pix:Leonardo DiCaprio] Wer ist das? | Leonardo DiCaprio
3 | [pix:Billie Eilish] Wer ist das? | Billie Eilish
3 | [pix:Jürgen Klopp] Wer ist das? | Jürgen Klopp
4 | [pix:Marie Curie] Wer ist das? | Marie Curie
4 | [pix:Heidi Klum] Wer ist das? | Heidi Klum
4 | [pix:Ed Sheeran] Wer ist das? | Ed Sheeran
4 | [pix:Greta Thunberg] Wer ist das? | Greta Thunberg
5 | [pix:Frida Kahlo] Wer ist das? | Frida Kahlo
5 | [pix:Nikola Tesla] Wer ist das? | Nikola Tesla
5 | [pix:Karl Lagerfeld] Wer ist das? | Karl Lagerfeld
5 | [pix:Helmut Schmidt] Wer ist das? | Helmut Schmidt
` },
  { id: 'allgemein', name: 'Allgemeinwissen', color: '#3B82F6', icon: 'bulb', src: `
1 | Wie viele Tage hat ein Schaltjahr? | 366
1 | Welche Farbe entsteht, wenn man Blau und Gelb mischt? | Grün
1 | Wie viele Kontinente gibt es? | 7 | Afrika, Antarktika, Asien, Australien, Europa, Nord- und Südamerika.
1 | Wie heißt die Hauptstadt von Spanien? | Madrid
2 | Wie viele Zähne hat ein Erwachsener normalerweise? | 32 | Inklusive der vier Weisheitszähne.
2 | Wie viele Saiten hat eine klassische Gitarre? | 6
2 | Wie heißt das Gegenteil von „konvex“? | konkav
2 | Wie viele Bundesländer hat Deutschland? | 16
3 | Wie viele Felder hat ein Schachbrett? | 64
3 | Wie viele Ecken hat ein Würfel? | 8
3 | Welches Edelgas leuchtet in klassischen Leuchtreklamen rot? | Neon
3 | Wie heißt der längste Knochen im menschlichen Körper? | Oberschenkelknochen | Auch Femur genannt.
4 | Wie heißt die Hauptstadt der Schweiz? | Bern | Offiziell „Bundesstadt“.
4 | Was misst die Richterskala? | Die Stärke von Erdbeben
4 | Wie heißt das kleinste „Teilchen“ des Lichts? | Photon
4 | Wofür steht die Abkürzung „z. Hd.“? | zu Händen
5 | Welches Land hat inklusive Überseegebieten die meisten Zeitzonen? | Frankreich | 12 Zeitzonen.
5 | Was bedeutet „Kakophonie“? | Missklang | Unangenehm klingende Mischung von Tönen.
5 | Wie viele Minuten hat eine Woche? | 10.080 | 7 × 24 × 60.
5 | Wie viele Sekunden hat ein Tag? | 86.400
` },
  { id: 'geo', name: 'Geografie', color: '#0EA5E9', icon: 'pin', src: `
1 | Welcher Fluss fließt durch Köln? | Rhein
1 | Wie heißt die Hauptstadt von Italien? | Rom
1 | Auf welchem Kontinent liegt Ägypten? | Afrika
1 | Wie heißt der höchste Berg der Welt? | Mount Everest | 8.849 m.
2 | Welcher Fluss fließt durch Wien? | Donau
2 | Welches Meer liegt zwischen Europa und Afrika? | Mittelmeer
2 | Welcher ist der größte Ozean der Erde? | Pazifik
2 | In welchem Land liegt Machu Picchu? | Peru
3 | Auf welchem Kontinent liegt die Wüste Gobi? | Asien
3 | Wie heißt der höchste Berg Deutschlands? | Zugspitze | 2.962 m.
3 | Welches ist das flächenmäßig größte Land Afrikas? | Algerien
3 | Wie heißt der höchste Berg Afrikas? | Kilimandscharo | 5.895 m.
4 | Welches Land hat die meisten Einwohner der Welt? | Indien | Seit 2023 vor China.
4 | Wie heißt der tiefste See der Welt? | Baikalsee | Bis zu 1.642 m tief.
4 | Welches Land hat die meisten Einwohner Afrikas? | Nigeria
4 | Wie heißt die trockenste Wüste der Welt (außerhalb der Polargebiete)? | Atacama | In Chile.
5 | Welcher Fluss führt das meiste Wasser der Welt? | Amazonas
5 | Welches Land hat die längste Küstenlinie der Welt? | Kanada
5 | Welches Land grenzt an die meisten Nachbarstaaten? | China (gleichauf mit Russland) | Je 14 Nachbarländer.
5 | Durch wie viele Länder fließt die Donau? | 10 | Mehr als jeder andere Fluss der Welt.
` },
  { id: 'geschichte', name: 'Geschichte', color: '#B45309', icon: 'castle', src: `
1 | In welchem Jahr fiel die Berliner Mauer? | 1989
1 | Wer betrat als erster Mensch den Mond? | Neil Armstrong | 1969, Apollo 11.
1 | In welchem Land stehen die Pyramiden von Gizeh? | Ägypten
1 | Wer segelte 1492 im Auftrag Spaniens nach Amerika? | Christoph Kolumbus
2 | In welchem Jahr endete der Zweite Weltkrieg? | 1945
2 | Wer war der erste Bundeskanzler der Bundesrepublik? | Konrad Adenauer
2 | In welchem Jahr sank die Titanic? | 1912
2 | Wer war der erste Präsident der USA? | George Washington
3 | An welchem Tag wurde Deutschland wiedervereinigt? | 3. Oktober 1990
3 | Welcher Herrscher wurde im Jahr 800 zum Kaiser gekrönt? | Karl der Große
3 | Welche Stadt wurde 79 n. Chr. beim Ausbruch des Vesuvs verschüttet? | Pompeji
3 | Wer veröffentlichte 1517 die 95 Thesen? | Martin Luther
4 | In welchem Jahr begann die Französische Revolution? | 1789 | Sturm auf die Bastille am 14. Juli.
4 | Wie hieß der letzte Zar Russlands? | Nikolaus II.
4 | In welchem Jahr fand die Schlacht von Waterloo statt? | 1815
4 | Welcher römische Kaiser ließ einen Grenzwall quer durch Britannien bauen? | Hadrian
5 | Wie hieß die ägyptische Königin und Frau des Pharaos Echnaton? | Nofretete
5 | In welchem Jahr wurde der Westfälische Frieden geschlossen? | 1648 | Ende des Dreißigjährigen Kriegs.
5 | Wer war die erste Frau im Weltall? | Valentina Tereschkowa | 1963.
5 | Welche Pharaonin ließ sich mit Königsbart darstellen? | Hatschepsut
` },
  { id: 'film', name: 'Filme & Serien', color: '#E11D48', icon: 'clapper', src: `
1 | Wie heißt der Zauberschüler mit der blitzförmigen Narbe? | Harry Potter
1 | In welchem Film singt Elsa „Let It Go“? | Die Eiskönigin
1 | Wie heißt der gelbe Schwamm aus Bikini Bottom? | SpongeBob Schwammkopf
1 | Wie heißt die Stadt, in der die Simpsons leben? | Springfield
2 | Wer spielte Jack in „Titanic“? | Leonardo DiCaprio
2 | Wie heißt die Serie um die Kleinstadt Hawkins und das „Upside Down“? | Stranger Things
2 | In welcher Serie wird der Chemielehrer Walter White zum Drogenboss? | Breaking Bad
2 | Wie heißt der junge Löwe in „Der König der Löwen“? | Simba
3 | Welcher Film gewann 2020 als erster nicht-englischsprachiger Film den Oscar als „Bester Film“? | Parasite | Aus Südkorea, Regie: Bong Joon-ho.
3 | Wie heißen die vier Häuser von Hogwarts? | Gryffindor, Hufflepuff, Ravenclaw, Slytherin
3 | Wer führte Regie bei „Jurassic Park“? | Steven Spielberg
3 | Wer führte Regie bei „Oppenheimer“? | Christopher Nolan
4 | Wie viele Staffeln hat „Game of Thrones“? | 8
4 | Wer spielte den Joker in „The Dark Knight“? | Heath Ledger | Posthum mit dem Oscar ausgezeichnet.
4 | In welchem Jahr kam der erste „Star Wars“-Film ins Kino? | 1977
4 | Wer komponierte die Filmmusik zu „Der König der Löwen“ (1994)? | Hans Zimmer
5 | Welcher Film gewann 11 Oscars, gleichauf mit „Titanic“ und „Ben Hur“? | Der Herr der Ringe: Die Rückkehr des Königs
5 | In welcher Stadt spielt die Serie „Breaking Bad“? | Albuquerque | In New Mexico, USA.
5 | Wer hatte in fast allen Marvel-Filmen bis 2019 einen Kurzauftritt? | Stan Lee | Der Erfinder vieler Marvel-Helden.
5 | Welche Serie spielt in der fiktiven Papierfirma Dunder Mifflin? | The Office
` },
  { id: 'musik', name: 'Musik', color: '#EC4899', icon: 'music', src: `
1 | Wer singt „Shake It Off“? | Taylor Swift
1 | Wie viele Mitglieder hatten die Beatles? | 4
1 | Welches Instrument hat meistens 88 Tasten? | Klavier
1 | Wer wird „King of Pop“ genannt? | Michael Jackson
2 | Aus welchem Land kommt die Band ABBA? | Schweden
2 | Wer singt „Atemlos durch die Nacht“? | Helene Fischer
2 | Wie heißt der Sänger der Band Queen? | Freddie Mercury
2 | Aus welcher Stadt stammen die Beatles? | Liverpool
3 | Welche Band veröffentlichte „Smells Like Teen Spirit“? | Nirvana
3 | Welcher Komponist schrieb seine 9. Sinfonie, obwohl er fast taub war? | Ludwig van Beethoven
3 | Wer gewann 2010 den Eurovision Song Contest für Deutschland? | Lena (Meyer-Landrut) | Mit „Satellite“.
3 | Welcher Rapper heißt bürgerlich Marshall Mathers? | Eminem
4 | Wie heißt das Debütalbum von Adele? | 19
4 | Wer komponierte „Die vier Jahreszeiten“? | Antonio Vivaldi
4 | Wer war der Schlagzeuger der Beatles? | Ringo Starr
4 | Welche Band veröffentlichte 1973 „The Dark Side of the Moon“? | Pink Floyd
5 | In welchem Jahr gewann Nicole mit „Ein bisschen Frieden“ den ESC? | 1982
5 | Welcher Sänger heißt bürgerlich Reginald Dwight? | Elton John
5 | Wie heißt die Oper mit dem „Gefangenenchor“ von Giuseppe Verdi? | Nabucco
5 | In welcher Stadt wurde Wolfgang Amadeus Mozart geboren? | Salzburg
` },
  { id: 'gaming', name: 'Gaming', color: '#8B5CF6', icon: 'gamepad', src: `
1 | Wie heißt Nintendos Klempner mit roter Mütze? | Mario
1 | In welchem Spiel baut man in einer Welt aus Blöcken? | Minecraft
1 | Wie heißt Ashs gelbes Pokémon? | Pikachu
1 | Wie heißt Segas blauer Igel? | Sonic
2 | Welche Firma stellt die PlayStation her? | Sony
2 | Wie heißt der Held in „The Legend of Zelda“? | Link | Zelda ist die Prinzessin.
2 | In welchem Spiel springen 100 Spieler aus einem fliegenden Bus? | Fortnite
2 | Wie heißt Marios Bruder? | Luigi
3 | Welches Studio entwickelt „Grand Theft Auto“? | Rockstar Games
3 | Wie heißt die Stadt in „GTA V“? | Los Santos
3 | Wie viele Pokémon gab es in der ersten Generation? | 151
3 | Wie heißt Nintendos Konsole von 2017, die man auch unterwegs spielen kann? | Nintendo Switch
4 | Wer hat Minecraft ursprünglich entwickelt? | Markus „Notch“ Persson
4 | Welches Spiel von 1972 gilt als erster großer Videospiel-Hit (Tischtennis)? | Pong
4 | In welchem Jahr erschien das erste „Tetris“? | 1984 | Entwickelt von Alexei Paschitnow.
4 | Wie heißt Nintendos erste Heimkonsole, die auch in Europa erschien? | NES
5 | Welches Studio entwickelte „The Witcher 3“? | CD Projekt Red
5 | Wie heißt der rote Geist in „Pac-Man“? | Blinky
5 | Wie heißt Kratos’ Sohn in „God of War“ (2018)? | Atreus
5 | Wie heißt die Hauptkarte in „League of Legends“? | Summoner’s Rift (Kluft der Beschwörer)
` },
  { id: 'tiere', name: 'Tiere', color: '#84CC16', icon: 'paw', src: `
1 | Welches ist das größte Landtier? | Afrikanischer Elefant
1 | Wie viele Beine hat eine Spinne? | 8
1 | Welches Tier nennt man „König der Tiere“? | Löwe
1 | Welches Säugetier kann fliegen? | Fledermaus
2 | Welches ist das schnellste Landtier? | Gepard | Bis zu ca. 100 km/h.
2 | Welches ist das größte Tier der Welt? | Blauwal
2 | Wie heißt das Junge eines Kängurus? | Joey
2 | Wie nennt man eine Gruppe von Löwen? | Rudel
3 | Welches Landtier hat die längste Tragzeit? | Elefant | Rund 22 Monate.
3 | Welche Farbe hat die Haut eines Eisbären? | Schwarz | Das Fell ist durchsichtig und wirkt weiß.
3 | Wie viele Magenabschnitte hat eine Kuh? | 4
3 | Welches Tier schläft bis zu 22 Stunden am Tag? | Koala
4 | Welches Säugetier legt Eier? | Schnabeltier (auch Ameisenigel)
4 | Welches Meerestier hat blaues Blut und drei Herzen? | Oktopus (Krake)
4 | Wie heißt der größte Fisch der Welt? | Walhai
4 | Welches Tier hat die größten Augen im Tierreich? | Riesenkalmar
5 | Welche Qualle gilt als eines der giftigsten Tiere der Welt? | Seewespe (Würfelqualle)
5 | Wie heißt der kleinste Vogel der Welt? | Bienenelfe | Ein Kolibri aus Kuba, ca. 2 Gramm.
5 | Wie viele Augen hat eine Honigbiene? | 5 | 2 Facettenaugen und 3 Punktaugen.
5 | Welches winzige Tier überlebt sogar das Vakuum im Weltall? | Bärtierchen
` },
  { id: 'wissen', name: 'Wissenschaft', color: '#06B6D4', icon: 'flask', src: `
1 | Welcher Planet ist der Sonne am nächsten? | Merkur
1 | Bei wie viel Grad Celsius kocht Wasser auf Meereshöhe? | 100 °C
1 | Was ist H₂O? | Wasser
1 | Welches Organ pumpt das Blut durch den Körper? | Herz
2 | Welches chemische Symbol hat Gold? | Au | Von lateinisch „aurum“.
2 | Wie viele Planeten hat unser Sonnensystem? | 8
2 | Welches Gas nehmen Pflanzen bei der Fotosynthese auf? | Kohlendioxid (CO₂)
2 | Wer entwickelte die Relativitätstheorie? | Albert Einstein
3 | Wie schnell ist Licht ungefähr? | ca. 300.000 km pro Sekunde
3 | Welches Element hat die Ordnungszahl 1? | Wasserstoff
3 | Wie heißt der größte Mond des Saturn? | Titan
3 | Welches ist das größte Organ des Menschen? | Haut
4 | In welcher Einheit misst man den elektrischen Widerstand? | Ohm
4 | Wie viele Chromosomen hat ein Mensch normalerweise? | 46
4 | Welches Element hat das Symbol „W“? | Wolfram
4 | Welches Metall ist bei Raumtemperatur flüssig? | Quecksilber
5 | Welches Teilchen wurde 2012 am CERN nachgewiesen? | Higgs-Boson
5 | Welches Organ produziert Insulin? | Bauchspeicheldrüse
5 | Wie heißt der Superkontinent, der vor rund 300 Mio. Jahren existierte? | Pangaea
5 | Wer entdeckte das Penicillin? | Alexander Fleming | 1928.
` },
  { id: 'sport', name: 'Sport', color: '#F97316', icon: 'trophy', src: `
1 | Wie viele Ringe hat das olympische Symbol? | 5
1 | In welcher Sportart gibt es den „Slam Dunk“? | Basketball
1 | Wie viele Spieler stehen beim Basketball pro Team auf dem Feld? | 5
1 | In welcher Sportart gibt es Strikes und Spares? | Bowling
2 | Wie viele Sätze braucht man im Herren-Tennis bei Grand Slams zum Sieg? | 3
2 | Wie viele Grand-Slam-Turniere gibt es im Tennis pro Jahr? | 4 | Australian Open, French Open, Wimbledon, US Open.
2 | Wie viele Punkte zählt ein Touchdown im American Football? | 6
2 | In welcher Sportart wird der Stanley Cup vergeben? | Eishockey
3 | Wie lang ist ein Marathon? | 42,195 km
3 | Wie viele Spieler hat ein Volleyballteam auf dem Feld? | 6
3 | Welcher Formel-1-Fahrer hat wie Michael Schumacher 7 WM-Titel? | Lewis Hamilton
3 | Welche Höchstpunktzahl erreicht man im Darts mit drei Pfeilen? | 180
4 | Wer hat bei den Herren die meisten Grand-Slam-Einzeltitel gewonnen? | Novak Djokovic | 24 Titel.
4 | Wie hoch hängt ein Basketballkorb? | 3,05 m
4 | Wer hält den 100-m-Weltrekord der Männer? | Usain Bolt | 9,58 s, 2009 in Berlin.
4 | Wie viele Löcher hat ein regulärer Golfplatz? | 18
5 | In welchem Jahr fanden die ersten modernen Olympischen Spiele statt? | 1896 | In Athen.
5 | Wie nennt man im Golf drei Schläge unter Par auf einem Loch? | Albatros
5 | Wie viele Spieler hat eine Rugby-Mannschaft (Union) auf dem Feld? | 15
5 | Wie heißt die längste Etappenrundfahrt im Radsport neben der Tour de France und dem Giro? | Vuelta a España
` },
  { id: 'marken', name: 'Marken & Logos', color: '#F59E0B', icon: 'tag', src: `
1 | Welche Marke hat einen angebissenen Apfel als Logo? | Apple
1 | Welche Fast-Food-Kette hat ein großes gelbes „M“? | McDonald’s
1 | Welche Sportmarke hat den „Swoosh“ als Logo? | Nike
1 | Welche Automarke hat einen Stern im Logo? | Mercedes-Benz
2 | Aus welchem Land kommt IKEA? | Schweden
2 | Welche Automarke hat vier Ringe im Logo? | Audi
2 | Wofür steht „BMW“? | Bayerische Motoren Werke
2 | Welche Marke wirbt mit „verleiht Flügel“? | Red Bull
3 | Welche Marke nutzt den Slogan „Vorsprung durch Technik“? | Audi
3 | Welches Tier zeigt das Logo von Lamborghini? | Stier
3 | Welchem Konzern gehört YouTube? | Google (Alphabet)
3 | Aus welchem Land stammt Samsung? | Südkorea
4 | Welches Tier zeigt das Logo von Peugeot? | Löwe
4 | Aus welchem Land kommt die Automarke Škoda? | Tschechien
4 | Wofür steht der Name „Haribo“? | Hans Riegel Bonn
4 | Welche Farbe hat das Starbucks-Logo? | Grün
5 | Woher kommt der Name „Adidas“? | Adi Dassler | Gründer Adolf „Adi“ Dassler.
5 | Wen zeigt das Starbucks-Logo? | Eine Sirene (zweischwänzige Meerjungfrau)
5 | Wofür steht „Hanuta“? | Haselnusstafel
5 | Wie viele Sterne hat das Subaru-Logo? | 6 | Der Sternhaufen der Plejaden.
` },
  { id: 'essen', name: 'Essen & Trinken', color: '#D946EF', icon: 'burger', src: `
1 | Aus welchem Land kommt die Pizza? | Italien
1 | Woraus werden Pommes frites gemacht? | Kartoffeln
1 | Aus welchem Land kommt Sushi? | Japan
1 | Welche Nuss steckt in Nutella? | Haselnuss
2 | Was ist die Hauptzutat von Guacamole? | Avocado
2 | Aus welchem Land kommt Paella? | Spanien
2 | Woraus wird Hummus gemacht? | Kichererbsen
2 | Woraus wird Tofu hergestellt? | Sojabohnen
3 | Aus welcher Pflanze wird Tequila hergestellt? | Agave (Blaue Agave)
3 | Welches Gewürz gilt als das teuerste der Welt? | Safran
3 | Wie heißt die Skala, mit der die Schärfe von Chilis gemessen wird? | Scoville-Skala
3 | Aus welchem Land stammt Kimchi? | Korea
4 | Wie heißt das ungarische Nationalgericht mit viel Paprika? | Gulasch
4 | Aus welchem Land stammt der Genever, Vorläufer des Gins? | Niederlande
4 | Wie heißt die fünfte Geschmacksrichtung neben süß, sauer, salzig und bitter? | Umami
4 | Aus welchem Getreide wird Whisky in Schottland traditionell gebrannt? | Gerste
5 | Welche Chili galt von 2013 bis 2023 offiziell als schärfste der Welt? | Carolina Reaper
5 | Welcher Pilz gilt als teuerster Speisepilz der Welt? | Weißer Trüffel (Alba-Trüffel)
5 | Aus welcher Region Frankreichs darf echter Champagner kommen? | Champagne
5 | Was ist Wasabi botanisch? | Ein Kreuzblütler (Japanischer Meerrettich)
` },
  { id: 'technik', name: 'Technik', color: '#64748B', icon: 'chip', src: `
1 | Welche Firma stellt das iPhone her? | Apple
1 | Wer gründete Microsoft zusammen mit Paul Allen? | Bill Gates
1 | Wofür steht „www“? | World Wide Web
1 | Wie heißt das Smartphone-Betriebssystem von Google? | Android
2 | In welchem Jahr kam das erste iPhone heraus? | 2007
2 | Wie viele Bit hat ein Byte? | 8
2 | Wofür steht „WLAN“? | Wireless Local Area Network
2 | Wofür steht „GPS“? | Global Positioning System
3 | Wer gilt als Erfinder des World Wide Web? | Tim Berners-Lee | 1989 am CERN.
3 | Wofür steht „CPU“? | Central Processing Unit
3 | Wofür steht „USB“? | Universal Serial Bus
3 | Wer meldete 1876 das Telefon zum Patent an? | Alexander Graham Bell
4 | Welche Firma brachte 1981 den „IBM PC“ heraus? | IBM
4 | Wie viele Megabyte hat ein Gigabyte (binär gerechnet)? | 1024
4 | Wofür steht „HTML“? | Hypertext Markup Language
4 | Wofür steht „HDMI“? | High-Definition Multimedia Interface
5 | In welchem Jahr wurde die erste E-Mail verschickt? | 1971 | Von Ray Tomlinson.
5 | Wofür steht „PDF“? | Portable Document Format
5 | Welche Programmiersprache erschien 1995 bei Netscape? | JavaScript
3 | Wofür steht „RAM“? | Random Access Memory | Arbeitsspeicher.
` },
  { id: 'popkultur', name: 'Popkultur', color: '#F43F5E', icon: 'star', src: `
1 | Wie heißt die App für Kurzvideos, die aus China stammt? | TikTok
1 | Welche App hat ein weißes Gespenst als Logo? | Snapchat
1 | Wofür steht „LOL“? | Laughing out loud
1 | Welches Spiel löste 2016 einen Hype ums Pokémon-Fangen draußen aus? | Pokémon Go
2 | Wie heißt die Reality-Familie von Kim, Khloé und Kourtney? | Kardashian
2 | Welcher Song von Psy wurde 2012 zum weltweiten Tanz-Hype? | Gangnam Style
2 | Wie heißt Twitter seit der Umbenennung 2023? | X
2 | Welche Sängerin ging 2023/24 auf die „Eras Tour“? | Taylor Swift
3 | Welche Hunderasse zeigt das „Doge“-Meme? | Shiba Inu
3 | Was ist „Rickrolling“? | Jemanden mit dem Musikvideo „Never Gonna Give You Up“ reinlegen
3 | Wer ist der YouTuber mit den meisten Abonnenten der Welt? | MrBeast
3 | In welchem Jahr wurde YouTube gegründet? | 2005
4 | Wie heißt der grüne Comic-Frosch, der als Meme bekannt wurde? | Pepe
4 | Welche Farben hat das Kleid aus dem viralen „The Dress“-Streit wirklich? | Blau und Schwarz
4 | Wie heißt die virtuelle Welt aus Mark Zuckerbergs Konzern-Umbenennung? | Metaverse (Konzern: Meta)
4 | Wie heißt die Puppe, um die es im Kinohit 2023 mit Margot Robbie ging? | Barbie
5 | In welchem Jahr wurde das erste Foto auf Instagram gepostet? | 2010
5 | Wofür wurde bei der „Ice Bucket Challenge“ 2014 Geld gesammelt? | Für die Erforschung der Nervenkrankheit ALS
5 | Wie heißt das Spiel, aus dem der Satz „The cake is a lie“ stammt? | Portal
5 | Wie heißt das allererste YouTube-Video? | Me at the zoo | 2005 hochgeladen von Mitgründer Jawed Karim.
` },
  { id: 'personen', name: 'Persönlichkeiten', color: '#6366F1', icon: 'crown', src: `
1 | Wer malte die Mona Lisa? | Leonardo da Vinci
1 | Wer war der erste schwarze Präsident der USA? | Barack Obama
1 | Wer schrieb „Romeo und Julia“? | William Shakespeare
1 | Wer war die erste Bundeskanzlerin Deutschlands? | Angela Merkel
2 | Wer schrieb „Faust“? | Johann Wolfgang von Goethe
2 | Wer entwickelte die Evolutionstheorie? | Charles Darwin
2 | Wer malte „Die Sternennacht“? | Vincent van Gogh
2 | Wer erfand den Buchdruck mit beweglichen Lettern in Europa? | Johannes Gutenberg
3 | Wer erhielt als erste Frau einen Nobelpreis? | Marie Curie | 1903 in Physik, 1911 auch in Chemie.
3 | Wer komponierte „Die Zauberflöte“? | Wolfgang Amadeus Mozart
3 | Wer war der erste Mensch im Weltall? | Juri Gagarin | 1961.
3 | Wer formulierte die drei Bewegungsgesetze der klassischen Mechanik? | Isaac Newton
4 | Wer schrieb „Die Verwandlung“? | Franz Kafka
4 | Wer malte „Der Schrei“? | Edvard Munch
4 | Wer entdeckte 1895 die nach ihm benannten Strahlen? | Wilhelm Conrad Röntgen
4 | Wer war der erste schwarze Präsident Südafrikas? | Nelson Mandela
5 | Wer war der erste Bundespräsident der Bundesrepublik? | Theodor Heuss
5 | Wer schrieb „Die Blechtrommel“? | Günter Grass
5 | Welche Mathematikerin gilt als erste Programmiererin der Welt? | Ada Lovelace
5 | Wer gründete das Rote Kreuz? | Henry Dunant | 1863.
` },
  { id: 'schaetzen', name: 'Schätzfragen', color: '#10B981', icon: 'scale', src: `
1 | [est:8849:350:m] Wie hoch ist der Mount Everest? | 8.849 m
1 | [est:84:5:Mio.] Wie viele Einwohner hat Deutschland? | rund 84 Mio.
1 | [est:206:20:Knochen] Wie viele Knochen hat ein erwachsener Mensch? | 206
1 | [est:1969:3:] In welchem Jahr landeten Menschen zum ersten Mal auf dem Mond? | 1969
2 | [est:12742:1500:km] Wie groß ist der Durchmesser der Erde? | 12.742 km
2 | [est:193:8:Staaten] Wie viele Mitgliedsstaaten haben die Vereinten Nationen? | 193
2 | [est:330:25:m] Wie hoch ist der Eiffelturm (mit Antennen)? | 330 m
2 | [est:1886:10:] In welchem Jahr wurde Coca-Cola erfunden? | 1886
3 | [est:384400:40000:km] Wie weit ist der Mond im Schnitt von der Erde entfernt? | 384.400 km
3 | [est:6650:500:km] Wie lang ist der Nil? | rund 6.650 km
3 | [est:828:60:m] Wie hoch ist der Burj Khalifa? | 828 m
3 | [est:533:60:Stufen] Wie viele Stufen führen auf den Südturm des Kölner Doms? | 533 Stufen | Bis zur Aussichtsplattform in rund 100 m Höhe.
4 | [est:37:4:Mio.] Wie viele Menschen leben im Großraum Tokio? | rund 37 Mio.
4 | [est:10984:800:m] Wie tief ist der Marianengraben an der tiefsten Stelle? | rund 10.984 m
4 | [est:21196:3000:km] Wie lang ist die Chinesische Mauer mit allen Abschnitten? | 21.196 km
4 | [est:150:10:Mio. km] Wie weit ist die Sonne von der Erde entfernt? | rund 150 Mio. km
5 | [est:420:60:t] Wie schwer ist die Internationale Raumstation ISS? | rund 420 t
5 | [est:100000:20000:] Wie oft schlägt ein menschliches Herz ungefähr pro Tag? | rund 100.000-mal
5 | [est:13.8:1:Mrd. Jahre] Wie alt ist das Universum? | rund 13,8 Mrd. Jahre
5 | [est:5500:600:°C] Wie heiß ist der Erdkern ungefähr? | rund 5.500 °C
` },
];

const MEDIA_RE = /^\[(img|pix|est|career|video|audio):([^\]]*)\]\s*/;

function parseLine(line, cat, n) {
  const parts = line.split('|').map((s) => s.trim());
  const lvl = Number(parts[0]);
  if (!(lvl >= 1 && lvl <= 5) || !parts[1] || !parts[2]) return null;
  let q = parts[1];
  const out = { id: qid(cat, line), cat, lvl, type: 'text', q: '', a: parts[2], x: parts[3] || '' };
  const m = q.match(MEDIA_RE);
  if (m) {
    q = q.slice(m[0].length);
    const [kind, arg] = [m[1], m[2]];
    if (kind === 'img' || kind === 'pix') { out.type = kind === 'img' ? 'image' : 'pixel'; out.wiki = arg; }
    else if (kind === 'est') {
      const [v, tol, ...unit] = arg.split(':');
      out.type = 'estimate'; out.est = { value: Number(v), tol: Number(tol) || 0, unit: unit.join(':') };
    } else if (kind === 'career') { out.type = 'career'; out.player = arg; }
    else { out.type = kind; out.media = arg; }
  }
  out.q = q;
  return out;
}

CATS.push(...require('./duel-bank-more'));

function build() {
  const cats = [];
  for (const c of CATS) {
    let questions;
    if (c.id === 'flaggen') {
      questions = FLAGS.map(([code, name, lvl, hint]) => ({
        id: `fl-${code}`, cat: c.id, lvl, type: 'flag', q: 'Zu welchem Land gehört diese Flagge?', a: name, x: hint || '', flag: `/flags/${code}.svg`,
      }));
    } else if (c.id === 'laender') {
      questions = OUTLINES.map((o) => ({
        id: o.id, cat: c.id, lvl: o.lvl, type: 'outline', q: 'Welches Land hat diesen Umriss?', a: o.a, x: '', shape: o.d,
      }));
    } else {
      // Fragen stehen in duel-fragen/<id>.txt (eine Zeile pro Frage); src im Code ist nur noch Rückfall
      const file = path.join(__dirname, 'duel-fragen', `${c.id}.txt`);
      const src = fs.existsSync(file) ? fs.readFileSync(file, 'utf8').split('\n').filter((l) => !l.trim().startsWith('#')).join('\n') : c.src;
      questions = src.split('\n').map((l) => l.trim()).filter(Boolean).map((l, i) => parseLine(l, c.id, i)).filter(Boolean);
    }
    cats.push({ id: c.id, name: c.name, color: c.color, icon: c.icon, questions });
  }
  return cats;
}

const BANK = build();
const byId = new Map(BANK.map((c) => [c.id, c]));

// Kurzübersicht für die Einrichtung (ohne Fragen/Antworten)
const catalog = () => BANK.map((c) => ({
  id: c.id, name: c.name, color: c.color, icon: c.icon,
  count: c.questions.length,
  perLevel: [1, 2, 3, 4, 5].map((l) => c.questions.filter((q) => q.lvl === l).length),
  types: [...new Set(c.questions.map((q) => q.type))],
}));

module.exports = { BANK, byId, catalog, parseLine };
