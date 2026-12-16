// Weitere Fußballer-Werdegänge für "Wer ist der Spieler?" – aus den Wikipedia-Infoboxen
// übernommen (Stand Dezember 2026), Vereinsnamen eingedeutscht, zweite Mannschaften weggelassen.
// Format wie in careers.js (ohne Ablösesummen): Name | Position | Nation | [L:]Jahre Verein; …
const CAREER_MORE = `
Aaron Ramsdale | Torwart | England | 2015–2017 Sheffield United; L:2015 Worksop Town; 2017–2020 AFC Bournemouth; L:2018 Chesterfield; L:2019 AFC Wimbledon; 2020–2021 Sheffield United; 2021–2024 FC Arsenal; 2024– FC Southampton; L:2025–2026 Newcastle United
Achraf Hakimi | Verteidiger | Marokko | 2017–2020 Real Madrid; L:2018–2020 Borussia Dortmund; 2020–2021 Inter Mailand; 2021– Paris Saint-Germain
Ademola Lookman | Flügel | Nigeria | 2015–2017 Charlton Athletic; 2017–2019 FC Everton; L:2018 RB Leipzig; 2019–2022 RB Leipzig; L:2020–2021 Fulham; L:2021–2022 Leicester City; 2022–2026 Atalanta Bergamo; 2026– Atlético Madrid
Adriano | Stürmer | Brasilien | 2000–2001 Flamengo; 2001–2002 Inter Mailand; L:2002 AC Florenz; 2002–2004 AC Parma; 2004–2009 Inter Mailand; L:2008 FC São Paulo; 2009–2010 Flamengo; 2010–2011 AS Rom; 2011–2012 Corinthians; 2012 Flamengo; 2014 Athletico Paranaense; 2016 Miami United
Adrien Rabiot | Mittelfeld | Frankreich | 2012–2019 Paris Saint-Germain; L:2013 FC Toulouse; 2019–2024 Juventus Turin; 2024–2025 Olympique Marseille; 2025– AC Mailand
Alan Shearer | Stürmer | England | 1988–1992 FC Southampton; 1992–1996 Blackburn Rovers; 1996–2006 Newcastle United
Alejandro Garnacho | Flügel | Argentinien | 2022–2025 Manchester United; 2025– FC Chelsea; L:2026– Aston Villa
Aleksandar Mitrović | Stürmer | Serbien | 2011–2012 Teleoptik; 2012–2013 Partizan Belgrad; 2013–2015 RSC Anderlecht; 2015–2018 Newcastle United; L:2018 Fulham; 2018–2023 Fulham; 2023–2025 Al-Hilal; 2025– Al-Rayyan
Alessandro Nesta | Verteidiger | Italien | 1993–2002 Lazio Rom; 2002–2012 AC Mailand; 2012–2014 Montreal Impact; 2014 Chennaiyin
Alexander Isak | Stürmer | Schweden | 2016–2017 AIK; 2017–2019 Borussia Dortmund; 2019–2022 Real Sociedad; 2022–2025 Newcastle United; 2025– FC Liverpool
Alexandre Pato | Stürmer | Brasilien | 2006–2007 SC Internacional; 2007–2013 AC Mailand; 2013–2016 Corinthians; L:2014–2015 FC São Paulo; L:2016 FC Chelsea; 2016–2017 FC Villarreal; 2017–2019 Tianjin Tianhai; 2019–2020 FC São Paulo; 2021–2022 Orlando City; 2023 FC São Paulo
Alexis Mac Allister | Mittelfeld | Argentinien | 2016–2019 Argentinos Juniors; 2019–2023 Brighton & Hove Albion; L:2019 Argentinos Juniors; L:2019–2020 Boca Juniors; 2023– FC Liverpool
Alexis Sánchez | Flügel | Chile | 2005–2006 Cobreloa; 2006–2011 Udinese Calcio; L:2006–2007 Colo-Colo; L:2007–2008 River Plate; 2011–2014 FC Barcelona; 2014–2018 FC Arsenal; 2018–2020 Manchester United; L:2019–2020 Inter Mailand; 2020–2022 Inter Mailand; 2022–2023 Olympique Marseille; 2023–2024 Inter Mailand; 2024–2025 Udinese Calcio; 2025–2026 FC Sevilla; 2026– Montreal Impact
Alisson Becker | Torwart | Brasilien | 2013–2016 SC Internacional; 2016–2018 AS Rom; 2018– FC Liverpool
Alphonso Davies | Verteidiger | Kanada | 2016–2018 Vancouver Whitecaps; 2019– FC Bayern München
Andrea Belotti | Stürmer | Italien | 2012–2013 AlbinoLeffe; 2013–2015 US Palermo; 2015–2022 FC Turin; 2022–2024 AS Rom; L:2024 AC Florenz; 2024–2025 Como 1907; L:2025 Benfica Lissabon; 2025–2026 Cagliari Calcio; 2026– Modena FC
Andreas Möller | Mittelfeld | Deutschland | 1985–1987 Eintracht Frankfurt; 1988–1990 Borussia Dortmund; 1990–1992 Eintracht Frankfurt; 1992–1994 Juventus Turin; 1994–2000 Borussia Dortmund; 2000–2003 FC Schalke 04; 2003–2004 Eintracht Frankfurt
Andriy Shevchenko | Stürmer | Ukraine | 1993–1999 Dynamo Kiew; 1999–2006 AC Mailand; 2006–2009 FC Chelsea; L:2008–2009 AC Mailand; 2009–2012 Dynamo Kiew
André Ayew | Flügel | Ghana | 2007–2015 Olympique Marseille; L:2008–2009 FC Lorient; L:2009–2010 Arles-Avignon; 2015–2016 Swansea City; 2016–2018 West Ham United; 2018–2021 Swansea City; L:2018–2019 Fenerbahçe; 2021–2023 Al-Sadd; 2023 Nottingham Forest; 2023–2025 AC Le Havre; 2026 NAC Breda
André Onana | Torwart | Kamerun | 2016–2022 Ajax Amsterdam; 2022–2023 Inter Mailand; 2023– Manchester United; L:2025–2026 Trabzonspor; L:2026– Trabzonspor
André Schürrle | Flügel | Deutschland | 2009–2011 1. FSV Mainz 05; 2011–2013 Bayer 04 Leverkusen; 2013–2015 FC Chelsea; 2015–2016 VfL Wolfsburg; 2016–2020 Borussia Dortmund; L:2018–2019 Fulham; L:2019–2020 Spartak Moskau
Andy Carroll | Stürmer | England | 2006–2011 Newcastle United; L:2007–2008 Preston North End; 2011–2013 FC Liverpool; L:2012–2013 West Ham United; 2013–2019 West Ham United; 2019–2021 Newcastle United; 2021–2022 Reading; 2022 West Bromwich Albion; 2022–2023 Reading; 2023–2024 SC Amiens; 2024–2025 Girondins Bordeaux; 2025– Dagenham & Redbridge
Ante Rebić | Flügel | Kroatien | 2011–2013 RNK Split; 2013–2018 AC Florenz; L:2014–2015 RB Leipzig; L:2015–2016 Hellas Verona; L:2016–2018 Eintracht Frankfurt; 2018–2020 Eintracht Frankfurt; L:2019–2020 AC Mailand; 2020–2023 AC Mailand; 2023–2024 Beşiktaş; 2024–2025 US Lecce; 2025–2026 Hajduk Split
Anthony Modeste | Stürmer | Frankreich | 2007–2010 OGC Nizza; L:2009–2010 SCO Angers; 2010–2013 Girondins Bordeaux; L:2012 Blackburn Rovers; L:2012–2013 SC Bastia; 2013–2015 TSG Hoffenheim; 2015–2017 1. FC Köln; 2017–2018 Tianjin Quanjian; 2018–2022 1. FC Köln; L:2021–2022 AS Saint-Étienne; 2022–2023 Borussia Dortmund; 2023–2024 Al Ahly Kairo; 2025 Intercity
Antoine Semenyo | Flügel | Ghana | 2017 Highworth Town; 2018–2023 Bristol City; L:2018 Bath City; L:2018–2019 Newport County; L:2020 AFC Sunderland; 2023–2026 AFC Bournemouth; 2026– Manchester City
Antonio Cassano | Mittelfeld | Italien | 1999–2001 AS Bari; 2001–2006 AS Rom; 2006–2008 Real Madrid; L:2007–2008 Sampdoria Genua; 2008–2011 Sampdoria Genua; 2011–2012 AC Mailand; 2012–2013 Inter Mailand; 2013–2015 AC Parma; 2015–2017 Sampdoria Genua; 2017 Hellas Verona
Antony | Flügel | Brasilien | 2018–2020 FC São Paulo; 2020–2022 Ajax Amsterdam; 2022–2025 Manchester United; L:2025 Real Betis; 2025– Real Betis
Arda Güler | Flügel | Türkei | 2021–2023 Fenerbahçe; 2023– Real Madrid
Asamoah Gyan | Stürmer | Ghana | 2003 Liberty Professionals; 2003–2008 Udinese Calcio; L:2004–2006 Modena FC; 2008–2010 Stade Rennes; 2010–2012 AFC Sunderland; L:2011–2012 Al-Ain; 2012–2015 Al-Ain; 2015–2017 Shanghai Port; L:2016–2017 Shabab Al-Ahli Dubai; 2017–2019 Kayserispor; 2019–2020 NorthEast United; 2020–2021 Legon Cities
Ashley Cole | Verteidiger | England | 1999–2006 FC Arsenal; L:2000 Crystal Palace; 2006–2014 FC Chelsea; 2014–2016 AS Rom; 2016–2018 LA Galaxy; 2019 Derby County
Aurélien Tchouaméni | Verteidiger | Frankreich | 2018–2020 Girondins Bordeaux; 2020–2022 AS Monaco; 2022– Real Madrid
Axel Witsel | Verteidiger | Belgien | 2006–2011 Standard Lüttich; 2011–2012 Benfica Lissabon; 2012–2016 Zenit St. Petersburg; 2017–2018 Tianjin Tianhai; 2018–2022 Borussia Dortmund; 2022–2025 Atlético Madrid; 2025–2026 FC Girona; 2026– OGC Nizza
Aílton | Stürmer | Brasilien | 1993–1994 Ypiranga; 1994–1995 SC Internacional; L:1994–1995 Mogi Mirim; 1995–1996 Santa Cruz; 1996–1997 Guarani; 1997–1998 Tigres UANL; 1998–2004 Werder Bremen; 2004–2005 FC Schalke 04; 2005–2006 Beşiktaş; L:2006 Hamburger SV; 2006–2007 Roter Stern Belgrad; L:2007 Grasshopper Zürich; 2007–2008 MSV Duisburg; 2008–2009 Metalurh Donetsk; L:2008–2009 SCR Altach; 2009 Campinense; 2009 Chongqing Lifan; 2010 KFC Uerdingen 05; 2010–2011 FC Oberneuland; 2011 Rio Branco-SP; 2012–2013 Hassia Bingen
Ben Chilwell | Verteidiger | England | 2015–2020 Leicester City; L:2015–2016 Huddersfield Town; 2020–2025 FC Chelsea; L:2025 Crystal Palace; 2025–2026 Racing Straßburg; 2026– Crystal Palace
Ben White | Verteidiger | England | 2016–2021 Brighton & Hove Albion; L:2017–2018 Newport County; L:2018–2019 Peterborough United; L:2019–2020 Leeds United; 2021– FC Arsenal
Benedikt Höwedes | Verteidiger | Deutschland | 2007–2018 FC Schalke 04; L:2017–2018 Juventus Turin; 2018–2020 Lokomotive Moskau
Benjamin Šeško | Stürmer | Slowenien | 2019–2023 RB Salzburg; L:2019–2021 FC Liefering; 2023–2025 RB Leipzig; 2025– Manchester United
Bernardo Silva | Mittelfeld | Portugal | 2013–2015 Benfica Lissabon; L:2014–2015 AS Monaco; 2015–2017 AS Monaco; 2017–2026 Manchester City; 2026– Real Madrid
Bernd Leno | Torwart | Deutschland | L:2011 Bayer 04 Leverkusen; 2012–2018 Bayer 04 Leverkusen; 2018–2022 FC Arsenal; 2022– Fulham
Blaise Matuidi | Mittelfeld | Frankreich | 2004–2007 ES Troyes; 2007–2011 AS Saint-Étienne; 2011–2017 Paris Saint-Germain; 2017–2020 Juventus Turin; 2020–2021 Inter Miami
Branislav Ivanović | Verteidiger | Serbien | 2002–2004 Srem; 2004–2006 OFK Beograd; 2006–2008 Lokomotive Moskau; 2008–2017 FC Chelsea; 2017–2020 Zenit St. Petersburg; 2020–2021 West Bromwich Albion
Breel Embolo | Stürmer | Schweiz | 2014–2016 FC Basel; 2016–2019 FC Schalke 04; 2019–2022 Borussia Mönchengladbach; 2022–2025 AS Monaco; 2025–2026 Stade Rennes; 2026– Atlanta United
Bruno Guimarães | Mittelfeld | Brasilien | 2015–2018 Audax; L:2017–2018 Athletico Paranaense; 2018–2020 Athletico Paranaense; 2020–2022 Olympique Lyon; 2022–2026 Newcastle United; 2026– FC Arsenal
Bryan Mbeumo | Flügel | Kamerun | 2018–2019 ES Troyes; 2019–2025 Brentford; 2025– Manchester United
Bukayo Saka | Flügel | England | 2018– FC Arsenal
Cafu | Verteidiger | Brasilien | 1989–1994 FC São Paulo; 1995 Real Saragossa; 1995 Juventude; 1995–1997 Palmeiras; 1997–2003 AS Rom; 2003–2008 AC Mailand
Carles Puyol | Verteidiger | Spanien | 1999–2014 FC Barcelona
Carlos Tevez | Stürmer | Argentinien | 2001–2004 Boca Juniors; 2005–2006 Corinthians; 2006–2007 West Ham United; 2007–2009 Manchester United; 2009–2013 Manchester City; 2013–2015 Juventus Turin; 2015–2016 Boca Juniors; 2016–2018 Shanghai Shenhua; 2018–2021 Boca Juniors
Casemiro | Mittelfeld | Brasilien | 2010–2013 FC São Paulo; L:2013 Real Madrid; 2013–2022 Real Madrid; L:2014–2015 FC Porto; 2022–2026 Manchester United; 2026– Inter Miami
Cesc Fàbregas | Mittelfeld | Spanien | 2003–2011 FC Arsenal; 2011–2014 FC Barcelona; 2014–2019 FC Chelsea; 2019–2022 AS Monaco; 2022–2023 Como 1907
Christian Eriksen | Mittelfeld | Dänemark | 2010–2013 Ajax Amsterdam; 2013–2020 Tottenham Hotspur; 2020–2021 Inter Mailand; 2022 Brentford; 2022–2025 Manchester United; 2025–2026 VfL Wolfsburg
Christian Pulisic | Flügel | USA | 2016–2019 Borussia Dortmund; 2019–2023 FC Chelsea; 2023– AC Mailand
Christian Vieri | Stürmer | Italien | 1991–1992 FC Turin; 1992–1993 AC Pisa; 1993–1994 Ravenna; 1994–1995 FC Venedig; 1995–1996 Atalanta Bergamo; 1996–1997 Juventus Turin; 1997–1998 Atlético Madrid; 1998–1999 Lazio Rom; 1999–2005 Inter Mailand; 2005–2006 AC Mailand; 2006 AS Monaco; 2006 Sampdoria Genua; 2006–2007 Atalanta Bergamo; 2007–2008 AC Florenz; 2008–2009 Atalanta Bergamo
Christian Ziege | Verteidiger | Deutschland | 1990–1997 FC Bayern München; 1997–1999 AC Mailand; 1999–2000 Middlesbrough; 2000–2001 FC Liverpool; 2001–2004 Tottenham Hotspur; 2004–2005 Borussia Mönchengladbach
Christoph Baumgartner | Mittelfeld | Österreich | 2019–2023 TSG Hoffenheim; 2023– RB Leipzig
Christoph Kramer | Mittelfeld | Deutschland | 2011–2016 Bayer 04 Leverkusen; L:2011–2013 VfL Bochum; L:2013–2015 Borussia Mönchengladbach; 2016–2024 Borussia Mönchengladbach
Christopher Nkunku | Flügel | Frankreich | 2015–2019 Paris Saint-Germain; 2019–2023 RB Leipzig; 2023–2025 FC Chelsea; 2025– AC Mailand; L:2026– RB Leipzig
Ciro Immobile | Stürmer | Italien | 2007 Sorrento; 2009–2012 Juventus Turin; L:2010–2011 Siena; L:2011 Grosseto; L:2011–2012 Delfino Pescara; 2012–2013 CFC Genua; 2013–2014 FC Turin; 2014–2016 Borussia Dortmund; L:2015–2016 FC Sevilla; 2016 FC Sevilla; L:2016 FC Turin; 2016–2024 Lazio Rom; 2024–2025 Beşiktaş; 2025–2026 FC Bologna; 2026 Paris FC
Clarence Seedorf | Mittelfeld | Niederlande | 1992–1995 Ajax Amsterdam; 1995–1996 Sampdoria Genua; 1996–2000 Real Madrid; 2000–2002 Inter Mailand; 2002–2012 AC Mailand; 2012–2014 Botafogo
Claude Makélélé | Mittelfeld | Frankreich | 1991–1997 FC Nantes; 1997–1998 Olympique Marseille; 1998–2000 Celta Vigo; 2000–2003 Real Madrid; 2003–2008 FC Chelsea; 2008–2011 Paris Saint-Germain
Claudio Bravo | Torwart | Chile | 2002–2006 Colo-Colo; 2006–2014 Real Sociedad; 2014–2016 FC Barcelona; 2016–2020 Manchester City; 2020–2024 Real Betis
Claudio Pizarro | Stürmer | Peru | 1996–1997 Deportivo Pesquero; 1997–1999 Alianza Lima; 1999–2001 Werder Bremen; 2001–2007 FC Bayern München; 2007–2009 FC Chelsea; L:2008–2009 Werder Bremen; 2009–2012 Werder Bremen; 2012–2015 FC Bayern München; 2015–2017 Werder Bremen; 2017–2018 1. FC Köln; 2018–2020 Werder Bremen
Clint Dempsey | Mittelfeld | USA | 2004–2006 New England Revolution; 2007–2012 Fulham; 2012–2013 Tottenham Hotspur; 2013–2018 Seattle Sounders FC; L:2014 Fulham
Cody Gakpo | Flügel | Niederlande | 2018–2023 PSV Eindhoven; 2023– FC Liverpool
Cole Palmer | Flügel | England | 2020–2023 Manchester City; 2023– FC Chelsea
Craig Bellamy | Stürmer | Wales | 1996–2000 Norwich City; 2000–2001 Coventry City; 2001–2005 Newcastle United; L:2005 Celtic Glasgow; 2005–2006 Blackburn Rovers; 2006–2007 FC Liverpool; 2007–2009 West Ham United; 2009–2011 Manchester City; L:2010–2011 Cardiff City; 2011–2012 FC Liverpool; 2012–2014 Cardiff City
Dani Alves | Verteidiger | Brasilien | 2001–2003 Bahia; 2003–2008 FC Sevilla; 2008–2016 FC Barcelona; 2016–2017 Juventus Turin; 2017–2019 Paris Saint-Germain; 2019–2021 FC São Paulo; 2021–2022 FC Barcelona; 2022–2023 Pumas UNAM
Dani Olmo | Flügel | Spanien | 2015–2020 Dinamo Zagreb; 2020–2024 RB Leipzig; 2024– FC Barcelona
Daniel Sturridge | Stürmer | England | 2006–2009 Manchester City; 2009–2013 FC Chelsea; L:2011 Bolton Wanderers; 2013–2019 FC Liverpool; L:2018 West Bromwich Albion; 2019–2020 Trabzonspor; 2021–2022 Perth Glory
Daniele De Rossi | Mittelfeld | Italien | 2001–2019 AS Rom; 2019–2020 Boca Juniors
Darwin Núñez | Stürmer | Uruguay | 2017–2019 CA Peñarol; 2019–2020 UD Almería; 2020–2022 Benfica Lissabon; 2022–2025 FC Liverpool; 2025– Al-Hilal; L:2026– Al-Diriyah
David Alaba | Verteidiger | Österreich | 2010–2021 FC Bayern München; L:2011 TSG Hoffenheim; 2021–2026 Real Madrid; 2026– Udinese Calcio
David de Gea | Torwart | Spanien | 2009–2011 Atlético Madrid; 2011–2023 Manchester United; 2024– AC Florenz
David Luiz | Verteidiger | Brasilien | 2006–2007 Vitória; 2007–2011 Benfica Lissabon; 2011–2014 FC Chelsea; 2014–2016 Paris Saint-Germain; 2016–2019 FC Chelsea; 2019–2021 FC Arsenal; 2021–2024 Flamengo; 2025 Fortaleza; 2025– Pafos
David Raum | Verteidiger | Deutschland | 2016–2021 SpVgg Greuther Fürth; 2021–2022 TSG Hoffenheim; 2022– RB Leipzig
David Silva | Mittelfeld | Spanien | 2004–2010 FC Valencia; L:2004–2005 SD Eibar; L:2005–2006 Celta Vigo; 2010–2020 Manchester City; 2020–2023 Real Sociedad; 2026 Sha Tin
David Trezeguet | Stürmer | Frankreich | 1994–1995 Platense; 1995–2000 AS Monaco; 2000–2010 Juventus Turin; 2010–2011 Hércules; 2011 Baniyas; 2012–2013 River Plate; 2013–2014 Newell’s Old Boys; 2014 Pune City
David Villa | Stürmer | Spanien | 2001–2003 Sporting Gijón; 2003–2005 Real Saragossa; 2005–2010 FC Valencia; 2010–2013 FC Barcelona; 2013–2014 Atlético Madrid; 2014–2018 New York City FC; L:2014 Melbourne City; 2019–2020 Vissel Kobe
Davie Selke | Stürmer | Deutschland | 2013–2015 Werder Bremen; 2015–2017 RB Leipzig; 2017–2023 Hertha BSC; L:2020–2021 Werder Bremen; 2023–2024 1. FC Köln; 2024–2025 Hamburger SV; 2025– İstanbul Başakşehir
Davor Šuker | Stürmer | Kroatien | 1984–1989 Osijek; 1989–1991 Dinamo Zagreb; 1991–1996 FC Sevilla; 1996–1999 Real Madrid; 1999–2000 FC Arsenal; 2000–2001 West Ham United; 2001–2003 TSV 1860 München
Dayot Upamecano | Verteidiger | Frankreich | 2015–2016 FC Liefering; 2016–2017 RB Salzburg; 2017–2021 RB Leipzig; 2021– FC Bayern München
Declan Rice | Mittelfeld | England | 2015–2023 West Ham United; 2023– FC Arsenal
Deco | Mittelfeld | Portugal | 1996–1997 Corinthians; 1997 CSA; 1997–1998 Benfica Lissabon; L:1997–1998 Alverca; 1998–1999 Salgueiros; 1999–2004 FC Porto; 2004–2008 FC Barcelona; 2008–2010 FC Chelsea; 2010–2013 Fluminense
Dejan Lovren | Verteidiger | Kroatien | 2006–2010 Dinamo Zagreb; L:2006–2008 Inter Zaprešić; 2010–2013 Olympique Lyon; 2013–2014 FC Southampton; 2014–2020 FC Liverpool; 2020–2022 Zenit St. Petersburg; 2023–2024 Olympique Lyon; 2024–2026 PAOK Thessaloniki
Dele Alli | Mittelfeld | England | 2012–2015 Milton Keynes Dons; 2015–2022 Tottenham Hotspur; L:2015 Milton Keynes Dons; 2022–2024 FC Everton; L:2022–2023 Beşiktaş; 2025 Como 1907
Deniz Undav | Stürmer | Deutschland | 2015–2017 TSV Havelse; 2018–2020 SV Meppen; 2020–2022 Union Saint-Gilloise; 2022–2024 Brighton & Hove Albion; L:2023–2024 VfB Stuttgart; 2024– VfB Stuttgart
Dennis Bergkamp | Mittelfeld | Niederlande | 1986–1993 Ajax Amsterdam; 1993–1995 Inter Mailand; 1995–2006 FC Arsenal
Diego Costa | Stürmer | Spanien | 2006 SC Braga; L:2006 Penafiel; 2007–2009 Atlético Madrid; L:2007 SC Braga; L:2007–2008 Celta Vigo; L:2008–2009 Albacete; 2009–2010 Real Valladolid; 2010–2014 Atlético Madrid; L:2012 Rayo Vallecano; 2014–2017 FC Chelsea; 2017–2020 Atlético Madrid; 2021–2022 Atlético Mineiro; 2022–2023 Wolverhampton Wanderers; 2023 Botafogo; 2024 Grêmio Porto Alegre
Diego Forlán | Stürmer | Uruguay | 1997–2002 CA Independiente; 2002–2004 Manchester United; 2004–2007 FC Villarreal; 2007–2011 Atlético Madrid; 2011–2012 Inter Mailand; 2012–2014 SC Internacional; 2014–2015 Cerezo Osaka; 2015–2016 CA Peñarol; 2016 Mumbai City; 2018 Kitchee
Diego Simeone | Mittelfeld | Argentinien | 1987–1990 Vélez Sársfield; 1990–1992 AC Pisa; 1992–1994 FC Sevilla; 1994–1997 Atlético Madrid; 1997–1999 Inter Mailand; 1999–2003 Lazio Rom; 2003–2005 Atlético Madrid; 2005–2006 Racing Club
Dimitar Berbatov | Stürmer | Bulgarien | 1998–2001 ZSKA Sofia; 2001–2006 Bayer 04 Leverkusen; 2006–2008 Tottenham Hotspur; 2008–2012 Manchester United; 2012–2014 Fulham; 2014–2015 AS Monaco; 2015–2016 PAOK Thessaloniki; 2017–2018 Kerala Blasters
Diogo Jota | Flügel | Portugal | 2014–2016 Paços de Ferreira; 2016–2018 Atlético Madrid; L:2016–2017 FC Porto; L:2017–2018 Wolverhampton Wanderers; 2018–2020 Wolverhampton Wanderers; 2020–2025 FC Liverpool
Dirk Kuyt | Flügel | Niederlande | 1998–2003 FC Utrecht; 2003–2006 Feyenoord Rotterdam; 2006–2012 FC Liverpool; 2012–2015 Fenerbahçe; 2015–2017 Feyenoord Rotterdam
Divock Origi | Stürmer | Belgien | 2012–2014 OSC Lille; 2014–2022 FC Liverpool; L:2014–2015 OSC Lille; L:2017–2018 VfL Wolfsburg; 2022–2025 AC Mailand; L:2023–2024 Nottingham Forest
Dominic Calvert-Lewin | Stürmer | England | 2014–2016 Sheffield United; L:2014–2015 Stalybridge Celtic; L:2015–2016 Northampton Town; 2016–2025 FC Everton; 2025– Leeds United
Dominik Szoboszlai | Mittelfeld | Ungarn | 2017–2018 FC Liefering; 2018–2021 RB Salzburg; 2021–2023 RB Leipzig; 2023– FC Liverpool
Douglas Costa | Flügel | Brasilien | 2008–2010 Grêmio Porto Alegre; 2010–2015 Schachtar Donezk; 2015–2018 FC Bayern München; L:2017–2018 Juventus Turin; 2018–2022 Juventus Turin; L:2020–2021 FC Bayern München; L:2021–2022 Grêmio Porto Alegre; L:2022 LA Galaxy; 2022–2023 LA Galaxy; 2024 Fluminense; 2024–2025 Sydney FC; 2026 Chievo Verona; 2026– Al-Ittifaq
Dries Mertens | Flügel | Belgien | 2005–2007 KAA Gent; L:2005–2006 Eendracht Aalst; L:2006–2007 AGOVV; 2007–2009 AGOVV; 2009–2011 FC Utrecht; 2011–2013 PSV Eindhoven; 2013–2022 SSC Neapel; 2022–2025 Galatasaray
Dušan Tadić | Mittelfeld | Serbien | 2006–2010 Vojvodina Novi Sad; 2010–2012 FC Groningen; 2012–2014 FC Twente; 2014–2018 FC Southampton; 2018–2023 Ajax Amsterdam; 2023–2025 Fenerbahçe; 2025–2026 Al-Wahda; 2026– NEC Nijmegen
Dušan Vlahović | Stürmer | Serbien | 2016–2018 Partizan Belgrad; 2018–2022 AC Florenz; 2022–2026 Juventus Turin; 2026– Beşiktaş
Eden Hazard | Flügel | Belgien | 2007–2012 OSC Lille; 2012–2019 FC Chelsea; 2019–2023 Real Madrid
Ederson | Torwart | Brasilien | 2011–2013 Ribeirão; 2013–2015 Rio Ave; 2015–2017 Benfica Lissabon; 2017–2025 Manchester City; 2025– Fenerbahçe
Edgar Davids | Mittelfeld | Niederlande | 1991–1996 Ajax Amsterdam; 1996–1997 AC Mailand; 1997–2004 Juventus Turin; L:2004 FC Barcelona; 2004–2005 Inter Mailand; 2005–2007 Tottenham Hotspur; 2007–2009 Ajax Amsterdam; 2010 Crystal Palace; 2012–2014 Barnet
Edinson Cavani | Stürmer | Uruguay | 2005–2007 Danubio; 2007–2010 US Palermo; 2010–2013 SSC Neapel; 2013–2020 Paris Saint-Germain; 2020–2022 Manchester United; 2022–2023 FC Valencia; 2023–2026 Boca Juniors
Eduardo Camavinga | Mittelfeld | Frankreich | 2019–2021 Stade Rennes; 2021– Real Madrid
Emile Heskey | Stürmer | England | 1994–2000 Leicester City; 2000–2004 FC Liverpool; 2004–2006 Birmingham City; 2006–2009 Wigan Athletic; 2009–2012 Aston Villa; 2012–2014 Newcastle Jets; 2014–2016 Bolton Wanderers
Emiliano Martínez | Torwart | Argentinien | 2012–2020 FC Arsenal; L:2012 Oxford United; L:2013–2014 Sheffield Wednesday; L:2015 Rotherham United; L:2015–2016 Wolverhampton Wanderers; L:2017–2018 FC Getafe; L:2019 Reading; 2020–2026 Aston Villa; 2026– FC Chelsea
Emmanuel Adebayor | Stürmer | Togo | 2001–2003 FC Metz; 2003–2006 AS Monaco; 2006–2009 FC Arsenal; 2009–2012 Manchester City; L:2011 Real Madrid; L:2011–2012 Tottenham Hotspur; 2012–2015 Tottenham Hotspur; 2016 Crystal Palace; 2017–2019 İstanbul Başakşehir; 2019 Kayserispor; 2020 Club Olimpia; 2021–2023 Semassi
Emre Can | Verteidiger | Deutschland | 2012–2013 FC Bayern München; 2013–2014 Bayer 04 Leverkusen; 2014–2018 FC Liverpool; 2018–2020 Juventus Turin; L:2020 Borussia Dortmund; 2020– Borussia Dortmund
Enzo Fernández | Mittelfeld | Argentinien | 2019–2022 River Plate; L:2020–2021 Defensa y Justicia; 2022–2023 Benfica Lissabon; 2023–2026 FC Chelsea; 2026– Manchester City
Eric Cantona | Stürmer | Frankreich | 1983–1988 AJ Auxerre; L:1985–1986 Martigues; 1988–1991 Olympique Marseille; L:1989 Girondins Bordeaux; L:1989–1990 HSC Montpellier; 1991–1992 Nîmes Olympique; L:1992 Leeds United; 1992 Leeds United; 1992–1997 Manchester United
Esteban Cambiasso | Mittelfeld | Argentinien | 1998–2001 CA Independiente; 2001–2002 River Plate; 2002–2004 Real Madrid; 2004–2014 Inter Mailand; 2014–2015 Leicester City; 2015–2017 Olympiakos Piräus
Fabio Cannavaro | Verteidiger | Italien | 1991–1995 SSC Neapel; 1995–2002 AC Parma; 2002–2004 Inter Mailand; 2004–2006 Juventus Turin; 2006–2009 Real Madrid; 2009–2010 Juventus Turin; 2010–2011 Shabab Al-Ahli Dubai
Federico Chiesa | Stürmer | Italien | 2016–2022 AC Florenz; L:2020–2022 Juventus Turin; 2022–2024 Juventus Turin; 2024– FC Liverpool
Federico Valverde | Verteidiger | Uruguay | 2015–2016 CA Peñarol; 2017– Real Madrid; L:2017–2018 Deportivo La Coruña
Fernandinho | Mittelfeld | Brasilien | 2002–2005 Athletico Paranaense; 2005–2013 Schachtar Donezk; 2013–2022 Manchester City; 2022–2024 Athletico Paranaense
Fernando Morientes | Stürmer | Spanien | 1993–1995 Albacete; 1995–1997 Real Saragossa; 1997–2005 Real Madrid; L:2003–2004 AS Monaco; 2005–2006 FC Liverpool; 2006–2009 FC Valencia; 2009–2010 Olympique Marseille; 2015 Santa Ana
Filip Kostić | Verteidiger | Serbien | 2010–2012 Radnički Kragujevac; 2012–2014 FC Groningen; 2014–2016 VfB Stuttgart; 2016–2018 Hamburger SV; 2018–2022 Eintracht Frankfurt; 2022–2026 Juventus Turin; L:2024–2025 Fenerbahçe; 2026– PSV Eindhoven
Filippo Inzaghi | Stürmer | Italien | 1991–1995 Piacenza; L:1992–1993 AlbinoLeffe; L:1993–1994 Hellas Verona; 1995–1996 AC Parma; 1996–1997 Atalanta Bergamo; 1997–2001 Juventus Turin; 2001–2012 AC Mailand
Florian Neuhaus | Mittelfeld | Deutschland | 2016–2017 TSV 1860 München; 2017– Borussia Mönchengladbach; L:2017–2018 Fortuna Düsseldorf
Francesco Totti | Mittelfeld | Italien | 1993–2017 AS Rom
Freddie Ljungberg | Flügel | Schweden | 1994–1998 Halmstads BK; 1998–2007 FC Arsenal; 2007–2008 West Ham United; 2009–2010 Seattle Sounders FC; 2010 Chicago Fire; 2011 Celtic Glasgow; 2011–2012 Shimizu S-Pulse; 2014 Mumbai City
Frenkie de Jong | Verteidiger | Niederlande | 2016–2019 Ajax Amsterdam; 2019– FC Barcelona
Gabriel Batistuta | Stürmer | Argentinien | 1988–1989 Newell’s Old Boys; 1989–1990 River Plate; 1990–1991 Boca Juniors; 1991–2000 AC Florenz; 2000–2003 AS Rom; L:2003 Inter Mailand; 2003–2005 Al-Arabi Doha
Gabriel Jesus | Stürmer | Brasilien | 2015–2017 Palmeiras; 2017–2022 Manchester City; 2022–2026 FC Arsenal; 2026– FC Barcelona
Gavi | Mittelfeld | Spanien | 2021– FC Barcelona
Gennaro Gattuso | Mittelfeld | Italien | 1995–1997 Perugia; 1997–1998 Glasgow Rangers; 1998–1999 US Salernitana; 1999–2012 AC Mailand; 2012–2013 FC Sion
George Weah | Stürmer | Liberia | 1981–1984 Young Survivors; 1984–1985 Bong Range United; 1985–1986 Mighty Barrolle; 1986–1987 Invincible Eleven; 1987 Africa Sports; 1987–1988 Tonnerre Yaoundé; 1988–1992 AS Monaco; 1992–1995 Paris Saint-Germain; 1995–2000 AC Mailand; L:2000 FC Chelsea; 2000 Manchester City; 2000–2001 Olympique Marseille; 2001–2003 Al-Jazira
Georginio Wijnaldum | Mittelfeld | Niederlande | 2007–2011 Feyenoord Rotterdam; 2011–2015 PSV Eindhoven; 2015–2016 Newcastle United; 2016–2021 FC Liverpool; 2021–2023 Paris Saint-Germain; L:2022–2023 AS Rom; 2023–2026 Al-Ettifaq; 2026– Al-Ittihad
Gerald Asamoah | Stürmer | Deutschland | 1996–1999 Hannover 96; 1999–2010 FC Schalke 04; 2010–2011 FC St. Pauli; 2012–2013 SpVgg Greuther Fürth
Gerard Piqué | Verteidiger | Spanien | 2004–2008 Manchester United; L:2006–2007 Real Saragossa; 2008–2022 FC Barcelona
Gheorghe Hagi | Mittelfeld | Rumänien | 1982–1983 FC Constanța; 1983–1986 Sportul Studențesc; 1986–1990 Steaua Bukarest; 1990–1992 Real Madrid; 1992–1994 Brescia Calcio; 1994–1996 FC Barcelona; 1996–2001 Galatasaray
Gianluca Scamacca | Stürmer | Italien | 2017–2022 US Sassuolo; L:2018 US Cremonese; L:2018–2019 PEC Zwolle; L:2019–2020 Ascoli Calcio; L:2020–2021 CFC Genua; 2022–2023 West Ham United; 2023– Atalanta Bergamo
Gianluigi Donnarumma | Torwart | Italien | 2015–2021 AC Mailand; 2021–2025 Paris Saint-Germain; 2025– Manchester City
Gio Reyna | Mittelfeld | USA | 2020–2025 Borussia Dortmund; L:2024 Nottingham Forest; 2025–2026 Borussia Mönchengladbach; 2026– Racing Straßburg
Giorgio Chiellini | Verteidiger | Italien | 2000–2002 AS Livorno; 2002–2004 AS Rom; L:2002–2004 AS Livorno; 2004–2022 Juventus Turin; L:2004–2005 AC Florenz; 2022–2023 Los Angeles FC
Giovane Élber | Stürmer | Brasilien | 1990–1994 AC Mailand; L:1990–1994 Grasshopper Zürich; 1994–1997 VfB Stuttgart; 1997–2003 FC Bayern München; 2003–2005 Olympique Lyon; 2005–2006 Borussia Mönchengladbach; 2006 Cruzeiro
Gonzalo Higuaín | Stürmer | Argentinien | 2005–2007 River Plate; 2007–2013 Real Madrid; 2013–2016 SSC Neapel; 2016–2020 Juventus Turin; L:2018–2019 AC Mailand; L:2019 FC Chelsea; 2020–2022 Inter Miami
Gonçalo Ramos | Stürmer | Portugal | 2020–2023 Benfica Lissabon; L:2023 Paris Saint-Germain; 2023–2026 Paris Saint-Germain; 2026– AC Mailand
Gregor Kobel | Torwart | Schweiz | 2016–2020 TSG Hoffenheim; L:2019 FC Augsburg; L:2019–2020 VfB Stuttgart; 2020–2021 VfB Stuttgart; 2021– Borussia Dortmund
Hakan Çalhanoğlu | Mittelfeld | Türkei | 2011–2013 Karlsruher SC; 2013–2014 Hamburger SV; 2014–2017 Bayer 04 Leverkusen; 2017–2021 AC Mailand; 2021– Inter Mailand
Hakim Ziyech | Flügel | Marokko | 2012–2014 SC Heerenveen; 2014–2016 FC Twente; 2016–2020 Ajax Amsterdam; 2020–2023 FC Chelsea; 2023–2025 Galatasaray; 2025 Al-Duhail; 2025–2026 Wydad Casablanca; 2026– Botafogo
Harry Maguire | Verteidiger | England | 2011–2014 Sheffield United; 2014–2017 Hull City; L:2015 Wigan Athletic; 2017–2019 Leicester City; 2019– Manchester United
Hatem Ben Arfa | Flügel | Frankreich | 2004–2008 Olympique Lyon; 2008–2011 Olympique Marseille; L:2010–2011 Newcastle United; 2011–2015 Newcastle United; L:2014–2015 Hull City; 2015–2016 OGC Nizza; 2016–2018 Paris Saint-Germain; 2018–2019 Stade Rennes; 2020 Real Valladolid; 2020–2021 Girondins Bordeaux; 2022 OSC Lille
Henrik Larsson | Stürmer | Schweden | 1989–1991 Högaborgs BK; 1992–1993 Helsingborgs IF; 1993–1997 Feyenoord Rotterdam; 1997–2004 Celtic Glasgow; 2004–2006 FC Barcelona; 2006–2009 Helsingborgs IF; L:2007 Manchester United; 2012 Råå IF; 2013 Högaborgs BK
Hernán Crespo | Stürmer | Argentinien | 1993–1996 River Plate; 1996–2000 AC Parma; 2000–2002 Lazio Rom; 2002–2003 Inter Mailand; 2003–2008 FC Chelsea; L:2004–2005 AC Mailand; L:2006–2008 Inter Mailand; 2008–2009 Inter Mailand; 2009–2010 CFC Genua; 2010–2012 AC Parma
Hristo Stoichkov | Stürmer | Bulgarien | 1981–1982 FC Yuri Gagarin; 1982–1983 Hebros Harmanli; 1984–1990 ZSKA Sofia; 1990–1995 FC Barcelona; 1995–1996 AC Parma; 1996–1998 FC Barcelona; L:1997–1998 ZSKA Sofia; 1998 Al-Nassr; 1998–1999 Kashiwa Reysol; 2000–2002 Chicago Fire; 2003 D.C. United
Hugo Ekitike | Stürmer | Frankreich | 2020–2023 Stade Reims; L:2021 Vejle Boldklub; L:2022–2023 Paris Saint-Germain; 2023–2024 Paris Saint-Germain; L:2024 Eintracht Frankfurt; 2024–2025 Eintracht Frankfurt; 2025– FC Liverpool
Hugo Lloris | Torwart | Frankreich | 2005–2008 OGC Nizza; 2008–2012 Olympique Lyon; 2012–2024 Tottenham Hotspur; 2024–2026 Los Angeles FC
Hulk | Stürmer | Brasilien | 2004–2006 Vitória; L:2005–2006 Kawasaki Frontale; 2006–2008 Kawasaki Frontale; L:2006–2007 Consadole Sapporo; L:2006–2007 Tokyo Verdy; 2007–2008 Tokyo Verdy; 2008–2012 FC Porto; 2012–2016 Zenit St. Petersburg; 2016–2020 Shanghai Port; 2021–2026 Atlético Mineiro; 2026– Fluminense
Ivan Perišić | Flügel | Kroatien | L:2009 Roeselare; 2009–2011 FC Brügge; 2011–2013 Borussia Dortmund; 2013–2015 VfL Wolfsburg; 2015–2022 Inter Mailand; L:2019–2020 FC Bayern München; 2022–2024 Tottenham Hotspur; L:2024 Hajduk Split; 2024 Hajduk Split; 2024– PSV Eindhoven
Ivan Toney | Stürmer | England | 2012–2015 Northampton Town; 2015–2018 Newcastle United; L:2015 Barnsley; L:2016 Barnsley; L:2016–2017 Shrewsbury Town; L:2017 Scunthorpe United; L:2017–2018 Wigan Athletic; L:2018 Scunthorpe United; 2018–2020 Peterborough United; 2020–2024 Brentford; 2024– Al-Ahli
Ivica Olić | Flügel | Kroatien | 1996–1998 Marsonia; 1998–2000 Hertha BSC; 2000–2001 Marsonia; L:2001–2002 NK Zagreb; 2002–2003 Dinamo Zagreb; 2003–2007 ZSKA Moskau; 2007–2009 Hamburger SV; 2009–2012 FC Bayern München; 2012–2015 VfL Wolfsburg; 2015–2016 Hamburger SV; 2016–2017 TSV 1860 München
İlkay Gündoğan | Mittelfeld | Deutschland | 2009–2011 1. FC Nürnberg; 2011–2016 Borussia Dortmund; 2016–2023 Manchester City; 2023–2024 FC Barcelona; 2024–2025 Manchester City; 2025– Galatasaray
Jack Grealish | Flügel | England | 2013–2021 Aston Villa; L:2013–2014 Notts County; 2021– Manchester City; L:2025–2026 FC Everton; L:2026– FC Everton
Jadon Sancho | Flügel | England | 2017–2021 Borussia Dortmund; 2021–2026 Manchester United; L:2024 Borussia Dortmund; L:2024–2025 FC Chelsea; L:2025–2026 Aston Villa
Jakub Błaszczykowski | Flügel | Polen | 2003–2004 KS Częstochowa; 2004–2007 Wisła Krakau; 2007–2016 Borussia Dortmund; L:2015–2016 AC Florenz; 2016–2019 VfL Wolfsburg; 2019–2023 Wisła Krakau
Jamal Musiala | Mittelfeld | Deutschland | 2020– FC Bayern München
Jamie Vardy | Stürmer | England | 2006–2010 Stocksbridge Park Steels; 2010–2011 FC Halifax Town; 2011–2012 Fleetwood Town; 2012–2025 Leicester City; 2025–2026 US Cremonese; 2026– Burnley
Jan Oblak | Torwart | Slowenien | 2009–2010 Olimpija Ljubljana; 2010–2014 Benfica Lissabon; L:2010 Beira-Mar; L:2011 Olhanense; L:2011–2012 União de Leiria; L:2012–2013 Rio Ave; 2014– Atlético Madrid
Jan Vertonghen | Verteidiger | Belgien | 2006–2012 Ajax Amsterdam; L:2006–2007 RKC Waalwijk; 2012–2020 Tottenham Hotspur; 2020–2022 Benfica Lissabon; 2022–2025 RSC Anderlecht
Javi Martínez | Verteidiger | Spanien | 2006–2012 Athletic Bilbao; 2012–2021 FC Bayern München; 2021–2025 Qatar SC; 2025–2026 Al Bidda
Javier Hernández | Stürmer | Mexiko | 2006–2010 Guadalajara; 2010–2015 Manchester United; L:2014–2015 Real Madrid; 2015–2017 Bayer 04 Leverkusen; 2017–2019 West Ham United; 2019–2020 FC Sevilla; 2020–2023 LA Galaxy; 2024–2025 Guadalajara; 2026– Atlético Dallas
Javier Mascherano | Verteidiger | Argentinien | 2003–2005 River Plate; 2005–2006 Corinthians; 2006–2007 West Ham United; 2007–2010 FC Liverpool; 2010–2018 FC Barcelona; 2018–2019 Hebei China Fortune; 2019–2020 Estudiantes de La Plata
Javier Zanetti | Verteidiger | Argentinien | 1992–1993 Talleres; 1993–1995 Banfield; 1995–2014 Inter Mailand
Jay-Jay Okocha | Mittelfeld | Nigeria | 1990–1992 Borussia Neunkirchen; 1992–1996 Eintracht Frankfurt; 1996–1998 Fenerbahçe; 1998–2002 Paris Saint-Germain; 2002–2006 Bolton Wanderers; 2006–2007 Qatar SC; 2007–2008 Hull City; 2012 Durgapur Vox Champions
Jean-Pierre Papin | Stürmer | Frankreich | 1981–1984 INF Vichy; 1984–1985 Valenciennes; 1985–1986 FC Brügge; 1986–1992 Olympique Marseille; 1992–1994 AC Mailand; 1994–1996 FC Bayern München; 1996–1998 Girondins Bordeaux; 1998–1999 EA Guingamp; 1999–2001 JS Saint-Pierroise
Jens Lehmann | Torwart | Deutschland | 1987–1998 FC Schalke 04; 1998–1999 AC Mailand; 1999–2003 Borussia Dortmund; 2003–2008 FC Arsenal; 2008–2010 VfB Stuttgart; 2011 FC Arsenal
Jeremie Frimpong | Flügel | Niederlande | 2019–2021 Celtic Glasgow; 2021–2025 Bayer 04 Leverkusen; 2025– FC Liverpool
Jermain Defoe | Stürmer | England | 1999–2004 West Ham United; L:2000–2001 AFC Bournemouth; 2004–2008 Tottenham Hotspur; L:2008 FC Portsmouth; 2008–2009 FC Portsmouth; 2009–2014 Tottenham Hotspur; 2014–2015 Toronto FC; L:2014 Tottenham Hotspur; 2015–2017 AFC Sunderland; 2017–2020 AFC Bournemouth; L:2019–2020 Glasgow Rangers; 2020–2022 Glasgow Rangers; 2022 AFC Sunderland
Jesse Lingard | Flügel | England | 2011–2022 Manchester United; L:2012–2013 Leicester City; L:2013–2014 Birmingham City; L:2014 Brighton & Hove Albion; L:2015 Derby County; L:2021 West Ham United; 2022–2023 Nottingham Forest; 2024–2025 FC Seoul; 2026– Corinthians
John Stones | Verteidiger | England | 2012–2013 Barnsley; 2013–2016 FC Everton; 2016–2026 Manchester City; 2026– Inter Mailand
John Terry | Verteidiger | England | 1998–2017 FC Chelsea; L:2000 Nottingham Forest; 2017–2018 Aston Villa
Jonathan Tah | Verteidiger | Deutschland | 2013–2015 Hamburger SV; L:2014–2015 Fortuna Düsseldorf; 2015–2025 Bayer 04 Leverkusen; 2025– FC Bayern München
Jordan Henderson | Mittelfeld | England | 2008–2011 AFC Sunderland; L:2009 Coventry City; 2011–2023 FC Liverpool; 2023–2024 Al-Ettifaq; 2024–2025 Ajax Amsterdam; 2025–2026 Brentford; 2026– FC Chelsea
Jordan Pickford | Torwart | England | 2011–2017 AFC Sunderland; L:2012 Darlington; L:2013 Alfreton Town; L:2013 Burton Albion; L:2014 Carlisle United; L:2014–2015 Bradford City; L:2015–2016 Preston North End; 2017– FC Everton
Jordi Alba | Verteidiger | Spanien | 2006–2007 Cornellà; L:2008–2009 Gimnàstic; 2009–2012 FC Valencia; 2012–2023 FC Barcelona; 2023–2025 Inter Miami
João Cancelo | Verteidiger | Portugal | 2014–2015 Benfica Lissabon; L:2014–2015 FC Valencia; 2015–2018 FC Valencia; L:2017–2018 Inter Mailand; 2018–2019 Juventus Turin; 2019–2024 Manchester City; L:2023 FC Bayern München; L:2023–2024 FC Barcelona; 2024–2026 Al-Hilal; L:2026 FC Barcelona; 2026– FC Barcelona
João Félix | Mittelfeld | Portugal | 2018–2019 Benfica Lissabon; 2019–2024 Atlético Madrid; L:2023 FC Chelsea; L:2023–2024 FC Barcelona; 2024–2025 FC Chelsea; L:2025 AC Mailand; 2025– Al-Nassr
João Moutinho | Mittelfeld | Portugal | 2004–2010 Sporting Lissabon; 2010–2013 FC Porto; 2013–2018 AS Monaco; 2018–2023 Wolverhampton Wanderers; 2023– SC Braga
Joško Gvardiol | Verteidiger | Kroatien | 2019–2020 Dinamo Zagreb; 2020–2023 RB Leipzig; L:2020–2021 Dinamo Zagreb; 2023– Manchester City
Juan Mata | Flügel | Spanien | 2007–2011 FC Valencia; 2011–2014 FC Chelsea; 2014–2022 Manchester United; 2022–2023 Galatasaray; 2023–2024 Vissel Kobe; 2024–2025 Western Sydney Wanderers; 2025–2026 Melbourne Victory
Juan Román Riquelme | Mittelfeld | Argentinien | 1996–2002 Boca Juniors; 2002–2005 FC Barcelona; L:2003–2005 FC Villarreal; 2005–2007 FC Villarreal; L:2007 Boca Juniors; 2007–2014 Boca Juniors; 2014–2015 Argentinos Juniors
Julian Brandt | Flügel | Deutschland | 2014–2019 Bayer 04 Leverkusen; 2019–2026 Borussia Dortmund; 2026– Ajax Amsterdam
Julián Alvarez | Stürmer | Argentinien | 2018–2022 River Plate; 2022–2024 Manchester City; L:2022 River Plate; 2024– Atlético Madrid
Jérémy Doku | Flügel | Belgien | 2018–2020 RSC Anderlecht; 2020–2023 Stade Rennes; 2023– Manchester City
Kalidou Koulibaly | Verteidiger | Senegal | 2010–2012 FC Metz; 2012–2014 KRC Genk; 2014–2022 SSC Neapel; 2022–2023 FC Chelsea; 2023– Al-Hilal
Kaoru Mitoma | Flügel | Japan | 2018–2021 Kawasaki Frontale; 2021– Brighton & Hove Albion; L:2021–2022 Union Saint-Gilloise
Karim Adeyemi | Flügel | Deutschland | 2018–2022 RB Salzburg; L:2018–2020 FC Liefering; 2022–2026 Borussia Dortmund; 2026– FC Barcelona
Karl-Heinz Rummenigge | Stürmer | Deutschland | 1974–1984 FC Bayern München; 1984–1987 Inter Mailand; 1987–1989 Servette
Kasper Schmeichel | Torwart | Dänemark | 2006–2009 Manchester City; L:2006 Darlington; L:2006 Bury; L:2007 Falkirk; L:2007–2008 Cardiff City; L:2008 Coventry City; 2009–2010 Notts County; 2010–2011 Leeds United; 2011–2022 Leicester City; 2022–2023 OGC Nizza; 2023–2024 RSC Anderlecht; 2024–2026 Celtic Glasgow
Kenan Yıldız | Flügel | Türkei | 2023– Juventus Turin
Kevin Großkreutz | Flügel | Deutschland | 2006–2009 Rot Weiss Ahlen; 2009–2015 Borussia Dortmund; 2016 Galatasaray; 2016–2017 VfB Stuttgart; 2017–2018 SV Darmstadt 98; 2018–2020 KFC Uerdingen 05; 2021–2023 TuS Bövinghausen; 2023–2025 SV Wacker Obercastrop; 2025– Eichlinghofen
Kevin Kurányi | Stürmer | Deutschland | 2001–2005 VfB Stuttgart; 2005–2010 FC Schalke 04; 2010–2015 Dynamo Moskau; 2015–2016 TSG Hoffenheim
Kevin Trapp | Torwart | Deutschland | 2009–2012 1. FC Kaiserslautern; 2012–2015 Eintracht Frankfurt; 2015–2019 Paris Saint-Germain; L:2018–2019 Eintracht Frankfurt; 2019–2025 Eintracht Frankfurt; 2025– Paris FC
Kevin Volland | Flügel | Deutschland | 2010–2012 TSV 1860 München; 2012–2016 TSG Hoffenheim; 2016–2020 Bayer 04 Leverkusen; 2020–2023 AS Monaco; 2023–2025 1. FC Union Berlin; 2025–2026 TSV 1860 München
Khvicha Kvaratskhelia | Flügel | Georgien | 2017–2018 Dinamo Tbilisi; 2018–2019 Rustavi; L:2019 Lokomotive Moskau; 2019–2022 Rubin Kazan; 2022 Dinamo Batumi; 2022–2025 SSC Neapel; 2025– Paris Saint-Germain
Kieran Trippier | Verteidiger | England | 2009–2012 Manchester City; L:2010 Barnsley; L:2010–2011 Barnsley; L:2011–2012 Burnley; 2012–2015 Burnley; 2015–2019 Tottenham Hotspur; 2019–2022 Atlético Madrid; 2022–2026 Newcastle United; 2026– Wolverhampton Wanderers
Kingsley Coman | Flügel | Frankreich | 2013–2014 Paris Saint-Germain; 2014–2017 Juventus Turin; L:2015–2017 FC Bayern München; 2017–2025 FC Bayern München; 2025– Al-Nassr
Klaas-Jan Huntelaar | Stürmer | Niederlande | 2002–2004 PSV Eindhoven; L:2003 De Graafschap; L:2003–2004 AGOVV; 2004–2006 SC Heerenveen; 2006–2009 Ajax Amsterdam; 2009 Real Madrid; 2009–2010 AC Mailand; 2010–2017 FC Schalke 04; 2017–2021 Ajax Amsterdam; 2021 FC Schalke 04
Kobbie Mainoo | Mittelfeld | England | 2022– Manchester United
Kolo Touré | Verteidiger | Elfenbeinküste | 1999–2002 ASEC Mimosas; 2002–2009 FC Arsenal; 2009–2013 Manchester City; 2013–2016 FC Liverpool; 2016–2017 Celtic Glasgow
Konrad Laimer | Verteidiger | Österreich | 2014–2016 FC Liefering; 2014–2017 RB Salzburg; 2017–2023 RB Leipzig; 2023– FC Bayern München
Kyle Walker | Verteidiger | England | 2008–2009 Sheffield United; L:2008 Northampton Town; 2009–2017 Tottenham Hotspur; L:2009–2010 Sheffield United; L:2010–2011 Queens Park Rangers; L:2011 Aston Villa; 2017–2025 Manchester City; L:2025 AC Mailand; 2025– Burnley
Lamine Yamal | Flügel | Spanien | 2023– FC Barcelona
Landon Donovan | Flügel | USA | 2000–2005 Bayer 04 Leverkusen; L:2001–2004 San Jose Earthquakes; 2005–2015 LA Galaxy; L:2009 FC Bayern München; L:2010 FC Everton; L:2012 FC Everton; 2016–2017 LA Galaxy; 2018 León; 2018–2019 San Diego Sockers
Lautaro Martínez | Stürmer | Argentinien | 2015–2018 Racing Club; 2018– Inter Mailand
Leon Bailey | Flügel | Jamaika | 2015–2017 KRC Genk; 2017–2021 Bayer 04 Leverkusen; 2021–2026 Aston Villa; L:2025–2026 AS Rom; 2026– Olympiakos Piräus
Leonardo Bonucci | Verteidiger | Italien | 2005–2006 Viterbese; L:2005–2006 Inter Mailand; 2006–2009 Inter Mailand; L:2007–2009 Treviso; L:2009 AC Pisa; 2009 CFC Genua; 2009–2010 AS Bari; 2010–2017 Juventus Turin; 2017–2018 AC Mailand; 2018–2023 Juventus Turin; 2023–2024 1. FC Union Berlin; 2024 Fenerbahçe
Lilian Thuram | Verteidiger | Frankreich | 1991–1996 AS Monaco; 1996–2001 AC Parma; 2001–2006 Juventus Turin; 2006–2008 FC Barcelona
Lorenzo Insigne | Flügel | Italien | 2010–2022 SSC Neapel; L:2010 Cavese; L:2010–2011 Foggia; L:2011–2012 Delfino Pescara; 2022–2025 Toronto FC; 2026 Delfino Pescara; 2026– Sampdoria Genua
Loïs Openda | Stürmer | Belgien | 2018–2022 FC Brügge; L:2020–2022 Vitesse Arnheim; 2022–2023 RC Lens; 2023–2026 RB Leipzig; L:2025–2026 Juventus Turin; 2026– Juventus Turin; L:2026– Olympique Lyon
Luca Toni | Stürmer | Italien | 1994–1996 Modena FC; 1996–1997 Empoli; 1997–1998 Fiorenzuola; 1998–1999 Lodigiani; 1999–2000 Treviso; 2000–2001 Vicenza; 2001–2003 Brescia Calcio; 2003–2005 US Palermo; 2005–2007 AC Florenz; 2007–2010 FC Bayern München; L:2010 AS Rom; 2010–2011 CFC Genua; 2011–2012 Juventus Turin; 2012 Al-Nasr Dubai; 2012–2013 AC Florenz; 2013–2016 Hellas Verona
Lucas Paquetá | Mittelfeld | Brasilien | 2016–2019 Flamengo; 2019–2020 AC Mailand; 2020–2022 Olympique Lyon; 2022–2026 West Ham United; 2026– Flamengo
Luka Jović | Stürmer | Serbien | 2014–2016 Roter Stern Belgrad; 2016–2019 Benfica Lissabon; L:2017–2019 Eintracht Frankfurt; 2019 Eintracht Frankfurt; 2019–2022 Real Madrid; L:2021 Eintracht Frankfurt; 2022–2023 AC Florenz; 2023–2025 AC Mailand; 2025– AEK Athen
Manuel Akanji | Verteidiger | Schweiz | 2014–2015 FC Winterthur; 2015–2018 FC Basel; 2018–2022 Borussia Dortmund; 2022–2026 Manchester City; L:2025–2026 Inter Mailand; 2026– Inter Mailand
Marcel Desailly | Verteidiger | Frankreich | 1986–1992 FC Nantes; 1992–1993 Olympique Marseille; 1993–1998 AC Mailand; 1998–2004 FC Chelsea; 2004–2005 Al-Gharafa; 2005–2006 Qatar SC
Marcel Sabitzer | Mittelfeld | Österreich | 2010–2013 Admira Wacker Mödling; 2013–2014 SK Rapid Wien; 2014–2021 RB Leipzig; L:2014–2015 RB Salzburg; 2021–2023 FC Bayern München; L:2023 Manchester United; 2023– Borussia Dortmund
Marcelo Brozović | Mittelfeld | Kroatien | 2010–2011 Hrvatski Dragovoljac; 2011–2012 Lokomotiva; 2012–2015 Dinamo Zagreb; 2015–2023 Inter Mailand; 2023–2026 Al-Nassr; 2026– Al-Sadd
Marcelo | Verteidiger | Brasilien | 2005–2007 Fluminense; 2007–2022 Real Madrid; 2022–2023 Olympiakos Piräus; 2023–2024 Fluminense
Marco van Basten | Stürmer | Niederlande | 1981–1987 Ajax Amsterdam; 1987–1995 AC Mailand
Marco Verratti | Mittelfeld | Italien | 2008–2012 Delfino Pescara; 2012–2023 Paris Saint-Germain; 2023–2025 Al-Arabi Doha; 2025– Al-Duhail
Marcus Rashford | Stürmer | England | 2015– Manchester United; L:2025 Aston Villa; L:2025–2026 FC Barcelona
Marcus Thuram | Stürmer | Frankreich | 2015–2017 FC Sochaux; 2017–2019 EA Guingamp; 2019–2023 Borussia Mönchengladbach; 2023– Inter Mailand
Mario Balotelli | Stürmer | Italien | 2006 Lumezzane; 2007–2010 Inter Mailand; 2010–2013 Manchester City; 2013–2014 AC Mailand; 2014–2016 FC Liverpool; L:2015–2016 AC Mailand; 2016–2019 OGC Nizza; 2019 Olympique Marseille; 2019–2020 Brescia Calcio; 2020–2021 AC Monza; 2021–2022 Adana Demirspor; 2022–2023 FC Sion; 2023–2024 Adana Demirspor; 2024–2025 CFC Genua; 2026– Al-Ittifaq
Mario Mandžukić | Stürmer | Kroatien | 2004–2005 Marsonia; 2005–2007 NK Zagreb; 2007–2010 Dinamo Zagreb; 2010–2012 VfL Wolfsburg; 2012–2014 FC Bayern München; 2014–2015 Atlético Madrid; 2015–2019 Juventus Turin; 2019–2020 Al-Duhail; 2021 AC Mailand
Mark van Bommel | Mittelfeld | Niederlande | 1992–1999 Fortuna Sittard; 1999–2005 PSV Eindhoven; 2005–2006 FC Barcelona; 2006–2011 FC Bayern München; 2011–2012 AC Mailand; 2012–2013 PSV Eindhoven
Marko Arnautović | Stürmer | Österreich | 2007–2010 FC Twente; L:2009–2010 Inter Mailand; 2010–2013 Werder Bremen; 2013–2017 Stoke City; 2017–2019 West Ham United; 2019–2021 Shanghai Port; 2021–2024 FC Bologna; L:2023–2024 Inter Mailand; 2024–2025 Inter Mailand; 2025– Roter Stern Belgrad
Marouane Fellaini | Mittelfeld | Belgien | 2006–2008 Standard Lüttich; 2008–2013 FC Everton; 2013–2019 Manchester United; 2019–2023 Shandong Taishan
Martin Ødegaard | Mittelfeld | Norwegen | 2014–2015 Strømsgodset IF; 2015–2021 Real Madrid; L:2017–2018 SC Heerenveen; L:2018–2019 Vitesse Arnheim; L:2019–2020 Real Sociedad; L:2021 FC Arsenal; 2021– FC Arsenal
Mason Greenwood | Flügel | England | 2018–2024 Manchester United; L:2023–2024 FC Getafe; 2024–2026 Olympique Marseille; 2026– Fenerbahçe
Mason Mount | Mittelfeld | England | 2017–2023 FC Chelsea; L:2017–2018 Vitesse Arnheim; L:2018–2019 Derby County; 2023– Manchester United
Mateo Kovačić | Mittelfeld | Kroatien | 2010–2013 Dinamo Zagreb; 2013–2015 Inter Mailand; 2015–2019 Real Madrid; L:2018–2019 FC Chelsea; 2019–2023 FC Chelsea; 2023– Manchester City
Matthias Sammer | Verteidiger | Deutschland | 1985–1990 Dynamo Dresden; 1990–1992 VfB Stuttgart; 1992–1993 Inter Mailand; 1993–1998 Borussia Dortmund
Matthijs de Ligt | Verteidiger | Niederlande | 2016–2019 Ajax Amsterdam; 2019–2022 Juventus Turin; 2022–2024 FC Bayern München; 2024– Manchester United
Mattéo Guendouzi | Mittelfeld | Frankreich | 2016–2018 FC Lorient; 2018–2022 FC Arsenal; L:2020–2021 Hertha BSC; L:2021–2022 Olympique Marseille; 2022–2024 Olympique Marseille; L:2023–2024 Lazio Rom; 2024–2026 Lazio Rom; 2026– Fenerbahçe
Mauro Icardi | Stürmer | Argentinien | 2011–2013 Sampdoria Genua; 2013–2020 Inter Mailand; L:2019–2020 Paris Saint-Germain; 2020–2023 Paris Saint-Germain; L:2022–2023 Galatasaray; 2023–2026 Galatasaray
Max Kruse | Mittelfeld | Deutschland | 2007–2009 Werder Bremen; 2009–2012 FC St. Pauli; 2012–2013 SC Freiburg; 2013–2015 Borussia Mönchengladbach; 2015–2016 VfL Wolfsburg; 2016–2019 Werder Bremen; 2019–2020 Fenerbahçe; 2020–2022 1. FC Union Berlin; 2022 VfL Wolfsburg; 2023 SC Paderborn 07
Max Meyer | Mittelfeld | Deutschland | 2013–2018 FC Schalke 04; 2018–2021 Crystal Palace; 2021 1. FC Köln; 2021–2022 Fenerbahçe; L:2022 FC Midtjylland; 2022–2024 FC Luzern; 2024–2026 APOEL Nikosia; 2026– Rot-Weiß Oberhausen
Mehmet Scholl | Mittelfeld | Deutschland | 1989–1992 Karlsruher SC; 1992–2007 FC Bayern München
Memphis Depay | Stürmer | Niederlande | 2011–2015 PSV Eindhoven; 2015–2017 Manchester United; 2017–2021 Olympique Lyon; 2021–2023 FC Barcelona; 2023–2024 Atlético Madrid; 2024– Corinthians
Michael Essien | Mittelfeld | Ghana | 2000–2003 SC Bastia; 2003–2005 Olympique Lyon; 2005–2014 FC Chelsea; L:2012–2013 Real Madrid; 2014–2015 AC Mailand; 2015–2016 Panathinaikos Athen; 2017–2018 Persib Bandung; 2019–2020 Sabail
Michael Laudrup | Mittelfeld | Dänemark | 1981 KB; 1982–1983 Brøndby IF; 1983–1985 Lazio Rom; 1985–1989 Juventus Turin; 1989–1994 FC Barcelona; 1994–1996 Real Madrid; 1996–1997 Vissel Kobe; 1997–1998 Ajax Amsterdam
Michael Olise | Flügel | Frankreich | 2019–2021 Reading; 2021–2024 Crystal Palace; 2024– FC Bayern München
Michy Batshuayi | Stürmer | Belgien | 2011–2014 Standard Lüttich; 2014–2016 Olympique Marseille; 2016–2022 FC Chelsea; L:2018 Borussia Dortmund; L:2018–2019 FC Valencia; L:2019 Crystal Palace; L:2020–2021 Crystal Palace; L:2021–2022 Beşiktaş; 2022–2024 Fenerbahçe; 2024–2025 Galatasaray; 2025–2026 Eintracht Frankfurt; 2026– Abha
Mike Maignan | Torwart | Frankreich | 2015–2021 OSC Lille; 2021– AC Mailand
Milan Baroš | Stürmer | Tschechien | 1998–2001 Baník Ostrava; 2001–2005 FC Liverpool; 2005–2007 Aston Villa; 2007–2008 Olympique Lyon; L:2008 FC Portsmouth; 2008–2013 Galatasaray; 2013 Baník Ostrava; 2013–2014 Antalyaspor; 2014–2015 Baník Ostrava; 2015–2016 FK Mladá Boleslav; 2016–2017 Slovan Liberec; 2017–2020 Baník Ostrava; 2020 Vigantice
Mohammed Kudus | Flügel | Ghana | 2018–2020 FC Nordsjælland; 2020–2023 Ajax Amsterdam; 2023–2025 West Ham United; 2025– Tottenham Hotspur
Moisés Caicedo | Verteidiger | Ecuador | 2019–2021 Independiente del Valle; 2021–2023 Brighton & Hove Albion; L:2021–2022 Beerschot; 2023– FC Chelsea
Mousa Dembélé | Mittelfeld | Belgien | 2004–2005 Beerschot; 2006–2010 AZ Alkmaar; 2010–2012 Fulham; 2012–2019 Tottenham Hotspur; 2019–2022 Guangzhou City
N'Golo Kanté | Mittelfeld | Frankreich | 2012–2013 US Boulogne; 2013–2015 SM Caen; 2015–2016 Leicester City; 2016–2023 FC Chelsea; 2023–2026 Al-Ittihad; 2026– Fenerbahçe
Naby Keïta | Mittelfeld | Guinea | 2012–2013 Horoya; 2013–2014 Istres; 2014–2016 RB Salzburg; 2016–2018 RB Leipzig; 2018–2023 FC Liverpool; 2023–2026 Werder Bremen; L:2025–2026 Ferencváros Budapest; 2026– Ferencváros Budapest
Nani | Flügel | Portugal | 2005–2007 Sporting Lissabon; 2007–2015 Manchester United; L:2014–2015 Sporting Lissabon; 2015–2016 Fenerbahçe; 2016–2018 FC Valencia; L:2017–2018 Lazio Rom; 2018–2019 Sporting Lissabon; 2019–2021 Orlando City; 2022 FC Venedig; 2022–2023 Melbourne Victory; 2023–2024 Adana Demirspor; 2024 Estrela da Amadora; 2026 Aktobe
Nemanja Vidić | Verteidiger | Serbien | 2000–2004 Roter Stern Belgrad; L:2000–2001 Spartak Subotica; 2004–2006 Spartak Moskau; 2006–2014 Manchester United; 2014–2016 Inter Mailand
Nico Schlotterbeck | Verteidiger | Deutschland | 2019–2022 SC Freiburg; L:2020–2021 1. FC Union Berlin; 2022– Borussia Dortmund
Nico Williams | Flügel | Spanien | 2019–2020 Basconia; 2021– Athletic Bilbao
Nicolas Anelka | Stürmer | Frankreich | 1996–1997 Paris Saint-Germain; 1997–1999 FC Arsenal; 1999–2000 Real Madrid; 2000–2002 Paris Saint-Germain; L:2001–2002 FC Liverpool; 2002–2005 Manchester City; 2005–2006 Fenerbahçe; 2006–2008 Bolton Wanderers; 2008–2012 FC Chelsea; 2012–2013 Shanghai Shenhua; L:2013 Juventus Turin; 2013–2014 West Bromwich Albion; 2014–2015 Mumbai City
Nicolò Barella | Mittelfeld | Italien | 2015–2020 Cagliari Calcio; L:2016 Como 1907; L:2019–2020 Inter Mailand; 2020– Inter Mailand
Nigel de Jong | Mittelfeld | Niederlande | 2002–2006 Ajax Amsterdam; 2006–2009 Hamburger SV; 2009–2012 Manchester City; 2012–2016 AC Mailand; 2016 LA Galaxy; 2016–2018 Galatasaray; 2018 1. FSV Mainz 05; 2018–2019 Al-Ahli Doha; 2019–2021 Al-Shahania
Niklas Süle | Verteidiger | Deutschland | 2013–2017 TSG Hoffenheim; 2017–2022 FC Bayern München; 2022–2026 Borussia Dortmund; 2026– SV Tiefenbach
Nuno Mendes | Verteidiger | Portugal | 2020–2022 Sporting Lissabon; L:2021–2022 Paris Saint-Germain; 2022– Paris Saint-Germain
Ole Gunnar Solskjær | Stürmer | Norwegen | 1990–1995 Clausenengen; 1995–1996 Molde FK; 1996–2007 Manchester United
Oliver Bierhoff | Stürmer | Deutschland | 1986–1988 KFC Uerdingen 05; 1988–1989 Hamburger SV; 1989–1990 Borussia Mönchengladbach; 1990–1991 RB Salzburg; 1991–1995 Ascoli Calcio; 1995–1998 Udinese Calcio; 1998–2001 AC Mailand; 2001–2002 AS Monaco; 2002–2003 Chievo Verona
Olivier Giroud | Stürmer | Frankreich | 2005–2008 Grenoble; L:2007–2008 Istres; 2008–2010 Tours; 2010–2012 HSC Montpellier; L:2010 Tours; 2012–2018 FC Arsenal; 2018–2021 FC Chelsea; 2021–2024 AC Mailand; 2024–2025 Los Angeles FC; 2025– OSC Lille
Ollie Watkins | Stürmer | England | 2014–2017 Exeter City; L:2014–2015 Weston-super-Mare; 2017–2020 Brentford; 2020–2026 Aston Villa; 2026– Al-Hilal
Omar Marmoush | Stürmer | Ägypten | 2016–2017 Wadi Degla; 2020–2023 VfL Wolfsburg; L:2020–2021 FC St. Pauli; L:2021–2022 VfB Stuttgart; 2023–2025 Eintracht Frankfurt; 2025– Manchester City; L:2026– Tottenham Hotspur
Oscar | Mittelfeld | Brasilien | 2008–2010 FC São Paulo; 2010–2012 SC Internacional; 2012–2017 FC Chelsea; 2017–2024 Shanghai Port; 2025–2026 FC São Paulo
Paco Alcácer | Stürmer | Spanien | 2010–2016 FC Valencia; L:2012–2013 FC Getafe; 2016–2019 FC Barcelona; L:2018–2019 Borussia Dortmund; 2019–2020 Borussia Dortmund; 2020–2022 FC Villarreal; 2022–2025 Sharjah; L:2023–2024 Emirates Club
Paolo Maldini | Verteidiger | Italien | 1984–2009 AC Mailand
Patrice Evra | Verteidiger | Frankreich | 1998–1999 Marsala; 1999–2000 AC Monza; 2000–2002 OGC Nizza; 2002–2006 AS Monaco; 2006–2014 Manchester United; 2014–2017 Juventus Turin; 2017 Olympique Marseille; 2018 West Ham United
Patrick Kluivert | Stürmer | Niederlande | 1994–1997 Ajax Amsterdam; 1997–1998 AC Mailand; 1998–2004 FC Barcelona; 2004–2005 Newcastle United; 2005–2006 FC Valencia; 2006–2007 PSV Eindhoven; 2007–2008 OSC Lille
Patrick Vieira | Mittelfeld | Frankreich | 1993–1995 AS Cannes; 1995–1996 AC Mailand; 1996–2005 FC Arsenal; 2005–2006 Juventus Turin; 2006–2010 Inter Mailand; 2010–2011 Manchester City
Patrik Schick | Stürmer | Tschechien | 2014–2016 Sparta Prag; L:2015–2016 Bohemians 1905; 2016–2017 Sampdoria Genua; 2017–2020 AS Rom; L:2019–2020 RB Leipzig; 2020– Bayer 04 Leverkusen
Paul Scholes | Mittelfeld | England | 1993–2011 Manchester United; 2012–2013 Manchester United; 2018 Royton Town
Paulo Dybala | Mittelfeld | Argentinien | 2011–2012 Instituto; 2012–2015 US Palermo; 2015–2022 Juventus Turin; 2022– AS Rom
Pavel Nedvěd | Mittelfeld | Tschechien | 1990–1992 Viktoria Pilsen; L:1990–1992 Dukla Prag; 1992–1996 Sparta Prag; 1996 1.FC Košice; 1996–2001 Lazio Rom; 2001–2009 Juventus Turin
Pedri | Mittelfeld | Spanien | 2019–2020 UD Las Palmas; 2020– FC Barcelona
Pepe | Verteidiger | Portugal | 2002–2004 CS Marítimo; 2004–2007 FC Porto; 2007–2017 Real Madrid; 2017–2018 Beşiktaş; 2019–2024 FC Porto
Per Mertesacker | Verteidiger | Deutschland | 2003–2006 Hannover 96; 2006–2011 Werder Bremen; 2011–2018 FC Arsenal
Peter Crouch | Stürmer | England | 1998–2000 Tottenham Hotspur; L:2000 Dulwich Hamlet; L:2000 IFK Hässleholm; 2000–2001 Queens Park Rangers; 2001–2002 FC Portsmouth; 2002–2004 Aston Villa; L:2003 Norwich City; 2004–2005 FC Southampton; 2005–2008 FC Liverpool; 2008–2009 FC Portsmouth; 2009–2011 Tottenham Hotspur; 2011–2019 Stoke City; 2019 Burnley
Peter Schmeichel | Torwart | Dänemark | 1981–1984 Gladsaxe-Hero; 1984–1987 Hvidovre; 1987–1991 Brøndby IF; 1991–1999 Manchester United; 1999–2001 Sporting Lissabon; 2001–2002 Aston Villa; 2002–2003 Manchester City
Phil Foden | Mittelfeld | England | 2017– Manchester City
Philippe Coutinho | Mittelfeld | Brasilien | 2008–2013 Inter Mailand; L:2008–2010 Vasco da Gama; L:2012–2013 Espanyol Barcelona; 2013–2018 FC Liverpool; 2018–2022 FC Barcelona; L:2019–2020 FC Bayern München; L:2021–2022 Aston Villa; 2022–2025 Aston Villa; L:2023–2024 Al-Duhail; L:2024–2025 Vasco da Gama; 2025–2026 Vasco da Gama; 2026– FC Santos
Pierre-Emile Højbjerg | Mittelfeld | Dänemark | 2013–2016 FC Bayern München; L:2015 FC Augsburg; L:2015–2016 FC Schalke 04; 2016–2020 FC Southampton; 2020–2025 Tottenham Hotspur; L:2024–2025 Olympique Marseille; 2025– Olympique Marseille
Radamel Falcao | Stürmer | Kolumbien | 1999–2001 Lanceros Boyacá; 2004–2009 River Plate; 2009–2011 FC Porto; 2011–2013 Atlético Madrid; 2013–2019 AS Monaco; L:2014–2015 Manchester United; L:2015–2016 FC Chelsea; 2019–2021 Galatasaray; 2021–2024 Rayo Vallecano; 2024–2026 Millonarios
Rafael Leão | Flügel | Portugal | 2017–2018 Sporting Lissabon; 2018–2019 OSC Lille; 2019–2026 AC Mailand; 2026– Galatasaray
Rafael van der Vaart | Mittelfeld | Niederlande | 1999–2005 Ajax Amsterdam; 2005–2008 Hamburger SV; 2008–2010 Real Madrid; 2010–2012 Tottenham Hotspur; 2012–2015 Hamburger SV; 2015–2016 Real Betis; 2016–2018 FC Midtjylland; 2018 Esbjerg fB
Randal Kolo Muani | Stürmer | Frankreich | 2018–2022 FC Nantes; L:2019–2020 US Boulogne; 2022–2023 Eintracht Frankfurt; 2023–2026 Paris Saint-Germain; L:2025 Juventus Turin; L:2025–2026 Tottenham Hotspur; 2026– Juventus Turin
Raphaël Varane | Verteidiger | Frankreich | 2010–2011 RC Lens; 2011–2021 Real Madrid; 2021–2024 Manchester United; 2024 Como 1907
Raphinha | Flügel | Brasilien | 2016–2018 Vitória Guimarães; 2018–2019 Sporting Lissabon; 2019–2020 Stade Rennes; 2020–2022 Leeds United; 2022– FC Barcelona
Rasmus Højlund | Stürmer | Dänemark | 2020–2022 FC Kopenhagen; 2022 SK Sturm Graz; 2022–2023 Atalanta Bergamo; 2023–2026 Manchester United; L:2025–2026 SSC Neapel; 2026– SSC Neapel
Reece James | Verteidiger | England | 2018– FC Chelsea; L:2018–2019 Wigan Athletic
Ricardo Quaresma | Flügel | Portugal | 2001–2003 Sporting Lissabon; 2003–2004 FC Barcelona; 2004–2008 FC Porto; 2008–2010 Inter Mailand; L:2009 FC Chelsea; 2010–2012 Beşiktaş; 2013 Shabab Al-Ahli Dubai; 2014–2015 FC Porto; 2015–2019 Beşiktaş; 2019–2020 Kasımpaşa; 2020–2022 Vitória Guimarães
Richarlison | Stürmer | Brasilien | 2015–2016 América Mineiro; 2016–2017 Fluminense; 2017–2018 Watford; 2018–2022 FC Everton; 2022– Tottenham Hotspur
Rio Ferdinand | Verteidiger | England | 1995–2000 West Ham United; L:1996–1997 AFC Bournemouth; 2000–2002 Leeds United; 2002–2014 Manchester United; 2014–2015 Queens Park Rangers
Rivaldo | Flügel | Brasilien | 1988–1992 Santa Cruz; 1992–1994 Mogi Mirim; L:1993–1994 Corinthians; 1994–1996 Palmeiras; 1996–1997 Deportivo La Coruña; 1997–2002 FC Barcelona; 2002–2003 AC Mailand; 2004 Cruzeiro; 2004–2007 Olympiakos Piräus; 2007–2008 AEK Athen; 2008–2011 Bunyodkor; L:2011 FC São Paulo; 2012 Kabuscorp; 2013 São Caetano; 2014–2015 Mogi Mirim
Riyad Mahrez | Flügel | Algerien | 2009–2010 Quimper; 2011–2014 AC Le Havre; 2014–2018 Leicester City; 2018–2023 Manchester City; 2023–2026 Al-Ahli; 2026– Al-Shamal
Robbie Keane | Stürmer | Irland | 1997–1999 Wolverhampton Wanderers; 1999–2000 Coventry City; 2000–2001 Inter Mailand; L:2000–2001 Leeds United; 2001–2002 Leeds United; 2002–2008 Tottenham Hotspur; 2008–2009 FC Liverpool; 2009–2011 Tottenham Hotspur; L:2010 Celtic Glasgow; L:2011 West Ham United; 2011–2016 LA Galaxy; L:2012 Aston Villa; 2017–2018 ATK
Robert Pires | Flügel | Frankreich | 1991–1992 Stade Reims; 1993–1998 FC Metz; 1998–2000 Olympique Marseille; 2000–2006 FC Arsenal; 2006–2010 FC Villarreal; 2010–2011 Aston Villa; 2014–2015 Goa
Roberto Carlos | Verteidiger | Brasilien | 1991–1993 União São João; L:1992–1993 Atlético Mineiro; 1993–1995 Palmeiras; 1995–1996 Inter Mailand; 1996–2007 Real Madrid; 2007–2009 Fenerbahçe; 2010–2011 Corinthians; 2011–2012 Anschi Machatschkala; 2015–2016 Delhi Dynamos
Roberto Firmino | Mittelfeld | Brasilien | 2009–2011 Figueirense; 2011–2015 TSG Hoffenheim; 2015–2023 FC Liverpool; 2023–2025 Al-Ahli; 2025– Al-Sadd
Robin Gosens | Verteidiger | Deutschland | 2014–2015 Vitesse Arnheim; L:2014–2015 Dordrecht; 2015–2017 Heracles Almelo; 2017–2022 Atalanta Bergamo; L:2022 Inter Mailand; 2022–2023 Inter Mailand; 2023–2025 1. FC Union Berlin; L:2024–2025 AC Florenz; 2025– AC Florenz; L:2026– FC Schalke 04
Robinho | Stürmer | Brasilien | 2002–2005 FC Santos; 2005–2008 Real Madrid; 2008–2010 Manchester City; L:2010 FC Santos; 2010–2015 AC Mailand; L:2014–2015 FC Santos; 2015–2016 Guangzhou Evergrande; 2016–2017 Atlético Mineiro; 2018–2019 Sivasspor; 2019–2020 İstanbul Başakşehir; 2020 FC Santos
Rodrygo | Flügel | Brasilien | 2017–2019 FC Santos; 2019– Real Madrid
Romário | Stürmer | Brasilien | 1985–1988 Vasco da Gama; 1988–1993 PSV Eindhoven; 1993–1995 FC Barcelona; 1995–1996 Flamengo; 1996–1997 FC Valencia; L:1997 Flamengo; 1998–1999 Flamengo; 2000–2002 Vasco da Gama; 2002–2004 Fluminense; L:2003 Al-Sadd; 2005–2006 Vasco da Gama; 2006 Miami FC; L:2006 Adelaide United; 2007 Vasco da Gama; 2009 America-RJ
Ronald Araújo | Verteidiger | Uruguay | 2016–2017 Rentistas; 2017–2018 Boston River; 2019– FC Barcelona; L:2026– FC Liverpool
Roy Makaay | Stürmer | Niederlande | 1993–1997 Vitesse Arnheim; 1997–1999 CD Tenerife; 1999–2003 Deportivo La Coruña; 2003–2007 FC Bayern München; 2007–2010 Feyenoord Rotterdam
Rui Costa | Mittelfeld | Portugal | 1990–1994 Benfica Lissabon; L:1990–1991 Fafe; 1994–2001 AC Florenz; 2001–2006 AC Mailand; 2006–2008 Benfica Lissabon
Ruud Gullit | Mittelfeld | Niederlande | 1979–1982 Haarlem; 1982–1985 Feyenoord Rotterdam; 1985–1987 PSV Eindhoven; 1987–1994 AC Mailand; L:1993–1994 Sampdoria Genua; 1994–1995 Sampdoria Genua; 1995–1998 FC Chelsea
Ruud van Nistelrooy | Stürmer | Niederlande | 1993–1997 Den Bosch; 1997–1998 SC Heerenveen; 1998–2001 PSV Eindhoven; 2001–2006 Manchester United; 2006–2010 Real Madrid; 2010–2011 Hamburger SV; 2011–2012 FC Málaga
Ryan Giggs | Flügel | Wales | 1990–2014 Manchester United
Rúben Dias | Verteidiger | Portugal | 2017–2020 Benfica Lissabon; 2020– Manchester City
Rúben Neves | Mittelfeld | Portugal | 2014–2017 FC Porto; 2017–2023 Wolverhampton Wanderers; 2023– Al-Hilal
Sami Khedira | Mittelfeld | Deutschland | 2006–2010 VfB Stuttgart; 2010–2015 Real Madrid; 2015–2021 Juventus Turin; 2021 Hertha BSC
Samir Nasri | Mittelfeld | Frankreich | 2004–2008 Olympique Marseille; 2008–2011 FC Arsenal; 2011–2017 Manchester City; L:2016–2017 FC Sevilla; 2017–2018 Antalyaspor; 2019 West Ham United; 2019–2020 RSC Anderlecht
Sandro Tonali | Mittelfeld | Italien | 2017–2021 Brescia Calcio; L:2020–2021 AC Mailand; 2021–2023 AC Mailand; 2023–2026 Newcastle United; 2026– Tottenham Hotspur
Serge Gnabry | Flügel | Deutschland | 2012–2016 FC Arsenal; L:2015–2016 West Bromwich Albion; 2016–2017 Werder Bremen; 2017– FC Bayern München; L:2017–2018 TSG Hoffenheim
Sergio Agüero | Stürmer | Argentinien | 2003–2006 CA Independiente; 2006–2011 Atlético Madrid; 2011–2021 Manchester City; 2021 FC Barcelona
Sergio Busquets | Mittelfeld | Spanien | 2008–2023 FC Barcelona; 2023–2025 Inter Miami
Serhou Guirassy | Stürmer | Guinea | 2013–2015 Stade Laval; 2015–2016 OSC Lille; L:2016 AJ Auxerre; 2016–2019 1. FC Köln; L:2018 SC Amiens; 2019–2020 SC Amiens; 2020–2023 Stade Rennes; L:2022–2023 VfB Stuttgart; 2023–2024 VfB Stuttgart; 2024– Borussia Dortmund
Shinji Kagawa | Mittelfeld | Japan | 2007–2010 Cerezo Osaka; 2010–2012 Borussia Dortmund; 2012–2014 Manchester United; 2014–2019 Borussia Dortmund; L:2019 Beşiktaş; 2019–2020 Real Saragossa; 2021 PAOK Thessaloniki; 2022–2023 VV St. Truiden; 2023– Cerezo Osaka
Shkodran Mustafi | Verteidiger | Deutschland | 2009–2012 FC Everton; 2012–2014 Sampdoria Genua; 2014–2016 FC Valencia; 2016–2021 FC Arsenal; 2021 FC Schalke 04; 2021–2023 Levante UD
Stefan Effenberg | Mittelfeld | Deutschland | 1987–1990 Borussia Mönchengladbach; 1990–1992 FC Bayern München; 1992–1994 AC Florenz; 1994–1998 Borussia Mönchengladbach; 1998–2002 FC Bayern München; 2002–2003 VfL Wolfsburg; 2003–2004 Al-Arabi Doha
Stephan Lichtsteiner | Verteidiger | Schweiz | 2001–2005 Grasshopper Zürich; 2005–2008 OSC Lille; 2008–2011 Lazio Rom; 2011–2018 Juventus Turin; 2018–2019 FC Arsenal; 2019–2020 FC Augsburg
Sébastien Haller | Stürmer | Elfenbeinküste | 2010–2014 AJ Auxerre; 2012–2015 AJ Auxerre; L:2015 FC Utrecht; 2015–2017 FC Utrecht; 2017–2019 Eintracht Frankfurt; 2019–2021 West Ham United; 2021–2022 Ajax Amsterdam; 2022–2025 Borussia Dortmund; L:2024–2025 CD Leganés; L:2025 FC Utrecht; 2025–2026 FC Utrecht; 2026– Sanfrecce Hiroshima
Takefusa Kubo | Flügel | Japan | 2016–2019 FC Tokyo; L:2018 Yokohama F. Marinos; 2019–2022 Real Madrid; L:2019–2020 RCD Mallorca; L:2020–2021 FC Villarreal; L:2021 FC Getafe; L:2021–2022 RCD Mallorca; 2022– Real Sociedad
Thiago Alcântara | Mittelfeld | Spanien | 2009–2013 FC Barcelona; 2013–2020 FC Bayern München; 2020–2024 FC Liverpool
Thiago Silva | Verteidiger | Brasilien | 2002–2003 RS Futebol; 2004 Juventude; 2005–2006 Dynamo Moskau; 2006–2008 Fluminense; 2009–2012 AC Mailand; 2012–2020 Paris Saint-Germain; 2020–2024 FC Chelsea; 2024–2025 Fluminense; 2026 FC Porto; 2026– Fluminense
Thibaut Courtois | Torwart | Belgien | 2009–2011 KRC Genk; 2011–2018 FC Chelsea; L:2011–2014 Atlético Madrid; 2018– Real Madrid
Thomas Häßler | Mittelfeld | Deutschland | 1984–1990 1. FC Köln; 1990–1991 Juventus Turin; 1991–1994 AS Rom; 1994–1998 Karlsruher SC; 1998–1999 Borussia Dortmund; 1999–2003 TSV 1860 München; 2003–2004 RB Salzburg
Thomas Partey | Mittelfeld | Ghana | 2013–2020 Atlético Madrid; L:2013–2014 RCD Mallorca; L:2014–2015 UD Almería; 2020–2025 FC Arsenal; 2025–2026 FC Villarreal; 2026– Al-Shabab
Théo Hernandez | Verteidiger | Frankreich | L:2016–2017 Deportivo Alavés; 2017–2019 Real Madrid; L:2018–2019 Real Sociedad; 2019–2025 AC Mailand; 2025– Al-Hilal
Tim Howard | Torwart | USA | 1997 North Jersey Imperials; 1998–2003 New York Red Bulls; 2003–2007 Manchester United; L:2006–2007 FC Everton; 2007–2016 FC Everton; 2016–2019 Colorado Rapids; 2020 Memphis 901
Timo Werner | Stürmer | Deutschland | 2013–2016 VfB Stuttgart; 2016–2020 RB Leipzig; 2020–2022 FC Chelsea; 2022–2026 RB Leipzig; L:2024–2025 Tottenham Hotspur; 2026– San Jose Earthquakes
Toby Alderweireld | Verteidiger | Belgien | 2008–2013 Ajax Amsterdam; 2013–2015 Atlético Madrid; L:2014–2015 FC Southampton; 2015–2021 Tottenham Hotspur; 2021–2022 Al-Duhail; 2022–2025 Royal Antwerpen
Tomáš Rosický | Mittelfeld | Tschechien | 1998–2001 Sparta Prag; 2001–2006 Borussia Dortmund; 2006–2016 FC Arsenal; 2016–2017 Sparta Prag
Torsten Frings | Mittelfeld | Deutschland | 1994–1997 Alemannia Aachen; 1997–2002 Werder Bremen; 2002–2004 Borussia Dortmund; 2004–2005 FC Bayern München; 2005–2011 Werder Bremen; 2011–2012 Toronto FC
Trent Alexander-Arnold | Verteidiger | England | 2016–2025 FC Liverpool; 2025– Real Madrid
Vedad Ibišević | Stürmer | Bosnien und Herzegowina | 2003–2004 St. Louis Strikers; 2004–2006 Paris Saint-Germain; L:2005–2006 FCO Dijon; 2006–2007 Alemannia Aachen; 2007–2012 TSG Hoffenheim; 2012–2016 VfB Stuttgart; L:2015–2016 Hertha BSC; 2016–2020 Hertha BSC; 2020 FC Schalke 04
Victor Boniface | Stürmer | Nigeria | 2019–2022 FK Bodø/Glimt; 2022–2023 Union Saint-Gilloise; 2023– Bayer 04 Leverkusen; L:2025–2026 Werder Bremen
Victor Osimhen | Stürmer | Nigeria | 2017–2019 VfL Wolfsburg; L:2018–2019 Sporting Charleroi; 2019 Sporting Charleroi; 2019–2020 OSC Lille; 2020–2025 SSC Neapel; L:2024–2025 Galatasaray; 2025– Galatasaray
Viktor Gyökeres | Stürmer | Schweden | 2015–2017 IF Brommapojkarna; 2018–2021 Brighton & Hove Albion; L:2019–2020 FC St. Pauli; L:2020–2021 Swansea City; L:2021 Coventry City; 2021–2023 Coventry City; 2023–2025 Sporting Lissabon; 2025– FC Arsenal
Vincent Kompany | Verteidiger | Belgien | 2003–2006 RSC Anderlecht; 2006–2008 Hamburger SV; 2008–2019 Manchester City; 2019–2020 RSC Anderlecht
Vinícius Júnior | Flügel | Brasilien | 2017–2018 Flamengo; 2018– Real Madrid
Vitinha | Mittelfeld | Portugal | 2019–2022 FC Porto; L:2020–2021 Wolverhampton Wanderers; 2022– Paris Saint-Germain
Wesley Sneijder | Mittelfeld | Niederlande | 2002–2007 Ajax Amsterdam; 2007–2009 Real Madrid; 2009–2013 Inter Mailand; 2013–2017 Galatasaray; 2017–2018 OGC Nizza; 2018–2019 Al-Gharafa
Weston McKennie | Mittelfeld | USA | 2017–2021 FC Schalke 04; L:2020–2021 Juventus Turin; 2021– Juventus Turin; L:2023 Leeds United
Wilfried Zaha | Flügel | Elfenbeinküste | 2010–2013 Crystal Palace; 2013–2015 Manchester United; L:2013 Crystal Palace; L:2014 Cardiff City; L:2014–2015 Crystal Palace; 2015–2023 Crystal Palace; 2023–2026 Galatasaray; L:2024–2025 Olympique Lyon; L:2025–2026 Charlotte FC
Willian | Flügel | Brasilien | 2006–2007 Corinthians; 2007–2013 Schachtar Donezk; 2013 Anschi Machatschkala; 2013–2020 FC Chelsea; 2020–2021 FC Arsenal; 2021–2022 Corinthians; 2022–2024 Fulham; 2024 Olympiakos Piräus; 2025 Fulham; 2025–2026 Grêmio Porto Alegre
Wojciech Szczęsny | Torwart | Polen | 2009–2017 FC Arsenal; L:2009–2010 Brentford; L:2015–2017 AS Rom; 2017–2024 Juventus Turin; 2024– FC Barcelona
Wout Weghorst | Stürmer | Niederlande | 2012–2014 FC Emmen; 2014–2016 Heracles Almelo; 2016–2018 AZ Alkmaar; 2018–2022 VfL Wolfsburg; 2022–2024 Burnley; L:2022–2023 Beşiktaş; L:2023 Manchester United; L:2023–2024 TSG Hoffenheim; 2024–2026 Ajax Amsterdam; 2026– FC Twente
Xabi Alonso | Mittelfeld | Spanien | 1999–2004 Real Sociedad; L:2000–2001 SD Eibar; 2004–2009 FC Liverpool; 2009–2014 Real Madrid; 2014–2017 FC Bayern München
Xavi Simons | Flügel | Niederlande | 2021–2022 Paris Saint-Germain; 2022–2023 PSV Eindhoven; 2023–2025 Paris Saint-Germain; L:2023–2025 RB Leipzig; 2025 RB Leipzig; 2025– Tottenham Hotspur
Yann Sommer | Torwart | Schweiz | 2007–2014 FC Basel; L:2007–2009 FC Vaduz; L:2009–2010 Grasshopper Zürich; 2014–2023 Borussia Mönchengladbach; 2023 FC Bayern München; 2023–2026 Inter Mailand; 2026– FC Brügge
Yaya Touré | Mittelfeld | Elfenbeinküste | 2001–2003 KSK Beveren; 2003–2005 Metalurh Donetsk; 2005–2006 Olympiakos Piräus; 2006–2007 AS Monaco; 2007–2010 FC Barcelona; 2010–2018 Manchester City; 2018 Olympiakos Piräus; 2019 Qingdao Huanghai
Youri Djorkaeff | Mittelfeld | Frankreich | 1984–1989 Grenoble; 1989–1990 Racing Straßburg; 1990–1995 AS Monaco; 1995–1996 Paris Saint-Germain; 1996–1999 Inter Mailand; 1999–2002 1. FC Kaiserslautern; 2002–2004 Bolton Wanderers; 2004 Blackburn Rovers; 2005–2006 New York Red Bulls
Łukasz Piszczek | Verteidiger | Polen | 2004–2010 Hertha BSC; L:2004–2007 Zagłębie Lubin; 2010–2021 Borussia Dortmund; 2021–2024 Goczałkowice-Zdrój; 2025 Goczałkowice-Zdrój
`;
