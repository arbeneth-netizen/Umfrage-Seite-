// Fußballer-Werdegänge für "Wer ist der Spieler?" (Stand 2025, nur Profi-/Herrenteams,
// zweite Mannschaften weggelassen). Format:
//   Name | Position | Nation | Station; Station; …
// Station: [L:|V:]Jahre Verein [(Ablöse)]  – "L:" = Leihe, "V:" = verpflichtet und sofort verliehen. Gleicher Verein mehrmals = eigene Station.
const CAREER_SOURCE = `
Cristiano Ronaldo | Stürmer | Portugal | 2002–2003 Sporting Lissabon; 2003–2009 Manchester United (19 Mio. €); 2009–2018 Real Madrid (94 Mio. €); 2018–2021 Juventus Turin (100 Mio. €); 2021–2022 Manchester United; 2023– Al-Nassr (ablösefrei)
Lionel Messi | Stürmer | Argentinien | 2004–2021 FC Barcelona; 2021–2023 Paris Saint-Germain (ablösefrei); 2023– Inter Miami (ablösefrei)
Neymar | Stürmer | Brasilien | 2009–2013 FC Santos; 2013–2017 FC Barcelona; 2017–2023 Paris Saint-Germain (222 Mio. €); 2023–2025 Al-Hilal (90 Mio. €); 2025– FC Santos
Zlatan Ibrahimović | Stürmer | Schweden | 1999–2001 Malmö FF; 2001–2004 Ajax Amsterdam; 2004–2006 Juventus Turin; 2006–2009 Inter Mailand; 2009–2010 FC Barcelona (69,5 Mio. €); L:2010–2011 AC Mailand; 2011–2012 AC Mailand; 2012–2016 Paris Saint-Germain; 2016–2018 Manchester United (ablösefrei); 2018–2019 LA Galaxy; 2020–2023 AC Mailand
Robert Lewandowski | Stürmer | Polen | 2005–2006 Delta Warschau; 2006–2008 Znicz Pruszków; 2008–2010 Lech Posen; 2010–2014 Borussia Dortmund (4,75 Mio. €); 2014–2022 FC Bayern München (ablösefrei); 2022– FC Barcelona (45 Mio. €)
Thomas Müller | Stürmer | Deutschland | 2008–2025 FC Bayern München; 2025– Vancouver Whitecaps (ablösefrei)
Manuel Neuer | Torwart | Deutschland | 2006–2011 FC Schalke 04; 2011– FC Bayern München (30 Mio. €)
Toni Kroos | Mittelfeld | Deutschland | 2007–2009 FC Bayern München; L:2009–2010 Bayer 04 Leverkusen; 2010–2014 FC Bayern München; 2014–2024 Real Madrid (25 Mio. €)
Mesut Özil | Mittelfeld | Deutschland | 2006–2008 FC Schalke 04; 2008–2010 Werder Bremen; 2010–2013 Real Madrid (18 Mio. €); 2013–2021 FC Arsenal (47 Mio. €); 2021–2022 Fenerbahçe; 2022–2023 İstanbul Başakşehir
Miroslav Klose | Stürmer | Deutschland | 1998–1999 FC 08 Homburg; 1999–2004 1. FC Kaiserslautern; 2004–2007 Werder Bremen; 2007–2011 FC Bayern München (15 Mio. €); 2011–2016 Lazio Rom (ablösefrei)
Michael Ballack | Mittelfeld | Deutschland | 1995–1997 Chemnitzer FC; 1997–1999 1. FC Kaiserslautern; 1999–2002 Bayer 04 Leverkusen; 2002–2006 FC Bayern München; 2006–2010 FC Chelsea (ablösefrei); 2010–2012 Bayer 04 Leverkusen
Bastian Schweinsteiger | Mittelfeld | Deutschland | 2002–2015 FC Bayern München; 2015–2017 Manchester United; 2017–2019 Chicago Fire
Philipp Lahm | Verteidiger | Deutschland | 2002–2003 FC Bayern München; L:2003–2005 VfB Stuttgart; 2005–2017 FC Bayern München
Mario Götze | Mittelfeld | Deutschland | 2009–2013 Borussia Dortmund; 2013–2016 FC Bayern München (37 Mio. €); 2016–2020 Borussia Dortmund (22 Mio. €); 2020–2022 PSV Eindhoven; 2022– Eintracht Frankfurt
Marco Reus | Mittelfeld | Deutschland | 2006–2009 Rot Weiss Ahlen; 2009–2012 Borussia Mönchengladbach; 2012–2024 Borussia Dortmund (17,1 Mio. €); 2024– LA Galaxy (ablösefrei)
Lukas Podolski | Stürmer | Deutschland | 2003–2006 1. FC Köln; 2006–2009 FC Bayern München; 2009–2012 1. FC Köln; 2012–2015 FC Arsenal; L:2015 Inter Mailand; 2015–2017 Galatasaray; 2017–2020 Vissel Kobe; 2020–2021 Antalyaspor; 2021– Górnik Zabrze
Mats Hummels | Verteidiger | Deutschland | 2007–2008 FC Bayern München; L:2008–2009 Borussia Dortmund; 2009–2016 Borussia Dortmund; 2016–2019 FC Bayern München; 2019–2024 Borussia Dortmund; 2024–2025 AS Rom
Jérôme Boateng | Verteidiger | Deutschland | 2006–2007 Hertha BSC; 2007–2010 Hamburger SV; 2010–2011 Manchester City; 2011–2021 FC Bayern München; 2021–2023 Olympique Lyon; 2023–2024 US Salernitana; 2024 LASK
Kai Havertz | Stürmer | Deutschland | 2016–2020 Bayer 04 Leverkusen; 2020–2023 FC Chelsea (80 Mio. €); 2023– FC Arsenal (75 Mio. €)
Leroy Sané | Flügel | Deutschland | 2014–2016 FC Schalke 04; 2016–2020 Manchester City (50 Mio. €); 2020–2025 FC Bayern München (45 Mio. €); 2025– Galatasaray (ablösefrei)
Joshua Kimmich | Mittelfeld | Deutschland | 2013–2015 RB Leipzig; 2015– FC Bayern München
Florian Wirtz | Mittelfeld | Deutschland | 2020–2025 Bayer 04 Leverkusen; 2025– FC Liverpool (ca. 125 Mio. €)
Niclas Füllkrug | Stürmer | Deutschland | 2011–2013 Werder Bremen; 2013–2014 SpVgg Greuther Fürth; 2014–2016 1. FC Nürnberg; 2016–2019 Hannover 96; 2019–2023 Werder Bremen; 2023–2024 Borussia Dortmund; 2024– West Ham United
Leon Goretzka | Mittelfeld | Deutschland | 2012–2013 VfL Bochum; 2013–2018 FC Schalke 04; 2018– FC Bayern München (ablösefrei)
Julian Draxler | Mittelfeld | Deutschland | 2011–2015 FC Schalke 04; 2015–2017 VfL Wolfsburg; 2017–2022 Paris Saint-Germain; L:2022–2023 Benfica Lissabon; 2023– Al-Ahli Doha
Marc-André ter Stegen | Torwart | Deutschland | 2010–2014 Borussia Mönchengladbach; 2014– FC Barcelona
Antonio Rüdiger | Verteidiger | Deutschland | 2011–2015 VfB Stuttgart; L:2015–2016 AS Rom; 2016–2017 AS Rom; 2017–2022 FC Chelsea; 2022– Real Madrid (ablösefrei)
Mario Gomez | Stürmer | Deutschland | 2003–2009 VfB Stuttgart; 2009–2013 FC Bayern München (30 Mio. €); 2013–2015 AC Florenz; L:2015–2016 Beşiktaş; 2016–2018 VfL Wolfsburg; 2018–2020 VfB Stuttgart
Oliver Kahn | Torwart | Deutschland | 1987–1994 Karlsruher SC; 1994–2008 FC Bayern München
Lothar Matthäus | Mittelfeld | Deutschland | 1979–1984 Borussia Mönchengladbach; 1984–1988 FC Bayern München; 1988–1992 Inter Mailand; 1992–2000 FC Bayern München; 2000 New York MetroStars
Jürgen Klinsmann | Stürmer | Deutschland | 1981–1984 Stuttgarter Kickers; 1984–1989 VfB Stuttgart; 1989–1992 Inter Mailand; 1992–1994 AS Monaco; 1994–1995 Tottenham Hotspur; 1995–1997 FC Bayern München; 1997 Sampdoria Genua; L:1997–1998 Tottenham Hotspur
Rudi Völler | Stürmer | Deutschland | 1977–1980 Kickers Offenbach; 1980–1982 TSV 1860 München; 1982–1987 Werder Bremen; 1987–1992 AS Rom; 1992–1994 Olympique Marseille; 1994–1996 Bayer 04 Leverkusen
Franz Beckenbauer | Verteidiger | Deutschland | 1964–1977 FC Bayern München; 1977–1980 New York Cosmos; 1980–1982 Hamburger SV; 1983 New York Cosmos
Gerd Müller | Stürmer | Deutschland | 1963–1964 TSV 1861 Nördlingen; 1964–1979 FC Bayern München; 1979–1981 Fort Lauderdale Strikers
Kevin-Prince Boateng | Mittelfeld | Ghana | 2005–2007 Hertha BSC; 2007–2009 Tottenham Hotspur; L:2009 Borussia Dortmund; 2009–2010 FC Portsmouth; L:2010–2011 AC Mailand; 2011–2013 AC Mailand; 2013–2015 FC Schalke 04; 2016 AC Mailand; 2016–2017 UD Las Palmas; 2017–2018 Eintracht Frankfurt; 2018–2019 US Sassuolo; L:2019 FC Barcelona; 2019–2020 AC Florenz; L:2020 Beşiktaş; 2020–2021 AC Monza; 2021–2023 Hertha BSC
Erling Haaland | Stürmer | Norwegen | 2016–2017 Bryne FK; 2017–2019 Molde FK; 2019–2020 RB Salzburg; 2020–2022 Borussia Dortmund (20 Mio. €); 2022– Manchester City (60 Mio. €)
Kylian Mbappé | Stürmer | Frankreich | 2015–2017 AS Monaco; L:2017–2018 Paris Saint-Germain; 2018–2024 Paris Saint-Germain (180 Mio. €); 2024– Real Madrid (ablösefrei)
Harry Kane | Stürmer | England | 2009–2011 Tottenham Hotspur; L:2011 Leyton Orient; L:2012 FC Millwall; L:2012–2013 Norwich City; L:2013 Leicester City; 2013–2023 Tottenham Hotspur; 2023– FC Bayern München (ca. 100 Mio. €)
Mohamed Salah | Stürmer | Ägypten | 2010–2012 El Mokawloon; 2012–2014 FC Basel; 2014–2015 FC Chelsea; L:2015 AC Florenz; L:2015–2016 AS Rom; 2016–2017 AS Rom; 2017– FC Liverpool (42 Mio. €)
Kevin De Bruyne | Mittelfeld | Belgien | 2008–2012 KRC Genk; L:2012–2013 Werder Bremen; 2013–2014 FC Chelsea; 2014–2015 VfL Wolfsburg; 2015–2025 Manchester City (76 Mio. €); 2025– SSC Neapel (ablösefrei)
Luka Modrić | Mittelfeld | Kroatien | 2003–2008 Dinamo Zagreb; L:2003–2004 Zrinjski Mostar; L:2004–2005 Inter Zaprešić; 2008–2012 Tottenham Hotspur; 2012–2025 Real Madrid; 2025– AC Mailand (ablösefrei)
Karim Benzema | Stürmer | Frankreich | 2004–2009 Olympique Lyon; 2009–2023 Real Madrid (35 Mio. €); 2023– Al-Ittihad (ablösefrei)
Luis Suárez | Stürmer | Uruguay | 2005–2006 Nacional Montevideo; 2006–2007 FC Groningen; 2007–2011 Ajax Amsterdam; 2011–2014 FC Liverpool; 2014–2020 FC Barcelona (81,7 Mio. €); 2020–2022 Atlético Madrid; 2022 Nacional Montevideo; 2023 Grêmio Porto Alegre; 2024– Inter Miami
Antoine Griezmann | Stürmer | Frankreich | 2009–2014 Real Sociedad; 2014–2019 Atlético Madrid; 2019–2021 FC Barcelona (120 Mio. €); L:2021–2022 Atlético Madrid; 2022– Atlético Madrid
Gareth Bale | Flügel | Wales | 2006–2007 FC Southampton; 2007–2013 Tottenham Hotspur; 2013–2020 Real Madrid (101 Mio. €); L:2020–2021 Tottenham Hotspur; 2021–2022 Real Madrid; 2022 Los Angeles FC
Wayne Rooney | Stürmer | England | 2002–2004 FC Everton; 2004–2017 Manchester United; 2017–2018 FC Everton; 2018–2020 D.C. United; 2020–2021 Derby County
David Beckham | Mittelfeld | England | 1992–1995 Manchester United; L:1995 Preston North End; 1995–2003 Manchester United; 2003–2007 Real Madrid; 2007–2009 LA Galaxy; L:2009 AC Mailand; 2009 LA Galaxy; L:2010 AC Mailand; 2010–2012 LA Galaxy; 2013 Paris Saint-Germain
Ronaldinho | Mittelfeld | Brasilien | 1998–2001 Grêmio Porto Alegre; 2001–2003 Paris Saint-Germain; 2003–2008 FC Barcelona; 2008–2011 AC Mailand; 2011–2012 Flamengo; 2012–2014 Atlético Mineiro; 2014–2015 Querétaro FC; 2015 Fluminense
Kaká | Mittelfeld | Brasilien | 2001–2003 FC São Paulo; 2003–2009 AC Mailand; 2009–2013 Real Madrid (65 Mio. €); 2013–2014 AC Mailand; L:2014 FC São Paulo; 2015–2017 Orlando City
Ronaldo Nazário | Stürmer | Brasilien | 1993–1994 Cruzeiro; 1994–1996 PSV Eindhoven; 1996–1997 FC Barcelona; 1997–2002 Inter Mailand; 2002–2007 Real Madrid; 2007–2008 AC Mailand; 2009–2011 Corinthians
Zinédine Zidane | Mittelfeld | Frankreich | 1989–1992 AS Cannes; 1992–1996 Girondins Bordeaux; 1996–2001 Juventus Turin; 2001–2006 Real Madrid (77,5 Mio. €)
Thierry Henry | Stürmer | Frankreich | 1994–1999 AS Monaco; 1999 Juventus Turin; 1999–2007 FC Arsenal; 2007–2010 FC Barcelona; 2010–2012 New York Red Bulls; L:2012 FC Arsenal; 2012–2014 New York Red Bulls
Andrea Pirlo | Mittelfeld | Italien | 1995–1998 Brescia Calcio; 1998–1999 Inter Mailand; L:1999–2000 Reggina Calcio; 2000–2001 Inter Mailand; L:2001 Brescia Calcio; 2001–2011 AC Mailand; 2011–2015 Juventus Turin (ablösefrei); 2015–2017 New York City FC
Arjen Robben | Flügel | Niederlande | 2000–2002 FC Groningen; 2002–2004 PSV Eindhoven; 2004–2007 FC Chelsea; 2007–2009 Real Madrid; 2009–2019 FC Bayern München; 2020–2021 FC Groningen
Franck Ribéry | Flügel | Frankreich | 2000–2002 US Boulogne; 2002–2003 Olympique Alès; 2003–2004 Stade Brest; 2004–2005 FC Metz; 2005 Galatasaray; 2005–2007 Olympique Marseille; 2007–2019 FC Bayern München; 2019–2021 AC Florenz; 2021–2022 US Salernitana
Didier Drogba | Stürmer | Elfenbeinküste | 1998–2002 Le Mans; 2002–2003 EA Guingamp; 2003–2004 Olympique Marseille; 2004–2012 FC Chelsea; 2012–2013 Shanghai Shenhua; 2013–2014 Galatasaray; 2014–2015 FC Chelsea; 2015–2016 Montreal Impact; 2017–2018 Phoenix Rising
Gianluigi Buffon | Torwart | Italien | 1995–2001 AC Parma; 2001–2018 Juventus Turin; 2018–2019 Paris Saint-Germain; 2019–2021 Juventus Turin; 2021–2023 AC Parma
Sergio Ramos | Verteidiger | Spanien | 2004–2005 FC Sevilla; 2005–2021 Real Madrid; 2021–2023 Paris Saint-Germain (ablösefrei); 2023–2024 FC Sevilla; 2025– CF Monterrey
Andrés Iniesta | Mittelfeld | Spanien | 2002–2018 FC Barcelona; 2018–2023 Vissel Kobe; 2023–2024 Emirates Club
Xavi | Mittelfeld | Spanien | 1998–2015 FC Barcelona; 2015–2019 Al-Sadd
Iker Casillas | Torwart | Spanien | 1999–2015 Real Madrid; 2015–2020 FC Porto
Fernando Torres | Stürmer | Spanien | 2001–2007 Atlético Madrid; 2007–2011 FC Liverpool; 2011–2014 FC Chelsea (58,5 Mio. €); L:2014–2015 AC Mailand; L:2015 Atlético Madrid; 2015–2018 Atlético Madrid; 2018–2019 Sagan Tosu
Samuel Eto’o | Stürmer | Kamerun | L:1997–1998 CD Leganés; 1998–1999 Real Madrid; L:1999 Espanyol Barcelona; L:1999–2000 RCD Mallorca; 2000–2004 RCD Mallorca; 2004–2009 FC Barcelona; 2009–2011 Inter Mailand; 2011–2013 Anschi Machatschkala; 2013–2014 FC Chelsea; 2014–2015 FC Everton; 2015 Sampdoria Genua; 2015–2018 Antalyaspor; 2018 Konyaspor; 2018–2019 Qatar SC
Paul Pogba | Mittelfeld | Frankreich | 2011–2012 Manchester United; 2012–2016 Juventus Turin (ablösefrei); 2016–2022 Manchester United (105 Mio. €); 2022–2024 Juventus Turin (ablösefrei); 2025– AS Monaco
Ousmane Dembélé | Flügel | Frankreich | 2015–2016 Stade Rennes; 2016–2017 Borussia Dortmund; 2017–2023 FC Barcelona (105 Mio. € + Boni); 2023– Paris Saint-Germain (50 Mio. €)
Jude Bellingham | Mittelfeld | England | 2019–2020 Birmingham City; 2020–2023 Borussia Dortmund; 2023– Real Madrid (103 Mio. €)
Edin Džeko | Stürmer | Bosnien und Herzegowina | 2003–2005 FK Željezničar; 2005–2007 FK Teplice; 2007–2011 VfL Wolfsburg; 2011–2015 Manchester City; L:2015–2016 AS Rom; 2016–2021 AS Rom; 2021–2023 Inter Mailand; 2023–2025 Fenerbahçe; 2025– AC Florenz
Pierre-Emerick Aubameyang | Stürmer | Gabun | V:2008 AC Mailand; L:2008–2009 FCO Dijon; L:2009–2010 OSC Lille; L:2010–2011 AS Monaco; L:2011 AS Saint-Étienne; 2011–2013 AS Saint-Étienne; 2013–2018 Borussia Dortmund; 2018–2022 FC Arsenal (63,75 Mio. €); 2022 FC Barcelona; 2022–2023 FC Chelsea; 2023–2024 Olympique Marseille; 2024–2025 Al-Qadsiah; 2025– Olympique Marseille
Romelu Lukaku | Stürmer | Belgien | 2009–2011 RSC Anderlecht; 2011–2012 FC Chelsea; L:2012–2013 West Bromwich Albion; L:2013–2014 FC Everton; 2014–2017 FC Everton; 2017–2019 Manchester United; 2019–2021 Inter Mailand; 2021–2022 FC Chelsea (113 Mio. €); L:2022–2023 Inter Mailand; L:2023–2024 AS Rom; 2024– SSC Neapel
Sadio Mané | Stürmer | Senegal | 2011–2012 FC Metz; 2012–2014 RB Salzburg; 2014–2016 FC Southampton; 2016–2022 FC Liverpool; 2022–2023 FC Bayern München; 2023– Al-Nassr
Virgil van Dijk | Verteidiger | Niederlande | 2011–2013 FC Groningen; 2013–2015 Celtic Glasgow; 2015–2018 FC Southampton; 2018– FC Liverpool (84,7 Mio. €)
Son Heung-min | Flügel | Südkorea | 2010–2013 Hamburger SV; 2013–2015 Bayer 04 Leverkusen; 2015–2025 Tottenham Hotspur; 2025– Los Angeles FC
Pelé | Stürmer | Brasilien | 1956–1974 FC Santos; 1975–1977 New York Cosmos
Diego Maradona | Mittelfeld | Argentinien | 1976–1981 Argentinos Juniors; L:1981–1982 Boca Juniors; 1982–1984 FC Barcelona; 1984–1991 SSC Neapel; 1992–1993 FC Sevilla; 1993–1994 Newell’s Old Boys; 1995–1997 Boca Juniors
Johan Cruyff | Stürmer | Niederlande | 1964–1973 Ajax Amsterdam; 1973–1978 FC Barcelona; 1979 Los Angeles Aztecs; 1980–1981 Washington Diplomats; 1981 Levante UD; 1981–1983 Ajax Amsterdam; 1983–1984 Feyenoord Rotterdam
Alessandro Del Piero | Stürmer | Italien | 1991–1993 Calcio Padova; 1993–2012 Juventus Turin; 2012–2014 Sydney FC; 2014 Delhi Dynamos
Raúl | Stürmer | Spanien | 1994–2010 Real Madrid; 2010–2012 FC Schalke 04; 2012–2014 Al-Sadd; 2014–2015 New York Cosmos
Robin van Persie | Stürmer | Niederlande | 2001–2004 Feyenoord Rotterdam; 2004–2012 FC Arsenal; 2012–2015 Manchester United; 2015–2018 Fenerbahçe; 2018–2019 Feyenoord Rotterdam
Steven Gerrard | Mittelfeld | England | 1998–2015 FC Liverpool; 2015–2016 LA Galaxy
Frank Lampard | Mittelfeld | England | 1995 West Ham United; L:1995–1996 Swansea City; 1996–2001 West Ham United; 2001–2014 FC Chelsea; L:2014–2015 Manchester City; 2015–2016 New York City FC
Petr Čech | Torwart | Tschechien | 1999–2001 Chmel Blšany; 2001–2002 Sparta Prag; 2002–2004 Stade Rennes; 2004–2015 FC Chelsea; 2015–2019 FC Arsenal
Michael Owen | Stürmer | England | 1996–2004 FC Liverpool; 2004–2005 Real Madrid; 2005–2009 Newcastle United; 2009–2012 Manchester United; 2012–2013 Stoke City
Luís Figo | Flügel | Portugal | 1989–1995 Sporting Lissabon; 1995–2000 FC Barcelona; 2000–2005 Real Madrid (60 Mio. €); 2005–2009 Inter Mailand
Ángel Di María | Flügel | Argentinien | 2005–2007 Rosario Central; 2007–2010 Benfica Lissabon; 2010–2014 Real Madrid; 2014–2015 Manchester United (75 Mio. €); 2015–2022 Paris Saint-Germain; 2022–2023 Juventus Turin; 2023–2025 Benfica Lissabon; 2025– Rosario Central
Arturo Vidal | Mittelfeld | Chile | 2005–2007 Colo-Colo; 2007–2011 Bayer 04 Leverkusen; 2011–2015 Juventus Turin; 2015–2018 FC Bayern München; 2018–2020 FC Barcelona; 2020–2022 Inter Mailand; 2022–2023 Flamengo; 2023 Athletico Paranaense; 2024– Colo-Colo
Xherdan Shaqiri | Flügel | Schweiz | 2009–2012 FC Basel; 2012–2015 FC Bayern München; 2015 Inter Mailand; 2015–2018 Stoke City; 2018–2021 FC Liverpool; 2021–2022 Olympique Lyon; 2022–2024 Chicago Fire; 2024– FC Basel
Granit Xhaka | Mittelfeld | Schweiz | 2010–2012 FC Basel; 2012–2016 Borussia Mönchengladbach; 2016–2023 FC Arsenal; 2023–2025 Bayer 04 Leverkusen; 2025– AFC Sunderland
Ivan Rakitić | Mittelfeld | Kroatien | 2005–2007 FC Basel; 2007–2011 FC Schalke 04; 2011–2014 FC Sevilla; 2014–2020 FC Barcelona; 2020–2024 FC Sevilla; 2024–2025 Al-Shabab; 2025 Hajduk Split
Rodri | Mittelfeld | Spanien | 2015–2018 FC Villarreal; 2018–2019 Atlético Madrid; 2019– Manchester City (70 Mio. €)
Bruno Fernandes | Mittelfeld | Portugal | 2012–2013 Novara Calcio; 2013–2016 Udinese Calcio; 2016–2017 Sampdoria Genua; 2017–2020 Sporting Lissabon; 2020– Manchester United
Raheem Sterling | Flügel | England | 2012–2015 FC Liverpool; 2015–2022 Manchester City (63,7 Mio. €); 2022–2024 FC Chelsea; L:2024–2025 FC Arsenal; 2025– FC Chelsea
`;

// Jahresangabe "2011–2017", "2011–" (bis heute) oder "2015" -> { from, to }
function careerYears(y) {
  const m = String(y || '').match(/^(\d{4})(?:–(\d{4})?)?$/);
  if (!m) return null;
  const open = /–$/.test(y);
  return { from: +m[1], to: open ? Infinity : m[2] ? +m[2] : +m[1] };
}
const careerYearText = (from, to) => (to === Infinity ? `${from}–` : from === to ? String(from) : `${from}–${to}`);

// Karriere-Timeline aus den Rohdaten bauen. Drei Ereignistypen:
//   kind 'club'   – Spieler steht beim Verein unter Vertrag und spielt dort
//   kind 'signed' – Verein verpflichtet/kauft den Spieler, verleiht ihn aber sofort weiter (eigenes Ereignis!)
//   kind 'loan'   – Leihe an einen anderen Verein (loan: true)
// Regeln: Eine Leihe ersetzt nie den Verein, dem der Spieler gehört. Fällt eine Leihe in den Zeitraum eines
// Stammvereins (z. B. A 2011–2017, Leihe B 2013–2014), wird A geteilt: A 2011–2013, B (Leihe) 2013–2014,
// A 2014–2017 (Rückkehr). Beginnt die Leihe im Jahr der Verpflichtung, steht davor „A – verpflichtet“.
// Mehrere Leihen hintereinander werden einzeln und zeitlich sortiert eingereiht.
function splitLoans(raw) {
  // 1) Leihen, die in den Rohdaten VOR ihrem Stammverein stehen ("L:2022 River; 2022–2024 City"), hinter ihn schieben
  const stints = raw.slice();
  for (let i = 0; i < stints.length; i++) {
    if (!stints[i].loan) continue;
    let j = i;
    while (j < stints.length && stints[j].loan) j++;
    const owner = stints[j];
    const oy = owner && !owner.signed && careerYears(owner.years);
    if (!oy) continue;
    const block = stints.slice(i, j);
    const inside = block.every((l) => { const ly = careerYears(l.years); return ly && ly.from >= oy.from && ly.to <= oy.to && l.club !== owner.club; });
    if (!inside) continue;
    stints.splice(i, j - i + 1, owner, ...block);
    i = i + block.length;
  }
  // 2) Stammverein um die Leihen herum aufteilen
  const out = [];
  for (let i = 0; i < stints.length; i++) {
    const p = stints[i];
    const py = !p.loan && !p.signed && careerYears(p.years);
    if (!py) { out.push(p); continue; }
    const loans = [];
    let j = i + 1;
    for (; j < stints.length && stints[j].loan; j++) {
      const ly = careerYears(stints[j].years);
      if (!ly || ly.from < py.from || ly.to > py.to || stints[j].club === p.club) break;
      // "A 2015–2016; L: 2016–2017" (Leihe schließt an) ist schon richtig getrennt
      if (ly.from === py.to && py.to !== Infinity && ly.from !== py.from) break;
      loans.push({ s: stints[j], y: ly });
    }
    if (!loans.length) { out.push(p); continue; }
    loans.sort((a, b) => a.y.from - b.y.from);
    let cursor = py.from;
    let fee = p.fee;
    let first = true;
    for (const l of loans) {
      if (l.y.from > cursor) out.push({ ...p, years: careerYearText(cursor, l.y.from), fee });
      else if (first) out.push({ ...p, years: String(py.from), fee, signed: true }); // gekauft und sofort verliehen
      fee = ''; first = false;
      out.push(l.s);
      cursor = Math.max(cursor, l.y.to);
    }
    // Rückkehr zum Stammverein (gleiches Endjahr wie die Leihe ist eine echte Rückkehr, wenn danach noch Zeit bleibt)
    if (cursor < py.to) out.push({ ...p, years: careerYearText(cursor, py.to), fee });
    i = j - 1;
  }
  // Duplikate (gleicher Verein, gleiche Jahre, gleiche Art) entfernen
  const seen = new Set();
  return out.filter((x) => {
    const k = `${x.club}|${x.years}|${x.loan}|${!!x.signed}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  }).map((x) => ({ ...x, kind: x.loan ? 'loan' : x.signed ? 'signed' : 'club' }));
}
// Kurzer Text zur Art der Station (für alle Ansichten gleich)
const stintKindLabel = (st) => (st?.loan ? 'Leihe' : st?.signed || st?.kind === 'signed' ? 'Verpflichtet' : '');

// In Objekte umwandeln: { name, pos, nation, stints: [{ club, years, loan, fee }] }
const CAREERS = (CAREER_SOURCE + (typeof CAREER_MORE === 'string' ? CAREER_MORE : '')).split('\n')
  .map((l) => l.split(' | '))
  .filter((p) => p.length === 4)
  .map(([name, pos, nation, list]) => ({
    name: name.trim(),
    pos: pos.trim(),
    nation: nation.trim(),
    stints: splitLoans(list.split(';').map((raw) => {
      let s = raw.trim();
      const loan = s.startsWith('L:');
      const signed = s.startsWith('V:'); // verpflichtet und sofort verliehen (Verein spielte nie selbst mit ihm)
      if (loan || signed) s = s.slice(2).trim();
      const m = s.match(/^(\d{4}(?:–\d{4}|–)?)\s+(.+?)(?:\s*\(([^)]+)\))?$/);
      const st = m ? { years: m[1], club: m[2].trim(), fee: m[3] || '', loan } : { years: '', club: s, fee: '', loan };
      if (signed) st.signed = true;
      return st;
    })),
  }));
