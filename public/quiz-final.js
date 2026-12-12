// Fragen, die NUR im Finale von "Wer fliegt?" vorkommen.
// Etwas anspruchsvoller: Geschichte, Jahreszahlen, Allgemeinwissen. Format: Frage | Lösung
const QUIZ_FINAL_SOURCE = `
In welchem Jahr wurde Julius Caesar ermordet? | 44 v. Chr.
In welchem Jahr wurde der letzte weströmische Kaiser abgesetzt? | 476 n. Chr.
Wer wurde 962 zum ersten Kaiser des Heiligen Römischen Reiches gekrönt? | Otto I. (der Große)
In welchem Jahr eroberten die Osmanen Konstantinopel? | 1453
Um welches Jahr erfand Gutenberg den Buchdruck mit beweglichen Lettern? | Um 1450
In welchem Jahr erreichte Vasco da Gama auf dem Seeweg Indien? | 1498
In welchem Jahr segelte die „Mayflower“ nach Amerika? | 1620
In welchem Jahr begann der Dreißigjährige Krieg? | 1618
Mit welchem Frieden endete 1648 der Dreißigjährige Krieg? | Westfälischer Frieden
In welchem Jahr veröffentlichte Isaac Newton seine „Principia“? | 1687
In welchem Jahr erklärten die USA ihre Unabhängigkeit? | 1776
In welchem Jahr krönte sich Napoleon zum Kaiser? | 1804
In welchem Jahr fand die Schlacht bei Waterloo statt? | 1815
In welchem Jahr begann der Wiener Kongress? | 1814
In welchem Jahr veröffentlichte Darwin „Die Entstehung der Arten“? | 1859
In welchem Jahr wurde das Deutsche Kaiserreich gegründet? | 1871
In welchem Saal wurde das Deutsche Kaiserreich ausgerufen? | Spiegelsaal von Versailles
In welchem Jahr erhielt Graham Bell das Patent für das Telefon? | 1876
In welchem Jahr wurde Bismarck als Reichskanzler entlassen? | 1890
In welchem Jahr fanden die ersten modernen Olympischen Spiele statt? | 1896 (in Athen)
In welchem Jahr veröffentlichte Einstein die spezielle Relativitätstheorie? | 1905
Wer erreichte 1911 als Erster den Südpol? | Roald Amundsen
Wer wurde 1914 in Sarajevo ermordet und löste damit den Ersten Weltkrieg aus? | Erzherzog Franz Ferdinand
In welchem Jahr fand die Oktoberrevolution in Russland statt? | 1917
Seit welchem Jahr dürfen Frauen in Deutschland wählen? | 1918 (erste Wahl Januar 1919)
In welchem Jahr gab es den großen Börsencrash in New York („Schwarzer Donnerstag“)? | 1929
In welchem Jahr fand die erste Fußball-Weltmeisterschaft statt? | 1930 (in Uruguay)
In welchem Jahr fanden Olympische Spiele in Berlin statt? | 1936
Wie hieß das Luftschiff, das 1937 in Lakehurst explodierte? | Hindenburg
Wer entdeckte 1938 mit Fritz Straßmann die Kernspaltung? | Otto Hahn
An welchem Datum begann der Zweite Weltkrieg mit dem Überfall auf Polen? | 1. September 1939
In welchem Jahr griff Japan Pearl Harbor an? | 1941
Auf welche zwei japanischen Städte wurden 1945 Atombomben abgeworfen? | Hiroshima und Nagasaki
An welchem Tag endete der Zweite Weltkrieg in Europa? | 8. Mai 1945
In welcher Stadt fanden ab 1945 die Prozesse gegen die NS-Hauptkriegsverbrecher statt? | Nürnberg
In welchem Jahr wurde der Staat Israel gegründet? | 1948
In welchem Jahr wurde die D-Mark eingeführt? | 1948
In welchem Jahr wurde die DDR gegründet? | 1949
An welchem Tag war der Volksaufstand in der DDR? | 17. Juni 1953
Wer bestieg 1953 als Erste den Mount Everest? | Edmund Hillary und Tenzing Norgay
Wie hieß der erste künstliche Satellit (1957)? | Sputnik 1
In welchem Jahr wurden die Römischen Verträge (Gründung der EWG) unterzeichnet? | 1957
Welches Land hatte 1960 die erste Regierungschefin der Welt? | Sri Lanka (Sirimavo Bandaranaike)
In welchem Jahr wurde Martin Luther King ermordet? | 1968
In welchem Jahr fand das Woodstock-Festival statt? | 1969
In welchem Jahr lösten sich die Beatles auf? | 1970
In welchem Jahr kniete Willy Brandt in Warschau nieder? | 1970
Bei welchen Olympischen Spielen gab es 1972 ein Attentat auf das israelische Team? | München
Welcher US-Präsident trat 1974 wegen der Watergate-Affäre zurück? | Richard Nixon
Welcher Bundeskanzler trat 1974 nach der Guillaume-Affäre zurück? | Willy Brandt
Wer war Bundeskanzler von 1974 bis 1982? | Helmut Schmidt
In welchem Jahr endete der Vietnamkrieg mit dem Fall Saigons? | 1975
In welchem Jahr wurde Microsoft gegründet? | 1975
In welchem Jahr wurde Apple gegründet? | 1976
In welchem Jahr kam der erste „Star Wars“-Film ins Kino? | 1977
In welchem Jahr starb Elvis Presley? | 1977
Wer flog 1978 als erster Deutscher ins All? | Sigmund Jähn
In welchem Jahr wurde John Lennon erschossen? | 1980
In welchem Jahr erschien Michael Jacksons Album „Thriller“? | 1982
In welchem Jahr ereignete sich die Katastrophe von Tschernobyl? | 1986
Wer verkündete am 9. November 1989 versehentlich die Grenzöffnung? | Günter Schabowski
Wie heißt der Vertrag, der 1990 die deutsche Einheit außenpolitisch regelte? | Zwei-plus-Vier-Vertrag
Wer war der letzte Ministerpräsident der DDR? | Lothar de Maizière
In welchem Jahr wurde Nelson Mandela aus der Haft entlassen? | 1990
Wer war der erste Präsident der Russischen Föderation? | Boris Jelzin
In welchem Jahr wurde der Vertrag von Maastricht unterzeichnet? | 1992
In welchem Jahr wurde Nelson Mandela Präsident Südafrikas? | 1994
In welchem Jahr wurde Amazon gegründet? | 1994
Wie hieß das erste geklonte Säugetier aus einer Körperzelle? | Schaf Dolly (1996)
In welchem Jahr erschien das erste Harry-Potter-Buch? | 1997
In welchem Jahr starb Prinzessin Diana? | 1997
In welchem Jahr wurde Netflix gegründet? | 1997
In welchem Jahr kam der erste „Herr der Ringe“-Film ins Kino? | 2001
In welchem Jahr wurde Barack Obama erstmals zum US-Präsidenten gewählt? | 2008
In welchem Jahr starb Michael Jackson? | 2009
In welchem Jahr ereignete sich die Atomkatastrophe von Fukushima? | 2011
In welchem Jahr stimmten die Briten für den Brexit? | 2016
In welchem Jahr trat Großbritannien offiziell aus der EU aus? | 2020
In welchem Jahr erklärte die WHO Corona zur Pandemie? | 2020
In welchem Jahr wurde ChatGPT veröffentlicht? | 2022
In welchem Jahr starb Queen Elizabeth II.? | 2022
Wer schoss im WM-Finale 2022 drei Tore und verlor trotzdem? | Kylian Mbappé
Wer gewann 2024 den Ballon d’Or? | Rodri
In welcher Stadt fand 2024 das EM-Finale statt? | Berlin
Welcher Pharao ließ die größte Pyramide von Gizeh bauen? | Cheops (Khufu)
Welcher Philosoph war der Lehrer von Alexander dem Großen? | Aristoteles
Welcher griechische Philosoph musste den Schierlingsbecher trinken? | Sokrates
Wie heißt die griechische Göttin der Weisheit? | Athene
Wie heißt der römische Gott des Krieges? | Mars
Wie nannte man die Pest-Pandemie im 14. Jahrhundert? | Der Schwarze Tod
Wer schrieb die „Göttliche Komödie“? | Dante Alighieri
Wer malte „Die Nachtwache“? | Rembrandt
Welche Melodie ist die Hymne der Europäischen Union? | „Ode an die Freude“ (Beethoven, 9. Sinfonie)
Wer schrieb den Text der deutschen Nationalhymne? | August Heinrich Hoffmann von Fallersleben
Welche Strophe des „Liedes der Deutschen“ ist die Nationalhymne? | Die dritte
Wie lautet das Motto der Europäischen Union? | In Vielfalt geeint
Wo hat die Europäische Zentralbank ihren Sitz? | Frankfurt am Main
Wo hat das Europäische Parlament seinen offiziellen Sitz? | Straßburg
In welcher Stadt sitzt der Internationale Gerichtshof? | Den Haag
In welcher Stadt hat die UNO ihren Hauptsitz? | New York
In welcher Stadt hat das Internationale Olympische Komitee seinen Sitz? | Lausanne
In welcher Stadt hat die FIFA ihren Sitz? | Zürich
Welche ist die älteste Universität im heutigen Deutschland? | Heidelberg (1386)
Welche Stadt war die erste Hauptstadt der USA? | New York
Welcher Staat gilt als älteste noch bestehende Republik der Welt? | San Marino
Durch welchen Ort verläuft der Nullmeridian? | Greenwich (London)
Welche Stadt liegt auf zwei Kontinenten? | Istanbul
Wie heißt die Linie im Pazifik, an der das Datum wechselt? | Datumsgrenze
Welche zwei Länder haben die meisten Nachbarstaaten? | China und Russland (je 14)
Wie viele Menschen leben ungefähr auf der Erde (2025)? | Rund 8,2 Milliarden
Wie heißt die Raumsonde, die als erste den interstellaren Raum erreichte? | Voyager 1
Welches chemische Element hat die Ordnungszahl 6? | Kohlenstoff
Welches Element ist das häufigste im Universum? | Wasserstoff
Wer erfand den Blitzableiter? | Benjamin Franklin
Nach welchem Erfinder ist der Kugelschreiber in vielen Ländern benannt („Biro“)? | László Bíró
Wer gründete das Mainzer Unternehmen Biontech (Ehepaar)? | Uğur Şahin und Özlem Türeci
Wie viele Bundeskanzler hatte die Bundesrepublik bis einschließlich Olaf Scholz? | 9
Wer war der erste Bundeskanzler aus der SPD? | Willy Brandt
Wer war Staatsratsvorsitzender der DDR von 1976 bis 1989? | Erich Honecker
Welcher US-Präsident war vorher Hollywood-Schauspieler? | Ronald Reagan
Wie viele neue Bundesländer kamen 1990 hinzu? | 5 (plus Ost-Berlin)
Wie heißt der seit 2025 amtierende Papst? | Leo XIV.
Wann wurde die Berliner Mauer gebaut (Datum)? | 13. August 1961
Wie hieß die Operation der Alliierten-Landung in der Normandie? | Operation Overlord
Wie hieß die Versorgung West-Berlins aus der Luft 1948/49? | Berliner Luftbrücke (Rosinenbomber)
Welche Stadt war Hauptstadt des Inka-Reiches? | Cusco
Welche Stadt war Hauptstadt des Aztekenreiches? | Tenochtitlan
Wer wurde im Jahr 800 zum Kaiser gekrönt? | Karl der Große
Wie hieß der römische Kaiser, der das Christentum förderte und Byzanz zur Hauptstadt machte? | Konstantin der Große
Welcher englische König hatte sechs Ehefrauen? | Heinrich VIII.
Welche Königin ließ Maria Stuart hinrichten? | Elisabeth I.
In welchem Jahr wurde der Panamakanal eröffnet? | 1914
In welchem Jahr wurde der Suezkanal eröffnet? | 1869
Wer erfand das erste praxistaugliche Automobil mit Benzinmotor (1886)? | Carl Benz
Wie hieß die erste Frau, die mit einem Auto eine Fernfahrt machte (1888)? | Bertha Benz
In welchem Jahr gelang den Brüdern Wright der erste Motorflug? | 1903
`;

const QUIZ_FINALS = QUIZ_FINAL_SOURCE.split('\n')
  .map((l) => l.split(' | '))
  .filter((p) => p.length >= 2 && p[0].trim())
  .map((p) => ({ q: p[0].trim(), a: p[p.length - 1].trim(), d: 'finale' }));
