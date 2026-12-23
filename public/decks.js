// Wort-Decks für den Modus "Impostor".
// Nur Begriffe, die in einer normalen Freundesgruppe jeder kennt. Die Schwierigkeit kommt aus der Wortwahl:
//   leicht = alltäglich und konkret · mittel = bekannt, aber spezieller · schwer = bekannt, aber schwer zu
//   beschreiben, ohne es zu verraten (ähnliche Begriffe, eher abstrakt) – nie Fachwörter oder Unbekanntes.
// Format pro Zeile: Wort = Hinweis, Hinweis, Hinweis   (Hinweise helfen dem Impostor, verraten das Wort aber nicht)
const DECK_SOURCE = [
  {
    id: 'alltag', name: 'Alltag & Gegenstände', emoji: 'box',
    leicht: `
Zahnbürste = Bad, Morgens, Borsten
Schlüssel = Tür, Bund, Verlieren
Regenschirm = Nass, Aufspannen, Wetter
Brille = Augen, Gläser, Nase
Kissen = Bett, Weich, Kopf
Handtuch = Abtrocknen, Bad, Strand
Kühlschrank = Kalt, Küche, Lebensmittel
Uhr = Zeit, Zeiger, Handgelenk
Spiegel = Reflexion, Bad, Glas
Lampe = Licht, Schalter, Abends
Stuhl = Sitzen, Beine, Tisch
Tasse = Kaffee, Henkel, Trinken
Löffel = Suppe, Besteck, Rühren
Schere = Schneiden, Papier, Basteln
Kerze = Flamme, Wachs, Gemütlich
Teppich = Boden, Weich, Wohnzimmer
Fernbedienung = Sofa, Knöpfe, Fernseher
Rucksack = Tragen, Schule, Rücken
Geldbeutel = Karten, Münzen, Hosentasche
Bett = Schlafen, Decke, Matratze
Sofa = Wohnzimmer, Gemütlich, Fernsehen
Waschmaschine = Schleudern, Keller, Trommel
`,
    mittel: `
Wäscheklammer = Leine, Trocknen, Klemmen
Föhn = Haare, Warm, Laut
Bügeleisen = Falten, Heiß, Hemd
Staubsauger = Boden, Laut, Krümel
Wecker = Morgens, Klingeln, Schlummern
Mülleimer = Abfall, Deckel, Küche
Briefkasten = Post, Haustür, Schlitz
Klingel = Tür, Besuch, Drücken
Feuerzeug = Flamme, Tasche, Grillen
Taschenlampe = Dunkel, Batterie, Leuchten
Bilderrahmen = Foto, Wand, Erinnerung
Zahnpasta = Tube, Minze, Bad
Duschgel = Schaum, Duft, Bad
Hausschuhe = Warm, Zuhause, Füße
Wärmflasche = Bett, Winter, Bauchweh
Pflaster = Wunde, Kleben, Kind
Kalender = Termine, Wand, Monat
Thermoskanne = Tee, Warm halten, Ausflug
Kleiderbügel = Schrank, Hemd, Hängen
Steckdose = Strom, Wand, Kindersicherung
`,
    schwer: `
Fußmatte = Eingang, Schuhe, Willkommen
Jalousie = Fenster, Licht, Lamellen
Gießkanne = Pflanzen, Garten, Wasser
Nagelknipser = Hände, Bad, Klein
Wäschekorb = Schmutzig, Sammeln, Bad
Ladekabel = Handy, Steckdose, Akku
Schuhlöffel = Ferse, Lang, Anziehen
Kehrblech = Besen, Krümel, Aufsammeln
Korkenzieher = Wein, Drehen, Flasche
Dosenöffner = Küche, Konserve, Kurbel
Türstopper = Wind, Boden, Offen
Zollstock = Messen, Handwerker, Klappen
Gummiband = Dehnen, Haare, Büro
Mausefalle = Keller, Speck, Schnappen
Lupe = Vergrößern, Detektiv, Glas
`,
  },
  {
    id: 'essen', name: 'Essen & Trinken', emoji: 'burger',
    leicht: `
Pizza = Italien, Käse, Lieferung
Spaghetti = Nudeln, Tomatensoße, Gabel
Pommes = Frittiert, Ketchup, Imbiss
Burger = Brötchen, Fleisch, Fast Food
Apfel = Obst, Rot, Baum
Banane = Gelb, Affe, Schale
Schokolade = Süß, Tafel, Kakao
Eis = Sommer, Kalt, Waffel
Brot = Bäcker, Scheibe, Frühstück
Käse = Milch, Löcher, Holland
Ei = Huhn, Frühstück, Ostern
Kaffee = Morgens, Bohnen, Wachmacher
Tee = Heiß, Beutel, Kanne
Milch = Kuh, Weiß, Müsli
Wasser = Durst, Flasche, Sprudel
Döner = Fladenbrot, Imbiss, Soße
Kuchen = Geburtstag, Backen, Stück
Erdbeere = Rot, Sommer, Sahne
Popcorn = Kino, Mais, Knallen
Bratwurst = Grill, Senf, Stadion
Salat = Gesund, Grün, Dressing
Orangensaft = Frühstück, Gepresst, Vitamin C
`,
    mittel: `
Lasagne = Schichten, Ofen, Italien
Sushi = Japan, Reis, Stäbchen
Schnitzel = Paniert, Wien, Zitrone
Currywurst = Berlin, Soße, Imbiss
Brezel = Bayern, Salz, Gebacken
Pfannkuchen = Süß, Wenden, Teig
Gummibärchen = Bunt, Tüte, Kinder
Croissant = Frankreich, Butter, Frühstück
Avocado = Grün, Kern, Toast
Ananas = Tropisch, Gelb, Krone
Wassermelone = Sommer, Kerne, Rot
Knoblauch = Zehe, Riechen, Vampir
Cola = Braun, Sprudel, Koffein
Sekt = Anstoßen, Prickeln, Silvester
Glühwein = Weihnachtsmarkt, Warm, Tasse
Müsli = Schüssel, Milch, Haferflocken
Rührei = Pfanne, Frühstück, Gelb
Tiramisu = Dessert, Kaffee, Italien
Gnocchi = Kartoffel, Italien, Klein
Kartoffelsalat = Grillen, Mayonnaise, Oma
`,
    schwer: `
Brunch = Spät, Sonntag, Buffet
Raclette = Pfännchen, Käse, Silvester
Fondue = Spieß, Topf, Schweiz
Smoothie = Mixer, Obst, Trinken
Ingwer = Scharf, Knolle, Tee
Zimt = Gewürz, Weihnachten, Stange
Bubble Tea = Perlen, Strohhalm, Asien
Energy Drink = Dose, Wach, Zucker
Leitungswasser = Hahn, Kostenlos, Küche
Kaugummi = Kauen, Blase, Minze
Zuckerwatte = Jahrmarkt, Rosa, Stab
Spiegelei = Pfanne, Dotter, Frühstück
Tomatensoße = Nudeln, Rot, Kochen
Marmelade = Glas, Süß, Frühstück
Senf = Scharf, Gelb, Wurst
`,
  },
  {
    id: 'tiere', name: 'Tiere', emoji: 'paw',
    leicht: `
Hund = Bellen, Gassi, Haustier
Katze = Miauen, Schnurren, Haustier
Pferd = Reiten, Stall, Hufe
Kuh = Milch, Weide, Muhen
Schwein = Matsch, Rosa, Bauernhof
Löwe = Mähne, König, Savanne
Elefant = Rüssel, Groß, Afrika
Giraffe = Hals, Gefleckt, Hoch
Affe = Banane, Klettern, Zoo
Hase = Ostern, Ohren, Möhre
Maus = Klein, Käse, Piepsen
Fisch = Wasser, Schuppen, Aquarium
Vogel = Fliegen, Nest, Federn
Bär = Honig, Winterschlaf, Wald
Hai = Flosse, Zähne, Meer
Schlange = Zischen, Schuppen, Kriechen
Biene = Honig, Stechen, Summen
Ente = Teich, Quaken, Schnabel
Frosch = Quaken, Grün, Springen
Pinguin = Eis, Watscheln, Frack
`,
    mittel: `
Delfin = Schlau, Meer, Springen
Krokodil = Zähne, Fluss, Panzer
Känguru = Australien, Beutel, Hüpfen
Eule = Nacht, Weise, Federn
Papagei = Bunt, Sprechen, Käfig
Zebra = Streifen, Afrika, Herde
Igel = Stacheln, Herbst, Einrollen
Eichhörnchen = Nüsse, Baum, Schwanz
Schildkröte = Panzer, Langsam, Alt
Flamingo = Rosa, Ein Bein, Wasser
Tiger = Streifen, Raubkatze, Dschungel
Wolf = Rudel, Heulen, Mond
Fuchs = Schlau, Rot, Wald
Hamster = Backen, Rad, Käfig
Koala = Australien, Eukalyptus, Kuscheln
Panda = China, Bambus, Schwarz-Weiß
Kamel = Wüste, Höcker, Durst
Marienkäfer = Punkte, Glück, Rot
Schmetterling = Flügel, Raupe, Bunt
Spinne = Netz, Acht Beine, Angst
`,
    schwer: `
Chamäleon = Farbe, Zunge, Tarnung
Faultier = Langsam, Hängen, Baum
Fledermaus = Nacht, Höhle, Kopfüber
Krake = Arme, Tinte, Meer
Qualle = Glibber, Brennen, Strand
Seepferdchen = Klein, Meer, Ringelschwanz
Specht = Klopfen, Baum, Schnabel
Maulwurf = Hügel, Garten, Graben
Waschbär = Maske, Mülltonne, Nacht
Lama = Spucken, Wolle, Anden
Nashorn = Dicke Haut, Savanne, Grau
Esel = Sturkopf, Ohren, Lasten
Pfau = Rad, Federn, Stolz
Gorilla = Brust trommeln, Stark, Silberrücken
Möwe = Strand, Pommes klauen, Kreischen
`,
  },
  {
    id: 'sport', name: 'Sport & Fußball', emoji: 'ball',
    leicht: `
Fußball = Tor, Elf, Rasen
Tennis = Schläger, Netz, Filzball
Basketball = Korb, Dribbeln, Groß
Schwimmen = Becken, Bahnen, Nass
Skifahren = Berg, Schnee, Lift
Fahrrad = Pedale, Klingel, Sattel
Boxen = Ring, Handschuhe, Runde
Joggen = Laufen, Schuhe, Ausdauer
Torwart = Handschuhe, Halten, Kasten
Elfmeter = Punkt, Schuss, Spannung
Schiedsrichter = Pfeife, Karte, Regeln
Trikot = Nummer, Verein, Tragen
Stadion = Fans, Tribüne, Flutlicht
Pokal = Gewinnen, Glänzen, Hochhalten
Medaille = Gold, Siegertreppchen, Umhängen
Volleyball = Netz, Baggern, Strand
Tischtennis = Platte, Kelle, Klein
Fitnessstudio = Gewichte, Mitgliedschaft, Schwitzen
`,
    mittel: `
Weltmeisterschaft = Alle vier Jahre, Länder, Pokal
Champions League = Hymne, Europa, Dienstag
Bundesliga = Deutschland, Spieltag, Tabelle
Abseits = Regel, Linie, Fahne
Rote Karte = Platzverweis, Foul, Schiedsrichter
Eckball = Fahne, Kopfball, Flanke
Fallrückzieher = Akrobatik, Rückwärts, Tor
Golf = Loch, Schläger, Rasen
Handball = Kreis, Werfen, Halle
Eishockey = Puck, Schlittschuhe, Bande
Marathon = Lange Strecke, Ausdauer, Ziel
Yoga = Matte, Dehnen, Entspannen
Surfen = Welle, Brett, Meer
Klettern = Wand, Seil, Griffe
Formel 1 = Rennen, Boxenstopp, Schnell
Olympische Spiele = Fackel, Medaillen, Weltweit
Kapitänsbinde = Arm, Anführer, Mannschaft
Auswechselbank = Ersatz, Trainer, Seitenlinie
`,
    schwer: `
Videobeweis = Kamera, Bildschirm, Diskussion
Nachspielzeit = Minuten, Hoffen, Tafel
Elfmeterschießen = Nervenkitzel, Unentschieden, Abwechselnd
Aufstieg = Liga, Feiern, Tabelle
Transfer = Wechsel, Ablöse, Sommer
Trainingslager = Vorbereitung, Hotel, Sommer
Fangesang = Kurve, Lied, Laut
Freistoß = Mauer, Schuss, Foul
Torjubel = Feiern, Rennen, Fans
Pressekonferenz = Trainer, Mikrofon, Fragen
Halbzeit = Pause, Kabine, Pfiff
Doppelpass = Zusammenspiel, Schnell, Zurück
Derby = Rivalen, Stadt, Brisant
Hattrick = Stürmer, Ein Spiel, Spielball mitnehmen
Ballon d’Or = Auszeichnung, Bester Spieler, Gala
`,
  },
  {
    id: 'berufe', name: 'Berufe', emoji: 'hardhat',
    leicht: `
Arzt = Kittel, Krankheit, Praxis
Lehrer = Schule, Tafel, Noten
Polizist = Uniform, Streife, Blaulicht
Feuerwehrmann = Löschen, Leiter, Sirene
Bäcker = Früh aufstehen, Brötchen, Mehl
Koch = Küche, Mütze, Rezept
Friseur = Haare, Schere, Föhn
Pilot = Flugzeug, Cockpit, Uniform
Busfahrer = Haltestelle, Ticket, Linie
Kellner = Bestellung, Trinkgeld, Tablett
Bauer = Traktor, Feld, Tiere
Verkäufer = Laden, Kasse, Beraten
Postbote = Briefe, Pakete, Klingeln
Zahnarzt = Bohren, Mund, Angst
Tierarzt = Haustier, Spritze, Praxis
Sänger = Bühne, Mikrofon, Lied
`,
    mittel: `
Architekt = Pläne, Gebäude, Entwerfen
Anwalt = Gericht, Paragraf, Verteidigen
Tischler = Holz, Säge, Möbel
Elektriker = Kabel, Strom, Sicherung
Krankenpfleger = Station, Schicht, Patienten
Fotograf = Kamera, Bilder, Licht
Journalist = Artikel, Interview, Zeitung
Richter = Hammer, Urteil, Robe
Mechaniker = Werkstatt, Auto, Schraubenschlüssel
Gärtner = Pflanzen, Schere, Draußen
Erzieher = Kita, Kinder, Spielen
Programmierer = Code, Computer, Bugs
Moderator = Fernsehen, Sendung, Reden
Schauspieler = Rolle, Film, Bühne
Taxifahrer = Taxameter, Stadt, Fahrgast
Metzger = Fleisch, Wurst, Theke
`,
    schwer: `
Influencer = Follower, Werbung, Handy
Hausmeister = Schule, Reparieren, Schlüsselbund
Zugbegleiter = Fahrkarte, Bahn, Durchsage
Bademeister = Schwimmbad, Pfeife, Aufpassen
DJ = Musik, Party, Plattenteller
Makler = Wohnung, Provision, Besichtigung
Steuerberater = Zahlen, Finanzamt, Belege
Tätowierer = Nadel, Farbe, Haut
Detektiv = Beschatten, Hinweise, Lupe
Stewardess = Flugzeug, Getränkewagen, Sicherheit
Trainer = Mannschaft, Taktik, Pfeife
Psychologe = Couch, Gespräch, Gefühle
Hebamme = Geburt, Baby, Begleiten
Dolmetscher = Sprachen, Übersetzen, Konferenz
`,
  },
  {
    id: 'welt', name: 'Länder & Städte', emoji: 'globe',
    leicht: `
Deutschland = Bier, Autobahn, Pünktlich
Italien = Pizza, Urlaub, Espresso
Spanien = Paella, Strand, Flamenco
Frankreich = Baguette, Wein, Croissant
USA = Sterne, Präsident, Burger
England = Tee, König, Regen
Türkei = Döner, Urlaub, Basar
Griechenland = Gyros, Inseln, Antike
China = Reis, Viele Menschen, Stäbchen
Japan = Sushi, Anime, Kirschblüten
Brasilien = Samba, Fußball, Karneval
Österreich = Berge, Schnitzel, Skiurlaub
Berlin = Hauptstadt, Currywurst, Mauer
Paris = Liebe, Mode, Croissant
London = Doppeldecker, Regen, Königsfamilie
New York = Wolkenkratzer, Gelbe Taxis, Nie schlafen
Rom = Antike, Gladiatoren, Papst
München = Bayern, Weißwurst, Dirndl
`,
    mittel: `
Schweiz = Käse, Berge, Uhren
Niederlande = Tulpen, Fahrrad, Käse
Ägypten = Pharaonen, Wüste, Kamele
Australien = Weit weg, Surfen, Gefährliche Tiere
Kanada = Eishockey, Elche, Kalt
Mexiko = Tacos, Sombrero, Tequila
Russland = Groß, Kalt, Wodka
Schweden = Möbel, Elche, Skandinavien
Thailand = Strände, Curry, Buddha
Hamburg = Hafen, Elbe, Fischbrötchen
Köln = Karneval, Rhein, Kathedrale
Mallorca = Insel, Party, Sangria
Venedig = Gondel, Kanäle, Brücken
Barcelona = Architektur, Strand, Fußball
Amsterdam = Grachten, Fahrräder, Hausboote
Dubai = Wolkenkratzer, Wüste, Luxus
Las Vegas = Casino, Wüste, Hochzeit
Hollywood = Filme, Sterne, Schriftzug
`,
    schwer: `
Norwegen = Fjorde, Polarlicht, Lachs
Portugal = Fado, Atlantik, Pastéis
Irland = Grün, Kleeblatt, Pub
Kroatien = Adria, Urlaub, Karomuster
Indien = Curry, Bollywood, Gewürze
Island = Vulkane, Geysire, Insel
Dänemark = Hygge, Lego, Fahrräder
Polen = Nachbar, Pierogi, Ostsee
Dresden = Elbe, Barock, Osten
Frankfurt = Banken, Flughafen, Hochhäuser
Prag = Brücke, Bier, Altstadt
Istanbul = Brücke, Zwei Kontinente, Basar
Los Angeles = Filmstars, Strände, Stau
Sylt = Insel, Nordsee, Reich
Tokio = Neon, Menschenmassen, U-Bahn
`,
  },
  {
    id: 'filme', name: 'Filme & Serien', emoji: 'clapper',
    leicht: `
Harry Potter = Zauberer, Internat, Eule
Star Wars = Lichtschwert, Weltall, Macht
Titanic = Schiff, Eisberg, Liebe
Der König der Löwen = Savanne, Disney, Thronfolger
Die Simpsons = Gelb, Zeichentrick, Familie
SpongeBob = Meeresgrund, Zeichentrick, Imbiss
Mr. Bean = Teddy, Mini, Stumm
Shrek = Oger, Grün, Esel
Batman = Fledermaus, Gotham, Umhang
Spider-Man = Netz, Spinne, Kostüm
James Bond = Agent, Martini, Smoking
Findet Nemo = Fisch, Clown, Ozean
Toy Story = Kinderzimmer, Cowboy, Animation
Tatort = Sonntag, Krimi, Kommissar
`,
    mittel: `
Herr der Ringe = Hobbit, Reise, Mittelerde
Fluch der Karibik = Piraten, Schiff, Kompass
Jurassic Park = Dinosaurier, Insel, Bernstein
Avengers = Superhelden, Team, Marvel
Game of Thrones = Drachen, Winter, Intrigen
Stranger Things = Achtziger, Fahrräder, Monster
Haus des Geldes = Banküberfall, Masken, Spanien
Squid Game = Spiele, Korea, Überleben
Friends = Café, Freunde, New York
Breaking Bad = Lehrer, Wüste, Chemie
Ice Age = Eiszeit, Mammut, Eichel
Minions = Gelb, Banane, Brille
Die Eiskönigin = Schnee, Disney, Schwestern
Fast & Furious = Autos, Familie, Rennen
Barbie = Rosa, Spielzeug, Traumhaus
`,
    schwer: `
Matrix = Simulation, Ausweichen, Sonnenbrille
Inception = Traum, Kreisel, Ebenen
Forrest Gump = Laufen, Pralinen, Bank
Der Pate = Mafia, Familie, Angebot
Zurück in die Zukunft = Zeitreise, Auto, Erfinder
Wednesday = Schule, Schwarz, Tanz
The Office = Büro, Kamera, Chef
How I Met Your Mother = Erzählen, Bar, Kinder
Dark = Zeitreise, Höhle, Deutschland
Kevin – Allein zu Haus = Weihnachten, Einbrecher, Fallen
Avatar = Blau, 3D, Fremder Planet
Top Gun = Jets, Sonnenbrille, Pilot
Ziemlich beste Freunde = Rollstuhl, Pfleger, Frankreich
Fack ju Göhte = Schule, Lehrer, Komödie
`,
  },
  {
    id: 'promis', name: 'Prominente', emoji: 'star',
    leicht: `
Taylor Swift = Sängerin, Konzerttour, Fans
Cristiano Ronaldo = Fußball, Portugal, Jubel
Lionel Messi = Fußball, Argentinien, Klein
Michael Jackson = Tanzen, Popstar, Handschuh
Albert Einstein = Physik, Zunge, Genie
Angela Merkel = Kanzlerin, Politik, Hosenanzug
Barack Obama = Präsident, Amerika, Reden
Elon Musk = Raketen, Milliardär, Mars
Heidi Klum = Laufsteg, Castingshow, Halloween
Helene Fischer = Schlager, Bühne, Akrobatik
Thomas Müller = Bayern, Interviews, Lachen
Rihanna = Sängerin, Karibik, Kosmetik
`,
    mittel: `
Manuel Neuer = Torwart, Bayern, Handschuhe
Dieter Bohlen = Casting, Jury, Sprüche
Günther Jauch = Quiz, Moderator, Fernsehen
Billie Eilish = Sängerin, Grüne Haare, Jung
Leonardo DiCaprio = Schauspieler, Oscar, Hollywood
Kim Kardashian = Reality-TV, Familie, Instagram
Beyoncé = Sängerin, Queen, Bühne
Lewis Hamilton = Formel 1, Weltmeister, England
Roger Federer = Tennis, Schweiz, Elegant
Ed Sheeran = Gitarre, Rote Haare, Lieder
Stefan Raab = Fernsehen, Wettkampf, Ketchup
Joko und Klaas = Duo, Mutproben, Fernsehen
`,
    schwer: `
Mark Zuckerberg = Soziales Netzwerk, Hoodie, Milliardär
Steve Jobs = Rollkragen, Präsentation, Garage
Jürgen Klopp = Trainer, Lachen, Liverpool
Bill Gates = Computer, Stiftung, Brille
Oprah Winfrey = Talkshow, Amerika, Moderatorin
Karl Lagerfeld = Mode, Sonnenbrille, Zopf
Arnold Schwarzenegger = Muskeln, Actionfilme, Österreich
Queen Elizabeth = Krone, Corgis, Lange Regentschaft
Harry Styles = Boyband, Sänger, Mode
Shakira = Hüften, Kolumbien, WM-Song
Dwayne Johnson = Glatze, Muskeln, Wrestling
Usain Bolt = Schnell, Jamaika, Sprint
`,
  },
  {
    id: 'marken', name: 'Marken', emoji: 'tag',
    leicht: `
Apple = Handy, Apfel, Teuer
Coca-Cola = Rot, Getränk, Weihnachtstruck
McDonald's = Burger, Clown, Pommes
Nike = Schuhe, Haken, Sport
Adidas = Turnschuhe, Sport, Deutschland
IKEA = Möbel, Schweden, Aufbauen
LEGO = Steine, Bauen, Kinder
Netflix = Serien, Streaming, Rot
Amazon = Pakete, Online, Prime
Haribo = Süßigkeiten, Kinder, Bonn
YouTube = Videos, Rot, Abonnieren
Google = Suchen, Bunt, Internet
`,
    mittel: `
Mercedes = Stern, Auto, Luxus
BMW = Bayern, Auto, Blau-Weiß
Volkswagen = Konzern, Niedersachsen, Auto
Samsung = Handy, Korea, Fernseher
Instagram = Fotos, Stories, Filter
TikTok = Kurze Videos, Tanzen, Scrollen
Red Bull = Dose, Formel 1, Energie
Nutella = Glas, Brotaufstrich, Haselnuss
Starbucks = Kaffee, Becher, Name
PlayStation = Konsole, Controller, Sony
Ferrari = Rot, Pferd, Italien
Spotify = Musik, Playlist, Grün
`,
    schwer: `
Tesla = Elektroauto, Amerika, Akku
Rolex = Uhr, Luxus, Krone
Gucci = Mode, Italien, Teuer
Lidl = Discounter, Supermarkt, Angebote
Aldi = Discounter, Kasse, Günstig
dm = Drogerie, Duschgel, Kosmetik
Duden = Rechtschreibung, Gelb, Wörterbuch
Tempo = Taschentuch, Schnupfen, Packung
Nivea = Creme, Pflege, Haut
Ritter Sport = Tafel, Schokolade, Bunt
Deutsche Bahn = Züge, Verspätung, Durchsage
WhatsApp = Nachrichten, Grün, Haken
`,
  },
  {
    id: 'schule', name: 'Schule & Uni', emoji: 'pencil',
    leicht: `
Tafel = Kreide, Wischen, Klasse
Hausaufgaben = Nachmittag, Heft, Vergessen
Pause = Hof, Klingeln, Brot
Zeugnis = Noten, Halbjahr, Unterschrift
Klassenarbeit = Test, Nervös, Note
Mathe = Zahlen, Rechnen, Formeln
Turnhalle = Umziehen, Bewegen, Geräte
Schulbus = Gelb, Morgens, Haltestelle
Lineal = Gerade, Messen, Mäppchen
Radiergummi = Wegmachen, Bleistift, Krümel
Federmäppchen = Stifte, Reißverschluss, Schulranzen
Ferien = Frei, Sommer, Urlaub
`,
    mittel: `
Klassenfahrt = Jugendherberge, Ausflug, Mitschüler
Abitur = Prüfung, Abschluss, Feier
Spickzettel = Schummeln, Klein, Erwischt
Elternabend = Klassenzimmer, Lehrer, Kleine Stühle
Mensa = Essen, Tablett, Mittag
Vorlesung = Hörsaal, Professor, Mitschreiben
Klausur = Prüfung, Uni, Lernen
Referat = Vortrag, Präsentation, Nervös
Stundenplan = Fächer, Woche, Tabelle
Sitzenbleiben = Wiederholen, Schlechte Noten, Klasse
Nachsitzen = Strafe, Länger bleiben, Lehrer
Bibliothek = Bücher, Leise, Ausleihen
`,
    schwer: `
Wandertag = Ausflug, Laufen, Klasse
Hitzefrei = Sommer, Früher nach Hause, Warm
Lehrerzimmer = Kaffee, Verboten, Kollegium
Klassenbuch = Einträge, Lehrer, Fehlzeiten
Erstsemester = Neu, Uni, Orientierung
WG-Party = Studenten, Küche, Laut
Bachelorarbeit = Abgabe, Seiten, Stress
Schülerausweis = Rabatt, Foto, Karte
Mündliche Note = Melden, Mitarbeit, Unterricht
Austauschschüler = Ausland, Gastfamilie, Sprache
Abschlussball = Kleid, Tanz, Feier
Projektwoche = Thema, Anders, Präsentieren
`,
  },
  {
    id: 'freizeit', name: 'Freizeit & Hobbys', emoji: 'gamepad',
    leicht: `
Kino = Leinwand, Popcorn, Dunkel
Party = Musik, Tanzen, Freunde
Grillen = Würstchen, Kohle, Sommer
Zelten = Heringe, Schlafsack, Natur
Malen = Pinsel, Farben, Bild
Lesen = Buch, Seiten, Gemütlich
Kochen = Küche, Rezept, Topf
Tanzen = Musik, Bewegung, Takt
Angeln = Rute, Fisch, Geduld
Shoppen = Einkaufen, Tüten, Stadt
Fotografieren = Kamera, Bilder, Klick
Wandern = Berge, Rucksack, Natur
`,
    mittel: `
Karaoke = Singen, Mikrofon, Schief
Escape Room = Rätsel, Zeit, Ausbrechen
Freizeitpark = Achterbahn, Warteschlange, Zuckerwatte
Brettspiel = Würfel, Figuren, Karton
Gaming = Konsole, Zocken, Controller
Gitarre spielen = Saiten, Akkorde, Lagerfeuer
Picknick = Decke, Korb, Wiese
Konzert = Band, Bühne, Menge
Festival = Zelt, Musik, Matsch
Bowling = Kugel, Pins, Schuhe
Minigolf = Bahn, Schläger, Hindernis
Schwimmbad = Rutsche, Pommes, Sommer
`,
    schwer: `
Puzzle = Teile, Geduld, Bild
Sauna = Schwitzen, Aufguss, Holz
Flohmarkt = Gebraucht, Handeln, Stände
Spieleabend = Freunde, Würfel, Snacks
Roadtrip = Auto, Route, Freunde
Gartenarbeit = Unkraut, Gießen, Draußen
Fitness-Challenge = Wettkampf, Tage, Durchhalten
Lagerfeuer = Stockbrot, Flammen, Gitarre
Stricken = Wolle, Nadeln, Schal
Kartenspiel = Mischen, Stich, Runde
Serienmarathon = Couch, Folgen, Nacht
Kneipenquiz = Fragen, Team, Bar
`,
  },
  {
    id: 'technik', name: 'Technik', emoji: 'chip',
    leicht: `
Handy = Anrufen, Display, Akku
Laptop = Tastatur, Aufklappen, Arbeiten
Fernseher = Bildschirm, Sofa, Wohnzimmer
Kopfhörer = Musik, Ohren, Kabel
Kamera = Fotos, Objektiv, Klick
Drucker = Papier, Tinte, Papierstau
Computer = Bildschirm, Maus, Tastatur
Tablet = Wischen, Flach, Display
Spielkonsole = Controller, Zocken, Fernseher
Radio = Sender, Musik, Auto
Taschenrechner = Tasten, Mathe, Display
Mikrofon = Sprechen, Lauter, Bühne
`,
    mittel: `
WLAN = Internet, Passwort, Router
Smartwatch = Handgelenk, Schritte, Benachrichtigung
Powerbank = Laden, Unterwegs, Akku
Bluetooth = Kabellos, Verbinden, Box
USB-Stick = Speichern, Klein, Daten
Drohne = Fliegen, Kamera, Propeller
Navi = Route, Auto, Stimme
Selfie-Stick = Handy, Arm verlängern, Urlaub
Ladegerät = Kabel, Steckdose, Akku
Passwort = Geheim, Vergessen, Sicher
Emoji = Gesicht, Nachricht, Gelb
Akku = Prozent, Laden, Leer
`,
    schwer: `
Update = Neu, Installieren, Warten
Screenshot = Bildschirm, Foto, Teilen
Cloud = Speicher, Online, Synchronisieren
Virus = Computer, Gefahr, Schutz
Spam = Werbung, Mails, Nervig
Algorithmus = Feed, Vorschläge, Berechnen
Künstliche Intelligenz = Lernen, Computer, Chatbot
Sprachnachricht = Aufnehmen, Hören, WhatsApp
Flugmodus = Offline, Handy, Einstellungen
Homeoffice = Zuhause, Laptop, Videocall
Videocall = Kamera, Stummschalten, Meeting
Streaming = Online, Schauen, Abo
`,
  },
  {
    id: 'orte', name: 'Orte & Situationen', emoji: 'pin',
    leicht: `
Strand = Sand, Meer, Sonne
Supermarkt = Einkaufen, Kasse, Wagen
Krankenhaus = Ärzte, Betten, Notaufnahme
Flughafen = Koffer, Abflug, Sicherheit
Bahnhof = Gleis, Zug, Durchsage
Restaurant = Speisekarte, Kellner, Essen
Zoo = Tiere, Gehege, Füttern
Spielplatz = Rutsche, Kinder, Sandkasten
Kirche = Glocken, Orgel, Sonntag
Bäckerei = Brötchen, Duft, Morgens
Hochzeit = Braut, Ringe, Feier
Geburtstag = Kuchen, Kerzen, Geschenke
`,
    mittel: `
Arztpraxis = Empfang, Versichertenkarte, Termin
Wartezimmer = Praxis, Zeitschriften, Geduld
Weihnachtsmarkt = Glühwein, Buden, Lichter
Tankstelle = Benzin, Snacks, Nachts
Friedhof = Gräber, Ruhig, Blumen
Museum = Ausstellung, Kunst, Nicht anfassen
Campingplatz = Zelte, Wohnwagen, Sanitär
Club = Tanzen, Türsteher, Nachts
Stau = Autobahn, Stillstand, Genervt
Umzug = Kartons, Helfer, Neue Wohnung
Vorstellungsgespräch = Bewerbung, Nervös, Anzug
Silvester = Feuerwerk, Countdown, Neujahr
`,
    schwer: `
Fahrstuhl = Knöpfe, Schweigen, Etagen
Waschstraße = Auto, Bürsten, Schaum
Kreuzfahrt = Schiff, Buffet, Meer
Zahnarztpraxis = Bohrer, Liegen, Angst
Polterabend = Geschirr, Junggesellen, Feiern
Elternsprechtag = Lehrer, Termin, Noten
Grillparty = Garten, Würstchen, Nachbarn
Wohnungsbesichtigung = Makler, Schlange, Miete
Erste Date = Nervös, Restaurant, Kennenlernen
Fundbüro = Verloren, Abholen, Schalter
Autowerkstatt = Reparatur, Hebebühne, Rechnung
Sonnenfinsternis = Mond, Dunkel, Brille
`,
  },
];

const DECK_LEVELS = [['leicht', 'Leicht'], ['mittel', 'Mittel'], ['schwer', 'Schwer']];

// In flache Listen umwandeln: [{ w: Wort, h: Oberbegriff (Deckname), lv: Stufe, hs: [Hinweise] }]
const DECKS = DECK_SOURCE.map((d) => {
  const seen = new Set();
  const words = [];
  for (const [lv] of DECK_LEVELS) {
    for (const line of String(d[lv] || '').split('\n')) {
      const i = line.indexOf(' = ');
      if (i < 1) continue;
      const w = line.slice(0, i).trim();
      const hs = line.slice(i + 3).split(',').map((t) => t.trim()).filter(Boolean).slice(0, 3);
      if (!w || seen.has(w.toLowerCase())) continue;
      seen.add(w.toLowerCase());
      words.push({ w, h: d.name, lv, hs });
    }
  }
  return { id: d.id, name: d.name, emoji: d.emoji, words };
});
