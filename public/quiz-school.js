// Schulfragen (Klasse 6–10) für "Wer fliegt?" – Format pro Zeile: Frage | Lösung
const QUIZ_SCHOOL = {
  schule: `
Wie viel ist 15 mal 15? | 225
Wie viel ist 13 mal 7? | 91
Wie viel ist 2 hoch 10? | 1024
Wie viel ist 3 hoch 4? | 81
Wie viel ist 10 hoch 6? | 1.000.000 (eine Million)
Wie viel ist die Wurzel aus 400? | 20
Wie viel ist die dritte Wurzel aus 27? | 3
Wie viel ist die dritte Wurzel aus 1000? | 10
Wie viel ist 0,5 mal 0,5? | 0,25
Wie viel ist ein Drittel plus ein Sechstel? | Ein Halb
Wie viel ist drei Viertel minus ein Halb? | Ein Viertel
Wie viel ist zwei Drittel von 90? | 60
Wie viel sind 20 Prozent von 150? | 30
Wie viel sind 25 Prozent von 80? | 20
Wie viel Prozent sind 3 von 4? | 75 %
Wie viel Prozent sind 1 von 8? | 12,5 %
Ein Pulli kostet 40 € und ist um 25 % reduziert. Was kostet er jetzt? | 30 €
Wie schreibt man 0,75 als Bruch? | 3/4
Wie schreibt man 0,2 als Bruch? | 1/5
Wie schreibt man 3/8 als Dezimalzahl? | 0,375
Wie viel ist −7 plus 12? | 5
Wie viel ist −4 mal −6? | 24
Welche ist die einzige gerade Primzahl? | 2
Ist 97 eine Primzahl? | Ja
Wie viele Primzahlen gibt es zwischen 1 und 20? | 8 (2, 3, 5, 7, 11, 13, 17, 19)
Was ist der größte gemeinsame Teiler von 24 und 36? | 12
Was ist das kleinste gemeinsame Vielfache von 4 und 6? | 12
Was ist das kleinste gemeinsame Vielfache von 6 und 9? | 18
Wie heißt das Ergebnis einer Addition? | Summe
Wie heißt das Ergebnis einer Subtraktion? | Differenz
Wie heißt das Ergebnis einer Division? | Quotient
Wie heißt die Zahl über dem Bruchstrich? | Zähler
Wie heißt die Zahl unter dem Bruchstrich? | Nenner
Wie heißt ein Bruch, bei dem der Zähler größer ist als der Nenner? | Unechter Bruch
Wie heißt die Merkregel für „Punkt vor …“? | Strich (Punkt- vor Strichrechnung)
Wie viel ist 2 + 3 · 4? | 14
Wie viel ist 10 − 2 · 3 + 1? | 5
Wie viel ist 100 geteilt durch 0,5? | 200
Wie viel ist 7 hoch 0? | 1
Wie viel ist 0 hoch 5? | 0
Löse: x + 7 = 15 | x = 8
Löse: 3x = 27 | x = 9
Löse: 2x + 4 = 20 | x = 8
Löse: x/4 = 5 | x = 20
Löse: 5x − 3 = 2x + 9 | x = 4
Löse: x² = 49 | x = 7 oder x = −7
Was ergibt (a + b)²? | a² + 2ab + b² (1. binomische Formel)
Was ergibt (a + b)(a − b)? | a² − b² (3. binomische Formel)
Wie heißt die Formel für die Lösungen einer quadratischen Gleichung umgangssprachlich? | Mitternachtsformel (abc-Formel) bzw. pq-Formel
Wie heißt der Graph einer quadratischen Funktion? | Parabel
Wie heißt der Graph einer linearen Funktion? | Gerade
Was gibt in y = mx + b das m an? | Die Steigung
Was gibt in y = mx + b das b an? | Den y-Achsenabschnitt
Wie heißt der tiefste oder höchste Punkt einer Parabel? | Scheitelpunkt
Wie heißt die waagerechte Achse im Koordinatensystem? | x-Achse (Abszisse)
Wie heißt die senkrechte Achse im Koordinatensystem? | y-Achse (Ordinate)
In welchem Quadranten sind x und y beide negativ? | Im dritten Quadranten
Wie heißt der Satz a² + b² = c²? | Satz des Pythagoras
Ein rechtwinkliges Dreieck hat die Katheten 3 und 4. Wie lang ist die Hypotenuse? | 5
Ein rechtwinkliges Dreieck hat die Katheten 6 und 8. Wie lang ist die Hypotenuse? | 10
Wie heißen die beiden kürzeren Seiten im rechtwinkligen Dreieck? | Katheten
Wie groß ist die Winkelsumme in einem Viereck? | 360°
Wie groß ist die Winkelsumme in einem Fünfeck? | 540°
Wie groß ist jeder Winkel in einem gleichseitigen Dreieck? | 60°
Wie heißt ein Winkel zwischen 90° und 180°? | Stumpfer Winkel
Wie heißt ein Winkel von genau 180°? | Gestreckter Winkel
Wie heißt ein Winkel über 180°? | Überstumpfer Winkel
Wie heißt ein Winkel von 90°? | Rechter Winkel
Wie heißt ein Viereck mit vier gleich langen Seiten, aber ohne rechte Winkel? | Raute (Rhombus)
Wie heißt ein Viereck mit genau einem Paar paralleler Seiten? | Trapez
Wie heißt ein Viereck mit zwei Paaren paralleler Seiten? | Parallelogramm
Wie heißt ein Dreieck mit zwei gleich langen Seiten? | Gleichschenkliges Dreieck
Wie berechnet man den Flächeninhalt eines Rechtecks? | Länge mal Breite
Wie berechnet man den Flächeninhalt eines Dreiecks? | Grundseite mal Höhe geteilt durch 2
Wie berechnet man den Umfang eines Kreises? | 2 · π · r (oder π · d)
Wie berechnet man den Flächeninhalt eines Kreises? | π · r²
Wie berechnet man das Volumen eines Würfels? | Kantenlänge hoch 3
Wie berechnet man das Volumen eines Quaders? | Länge · Breite · Höhe
Wie berechnet man das Volumen eines Zylinders? | π · r² · h
Wie viele Flächen hat eine Pyramide mit quadratischer Grundfläche? | 5
Wie heißt ein Körper mit einer Kreisgrundfläche und einer Spitze? | Kegel
Wie heißt die Strecke vom Mittelpunkt eines Kreises zum Rand? | Radius
Wie heißt die Strecke durch den Mittelpunkt von Rand zu Rand? | Durchmesser
Wie lauten die ersten fünf Stellen von Pi? | 3,1415
Wie viele Quadratzentimeter hat ein Quadratmeter? | 10.000
Wie viele Kubikzentimeter hat ein Liter? | 1000
Wie viele Millimeter hat ein Meter? | 1000
Wie viele Kilogramm hat eine Tonne? | 1000
Ein Auto fährt 60 km/h. Wie weit kommt es in 2,5 Stunden? | 150 km
Wie viele Meter pro Sekunde sind 36 km/h? | 10 m/s
Was ist der Durchschnitt (Mittelwert) von 2, 4, 6 und 8? | 5
Was ist der Median von 1, 3, 7, 9, 20? | 7
Wie hoch ist die Wahrscheinlichkeit, mit einem Würfel eine 6 zu werfen? | 1/6
Wie hoch ist die Wahrscheinlichkeit, bei einem Münzwurf Kopf zu bekommen? | 1/2 (50 %)
Wie hoch ist die Wahrscheinlichkeit, mit zwei Würfeln zwei Sechsen zu werfen? | 1/36
Wie viele Möglichkeiten gibt es, drei Personen in eine Reihe zu stellen? | 6
Wie viel ist die Quersumme von 2026? | 10
Eine Zahl ist durch 3 teilbar, wenn …? | … ihre Quersumme durch 3 teilbar ist
Eine Zahl ist durch 4 teilbar, wenn …? | … die letzten beiden Ziffern eine durch 4 teilbare Zahl bilden
Wie heißt die römische Zahl für 500? | D
Wie heißt die römische Zahl für 1000? | M
Welche Zahl ist MMXXVI? | 2026
Welche Zahl ist XLII? | 42
Welche Zahl ist XC? | 90
Welche Zahl ist 1111 im Binärsystem? | 15
Wie heißt das Rechenprogramm mit Zellen und Tabellen von Microsoft? | Excel
Wie heißt die Lehre vom Wort, Satz und Text im Deutschunterricht? | Grammatik
Wie heißen die vier Fälle im Deutschen? | Nominativ, Genitiv, Dativ, Akkusativ
Nach welchem Fall fragt man mit „Wessen?“ | Genitiv
Nach welchem Fall fragt man mit „Wem?“ | Dativ
Nach welchem Fall fragt man mit „Wen oder was?“ | Akkusativ
Nach welchem Fall fragt man mit „Wer oder was?“ | Nominativ
Welche Wortart ist „schnell“? | Adjektiv
Welche Wortart ist „laufen“? | Verb
Welche Wortart ist „Hund“? | Nomen (Substantiv)
Welche Wortart ist „unter“? | Präposition
Welche Wortart ist „und“? | Konjunktion
Welche Wortart ist „er“? | Pronomen
Welche Wortart ist „gestern“? | Adverb
Wie heißt der lateinische Begriff für das Tunwort? | Verb
Wie heißt der Fachbegriff für das Satzglied, das die Handlung ausführt? | Subjekt
Wie heißt der Fachbegriff für das Satzglied, das aussagt, was getan wird? | Prädikat
Was ist das Subjekt im Satz „Der Hund bellt laut“? | Der Hund
Was ist das Prädikat im Satz „Lisa liest ein Buch“? | liest
Wie heißt die Vergangenheitsform „ich ging“? | Präteritum
Wie heißt die Zeitform „ich bin gegangen“? | Perfekt
Wie heißt die Zeitform „ich war gegangen“? | Plusquamperfekt
Wie heißt die Zeitform „ich werde gehen“? | Futur I
Wie heißt die Zeitform „ich werde gegangen sein“? | Futur II
Wie viele Zeitformen gibt es im Deutschen? | 6
Wie lautet das Präteritum von „schwimmen“? | schwamm
Wie lautet das Präteritum von „denken“? | dachte
Wie lautet das Partizip II von „bringen“? | gebracht
Wie lautet die Steigerung von „gut“? | besser, am besten
Wie lautet die Steigerung von „viel“? | mehr, am meisten
Wie heißen die drei Steigerungsstufen? | Positiv, Komparativ, Superlativ
Was ist der Plural von „Atlas“? | Atlanten (oder Atlasse)
Was ist der Plural von „Museum“? | Museen
Was ist der Plural von „Lexikon“? | Lexika (oder Lexiken)
Schreibt man „das“ oder „dass“: „Ich hoffe, … du kommst“? | dass
Schreibt man „das“ oder „dass“: „Das Buch, … ich lese“? | das
Wie schreibt man richtig: „Standart“ oder „Standard“? | Standard
Wie schreibt man richtig: „Rhytmus“ oder „Rhythmus“? | Rhythmus
Wie schreibt man richtig: „Maschiene“ oder „Maschine“? | Maschine
Wie schreibt man richtig: „Packet“ oder „Paket“? | Paket
Wie schreibt man richtig: „Vorraus“ oder „voraus“? | voraus
Wie schreibt man richtig: „Wiederspruch“ oder „Widerspruch“? | Widerspruch
Was bedeutet „wieder“ mit ie? | Noch einmal
Was bedeutet „wider“ ohne e? | Gegen
Wie heißt ein Wort mit gleicher Bedeutung? | Synonym
Wie heißt ein Wort mit gegenteiliger Bedeutung? | Antonym
Wie heißt ein Wort, das vorwärts und rückwärts gleich gelesen wird? | Palindrom
Wie heißt ein Wort, das einen Laut nachahmt (z. B. „miau“)? | Lautmalerei (Onomatopoesie)
Wie heißt das Stilmittel „Er ist stark wie ein Bär“? | Vergleich
Wie heißt das Stilmittel „Das Leben ist eine Reise“? | Metapher
Wie heißt das Stilmittel, bei dem Dinge menschliche Eigenschaften bekommen? | Personifikation
Wie heißt das Stilmittel „Milch macht müde Männer munter“? | Alliteration
Wie heißt das Stilmittel der starken Übertreibung? | Hyperbel
Wie heißt das Stilmittel, bei dem man das Gegenteil meint? | Ironie
Wie heißt eine Frage, auf die man keine Antwort erwartet? | Rhetorische Frage
Wie heißt die kurze Erzählung mit Tieren und einer Lehre? | Fabel
Wie heißt der Autor vieler bekannter antiker Fabeln? | Äsop
Wie heißt der Fuchs in deutschen Fabeln? | Reineke
Wie heißt der Wolf in deutschen Fabeln? | Isegrim
Wie heißt die Textsorte mit einem unerhörten Ereignis (z. B. von Kleist)? | Novelle
Wie heißt eine Strophe mit vier Zeilen? | Vierzeiler (Quartett)
Wie heißt das Reimschema „aabb“? | Paarreim
Wie heißt das Reimschema „abab“? | Kreuzreim
Wie heißt das Reimschema „abba“? | Umarmender Reim
Wie heißt eine Gedichtform mit 14 Zeilen? | Sonett
Wie heißt das japanische Kurzgedicht mit 5-7-5 Silben? | Haiku
Wie heißt die Erzählperspektive mit „ich“? | Ich-Erzähler
Wie heißt der Erzähler, der alles weiß? | Auktorialer (allwissender) Erzähler
Wie heißen die drei Gattungen der Literatur? | Epik, Lyrik, Dramatik
Zu welcher Gattung gehört ein Gedicht? | Lyrik
Zu welcher Gattung gehört ein Theaterstück? | Dramatik
Wer schrieb „Der Erlkönig“? | Johann Wolfgang von Goethe
Wer schrieb „Die Bürgschaft“? | Friedrich Schiller
Wer schrieb „Die Verwandlung“, in der Gregor zum Käfer wird? | Franz Kafka
Wie heißen die beiden Jungen in „Tschick“? | Maik und Tschick (Andrej)
Mit welchem Auto fahren Maik und Tschick los? | Lada Niva
Wer schrieb „Die Welle“ (Roman)? | Morton Rhue
Wer schrieb „Krabat“? | Otfried Preußler
Wer schrieb „Der Räuber Hotzenplotz“? | Otfried Preußler
Wie heißen die drei ??? | Justus Jonas, Peter Shaw, Bob Andrews
In welcher Stadt wohnen die drei ??? | Rocky Beach
Wer schrieb „Gregs Tagebuch“? | Jeff Kinney
Wie heißt der beste Freund von Greg Heffley? | Rupert (Rowley)
Wie heißt die Heldin in „Die Tribute von Panem“? | Katniss Everdeen
Wer schrieb „Percy Jackson“? | Rick Riordan
Wessen Sohn ist Percy Jackson? | Poseidons
Wer schrieb „Woodwalkers“? | Katja Brandis
Wer schrieb „Die Schule der magischen Tiere“? | Margit Auer
Wie heißt die Zauberschule in „Harry Potter“? | Hogwarts
Wie heißen die vier Häuser von Hogwarts? | Gryffindor, Hufflepuff, Ravenclaw, Slytherin
Wie heißt Harrys Eule? | Hedwig
Wie heißt der Ball, den der Sucher fangen muss? | Goldener Schnatz
Wie heißen Harrys beste Freunde? | Ron Weasley und Hermine Granger
Wie heißt Harrys Erzfeind? | Lord Voldemort
Wie nennt man nicht-magische Menschen bei Harry Potter? | Muggel
Wie heißt das Englisch-Wort für „Hausaufgaben“? | Homework
Wie heißt das Englisch-Wort für „Klassenarbeit / Test“? | Test (exam)
Was heißt „Schmetterling“ auf Englisch? | Butterfly
Was heißt „Eichhörnchen“ auf Englisch? | Squirrel
Was heißt „Kühlschrank“ auf Englisch? | Fridge (refrigerator)
Was heißt „Regenschirm“ auf Englisch? | Umbrella
Was heißt „Bürgersteig“ auf Englisch (britisch)? | Pavement
Was heißt „Bürgersteig“ auf amerikanischem Englisch? | Sidewalk
Was heißt „Handy“ auf Englisch? | Mobile phone (cell phone)
Was bedeutet „Handy“ auf Englisch eigentlich? | Praktisch, handlich
Was heißt „Pommes“ auf britischem Englisch? | Chips
Was heißt „Chips“ auf britischem Englisch? | Crisps
Was heißt „U-Bahn“ in London? | The Underground (The Tube)
Was heißt „U-Bahn“ in New York? | Subway
Was heißt „Fußball“ auf amerikanischem Englisch? | Soccer
Was heißt „Herbst“ auf amerikanischem Englisch? | Fall
Was heißt „Herbst“ auf britischem Englisch? | Autumn
Was ist die Vergangenheitsform von „go“? | went
Was ist die Vergangenheitsform von „see“? | saw
Was ist die Vergangenheitsform von „buy“? | bought
Was ist die Vergangenheitsform von „think“? | thought
Was ist die Vergangenheitsform von „catch“? | caught
Was ist die Vergangenheitsform von „teach“? | taught
Was sind die drei Formen von „write“? | write, wrote, written
Was sind die drei Formen von „take“? | take, took, taken
Was sind die drei Formen von „begin“? | begin, began, begun
Was ist der Plural von „child“? | children
Was ist der Plural von „mouse“? | mice
Was ist der Plural von „tooth“? | teeth
Was ist der Plural von „foot“? | feet
Was ist der Plural von „sheep“? | sheep
Was ist der Plural von „woman“? | women
Was ist das Signalwort für das Present Perfect: „since“ oder „yesterday“? | since
Welche Zeitform braucht man bei „yesterday“? | Simple Past
Welche Zeitform braucht man bei „every day“? | Simple Present
Welche Zeitform beschreibt „I am playing“? | Present Progressive
Was bedeutet „he, she, it – das s muss mit“? | Im Simple Present bekommt das Verb in der 3. Person Singular ein -s
Wie heißt die Steigerung von „good“ auf Englisch? | better, best
Wie heißt die Steigerung von „bad“ auf Englisch? | worse, worst
Was bedeutet „become“ auf Deutsch? | werden (nicht „bekommen“)
Was heißt „bekommen“ auf Englisch? | get (receive)
Was bedeutet „gift“ auf Englisch? | Geschenk
Was bedeutet „chef“ auf Englisch? | Koch
Was bedeutet „brave“ auf Englisch? | Mutig
Was bedeutet „sensible“ auf Englisch? | Vernünftig
Was bedeutet „eventually“ auf Englisch? | Schließlich, letztendlich
Wie heißt die Hauptstadt von Wales? | Cardiff
Wie heißt die Hauptstadt von Nordirland? | Belfast
Welche Länder bilden das Vereinigte Königreich? | England, Schottland, Wales, Nordirland
Was heißt „Hallo, wie geht’s?“ auf Französisch? | Salut, ça va ?
Was heißt „Danke“ auf Französisch? | Merci
Was heißt „Bitte“ auf Französisch? | S’il vous plaît (s’il te plaît)
Was heißt „Ich heiße …“ auf Französisch? | Je m’appelle …
Was heißt „Guten Tag“ auf Spanisch? | Buenos días
Was heißt „Danke“ auf Italienisch? | Grazie
Was heißt „Danke“ auf Polnisch? | Dziękuję
Was heißt „Ja“ auf Russisch? | Da
Wie heißt die Wissenschaft vom Leben? | Biologie
Wie heißt die kleinste Einheit eines Lebewesens? | Zelle
Wie heißt die Steuerzentrale der Zelle? | Zellkern
Wie heißen die „Kraftwerke“ der Zelle? | Mitochondrien
Was haben Pflanzenzellen, Tierzellen aber nicht? | Zellwand, Chloroplasten und große Vakuole
Wie heißen die grünen Teile der Pflanzenzelle für die Fotosynthese? | Chloroplasten
Was brauchen Pflanzen für die Fotosynthese? | Licht, Wasser und Kohlenstoffdioxid
Was entsteht bei der Fotosynthese? | Traubenzucker (Glukose) und Sauerstoff
Welches Gas atmen wir verstärkt aus? | Kohlenstoffdioxid
Welche Geschlechtschromosomen hat ein Mann? | XY
Welche Geschlechtschromosomen hat eine Frau? | XX
Wie heißt der Mönch, der die Vererbungsregeln an Erbsen entdeckte? | Gregor Mendel
Wer stellte die Evolutionstheorie mit natürlicher Auslese auf? | Charles Darwin
Wie heißt der Vorgang, wenn sich eine Raupe zum Schmetterling wandelt? | Metamorphose
Wie heißt das Stadium zwischen Raupe und Schmetterling? | Puppe
Wie heißen die Jungtiere von Fröschen? | Kaulquappen
Zu welcher Tiergruppe gehört der Frosch? | Amphibien (Lurche)
Zu welcher Tiergruppe gehört die Schlange? | Reptilien
Zu welcher Tiergruppe gehört der Wal? | Säugetiere
Zu welcher Tiergruppe gehört die Fledermaus? | Säugetiere
Zu welcher Tiergruppe gehört der Pinguin? | Vögel
Zu welcher Tiergruppe gehört die Spinne? | Spinnentiere
Wie viele Beine haben Insekten? | 6
Wie viele Beine haben Spinnen? | 8
Wie nennt man Tiere mit Wirbelsäule? | Wirbeltiere
Welche fünf Wirbeltierklassen gibt es? | Fische, Amphibien, Reptilien, Vögel, Säugetiere
Wie nennt man Tiere, deren Körpertemperatur sich der Umgebung anpasst? | Wechselwarm
Wie heißt der Winterschlaf-ähnliche Zustand bei Reptilien? | Winterstarre
Wie heißt die Abfolge „Gras → Hase → Fuchs“? | Nahrungskette
Wie heißen Lebewesen, die tote Stoffe zersetzen? | Destruenten (Zersetzer)
Wie heißt das größte Organ des Menschen? | Haut
Wie heißt der Farbstoff der roten Blutkörperchen? | Hämoglobin
Wie viele Kammern hat das menschliche Herz? | 4 (2 Vorhöfe, 2 Kammern)
Wie heißen Blutgefäße, die vom Herzen wegführen? | Arterien
Wie heißen Blutgefäße, die zum Herzen hinführen? | Venen
Welche Organe filtern das Blut und bilden Urin? | Nieren
Wo wird die Nahrung hauptsächlich aufgenommen? | Im Dünndarm
Wie heißt das Loch in der Mitte des Auges? | Pupille
Wie heißen die Nährstoffe neben Fetten und Eiweißen? | Kohlenhydrate
Welche Krankheit bekamen Seefahrer früher durch Vitamin-C-Mangel? | Skorbut
Was hilft gegen Bakterien, aber nicht gegen Viren? | Antibiotika
Wie heißt die größte Drüse des Menschen? | Leber
Wie heißen die Botenstoffe im Körper, z. B. Adrenalin? | Hormone
Wie heißt die Phase, in der Jugendliche geschlechtsreif werden? | Pubertät
Wie heißt die Wissenschaft von der Erde und den Ländern im Schulfach? | Erdkunde (Geografie)
Wie heißen die vier Himmelsrichtungen? | Norden, Osten, Süden, Westen
Wie heißt die gedachte Linie, die die Erde in Nord- und Südhalbkugel teilt? | Äquator
Wie heißen die Linien von Pol zu Pol? | Längengrade (Meridiane)
Durch welche Stadt verläuft der Nullmeridian? | Greenwich (London)
Wie heißen die Linien parallel zum Äquator? | Breitengrade
Wie heißen die fünf Ozeane? | Pazifik, Atlantik, Indischer, Arktischer und Südlicher Ozean
Wie heißt der zweitgrößte Ozean? | Atlantik
Wie heißen die drei Stadtstaaten in Deutschland? | Berlin, Hamburg, Bremen
Welches ist das größte Bundesland nach Fläche? | Bayern
Welches ist das bevölkerungsreichste Bundesland? | Nordrhein-Westfalen
Wie hoch ist die Zugspitze ungefähr? | 2962 m
Wie heißt der größte See an der deutschen Grenze? | Bodensee
An welche drei Länder grenzt der Bodensee? | Deutschland, Österreich, Schweiz
Welche Länder grenzen an Deutschland? | Dänemark, Polen, Tschechien, Österreich, Schweiz, Frankreich, Luxemburg, Belgien, Niederlande
Wie heißt die größte deutsche Insel? | Rügen
Wie heißt die nördlichste deutsche Insel? | Sylt
Wie heißt die Hochseeinsel in der Nordsee? | Helgoland
Wie heißt das Gebiet an der Nordsee, das bei Ebbe trockenfällt? | Wattenmeer
Wie heißt es, wenn das Wasser an der Küste steigt? | Flut
Wie heißt es, wenn das Wasser an der Küste sinkt? | Ebbe
Was verursacht Ebbe und Flut? | Vor allem die Anziehungskraft des Mondes
Auf welchen zwei Kontinenten liegt die Türkei? | Europa und Asien
Auf welchen zwei Kontinenten liegt Russland? | Europa und Asien
Welche Wüste ist insgesamt die größte, wenn man Kältewüsten mitzählt? | Antarktis
Wie heißt die Hauptstadt der USA? | Washington, D.C.
Wie heißen die Klimazonen von Äquator zu Pol? | Tropen, Subtropen, gemäßigte Zone, kalte Zone (Polarzone)
In welcher Klimazone liegt Deutschland? | Gemäßigte Zone
Wie heißt die Erdschicht, auf der wir leben? | Erdkruste
Wie heißen die großen Platten, aus denen die Erdkruste besteht? | Kontinentalplatten (tektonische Platten)
Wie heißt flüssiges Gestein im Erdinneren? | Magma
Wie heißt flüssiges Gestein, das aus einem Vulkan austritt? | Lava
Mit welcher Skala misst man die Stärke von Erdbeben? | Richterskala (Momenten-Magnituden-Skala)
Wie heißt eine riesige Welle nach einem Seebeben? | Tsunami
Wie heißt ein tropischer Wirbelsturm im Atlantik? | Hurrikan
Wie heißt ein tropischer Wirbelsturm im Pazifik (Asien)? | Taifun
Wie heißt der Gasmantel um die Erde? | Atmosphäre
Wie viel Prozent der Luft sind Sauerstoff? | Rund 21 %
Wie heißt der Effekt, durch den die Erde sich wegen bestimmter Gase erwärmt? | Treibhauseffekt
Welches Gas gilt als wichtigstes menschengemachtes Treibhausgas? | Kohlenstoffdioxid (CO₂)
Wie heißt das Klimaabkommen von 2015? | Pariser Abkommen
Auf wie viel Grad soll die Erderwärmung laut Paris möglichst begrenzt werden? | 1,5 °C (deutlich unter 2 °C)
Nenne drei erneuerbare Energien. | Z. B. Sonne, Wind, Wasser (auch Biomasse, Erdwärme)
Wie heißt die Bewegung von Schülern für den Klimaschutz? | Fridays for Future
Wer gründete die Schulstreik-Bewegung für das Klima? | Greta Thunberg
Wie heißt der Kreislauf von Verdunstung, Wolken und Regen? | Wasserkreislauf
Wie heißt der sonnennächste Planet? | Merkur
Wie heißt der Planet mit den auffälligsten Ringen? | Saturn
Welcher Planet heißt „Roter Planet“? | Mars
Welcher Himmelskörper verlor 2006 den Planetenstatus? | Pluto
Wie lautet die Merkregel für die Planeten? | „Mein Vater erklärt mir jeden Sonntag unseren Nachthimmel“
Warum gibt es Jahreszeiten? | Weil die Erdachse geneigt ist
Wie heißt es, wenn der Mond die Sonne verdeckt? | Sonnenfinsternis
Wie heißt es, wenn die Erde ihren Schatten auf den Mond wirft? | Mondfinsternis
Was bedeutet ISS? | Internationale Raumstation
Wie heißt die US-Raumfahrtbehörde? | NASA
Wie heißt die Einheit für Kraft? | Newton
Wie heißt die Einheit für Energie? | Joule
Wie heißt die Einheit für elektrische Stromstärke? | Ampere
Wie heißt das Ohmsche Gesetz? | U = R · I
Welches Metall leitet Strom besonders gut und steckt in Kabeln? | Kupfer
Wie heißen Stoffe, die Strom nicht leiten? | Isolatoren (Nichtleiter)
Wie heißen die beiden Pole eines Magneten? | Nordpol und Südpol
Ziehen sich gleiche Magnetpole an oder stoßen sie sich ab? | Sie stoßen sich ab
Wie heißt die tiefste mögliche Temperatur? | Absoluter Nullpunkt (−273,15 °C, 0 Kelvin)
Wie heißen die drei Aggregatzustände? | Fest, flüssig, gasförmig
Wie heißt der Übergang von flüssig zu gasförmig? | Verdampfen (Sieden, Verdunsten)
Wie heißt der Übergang von gasförmig zu flüssig? | Kondensieren
Wie heißt der direkte Übergang von fest zu gasförmig? | Sublimieren
Warum sieht man den Blitz vor dem Donner? | Weil Licht viel schneller ist als Schall
Wie kann man die Entfernung eines Gewitters schätzen? | Sekunden zwischen Blitz und Donner durch 3 teilen = Kilometer
In welche Farben zerlegt ein Prisma weißes Licht? | In die Regenbogenfarben (Spektralfarben)
Wie heißt die Kraft, die alles zur Erde zieht? | Schwerkraft (Gravitation)
Wie heißt die Kraft, die Bewegung bremst, wenn Dinge aneinander reiben? | Reibung
Wer formulierte die Gesetze der Bewegung und Schwerkraft? | Isaac Newton
Wer stellte die Relativitätstheorie auf? | Albert Einstein
Warum schwimmt Eis auf Wasser? | Weil Eis eine geringere Dichte hat als Wasser
Wie heißt ein einfaches Werkzeug, mit dem man schwere Dinge anhebt (Wippe-Prinzip)? | Hebel
Wie heißt das chemische Symbol für Wasser? | H₂O
Wie heißt das chemische Symbol für Wasserstoff? | H
Wie heißt das chemische Symbol für Kohlenstoff? | C
Wie heißt die Formel von Kohlenstoffdioxid? | CO₂
Wie heißt Kochsalz chemisch? | Natriumchlorid (NaCl)
Welches Element hat die Ordnungszahl 6? | Kohlenstoff
Wie heißt die Tabelle aller chemischen Elemente? | Periodensystem
Wer gilt als Erfinder des Periodensystems? | Dmitri Mendelejew
Wie heißen die Edelgase (zwei Beispiele)? | Z. B. Helium, Neon, Argon
Mit welchem Gas füllt man Luftballons, damit sie schweben? | Helium
Aus welchen Teilchen besteht ein Atom? | Protonen, Neutronen, Elektronen
Welche Ladung hat ein Elektron? | Negativ
Welche Ladung hat ein Proton? | Positiv
Wo befinden sich Protonen und Neutronen? | Im Atomkern
Wie heißt der pH-Wert von neutralem Wasser? | 7
Ist ein pH-Wert von 2 sauer oder basisch? | Sauer
Ist Zitronensaft sauer oder basisch? | Sauer
Ist Seife eher sauer oder basisch? | Basisch
Welcher Farbstoff zeigt an, ob etwas sauer oder basisch ist (Beispiel)? | Indikator, z. B. Universalindikator oder Rotkohlsaft
Was entsteht, wenn Säure und Lauge reagieren? | Salz und Wasser (Neutralisation)
Was braucht ein Feuer zum Brennen? | Brennstoff, Sauerstoff und Zündtemperatur
Wie heißt das Dreieck aus Brennstoff, Sauerstoff und Hitze? | Verbrennungsdreieck (Branddreieck)
Was entsteht, wenn Eisen mit Sauerstoff und Wasser reagiert? | Rost
Wie trennt man Salz von Wasser? | Durch Verdampfen (Eindampfen)
Wie trennt man Sand von Wasser? | Durch Filtrieren
Am Ende welches Erdzeitalters starben die Dinosaurier aus? | Ende der Kreidezeit
Wie heißt das Zeitalter der Steinwerkzeuge? | Steinzeit
Welche Zeitalter folgten auf die Steinzeit? | Bronzezeit und Eisenzeit
Wie heißt der berühmte Gletschermann aus den Ötztaler Alpen? | Ötzi
Wie heißen die Herrscher im alten Ägypten? | Pharaonen
Wie heißt die Schrift der alten Ägypter? | Hieroglyphen
Wie heißt der Pharao mit dem berühmten Goldschatz (1922 entdeckt)? | Tutanchamun
Wo stehen die bekanntesten Pyramiden? | In Gizeh (Ägypten)
Wie heißt die Figur mit Löwenkörper und Menschenkopf in Gizeh? | Sphinx
Wie hieß der Fluss, von dem das alte Ägypten lebte? | Nil
Wie heißen die Götter der Griechen auf dem Olymp (Oberhaupt)? | Zeus
Wie heißt die griechische Göttin der Weisheit? | Athene
Wie heißt der Held, der zehn Jahre nach dem Trojanischen Krieg heimkehrte? | Odysseus
Mit welcher List wurde Troja eingenommen? | Mit dem Trojanischen Pferd
Wie heißt der Held mit den zwölf Aufgaben? | Herakles (Herkules)
Wo fanden die Olympischen Spiele der Antike statt? | In Olympia
In welcher Stadt entstand die erste Demokratie? | Athen
Was bedeutet „Demokratie“ übersetzt? | Herrschaft des Volkes
Wann wurde Rom der Sage nach gegründet? | 753 v. Chr.
Wie heißen die Zwillinge, die Rom gegründet haben sollen? | Romulus und Remus
Welches Tier zog Romulus und Remus der Sage nach groß? | Eine Wölfin
Wie hieß der römische Feldherr, der 44 v. Chr. ermordet wurde? | Gaius Julius Caesar
Wie hieß die Grenzbefestigung der Römer in Germanien? | Limes
Welche Schlacht im Jahr 9 n. Chr. verloren die Römer gegen die Germanen? | Varusschlacht (Schlacht im Teutoburger Wald)
Wie hieß der germanische Anführer der Varusschlacht? | Arminius (Hermann)
Wie hieß die Sprache der Römer? | Latein
Wie heißt die Zeit zwischen Antike und Neuzeit? | Mittelalter
Wie hießen die Kriegszüge ins Heilige Land im Mittelalter? | Kreuzzüge
Wie heißen die drei Stände im Mittelalter? | Klerus (Geistliche), Adel, Bauern (Dritter Stand)
Wie heißt das System von Lehnsherr und Vasall? | Lehnswesen (Feudalismus)
Wie hieß die Pestwelle im 14. Jahrhundert? | Schwarzer Tod
Wie hieß die Ausbildungsstufe vor dem Ritter? | Knappe (davor Page)
Wie heißt der Hauptturm einer Burg? | Bergfried
Wann erfand Gutenberg ungefähr den Buchdruck? | Um 1450
Wer segelte 1492 nach Amerika? | Christoph Kolumbus
Wie hießen die drei Schiffe von Kolumbus? | Santa María, Pinta, Niña
Wer veröffentlichte 1517 die 95 Thesen? | Martin Luther
An welche Kirche soll Luther die Thesen geschlagen haben? | Schlosskirche Wittenberg
Wie heißt die Bewegung, die Luther auslöste? | Reformation
Wer übersetzte die Bibel ins Deutsche (bekannte Übersetzung)? | Martin Luther
Wie heißt die Epoche, in der man auf Vernunft setzte (18. Jh.)? | Aufklärung
Welcher Philosoph sagte „Habe Mut, dich deines eigenen Verstandes zu bedienen“? | Immanuel Kant
Welches Gefängnis wurde 1789 in Paris gestürmt? | Die Bastille
Wie lautet das Motto der Französischen Revolution? | Freiheit, Gleichheit, Brüderlichkeit
Wo erlitt Napoleon 1815 seine letzte Niederlage? | Waterloo
Wie heißt die Zeit des Wandels durch Maschinen und Fabriken? | Industrialisierung (Industrielle Revolution)
In welchem Land begann die Industrialisierung? | England (Großbritannien)
Welche Erfindung trieb die Industrialisierung besonders an? | Die Dampfmaschine
Wann fuhr die erste deutsche Eisenbahn? | 1835
Zwischen welchen Städten fuhr die erste deutsche Eisenbahn? | Nürnberg und Fürth
Wie hieß die erste deutsche Lokomotive? | Adler
Wann wurde das Deutsche Kaiserreich gegründet? | 1871
Wie hieß der erste Reichskanzler des Kaiserreichs? | Otto von Bismarck
Wie nannte man Bismarck? | Den Eisernen Kanzler
Wie heißt der Friedensvertrag nach dem Ersten Weltkrieg? | Versailler Vertrag
Wann kamen die Nationalsozialisten an die Macht? | 1933
Wann endete der Zweite Weltkrieg in Europa? | 8. Mai 1945
Wie heißt der Völkermord an den europäischen Juden? | Holocaust (Shoah)
Wie hieß das größte deutsche Vernichtungslager? | Auschwitz-Birkenau
Wie heißt das jüdische Mädchen, dessen Tagebuch weltberühmt wurde? | Anne Frank
Wie hieß die Widerstandsgruppe um Sophie und Hans Scholl? | Die Weiße Rose
Wer verübte am 20. Juli 1944 ein Attentat auf Hitler? | Claus Schenk Graf von Stauffenberg
In welche vier Zonen wurde Deutschland nach 1945 geteilt? | Amerikanische, britische, französische, sowjetische Zone
Wann trat das Grundgesetz in Kraft? | 23. Mai 1949
Wie hieß die Luftversorgung West-Berlins 1948/49? | Berliner Luftbrücke
Wie nannte man die Flugzeuge der Luftbrücke? | Rosinenbomber
Wann fiel die Berliner Mauer? | 9. November 1989
Wann war die Deutsche Wiedervereinigung? | 3. Oktober 1990
Wie heißt der Nationalfeiertag in Deutschland? | Tag der Deutschen Einheit (3. Oktober)
Wie nannte man den Konflikt zwischen USA und Sowjetunion ohne direkten Krieg? | Kalter Krieg
Wie hieß das Militärbündnis des Westens? | NATO
Wie hieß das Militärbündnis des Ostblocks? | Warschauer Pakt
Wie hieß die Partei, die die DDR regierte? | SED
Mit welchem Ruf demonstrierten DDR-Bürger 1989? | „Wir sind das Volk!“
Wer war der bekannte US-Bürgerrechtler mit der Rede „I have a dream“? | Martin Luther King
Wie hieß der indische Freiheitskämpfer mit gewaltlosem Widerstand? | Mahatma Gandhi
Wann wurde die Europäische Union (unter diesem Namen) gegründet? | 1993 (Vertrag von Maastricht)
Welches Land trat 2020 aus der EU aus? | Großbritannien
Wie heißt die Hymne der EU? | „Ode an die Freude“ (Beethoven)
Wie heißt das Parlament in Deutschland? | Bundestag
Wie heißt die Vertretung der Bundesländer? | Bundesrat
Wer ist das Staatsoberhaupt in Deutschland? | Der Bundespräsident
Wer leitet die Bundesregierung? | Der Bundeskanzler
Wer wählt den Bundespräsidenten? | Die Bundesversammlung
Wie lange ist die Amtszeit des Bundespräsidenten? | 5 Jahre
Wofür ist die Zweitstimme? | Für eine Partei (Landesliste)
Wie viel Prozent braucht eine Partei, um in den Bundestag zu kommen? | 5 % (Fünf-Prozent-Hürde)
Wie heißt das Gericht, das über das Grundgesetz wacht? | Bundesverfassungsgericht
Wie heißen die drei Gewalten im Staat? | Legislative, Exekutive, Judikative
Wie nennt man die Trennung der drei Gewalten? | Gewaltenteilung
Welche Gewalt ist für Gesetze zuständig? | Legislative (Gesetzgebung)
Welche Gewalt sind die Gerichte? | Judikative (Rechtsprechung)
Ab welchem Alter ist man in Deutschland strafmündig? | 14
Ab welchem Alter ist man voll geschäftsfähig? | 18
Wie heißt das Gesetz, das z. B. Alkohol für Jugendliche regelt? | Jugendschutzgesetz
Ab welchem Alter darf man in Deutschland den Mofa-Führerschein machen? | 15
Ab welchem Alter darf man in Deutschland den Autoführerschein (begleitet) machen? | 17
Wie heißt die Organisation, die weltweit für Frieden sorgen soll? | UNO (Vereinte Nationen)
Wie heißt das Kinderhilfswerk der UNO? | UNICEF
Wo hat die UNO ihren Hauptsitz? | New York
Wie heißt das Recht, das Kindern weltweit zusteht (UN-Abkommen)? | UN-Kinderrechtskonvention
Wie heißt der Tag der Kinderrechte in Deutschland (Weltkindertag)? | 20. September
Wie heißt das Wirtschaftssystem in Deutschland? | Soziale Marktwirtschaft
Was ist ein Girokonto? | Ein Konto für den täglichen Zahlungsverkehr
Was ist „Taschengeldparagraf“? | Kinder dürfen kleine Käufe mit ihrem Taschengeld selbst tätigen
Was bedeutet „Brutto“ beim Lohn? | Der Lohn vor Abzug von Steuern und Abgaben
Was bedeutet „Netto“ beim Lohn? | Was nach Abzügen übrig bleibt
Wie heißt ein Unternehmen, dessen Anteile man an der Börse kaufen kann? | Aktiengesellschaft (AG)
Wie heißt das Fach mit Religion als Alternative? | Ethik
Wie heißen die fünf Weltreligionen? | Christentum, Islam, Judentum, Hinduismus, Buddhismus
Wie heißt das Gotteshaus im Islam? | Moschee
Wie heißt das Gotteshaus im Judentum? | Synagoge
Wie heißt der Ruhetag im Judentum? | Sabbat (Schabbat)
Welche Stadt ist für Juden, Christen und Muslime heilig? | Jerusalem
Was feiern Christen an Ostern? | Die Auferstehung Jesu
Was feiern Christen an Weihnachten? | Die Geburt Jesu
Was feiern Christen an Pfingsten? | Die Sendung des Heiligen Geistes
Wie viele Jünger (Apostel) hatte Jesus? | 12
Wie heißen die ersten fünf Bücher der Bibel zusammen? | Die fünf Bücher Mose (Tora, Pentateuch)
Wie viele Gebote gibt es laut Bibel? | 10
Wie heißt der Musik-Takt mit drei Schlägen pro Takt (z. B. Walzer)? | 3/4-Takt
Wie viele Linien hat ein Notensystem? | 5
Wie heißt der Notenschlüssel für hohe Töne? | Violinschlüssel
Wie heißt der Notenschlüssel für tiefe Töne? | Bassschlüssel
Wie viele Tasten hat ein normales Klavier? | 88
Wie heißen die Töne der C-Dur-Tonleiter? | C, D, E, F, G, A, H, C
Wie heißt eine Note, die vier Schläge dauert? | Ganze Note
Wie heißt eine Note, die zwei Schläge dauert? | Halbe Note
Wie viele Saiten hat eine Geige? | 4
Zu welcher Instrumentengruppe gehört die Trompete? | Blechblasinstrumente
Zu welcher Instrumentengruppe gehört die Querflöte? | Holzblasinstrumente
Wer komponierte „Für Elise“? | Ludwig van Beethoven
Aus welcher Stadt kam Mozart? | Salzburg
Wie heißen die drei Grundfarben im Farbkasten (Malen)? | Rot (Magenta), Gelb, Blau (Cyan)
Welche Farbe entsteht aus Rot und Blau? | Violett (Lila)
Wie heißt die Komplementärfarbe zu Rot? | Grün
Wie heißt der Kunststil von Picasso mit Würfelformen? | Kubismus
Wie heißt das Fach mit Computern und Programmieren? | Informatik
Wie heißt die kleinste Informationseinheit im Computer? | Bit
Wie viele Bit sind ein Byte? | 8
Was ist größer: ein Gigabyte oder ein Megabyte? | Ein Gigabyte
Wie viele Megabyte sind ungefähr ein Gigabyte? | 1000 (genau 1024 bei binärer Zählung)
Was bedeutet „CPU“? | Central Processing Unit (Prozessor)
Was bedeutet „RAM“? | Arbeitsspeicher (Random Access Memory)
Was bedeutet „www“? | World Wide Web
Wie heißt die bunte Blockprogrammiersprache für Kinder? | Scratch
Wie heißt eine bekannte Programmiersprache mit Schlangen-Namen? | Python
Was ist ein sicheres Passwort? | Lang, mit Groß- und Kleinbuchstaben, Zahlen und Sonderzeichen
Was bedeutet „Cybermobbing“? | Beleidigen oder Bloßstellen anderer über das Internet
Was ist Zwei-Faktor-Authentifizierung? | Anmeldung mit Passwort und einem zweiten Nachweis (z. B. Code aufs Handy)
Was ist eine „Fake News“? | Eine absichtlich falsche Nachricht
Was bedeutet „KI“? | Künstliche Intelligenz
Wie heißt der bekannte KI-Chatbot von OpenAI? | ChatGPT
Wie heißt der KI-Assistent von Anthropic? | Claude
Wie heißt das Betriebssystem von iPhones? | iOS
Wie heißt das Handy-Betriebssystem von Google? | Android
Wie heißt das Spiel, in dem man Blöcke abbaut und baut? | Minecraft
Wie heißt der Standard-Spieler in Minecraft? | Steve (und Alex)
Wie heißt das grüne Monster in Minecraft, das explodiert? | Creeper
Wie heißt die Dimension mit Lava und Ghasts in Minecraft? | Nether
Wie heißt der Endboss in Minecraft? | Enderdrache
Welches Material braucht man für das beste Werkzeug in Minecraft (seit 1.16)? | Netherit
Wie heißen die großen schwarzen Gestalten, die man nicht anschauen soll (Minecraft)? | Endermen
Wie heißt die Spielwährung in Fortnite? | V-Bucks
Wie heißt der Bus, aus dem man in Fortnite springt? | Battle Bus (Schlachtenbus)
Wie heißt die Plattform, auf der man Spiele von anderen Nutzern spielt, mit „Robux“? | Roblox
Wie heißt die Währung in Roblox? | Robux
Wie heißt das Fußballspiel von EA seit 2023? | EA Sports FC
Wie hieß das EA-Fußballspiel vorher? | FIFA
Wie heißt der Spielmodus mit Kartenpacks in EA FC? | Ultimate Team
Wie heißt das Autorennspiel von Nintendo? | Mario Kart
Wie heißt der grüne Dino, auf dem Mario reitet? | Yoshi
Wie heißt das Pokémon-Spiel fürs Handy, bei dem man draußen sammelt? | Pokémon GO
Wie heißt das Handyspiel, in dem man mit Truppen Dörfer angreift (Supercell)? | Clash of Clans
Wie heißt das Kartenkampf-Spiel von Supercell mit Königen und Türmen? | Clash Royale
Wie heißt das Supercell-Spiel mit 3-gegen-3-Kämpfen und „Brawlern“? | Brawl Stars
Wie heißt das Handyspiel mit Bonbons, die man in Reihen tauscht? | Candy Crush
Wie heißt das Spiel, in dem man vor einem Zug über Gleise rennt? | Subway Surfers
Wie heißt das Spiel mit Vögeln, die man auf Schweine schießt? | Angry Birds
In welchem Spiel muss die Crew den „Impostor“ finden? | Among Us
Wie heißt das Horrorspiel mit dem blauen Monster „Huggy Wuggy“? | Poppy Playtime
Auf welcher Plattform spielt man „Adopt Me!“? | Roblox
Wie heißt der Streamer- und YouTube-Star „MrBeast“ mit echtem Namen? | Jimmy Donaldson
Wie heißt die Schokoladenmarke von MrBeast? | Feastables
Wie heißt der deutsche Let’s Player „Gronkh“ mit echtem Namen? | Erik Range
Wie heißt der YouTuber mit der Serie „7 vs. Wild“? | Fritz Meinecke
Was ist „7 vs. Wild“? | Eine Survival-Show, in der Teilnehmer allein in der Wildnis überleben
Wie heißt der Fußball-YouTuber und Streamer mit „Eli“-Kanal? | Elias Nerlich
Wie heißt der Spieler, der die Baller League mitgegründet hat (Ex-Nationalspieler)? | Mats Hummels (mit Lukas Podolski)
Was ist die „Icon League“? | Eine Hallenfußball-Liga, mitgegründet von Toni Kroos und Elias Nerlich
Wie heißt die Funktion, bei der Instagram-Beiträge nach 24 Stunden verschwinden? | Story
Wie heißen kurze Videos auf YouTube? | Shorts
Wie heißen kurze Videos auf Instagram? | Reels
Was bedeutet „Like“? | „Gefällt mir“
Was bedeutet „Follower“? | Jemand, der einem Account folgt
Was bedeutet „viral gehen“? | Sich extrem schnell im Internet verbreiten
Was bedeutet „Clickbait“? | Ein reißerischer Titel, der nur Klicks bringen soll
Was bedeutet „Spoiler“? | Verraten, wie etwas ausgeht
Was bedeutet „Aura“ in der Jugendsprache? | Ausstrahlung, Coolness
Was bedeutet „Bro“? | Bruder, Kumpel
Was bedeutet „W“ und „L“ in der Jugendsprache? | Win (Sieg) und Loss (Niederlage)
Was bedeutet „Sigma“ in der Jugendsprache? | Ein cooler Einzelgänger
Was bedeutet „Skibidi“? | Ein Unsinnswort aus der YouTube-Serie „Skibidi Toilet“
Was bedeutet „Brainrot“? | Sinnloser Internet-Inhalt, der angeblich das Hirn verfaulen lässt
Was bedeutet „wallah“? | „Ich schwöre“
Was war das Jugendwort des Jahres 2024? | Aura
Was war das Jugendwort des Jahres 2020? | Lost
Was bedeutet „gönn dir“? | Mach ruhig, genieß es
Was bedeutet „OMG“? | Oh my God
Was bedeutet „BRB“? | Be right back (bin gleich zurück)
Was bedeutet „IDK“? | I don’t know (ich weiß nicht)
Was bedeutet „BFF“? | Best friends forever
Was bedeutet „POV“? | Point of view (Perspektive)
Was bedeutet „FYP“ auf TikTok? | For You Page (Für-dich-Seite)
Wie heißt der Rapper hinter „Bratans“ und „Bonnie & Clyde“? | Luciano
Wie heißt die Sängerin von „Anti-Hero“ und „Shake It Off“? | Taylor Swift
Wie heißt die Welttournee von Taylor Swift 2023–2024? | The Eras Tour
Wie heißt die Sängerin von „Bad Guy“? | Billie Eilish
Wie heißt der Bruder von Billie Eilish, mit dem sie Musik macht? | Finneas
Wie heißt der Sänger von „Blinding Lights“? | The Weeknd
Wie heißt der Sänger von „Shape of You“? | Ed Sheeran
Wie heißt die Sängerin von „Flowers“ (2023)? | Miley Cyrus
Wie hieß Miley Cyrus’ Rolle in einer Disney-Serie? | Hannah Montana
Wie heißt die Sängerin von „Drivers License“? | Olivia Rodrigo
Wie heißt die Sängerin von „Espresso“ (2024)? | Sabrina Carpenter
Wie heißt der Song von Lady Gaga und Bruno Mars 2024? | Die with a Smile
Wie heißt die K-Pop-Boygroup mit Jungkook und V? | BTS
Wie heißt die K-Pop-Girlgroup mit Lisa und Jennie? | Blackpink
Wie heißt der Netflix-Animationsfilm 2025 über eine K-Pop-Girlgroup, die Dämonen jagt? | KPop Demon Hunters
Wie heißt die Girlgroup in „KPop Demon Hunters“? | HUNTR/X
Aus welchem Film stammt der Song „Golden“? | KPop Demon Hunters
Wie heißt der deutsche ESC-Wettbewerb international? | Eurovision Song Contest
Welches Land gewann den ESC 2024? | Schweiz (Nemo)
Welches Land gewann den ESC 2025? | Österreich (JJ)
Wie heißt die Netflix-Serie mit „Upside Down“ und Eleven? | Stranger Things
In welcher Stadt spielt „Stranger Things“? | Hawkins (Indiana)
Wie heißt die Netflix-Serie mit Wednesday Addams? | Wednesday
Wie heißt die Schule in „Wednesday“? | Nevermore Academy
Wie heißt die Hand, die bei der Addams Family herumläuft? | Eiskalte Hand (Thing)
Wie heißt die Netflix-Serie, in der Menschen in Kinderspielen um Geld spielen? | Squid Game
Wie heißt die Netflix-Serie über Piraten mit Strohhut (Realverfilmung)? | One Piece
Wie heißt der Ninja mit dem Fuchsgeist im Anime? | Naruto Uzumaki
Wie heißt der Anime mit Riesen, die Menschen fressen? | Attack on Titan
Wie heißt der Anime mit Goku? | Dragon Ball
Wie heißt der Anime, in dem ein Junge einen Dämonen-jagenden Schwertkämpfer wird (Tanjiro)? | Demon Slayer
Wie heißt der Anime mit „Death Note“-Heft? | Death Note
Wie heißt der Disney-Film mit der Eiskönigin Elsa? | Die Eiskönigin (Frozen)
Wie heißt Elsas Schwester? | Anna
Wie heißt der Pixar-Film über Emotionen im Kopf? | Alles steht Kopf (Inside Out)
Welche neue Emotion kommt in „Alles steht Kopf 2“ dazu (Hauptfigur)? | Zweifel (Anxiety)
Wie heißt der Film über die Puppe Barbie 2023 mit Margot Robbie? | Barbie
Wie heißt der Film über die Erfindung der Atombombe 2023? | Oppenheimer
Wie heißt der Superheld, dessen Alter Ego Peter Parker ist? | Spider-Man
Wie heißt der Superheld, dessen Alter Ego Bruce Wayne ist? | Batman
Wie heißt der Superheld, dessen Alter Ego Tony Stark ist? | Iron Man
Wie heißt der lila Bösewicht mit dem Infinity-Handschuh? | Thanos
Wie viele Infinity-Steine gibt es? | 6
Wie heißt der grüne Riese, der wütend wird? | Hulk
Wie heißt das Superhelden-Team von Marvel? | Avengers
Wie heißt die Superheldin aus Themyscira? | Wonder Woman
Woher kommt Superman? | Vom Planeten Krypton
Welches Material schwächt Superman? | Kryptonit
Wie heißt der Zauberer in „Der Herr der Ringe“, der „Du kannst nicht vorbei!“ ruft? | Gandalf
Wie heißt der Vater von Luke Skywalker? | Darth Vader (Anakin Skywalker)
Wie heißt das Laserschwert bei Star Wars? | Lichtschwert
Wie wird Grogu aus „The Mandalorian“ oft genannt? | Baby Yoda
Wie heißt der Fisch in „Findet Nemo“, der Nemos Vater ist? | Marlin
Was bedeutet „Hakuna Matata“? | „Es gibt keine Sorgen“
Wie heißt das Mädchen in „Vaiana“ und auf welchem Ozean segelt sie? | Vaiana, auf dem Pazifik
Wie heißt der Halbgott in „Vaiana“? | Maui
Wie lautet Buzz Lightyears Spruch? | „Bis zur Unendlichkeit und noch viel weiter!“
Wie heißt das Monster mit einem Auge in „Die Monster AG“? | Mike Glotzkowski
Wie heißt die Ratte, die in „Ratatouille“ kocht? | Remy
In welchen Roboter verliebt sich WALL·E? | EVE
Wie heißt der Film mit Shrek und Esel? | Shrek
Wie heißt die Prinzessin in „Shrek“? | Fiona
Wie heißt der Kater mit Stiefeln aus Shrek? | Der gestiefelte Kater
Wann ist der Weltlehrertag? | 5. Oktober
Wie heißt der Abschluss nach der 10. Klasse in vielen Bundesländern? | Mittlerer Schulabschluss (Realschulabschluss, Mittlere Reife)
Wie heißt der Abschluss nach Klasse 12 oder 13 am Gymnasium? | Abitur
Wie heißt die beste Schulnote in Deutschland? | 1 (sehr gut)
Wie heißt die schlechteste Schulnote in Deutschland? | 6 (ungenügend)
Was bedeutet die Note 4? | Ausreichend
Welche Note ist in der Schweiz die beste? | 6
Wie heißt die Vertretung der Schüler an einer Schule? | SV (Schülervertretung) bzw. SMV
Wie heißt die gewählte Vertretung einer Klasse? | Klassensprecher
Wie heißt der heimliche Zettel mit Lösungen für die Klassenarbeit? | Spickzettel
Wie heißt der Tag, an dem Schüler in einem Betrieb arbeiten (Mädchen/Jungen)? | Girls’ Day / Boys’ Day (Zukunftstag)
Wie heißt das Praktikum in Klasse 9 oder 10? | Betriebspraktikum (Schülerpraktikum)
Wie heißt die Schulfahrt am Ende der Schulzeit? | Abschlussfahrt (Klassenfahrt)
Wie heißt das Fach mit Ballspielen und Turnen? | Sport
Wie heißt die Hallen-Ballsportart mit Körben? | Basketball
Wie heißt das Spiel mit zwei Teams, die sich gegenseitig abwerfen? | Völkerball
Wie heißt das Spiel mit Fangen und „Ticken“? | Fangen (Ticken)
Wie heißt das Sportgerät mit Holmen zum Turnen? | Barren
Wie lang ist eine Stadionrunde auf der Laufbahn? | 400 Meter
Was ist beim Tischtennis ein „Netzball“ beim Aufschlag? | Wiederholung (Let), wenn der Ball das Netz berührt und richtig landet
Bis wie viele Punkte geht ein Satz im Tischtennis? | 11
Bis wie viele Punkte geht ein Satz im Volleyball (normaler Satz)? | 25
Wie heißt die Schwimmart mit gleichzeitigen Armbewegungen wie ein Schmetterling? | Schmetterling (Delfin)
Wie heißt das Schwimmabzeichen nach dem Seepferdchen? | Bronze (Freischwimmer)
Wie viele Meter muss man fürs Seepferdchen schwimmen? | 25 Meter
Welcher Fußballer gewann 2024 als 16-Jähriger die EM mit Spanien? | Lamine Yamal
Bei welchem Verein spielt Lamine Yamal? | FC Barcelona
Bei welchem Verein spielt Jamal Musiala? | FC Bayern München
Bei welchem Verein spielt Florian Wirtz seit 2025? | FC Liverpool
Bei welchem Verein spielt Kylian Mbappé seit 2024? | Real Madrid
In welchem Land spielt Cristiano Ronaldo seit 2023? | Saudi-Arabien (Al-Nassr)
In welchem Land spielt Lionel Messi seit 2023? | USA (Inter Miami)
Wie heißt der Trainer, der Leverkusen 2024 zum Meister machte? | Xabi Alonso
Wie heißt das Maskottchen von Eintracht Frankfurt (echter Adler)? | Attila
Wie heißt das Maskottchen der deutschen Nationalmannschaft? | Paule (Adler)
Wie heißt das Maskottchen der Olympischen Spiele 2024 in Paris? | Phryge (Phrygische Mütze)
Wie viele Ringe hat die Olympia-Flagge? | 5
Wofür stehen die fünf olympischen Ringe? | Die fünf (bewohnten) Kontinente
Wie heißt der schnellste Mensch der Welt (100-m-Weltrekord)? | Usain Bolt
Wie heißt der Formel-1-Fahrer mit der Startnummer 1 (Weltmeister 2021–2024)? | Max Verstappen
Wer wurde 2025 Formel-1-Weltmeister? | Lando Norris
Wie heißt der Tennisspieler aus Spanien, Jahrgang 2003, mit mehreren Grand-Slam-Titeln? | Carlos Alcaraz
Wie heißt der Italiener, der 2024 und 2025 mehrere Grand Slams gewann? | Jannik Sinner
Wie heißt der Darts-Weltmeister von 2025, der damals 17 war? | Luke Littler
Welcher Vogel kann nicht fliegen und ist der größte Vogel? | Strauß
Welches Tier schläft im Stehen und hat Streifen? | Zebra
Welches Tier lebt in einem Bau und hat schwarz-weiße Streifen am Kopf? | Dachs
Wie heißt das Junge vom Pferd? | Fohlen
Wie heißt das Junge vom Schaf? | Lamm
Wie heißt das Junge vom Hirsch? | Kitz (Kalb)
Wie heißt das Junge vom Schwein? | Ferkel
Wie heißt das weibliche Schwein? | Sau
Wie heißt der Biber-Bau im Wasser? | Biberburg
Welcher Baum hat Nadeln, verliert sie aber im Winter? | Lärche
Welcher Baum hat Blätter wie Hände und rote Herbstfarbe (Flagge Kanadas)? | Ahorn
Wie heißt der Teil der Pflanze, der Wasser aus dem Boden holt? | Wurzel
Wie heißt der Vorgang, wenn Bienen Pollen von Blüte zu Blüte bringen? | Bestäubung
Wie heißt der Saft, aus dem Bienen Honig machen? | Nektar
Wie heißt die Königin im Bienenstock? | Bienenkönigin
Wie heißen die männlichen Bienen? | Drohnen
Wie viel ist 1 + 2 + 3 + … + 10? | 55
Wie viel ist 11 mal 11? | 121
Wie viel ist 111 mal 111? | 12321
Wie viel ist 999 plus 1? | 1000
Wie viel ist die Hälfte von einem Viertel? | Ein Achtel
Wie viele Minuten sind eine Dreiviertelstunde? | 45
Ist 2028 ein Schaltjahr? | Ja
Wie oft gibt es einen 29. Februar? | Alle 4 Jahre (in Schaltjahren)
`,
};
