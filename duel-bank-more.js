// Weitere Kategorien für das Quiz-Duell (gleiches Zeilenformat wie in duel-bank.js):
//   Stufe | Frage | Antwort | Erklärung (optional)
// Stufe 1 = sehr leicht (100) … 5 = sehr schwer (500). Pro Stufe mindestens 4 Fragen.
// Neue Kategorien hier anhängen – bestehende Zeilen nicht umschreiben, sonst ändert sich die Frage-ID.
// Die Kategorie "Flaggen" wird automatisch aus duel-flags.js gebaut.

module.exports = [
  { id: 'flaggen', name: 'Flaggen', color: '#F43F5E', icon: 'flag', src: '' },
  { id: 'hauptstaedte', name: 'Hauptstädte', color: '#0EA5E9', icon: 'castle', src: `
1 | Welche Stadt ist die Hauptstadt von Polen? | Warschau
1 | Welche Stadt ist die Hauptstadt von Portugal? | Lissabon
1 | Madrid ist die Hauptstadt welches Landes? | Spanien
1 | Welche Stadt ist die Hauptstadt von Österreich? | Wien
2 | Welche Stadt ist die Hauptstadt von Norwegen? | Oslo
2 | Tokio ist die Hauptstadt welches Landes? | Japan
2 | Welche Stadt ist die Hauptstadt von Belgien? | Brüssel | Dort sitzen auch EU-Kommission und NATO.
2 | Welche Stadt ist die Hauptstadt von Irland? | Dublin
3 | Welche Stadt ist die Hauptstadt von Kanada? | Ottawa | Nicht Toronto oder Montreal.
3 | Welche Stadt ist die Hauptstadt von Australien? | Canberra | Eigens als Kompromiss zwischen Sydney und Melbourne gegründet.
3 | Welche Stadt ist die Hauptstadt der Türkei? | Ankara | Istanbul ist größer, aber nicht Hauptstadt.
3 | Budapest ist die Hauptstadt welches Landes? | Ungarn
4 | Welche Stadt ist die Hauptstadt von Neuseeland? | Wellington
4 | Welche Stadt ist die Hauptstadt von Marokko? | Rabat | Nicht Casablanca oder Marrakesch.
4 | Zagreb ist die Hauptstadt welches Landes? | Kroatien
4 | Welche Stadt ist die Hauptstadt von Vietnam? | Hanoi | Nicht Ho-Chi-Minh-Stadt (Saigon).
5 | Welche Stadt ist die Hauptstadt von Kasachstan? | Astana
5 | Welche Stadt ist die Hauptstadt der Mongolei? | Ulaanbaatar (Ulan Bator)
5 | Thimphu ist die Hauptstadt welches Landes? | Bhutan
5 | Welche Stadt ist die Hauptstadt von Nigeria? | Abuja | Seit 1991 – vorher Lagos.
` },
  { id: 'politik', name: 'Politik & Gesellschaft', color: '#2563EB', icon: 'crown', src: `
1 | Wie heißt das deutsche Parlament? | Bundestag
1 | Wie heißt das Amt des Regierungschefs in Deutschland? | Bundeskanzler(in)
1 | Ab welchem Alter darf man bei der Bundestagswahl wählen? | 18
1 | Wie heißt die gemeinsame Währung der meisten EU-Länder? | Euro
2 | Die wievielte Strophe des Deutschlandlieds ist heute Nationalhymne? | Die dritte | „Einigkeit und Recht und Freiheit …“
2 | In welcher Stadt hat die UNO ihren europäischen Hauptsitz? | Genf
2 | Wer war die erste Frau im Amt des deutschen Bundeskanzlers? | Angela Merkel | 2005 bis 2021.
2 | In welcher Stadt steht das Weiße Haus? | Washington, D.C.
3 | Wer war Bundeskanzler, als Deutschland 1990 wiedervereinigt wurde? | Helmut Kohl
3 | Wie viele Jahre dauert eine reguläre Wahlperiode des Bundestags? | 4 Jahre
3 | In welcher Stadt sitzt das Bundesverfassungsgericht? | Karlsruhe
3 | Wie heißt die Vertretung der Bundesländer auf Bundesebene? | Bundesrat
4 | In welchem Jahr trat das Grundgesetz in Kraft? | 1949 | Verkündet am 23. Mai 1949.
4 | Wie viele ständige Mitglieder hat der UN-Sicherheitsrat? | 5 | USA, Russland, China, Großbritannien und Frankreich.
4 | In welcher Stadt hat das Europäische Parlament seinen offiziellen Sitz? | Straßburg | Ausschüsse tagen meist in Brüssel.
4 | Wie heißt das höchste Amt der Vereinten Nationen? | Generalsekretär
5 | Wie heißt der Amtssitz des Bundespräsidenten in Berlin? | Schloss Bellevue
5 | Wie viele Artikel hat die Allgemeine Erklärung der Menschenrechte? | 30 | Verabschiedet 1948 von der UN-Generalversammlung.
5 | Welches Land führte 1893 als erster Staat das landesweite Frauenwahlrecht ein? | Neuseeland
5 | Wie heißt das Parlament Islands – eines der ältesten der Welt? | Althing | Gegründet um das Jahr 930.
` },
  { id: 'internet', name: 'Internet & Social Media', color: '#8B5CF6', icon: 'chip', src: `
1 | Welche Kurzvideo-App gehört zum chinesischen Konzern ByteDance? | TikTok
1 | Welche Video-Plattform gehört seit 2006 zu Google? | YouTube
1 | Mit welchem Zeichen beginnt ein Hashtag? | # (Raute)
1 | Bei welchem Messenger zeigen zwei blaue Haken, dass eine Nachricht gelesen wurde? | WhatsApp
2 | Wer gründete Facebook? | Mark Zuckerberg | 2004 an der Harvard University.
2 | Unter welchem Namen war die Plattform X bis 2023 bekannt? | Twitter
2 | Wofür steht „DM“ in sozialen Netzwerken? | Direct Message (Direktnachricht)
2 | Welche Livestream-Plattform für Gamer gehört zu Amazon? | Twitch
3 | Welche Foto-App kaufte Facebook 2012 für rund eine Milliarde Dollar? | Instagram
3 | Wofür steht die Abkürzung „LOL“? | Laughing out loud
3 | Wofür steht die Abkürzung „URL“? | Uniform Resource Locator
3 | Welches Tier war das Logo von Twitter? | Ein blauer Vogel | Intern „Larry“ genannt.
4 | In welchem Jahr ging Wikipedia online? | 2001
4 | Wie hieß der Vorläufer der Suchmaschine Google? | BackRub
4 | Wie viele Zeichen durfte ein Tweet ursprünglich haben? | 140 | 2017 auf 280 verdoppelt.
4 | Welches Emoji wurde 2015 zum „Wort des Jahres“ der Oxford Dictionaries gewählt? | 😂 (Gesicht mit Freudentränen)
5 | Wie hieß das Computernetz, aus dem das Internet hervorging? | ARPANET
5 | Wie hieß der grafische Webbrowser von 1993, der das Web populär machte? | Mosaic
5 | Welche zwei Buchstaben kamen 1969 als erste Nachricht über das ARPANET an, bevor das System abstürzte? | „LO“ | Geplant war „LOGIN“.
5 | Wie hieß das soziale Netzwerk, das Google 2011 startete und 2019 für Privatnutzer einstellte? | Google+
` },
  { id: 'raetsel', name: 'Rätsel & Logik', color: '#14B8A6', icon: 'bulb', src: `
1 | Was wird nasser, je mehr es trocknet? | Ein Handtuch
1 | Welche Zahl kommt als Nächstes: 2, 4, 6, 8, …? | 10
1 | Was hat Zeiger, aber keine Finger? | Eine Uhr
1 | Wie viele Monate haben 28 Tage? | Alle 12
2 | Welche Zahl kommt als Nächstes: 1, 1, 2, 3, 5, 8, …? | 13 | Fibonacci-Folge: Jede Zahl ist die Summe der beiden davor.
2 | Was gehört dir, wird aber von anderen öfter benutzt als von dir? | Dein Name
2 | Ein Bauer hat 17 Schafe. Alle bis auf 9 laufen weg. Wie viele bleiben? | 9
2 | Was kann man brechen, ohne es anzufassen? | Ein Versprechen
3 | Welche Zahl kommt als Nächstes: 1, 4, 9, 16, 25, …? | 36 | Quadratzahlen.
3 | Schläger und Ball kosten zusammen 1,10 €. Der Schläger kostet 1 € mehr als der Ball. Was kostet der Ball? | 5 Cent | Nicht 10 Cent: 0,05 € + 1,05 € = 1,10 €.
3 | Marias Vater hat fünf Töchter: Nana, Nene, Nini und Nono. Wie heißt die fünfte? | Maria
3 | Was steht in der Mitte von Paris? | Das R
4 | Welche Zahl kommt als Nächstes: 2, 3, 5, 7, 11, 13, …? | 17 | Primzahlen.
4 | 5 Maschinen brauchen 5 Minuten für 5 Teile. Wie lange brauchen 100 Maschinen für 100 Teile? | 5 Minuten
4 | Seerosen verdoppeln täglich ihre Fläche und bedecken nach 48 Tagen den ganzen Teich. Wann war er halb bedeckt? | Nach 47 Tagen
4 | Welcher Buchstabe kommt als Nächstes: M, D, M, D, F, S, …? | S | Anfangsbuchstaben der Wochentage – Sonntag.
5 | Welche Zahl kommt als Nächstes: 1, 11, 21, 1211, 111221, …? | 312211 | Jede Zahl beschreibt die vorherige („eine 1, eine 2, zwei 1en“).
5 | Welcher Buchstabe kommt als Nächstes: E, Z, D, V, F, S, S, …? | A | Eins, Zwei, Drei … Sieben, Acht.
5 | Wie oft schlägt eine Uhr an einem Tag, wenn sie zu jeder vollen Stunde die Stundenzahl schlägt (12-Stunden-Zifferblatt)? | 156 Mal | 2 × (1 + 2 + … + 12) = 2 × 78.
5 | Drei Kisten sind alle falsch beschriftet: „Äpfel“, „Birnen“, „Gemischt“. Aus welcher ziehst du eine Frucht, um alle richtig zu beschriften? | Aus „Gemischt“ | Sie enthält nur eine Sorte – daraus ergeben sich die anderen beiden.
` },
  { id: 'kurios', name: 'Kuriose Fakten', color: '#EAB308', icon: 'star', src: `
1 | Welche Farbe hat die Haut unter dem Fell eines Eisbären? | Schwarz | Das Fell selbst ist eigentlich farblos.
1 | Welches Tier ist zusammen mit dem Emu auf dem Wappen Australiens? | Känguru
1 | Welches Obst schwimmt im Wasser, weil es zu etwa einem Viertel aus Luft besteht? | Der Apfel
1 | Wie viele Beine hat ein Schmetterling? | 6 | Wie alle Insekten.
2 | Welche Farbe hat das Blut von Hummern? | Bläulich | Durch kupferhaltiges Hämocyanin.
2 | Welches Lebensmittel verdirbt praktisch nie und wurde essbar in ägyptischen Gräbern gefunden? | Honig
2 | Welche Tiere halten sich beim Schlafen an den Pfoten, damit sie nicht auseinandertreiben? | Seeotter
2 | Welche Farbe hatten Karotten meist, bevor in den Niederlanden orange Sorten gezüchtet wurden? | Lila (violett)
3 | Auf welchem Planeten dauert ein Tag länger als ein Jahr? | Venus | Eine Drehung dauert 243 Erdtage, ein Umlauf 225.
3 | Welches Insekt kann bis zu eine Woche ohne Kopf überleben? | Die Kakerlake
3 | Welches Tier hat Fingerabdrücke, die denen des Menschen zum Verwechseln ähnlich sind? | Koala
3 | Wie viele Zeitzonen hat China offiziell? | Eine | Obwohl sich das Land über fünf geografische Zeitzonen erstreckt.
4 | Welches Land hat die meisten Inseln der Welt? | Schweden | Rund 267.000 Inseln.
4 | Welches Tier produziert würfelförmigen Kot? | Wombat
4 | Wie lange dauerte der kürzeste Krieg der Geschichte (Großbritannien gegen Sansibar, 1896)? | Etwa 40 Minuten | Je nach Quelle 38 bis 45 Minuten.
4 | Welches Tier kann seinen Magen nach außen stülpen, um Beute zu verdauen? | Seestern
5 | Wie heißt die Angst vor der Zahl 13? | Triskaidekaphobie
5 | Welcher walisische Ort hat mit 58 Buchstaben den längsten Ortsnamen Europas? | Llanfairpwllgwyngyll… (kurz: Llanfair PG)
5 | Wie viele Jahre dauerte der Hundertjährige Krieg tatsächlich? | 116 Jahre | 1337 bis 1453.
5 | Welches Getränk wurde 1886 von einem Apotheker in Atlanta als Arznei erfunden? | Coca-Cola | Von John Stith Pemberton.
` },
  { id: 'weltraum', name: 'Weltraum', color: '#6366F1', icon: 'star', src: `
1 | Wie heißt der Stern im Zentrum unseres Sonnensystems? | Die Sonne
1 | Welcher ist der größte Planet unseres Sonnensystems? | Jupiter
1 | Welcher Planet wird „Roter Planet“ genannt? | Mars
1 | Wer betrat 1969 als erster Mensch den Mond? | Neil Armstrong
2 | Welcher Planet hat die auffälligsten Ringe? | Saturn
2 | Wie heißt unsere Galaxie? | Milchstraße
2 | Welcher Planet ist am weitesten von der Sonne entfernt? | Neptun
2 | Welcher Himmelskörper wurde 2006 vom Planeten zum Zwergplaneten herabgestuft? | Pluto
3 | Wie lange braucht das Sonnenlicht ungefähr bis zur Erde? | Etwa 8 Minuten | Genauer rund 8 Minuten und 20 Sekunden.
3 | Wie hieß der erste künstliche Satellit (1957)? | Sputnik 1
3 | Wie hieß die Hündin, die 1957 als erstes Lebewesen die Erde umkreiste? | Laika | An Bord von Sputnik 2.
3 | Wie heißt die große Nachbargalaxie der Milchstraße? | Andromeda
4 | Wie heißt der höchste bekannte Berg im Sonnensystem? | Olympus Mons | Ein Vulkan auf dem Mars, rund 22 km hoch.
4 | Wie heißt der NASA-Rover, der 2021 mit dem Mini-Hubschrauber Ingenuity auf dem Mars landete? | Perseverance
4 | Wer war der erste Deutsche im All? | Sigmund Jähn | 1978, aus der DDR.
4 | Welcher Stern ist der Sonne am nächsten? | Proxima Centauri | Etwa 4,2 Lichtjahre entfernt.
5 | Welcher ist der größte Mond im Sonnensystem? | Ganymed | Ein Jupitermond – größer als der Merkur.
5 | Welche Raumsonde erreichte 2012 als erstes Menschenwerk den interstellaren Raum? | Voyager 1
5 | Wie heißt die Grenze in 100 km Höhe, ab der meist der Weltraum beginnt? | Kármán-Linie
5 | Wie viele Menschen betraten im Apollo-Programm den Mond? | 12 | Apollo 11 bis 17, 1969–1972.
` },
  { id: 'deutschland', name: 'Deutschland', color: '#EF4444', icon: 'pin', src: `
1 | Welches Tier ist das Wappentier Deutschlands? | Der Adler (Bundesadler)
1 | Welche Farben hat die deutsche Flagge? | Schwarz, Rot, Gold
1 | In welcher Stadt steht die Elbphilharmonie? | Hamburg
1 | Welches Bundesland ist flächenmäßig das größte? | Bayern
2 | Welcher Fluss fließt durch Hamburg? | Elbe
2 | Wie heißt Deutschlands einzige Hochseeinsel? | Helgoland
2 | Welches ist das kleinste Bundesland? | Bremen
2 | In welcher Stadt wurde Ludwig van Beethoven geboren? | Bonn | 1770.
3 | Welche Stadt ist die Hauptstadt von Sachsen? | Dresden
3 | Wie heißt der größte See, der vollständig in Deutschland liegt? | Müritz | Der Bodensee ist größer, liegt aber auch in Österreich und der Schweiz.
3 | Welches Bundesland hat die meisten Einwohner? | Nordrhein-Westfalen
3 | An wie viele Nachbarländer grenzt Deutschland? | 9
4 | Welche Stadt ist die Hauptstadt von Rheinland-Pfalz? | Mainz
4 | In der Nähe welcher Stadt steht die Wartburg, auf der Luther die Bibel übersetzte? | Eisenach
4 | Welcher große Fluss entspringt im Schwarzwald und mündet ins Schwarze Meer? | Donau
4 | Welche Kirche hat mit 161,5 Metern den höchsten Kirchturm der Welt? | Ulmer Münster
5 | Wie heißt der nördlichste Ort Deutschlands auf Sylt? | List
5 | Welches Bundesland hat Schwerin als Landeshauptstadt? | Mecklenburg-Vorpommern
5 | In welchem Jahr wurde das Deutsche Kaiserreich in Versailles gegründet? | 1871
5 | Wie heißt der höchste Berg Deutschlands außerhalb der Alpen? | Feldberg | 1.493 m im Schwarzwald.
` },
  { id: 'mythen', name: 'Mythen & Sagen', color: '#A16207', icon: 'castle', src: `
1 | Wie heißt der Göttervater der griechischen Mythologie? | Zeus
1 | Welches Fabelwesen hat Flügel und speit Feuer? | Drache
1 | Wie heißt das geflügelte Pferd der griechischen Sage? | Pegasus
1 | Mit welcher List eroberten die Griechen Troja? | Mit dem Trojanischen Pferd
2 | Wie heißt der griechische Gott des Meeres? | Poseidon
2 | Welche Gestalt mit Schlangenhaaren versteinert jeden, der sie ansieht? | Medusa
2 | Welcher sagenhafte König besaß das Schwert Excalibur? | König Artus
2 | Wie heißt der römische Liebesgott mit Pfeil und Bogen? | Amor
3 | Wie heißt die Halle der gefallenen Krieger in der nordischen Mythologie? | Walhall
3 | Welcher Held musste zwölf Aufgaben (Arbeiten) erfüllen? | Herakles (Herkules)
3 | Wie heißt der ägyptische Sonnengott? | Ra (Re)
3 | Welcher Titan trägt das Himmelsgewölbe auf seinen Schultern? | Atlas
4 | Wie heißt der Fährmann, der die Toten über den Fluss Styx bringt? | Charon
4 | Welcher Held badete im Blut eines Drachen und war danach bis auf eine Stelle unverwundbar? | Siegfried | Ein Lindenblatt bedeckte seine Schulter.
4 | Wie heißt Odins achtbeiniges Pferd? | Sleipnir
4 | Wer flog mit Flügeln aus Wachs zu nah an die Sonne? | Ikarus
5 | Wie heißt die Weltesche der nordischen Mythologie? | Yggdrasil
5 | Welcher ägyptische Gott mit Schakalkopf wacht über die Toten? | Anubis
5 | Wer muss in der Unterwelt ewig einen Felsblock einen Berg hinaufrollen? | Sisyphos
5 | Wie heißt der dreiköpfige Hund, der den Eingang zur Unterwelt bewacht? | Kerberos (Zerberus)
` },
  { id: 'sprache', name: 'Sprache & Wörter', color: '#DB2777', icon: 'tag', src: `
1 | Wie viele Buchstaben hat das Alphabet (ohne Ä, Ö, Ü und ß)? | 26
1 | Welche Sprache spricht man in Brasilien? | Portugiesisch
1 | Was heißt „Danke“ auf Spanisch? | Gracias
1 | Was ist das Gegenteil von „laut“? | Leise
2 | Was bedeutet das englische Wort „butterfly“? | Schmetterling
2 | Welche Sprache hat die meisten Muttersprachler der Welt? | Chinesisch (Mandarin)
2 | Wie heißt ein Wort, das vorwärts und rückwärts gleich lautet, z. B. „Anna“? | Palindrom
2 | In welcher Sprache heißt „Danke“ „Arigatō“? | Japanisch
3 | Wie viele Fälle hat die deutsche Grammatik? | 4 | Nominativ, Genitiv, Dativ, Akkusativ.
3 | Was bedeutet das lateinische „carpe diem“? | Nutze den Tag
3 | Wie nennt man ein Wort mit gleicher Bedeutung wie ein anderes? | Synonym
3 | Wie heißt die Punktschrift, die blinde Menschen mit den Fingern lesen? | Brailleschrift (Blindenschrift)
4 | Wie heißt das Satzzeichen „;“? | Semikolon (Strichpunkt)
4 | In welchem Land ist Rätoromanisch eine Landessprache? | Schweiz
4 | Wie nennt man ein Kurzwort aus Anfangsbuchstaben, das man wie ein Wort spricht (z. B. NATO)? | Akronym
4 | Wie schreibt man das Wort aus „Schiff“ und „Fahrt“ seit der Rechtschreibreform? | Schifffahrt | Mit drei f.
5 | Welche Sprache spricht man auf den Färöer-Inseln? | Färöisch
5 | Wie heißt die Plansprache, die Ludwik Zamenhof 1887 veröffentlichte? | Esperanto
5 | Aus welcher Sprache stammt das Wort „Roboter“? | Tschechisch | Von „robota“ (Fronarbeit), geprägt 1920 von Karel Čapek.
5 | Was bedeutet das finnische Wort „Sisu“ ungefähr? | Zähe Ausdauer, Durchhaltewillen
` },
  { id: 'verbindet', name: 'Was verbindet sie?', color: '#0D9488', icon: 'scale', src: `
1 | Was verbindet Rot, Gelb und Grün? | Ampelfarben
1 | Was verbindet Mario, Luigi und Peach? | Figuren aus „Super Mario“
1 | Was verbindet Elsa, Anna und Olaf? | „Die Eiskönigin“
1 | Was verbindet Frühling, Sommer und Herbst? | Jahreszeiten
2 | Was verbindet Hamburg, Bremen und Berlin? | Stadtstaaten | Stadt und Bundesland zugleich.
2 | Was verbindet Paul, John, George und Ringo? | The Beatles
2 | Was verbindet Merkur, Venus, Erde und Mars? | Gesteinsplaneten (innere Planeten)
2 | Was verbindet Rhein, Main und Neckar? | Flüsse in Deutschland
3 | Was verbindet Ruby, Python und Java? | Programmiersprachen
3 | Was verbindet Mount Everest, K2 und Kangchendzönga? | Die drei höchsten Berge der Welt
3 | Was verbindet Gold, Silber und Platin? | Edelmetalle
3 | Was verbindet Brasilien, Deutschland und Italien im Fußball? | Mindestens viermal Weltmeister
4 | Was verbindet Kirk, Picard und Janeway? | Captains aus „Star Trek“
4 | Was verbindet Monaco, San Marino und Liechtenstein? | Europäische Zwergstaaten
4 | Was verbindet Athos, Porthos und Aramis? | Die drei Musketiere
4 | Was verbindet Wolfsburg, Ingolstadt und Stuttgart-Zuffenhausen? | Autowerke (VW, Audi, Porsche)
5 | Was verbindet Io, Europa, Ganymed und Kallisto? | Die Galileischen Monde des Jupiter
5 | Was verbindet Bolivien, Paraguay und die Schweiz? | Binnenstaaten ohne Meerzugang
5 | Was verbindet Mozart, Haydn und Schubert? | Österreichische Komponisten
5 | Was verbindet Bohr, Planck und Einstein? | Physik-Nobelpreisträger
` },
  { id: 'erfindungen', name: 'Erfindungen', color: '#F59E0B', icon: 'bulb', src: `
1 | Wer brachte 1879 die erste alltagstaugliche Glühbirne heraus? | Thomas Edison
1 | Welches Fahrzeug erfand Karl Drais 1817? | Die Laufmaschine (Draisine) | Vorläufer des Fahrrads.
1 | Welche Brüder flogen 1903 das erste Motorflugzeug? | Die Gebrüder Wright
1 | Wer baute 1886 das erste Automobil mit Benzinmotor? | Carl Benz
2 | Wer entwickelte um 1450 den Buchdruck mit beweglichen Lettern in Europa? | Johannes Gutenberg
2 | Welche Erfindung stellte Philipp Reis 1861 in Frankfurt vor? | Das Telefon | Alexander Graham Bell ließ es 1876 patentieren.
2 | Wer erfand das Dynamit? | Alfred Nobel | Sein Vermögen finanziert die Nobelpreise.
2 | Welches Spielzeug erfand der Ungar Ernő Rubik 1974? | Den Zauberwürfel
3 | Wer baute 1941 mit dem Z3 den ersten funktionsfähigen programmierbaren Computer? | Konrad Zuse
3 | Wer entwickelte 1796 die erste Pockenimpfung? | Edward Jenner
3 | Wer erfand den Dieselmotor? | Rudolf Diesel
3 | Welches Küchenhelferlein erfand Melitta Bentz 1908? | Den Kaffeefilter
4 | Wer ließ 1873 gemeinsam mit Jacob Davis die Nieten-Jeans patentieren? | Levi Strauss
4 | Wer verbesserte ab 1769 die Dampfmaschine entscheidend? | James Watt
4 | Wer entwickelte den Wechselstrom-Induktionsmotor? | Nikola Tesla
4 | Wer erfand die Kältemaschine, auf der moderne Kühlschränke beruhen? | Carl von Linde
5 | Wer meldete 1968 mit Helmut Gröttrup die Chipkarte zum Patent an? | Jürgen Dethloff
5 | Wer gilt am Fraunhofer-Institut als „Vater“ des MP3-Formats? | Karlheinz Brandenburg
5 | Wer erfand 1938 den Kugelschreiber in seiner modernen Form? | László Bíró
5 | Wer erfand den Blitzableiter? | Benjamin Franklin
` },
  { id: 'werbinich', name: 'Wer bin ich?', color: '#C026D3', icon: 'mask', src: `
1 | Ich bin gelb, krumm, und Affen lieben mich. Was bin ich? | Eine Banane
1 | Ich habe Zähne, beiße aber nie. Was bin ich? | Ein Kamm
1 | Ich wohne in einer Ananas ganz tief im Meer. Wer bin ich? | SpongeBob Schwammkopf
1 | Ich bin grün, lebe in einem Sumpf und bin ein Oger. Wer bin ich? | Shrek
2 | Ich habe eine blitzförmige Narbe und bekomme Post von Eulen. Wer bin ich? | Harry Potter
2 | Ich laufe, habe aber keine Beine; ich habe ein Bett, schlafe aber nie. Was bin ich? | Ein Fluss
2 | Ich bin Detektiv und wohne in der Baker Street 221b. Wer bin ich? | Sherlock Holmes
2 | Je mehr du von mir wegnimmst, desto größer werde ich. Was bin ich? | Ein Loch
3 | Ich wurde 1879 in Ulm geboren und entwickelte die Relativitätstheorie. Wer bin ich? | Albert Einstein
3 | Ich bin die „Queen of Pop“ und sang „Like a Virgin“. Wer bin ich? | Madonna
3 | Ich habe Städte ohne Häuser, Wälder ohne Bäume und Meere ohne Wasser. Was bin ich? | Eine Landkarte
3 | Ich segelte 1492 los, um einen Seeweg nach Indien zu finden. Wer bin ich? | Christoph Kolumbus
4 | Ich war die letzte Pharaonin Ägyptens. Wer bin ich? | Kleopatra
4 | Ich verlor mein Gehör und komponierte trotzdem die 9. Sinfonie. Wer bin ich? | Ludwig van Beethoven
4 | Ich saß 27 Jahre im Gefängnis und wurde danach Präsident Südafrikas. Wer bin ich? | Nelson Mandela
4 | Ich spreche ohne Mund und höre ohne Ohren; ich erwache mit dem Wind. Was bin ich? | Ein Echo
5 | Ich erhielt als erster Mensch zwei Nobelpreise in verschiedenen Naturwissenschaften. Wer bin ich? | Marie Curie | Physik 1903, Chemie 1911.
5 | Ich wurde 1564 in Stratford-upon-Avon geboren und schrieb „Hamlet“. Wer bin ich? | William Shakespeare
5 | Ich malte „Die Sternennacht“ und verkaufte zu Lebzeiten kaum ein Bild. Wer bin ich? | Vincent van Gogh
5 | Ich war Königin von England, unverheiratet, und gab einem ganzen Zeitalter meinen Namen. Wer bin ich? | Elisabeth I.
` },
  { id: 'olympia', name: 'Olympia', color: '#0284C7', icon: 'trophy', src: `
1 | Was wird vor den Spielen im antiken Olympia mit einem Hohlspiegel entzündet? | Das olympische Feuer
1 | Alle wie viele Jahre finden Olympische Sommerspiele statt? | Alle 4 Jahre
1 | Welches Metall gibt es für Platz drei? | Bronze
1 | In welchem Land fanden die Olympischen Spiele der Antike statt? | Griechenland | In Olympia auf der Peloponnes.
2 | Welche Sportart spielt man auf dem Eis mit Besen und Granitsteinen? | Curling
2 | Wer gewann die meisten olympischen Goldmedaillen aller Zeiten? | Michael Phelps | 23 Goldmedaillen im Schwimmen.
2 | In welcher deutschen Stadt fanden 1972 die Sommerspiele statt? | München
2 | Welche Stadt richtete die Sommerspiele 2024 aus? | Paris
3 | Welche Stadt richtet die Sommerspiele 2028 aus? | Los Angeles
3 | Welche Disziplin gehört nicht zum Modernen Fünfkampf: Fechten, Schwimmen, Laufen oder Rudern? | Rudern
3 | In welcher Stadt fanden 1936 die Olympischen Sommerspiele statt? | Berlin
3 | Welches Land gewann bei Winterspielen insgesamt die meisten Medaillen? | Norwegen
4 | Wer gilt als Begründer der modernen Olympischen Spiele? | Pierre de Coubertin
4 | In welcher Stadt fanden 1896 die ersten modernen Olympischen Spiele statt? | Athen
4 | Wer gewann 1936 in Berlin vier Goldmedaillen in der Leichtathletik? | Jesse Owens
4 | Wofür steht das olympische Motto „Citius, altius, fortius“? | Schneller, höher, stärker | Seit 2021 ergänzt um „communiter“ (gemeinsam).
5 | Welcher Mannschaftswettkampf mit einem Seil war bis 1920 olympisch? | Tauziehen
5 | Wo fanden 1924 die ersten Olympischen Winterspiele statt? | Chamonix
5 | Welche Turnerin erhielt 1976 als erste die Note 10,0? | Nadia Comăneci
5 | In welchem Jahr nahm erstmals eine gesamtdeutsche Mannschaft nach der Wiedervereinigung teil? | 1992 | In Albertville (Winter) und Barcelona (Sommer).
` },
];
