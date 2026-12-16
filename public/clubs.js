// Vereinsfarben + Kürzel für die eigenen Wappen-Schilde im Modus "Wer ist der Spieler?".
// Keine Original-Logos – nur Farben und Kürzel, daraus wird ein schlichtes Schild gezeichnet.
// Format: Verein | Farbe 1 | Farbe 2 | Kürzel | Muster (plain, stripes, halves, band, hoops, sash, cross)
const CLUB_SOURCE = `
1. FC Kaiserslautern|#C8102E|#FFFFFF|FCK|plain
1. FC Köln|#FFFFFF|#E2001A|KOE|band
1. FC Nürnberg|#9B1B30|#FFFFFF|FCN|plain
AC Florenz|#4B2A8C|#FFFFFF|ACF|plain
AC Mailand|#C8102E|#111111|ACM|stripes
AC Monza|#C8102E|#FFFFFF|MON|halves
AC Parma|#FFD100|#1B3F8B|PAR|cross
AFC Sunderland|#E2231A|#FFFFFF|SUN|stripes
AS Cannes|#C8102E|#FFFFFF|ASC|plain
AS Monaco|#E2001A|#FFFFFF|ASM|sash
AS Rom|#8E1F2F|#F0BC42|ASR|plain
AS Saint-Étienne|#009A44|#FFFFFF|ASSE|plain
Ajax Amsterdam|#FFFFFF|#D2122E|AJA|band
Al-Ahli|#007A33|#FFFFFF|AHL|plain
Al-Hilal|#0047AB|#FFFFFF|HIL|plain
Al-Ittihad|#FFD100|#111111|ITT|stripes
Al-Nassr|#FFD100|#1C3F94|NAS|plain
Al-Qadsiah|#C8102E|#FFD100|QAD|plain
Al-Sadd|#FFFFFF|#111111|SAD|band
Al-Shabab|#FFFFFF|#111111|SHA|halves
Anschi Machatschkala|#FFD100|#007A33|ANZ|halves
Antalyaspor|#E2001A|#FFFFFF|ANT|stripes
Argentinos Juniors|#E2001A|#FFFFFF|ARG|plain
Athletico Paranaense|#C8102E|#111111|CAP|hoops
Atlético Madrid|#CB3524|#FFFFFF|ATM|stripes
Atlético Mineiro|#111111|#FFFFFF|CAM|stripes
Bayer 04 Leverkusen|#E32221|#111111|B04|halves
Benfica Lissabon|#E2001A|#FFFFFF|SLB|plain
Beşiktaş|#111111|#FFFFFF|BJK|halves
Birmingham City|#0033A0|#FFFFFF|BCFC|plain
Boca Juniors|#103F79|#F3B229|CABJ|band
Borussia Dortmund|#FDE100|#111111|BVB|plain
Borussia Mönchengladbach|#FFFFFF|#111111|BMG|band
Brescia Calcio|#0055A4|#FFFFFF|BRE|band
Bryne FK|#E2001A|#FFFFFF|BRY|plain
CD Leganés|#FFFFFF|#0055A4|LEG|stripes
CF Monterrey|#002B5C|#FFFFFF|MTY|stripes
Calcio Padova|#FFFFFF|#C8102E|PAD|band
Celtic Glasgow|#009A44|#FFFFFF|CEL|hoops
Chemnitzer FC|#0057B8|#FFFFFF|CFC|plain
Chicago Fire|#C8102E|#0A1F44|CHI|plain
Chmel Blšany|#0055A4|#FFD100|CHB|plain
Colo-Colo|#FFFFFF|#111111|CC|plain
Corinthians|#FFFFFF|#111111|SCCP|plain
Cruzeiro|#0033A0|#FFFFFF|CRU|plain
D.C. United|#111111|#C8102E|DCU|band
Delhi Dynamos|#003DA5|#E2001A|DD|plain
Delta Warschau|#003DA5|#FFFFFF|DEL|plain
Derby County|#FFFFFF|#111111|DCFC|plain
Dinamo Zagreb|#0055A4|#FFFFFF|DIN|plain
EA Guingamp|#E2001A|#111111|EAG|halves
Eintracht Frankfurt|#E1000F|#111111|SGE|stripes
El Mokawloon|#FFD100|#111111|MOK|plain
Emirates Club|#C8102E|#FFFFFF|EMI|plain
Espanyol Barcelona|#007FC8|#FFFFFF|ESP|stripes
FC 08 Homburg|#007A33|#FFFFFF|FCH|plain
FC Arsenal|#EF0107|#FFFFFF|ARS|band
FC Barcelona|#A50044|#004D98|FCB|stripes
FC Basel|#E2001A|#0033A0|FCB|halves
FC Bayern München|#DC052D|#FFFFFF|FCB|plain
FC Chelsea|#034694|#FFFFFF|CFC|plain
FC Everton|#003399|#FFFFFF|EFC|plain
FC Groningen|#007A33|#FFFFFF|GRO|halves
FC Liverpool|#C8102E|#F6EB61|LFC|plain
FC Metz|#8B1538|#FFFFFF|MET|plain
FC Millwall|#001D5E|#FFFFFF|MIL|plain
FC Porto|#00428C|#FFFFFF|FCP|stripes
FC Portsmouth|#001489|#FFFFFF|POM|plain
FC Santos|#FFFFFF|#111111|SFC|stripes
FC Schalke 04|#004D9D|#FFFFFF|S04|plain
FC Sevilla|#FFFFFF|#D4001F|SFC|band
FC Southampton|#D71920|#FFFFFF|SOU|stripes
FC São Paulo|#FFFFFF|#E2001A|SPFC|hoops
FC Villarreal|#FFE667|#005187|VIL|plain
FCO Dijon|#C8102E|#FFFFFF|DFCO|plain
FK Teplice|#FFD100|#0055A4|TEP|plain
FK Željezničar|#0055A4|#FFFFFF|ZEL|plain
Fenerbahçe|#FFED00|#002D72|FB|stripes
Feyenoord Rotterdam|#E2001A|#FFFFFF|FEY|halves
Flamengo|#C8102E|#111111|FLA|hoops
Fluminense|#8B0F2D|#007A33|FLU|stripes
Fort Lauderdale Strikers|#FFD100|#C8102E|FLS|plain
Galatasaray|#A90432|#FDB912|GS|halves
Girondins Bordeaux|#0A1F44|#FFFFFF|FCGB|band
Grêmio Porto Alegre|#0D80BF|#111111|GRE|stripes
Górnik Zabrze|#0055A4|#E2001A|GOR|halves
Hajduk Split|#FFFFFF|#003DA5|HAJ|plain
Hamburger SV|#FFFFFF|#0A3F86|HSV|halves
Hannover 96|#007A33|#111111|H96|plain
Hertha BSC|#005CA9|#FFFFFF|BSC|stripes
Inter Mailand|#0068A8|#111111|INT|stripes
Inter Miami|#F7B5CD|#231F20|MIA|plain
Inter Zaprešić|#FFD100|#111111|INZ|plain
Juventus Turin|#111111|#FFFFFF|JUV|stripes
KRC Genk|#0055A4|#FFFFFF|KRC|plain
Karlsruher SC|#0055A4|#FFFFFF|KSC|plain
Kickers Offenbach|#E2001A|#FFFFFF|OFC|plain
Konyaspor|#007A33|#FFFFFF|KON|stripes
LA Galaxy|#00245D|#FFD200|LAG|sash
LASK|#111111|#FFFFFF|LASK|stripes
Lazio Rom|#87D8F7|#FFFFFF|LAZ|plain
Le Mans|#E2001A|#FFD100|LMF|halves
Lech Posen|#0055A4|#FFFFFF|LPO|plain
Leicester City|#003090|#FDBE11|LCFC|plain
Levante UD|#003DA5|#A50044|LEV|stripes
Leyton Orient|#C8102E|#FFFFFF|LOFC|plain
Los Angeles Aztecs|#F37021|#FFD100|LAA|plain
Los Angeles FC|#111111|#C39E6D|LAFC|plain
Malmö FF|#7AB2E1|#FFFFFF|MFF|plain
Manchester City|#6CABDD|#FFFFFF|MCFC|plain
Manchester United|#DA291C|#FBE122|MUFC|plain
Molde FK|#005BAC|#FFFFFF|MFK|plain
Montreal Impact|#0033A0|#111111|MTL|stripes
Nacional Montevideo|#FFFFFF|#003DA5|NAC|band
New York City FC|#6CACE4|#041E42|NYC|plain
New York Cosmos|#FFFFFF|#00843D|NYC|band
New York MetroStars|#C8102E|#111111|NYM|halves
New York Red Bulls|#ED1E36|#FFFFFF|NYRB|plain
Newcastle United|#241F20|#FFFFFF|NUFC|stripes
Newell’s Old Boys|#C8102E|#111111|NOB|halves
Norwich City|#FFF200|#00A650|NCFC|plain
Novara Calcio|#0055A4|#FFFFFF|NOV|plain
OSC Lille|#E01E13|#20325F|LOSC|plain
Olympique Alès|#C8102E|#003DA5|OAL|halves
Olympique Lyon|#FFFFFF|#DA0812|OL|cross
Olympique Marseille|#FFFFFF|#2FAEE0|OM|band
Orlando City|#633492|#FDE192|ORL|plain
PSV Eindhoven|#ED1C24|#FFFFFF|PSV|stripes
Paris Saint-Germain|#004170|#DA291C|PSG|band
Phoenix Rising|#E2001A|#111111|PHX|plain
Preston North End|#FFFFFF|#00205B|PNE|plain
Qatar SC|#C8102E|#FFD100|QSC|plain
Querétaro FC|#0055A4|#111111|QRO|stripes
RB Leipzig|#FFFFFF|#DD0741|RBL|plain
RB Salzburg|#FFFFFF|#E2001A|RBS|plain
RCD Mallorca|#E20613|#111111|RCD|plain
RSC Anderlecht|#5E2C83|#FFFFFF|RSCA|plain
Real Madrid|#FFFFFF|#FEBE10|RMA|plain
Real Sociedad|#0067B1|#FFFFFF|RSO|stripes
Reggina Calcio|#8B1538|#FFFFFF|REG|plain
Rosario Central|#0055A4|#FFD100|CARC|stripes
Rot Weiss Ahlen|#E2001A|#FFFFFF|RWA|halves
SSC Neapel|#12A0D7|#FFFFFF|SSCN|plain
Sagan Tosu|#2CA6E0|#E95295|SAG|plain
Sampdoria Genua|#1B5497|#FFFFFF|SAM|band
Shanghai Shenhua|#2B4EA2|#FFFFFF|SHS|plain
SpVgg Greuther Fürth|#009A44|#FFFFFF|SGF|plain
Sparta Prag|#8B1538|#FFFFFF|SPA|plain
Sporting Lissabon|#008057|#FFFFFF|SCP|hoops
Stade Brest|#E2001A|#FFFFFF|SB29|plain
Stade Rennes|#E2001A|#111111|SRFC|halves
Stoke City|#E03A3E|#FFFFFF|SCFC|stripes
Stuttgarter Kickers|#003DA5|#FFFFFF|SVK|plain
Swansea City|#FFFFFF|#111111|SWA|plain
Sydney FC|#6CACE4|#0A1F44|SFC|plain
TSV 1860 München|#6CACE4|#FFFFFF|TSV|plain
TSV 1861 Nördlingen|#E2001A|#FFFFFF|TSV|halves
Tottenham Hotspur|#FFFFFF|#132257|THFC|plain
UD Las Palmas|#FFE400|#0055A4|UDLP|plain
US Boulogne|#E2001A|#111111|USBCO|halves
US Salernitana|#8B1538|#FFFFFF|SAL|plain
US Sassuolo|#00A752|#111111|SAS|stripes
Udinese Calcio|#111111|#FFFFFF|UDI|stripes
Vancouver Whitecaps|#FFFFFF|#00245E|VAN|band
VfB Stuttgart|#FFFFFF|#E32219|VFB|band
VfL Bochum|#005CA9|#FFFFFF|BOC|plain
VfL Wolfsburg|#65B32E|#FFFFFF|WOB|plain
Vissel Kobe|#8B1538|#111111|VIS|plain
Washington Diplomats|#C8102E|#FFFFFF|WAS|band
Werder Bremen|#1D9053|#FFFFFF|SVW|plain
West Bromwich Albion|#122F67|#FFFFFF|WBA|stripes
West Ham United|#7A263A|#1BB1E7|WHU|plain
Znicz Pruszków|#E2001A|#FFD100|ZNI|plain
Zrinjski Mostar|#E2001A|#FFFFFF|ZRI|plain
İstanbul Başakşehir|#F37021|#0A1F44|IBFK|halves
`;

const CLUBS = {};
for (const line of CLUB_SOURCE.trim().split('\n')) {
  const [name, c1, c2, short, pat] = line.split('|').map((x) => x.trim());
  if (name) CLUBS[name] = { colors: [c1, c2], short, pat: pat || 'plain' };
}

// Fallback für unbekannte Vereine (z. B. eigene Einträge): Farbe aus dem Namen, Kürzel aus Initialen
function clubStyle(name) {
  if (CLUBS[name]) return CLUBS[name];
  let h = 0;
  for (const ch of String(name)) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  const hue = h % 360;
  const words = String(name).replace(/[^\p{L}\p{N} ]/gu, ' ').split(/\s+/).filter((w) => w && !/^(FC|SC|AC|AS|US|CF|CD|FK|SV|TSV|VfL|VfB|1)$/i.test(w));
  const short = (words.length > 1 ? words.slice(0, 3).map((w) => w[0]).join('') : (words[0] || name).slice(0, 3)).toUpperCase();
  return { colors: [`hsl(${hue} 62% 42%)`, '#FFFFFF'], short, pat: ['plain', 'halves', 'stripes', 'band'][h % 4] };
}

// Englische Wikipedia-Artikel der Vereine – daraus lädt der Host auf Wunsch die Original-Wappen
// (live von Wikipedia auf sein Gerät, nichts davon ist in der App gespeichert).
const CLUB_WIKI = Object.fromEntries(`
1. FC Kaiserslautern|1. FC Kaiserslautern
1. FC Köln|1. FC Köln
1. FC Nürnberg|1. FC Nürnberg
AC Florenz|ACF Fiorentina
AC Mailand|AC Milan
AC Monza|AC Monza
AC Parma|Parma Calcio 1913
AFC Sunderland|Sunderland A.F.C.
AS Cannes|AS Cannes
AS Monaco|AS Monaco FC
AS Rom|AS Roma
AS Saint-Étienne|AS Saint-Étienne
Ajax Amsterdam|AFC Ajax
Al-Ahli|Al-Ahli Saudi FC
Al-Hilal|Al Hilal SFC
Al-Ittihad|Ittihad Club (Jeddah)
Al-Nassr|Al Nassr FC
Al-Qadsiah|Al-Qadsiah FC
Al-Sadd|Al Sadd SC
Al-Shabab|Al Shabab FC (Riyadh)
Anschi Machatschkala|FC Anzhi Makhachkala
Antalyaspor|Antalyaspor
Argentinos Juniors|Argentinos Juniors
Athletico Paranaense|Club Athletico Paranaense
Atlético Madrid|Atlético Madrid
Atlético Mineiro|Clube Atlético Mineiro
Bayer 04 Leverkusen|Bayer 04 Leverkusen
Benfica Lissabon|S.L. Benfica
Beşiktaş|Beşiktaş J.K.
Birmingham City|Birmingham City F.C.
Boca Juniors|Boca Juniors
Borussia Dortmund|Borussia Dortmund
Borussia Mönchengladbach|Borussia Mönchengladbach
Brescia Calcio|Brescia Calcio
Bryne FK|Bryne FK
CD Leganés|CD Leganés
CF Monterrey|C.F. Monterrey
Calcio Padova|Calcio Padova
Celtic Glasgow|Celtic F.C.
Chemnitzer FC|Chemnitzer FC
Chicago Fire|Chicago Fire FC
Chmel Blšany|FK Chmel Blšany
Colo-Colo|Colo-Colo
Corinthians|Sport Club Corinthians Paulista
Cruzeiro|Cruzeiro Esporte Clube
D.C. United|D.C. United
Delhi Dynamos|Odisha FC
Delta Warschau|Delta Warsaw
Derby County|Derby County F.C.
Dinamo Zagreb|GNK Dinamo Zagreb
EA Guingamp|En Avant Guingamp
Eintracht Frankfurt|Eintracht Frankfurt
El Mokawloon|El Mokawloon SC
Emirates Club|Emirates Club
Espanyol Barcelona|RCD Espanyol
FC 08 Homburg|FC 08 Homburg
FC Arsenal|Arsenal F.C.
FC Barcelona|FC Barcelona
FC Basel|FC Basel
FC Bayern München|FC Bayern Munich
FC Chelsea|Chelsea F.C.
FC Everton|Everton F.C.
FC Groningen|FC Groningen
FC Liverpool|Liverpool F.C.
FC Metz|FC Metz
FC Millwall|Millwall F.C.
FC Porto|FC Porto
FC Portsmouth|Portsmouth F.C.
FC Santos|Santos FC
FC Schalke 04|FC Schalke 04
FC Sevilla|Sevilla FC
FC Southampton|Southampton F.C.
FC São Paulo|São Paulo FC
FC Villarreal|Villarreal CF
FCO Dijon|Dijon FCO
FK Teplice|FK Teplice
FK Željezničar|FK Željezničar Sarajevo
Fenerbahçe|Fenerbahçe S.K. (football)
Feyenoord Rotterdam|Feyenoord
Flamengo|CR Flamengo
Fluminense|Fluminense FC
Fort Lauderdale Strikers|Fort Lauderdale Strikers (1977–1983)
Galatasaray|Galatasaray S.K. (football)
Girondins Bordeaux|FC Girondins de Bordeaux
Grêmio Porto Alegre|Grêmio Foot-Ball Porto Alegrense
Górnik Zabrze|Górnik Zabrze
Hajduk Split|HNK Hajduk Split
Hamburger SV|Hamburger SV
Hannover 96|Hannover 96
Hertha BSC|Hertha BSC
Inter Mailand|Inter Milan
Inter Miami|Inter Miami CF
Inter Zaprešić|NK Inter Zaprešić
Juventus Turin|Juventus FC
KRC Genk|K.R.C. Genk
Karlsruher SC|Karlsruher SC
Kickers Offenbach|Kickers Offenbach
Konyaspor|Konyaspor
LA Galaxy|LA Galaxy
LASK|LASK
Lazio Rom|SS Lazio
Le Mans|Le Mans FC
Lech Posen|Lech Poznań
Leicester City|Leicester City F.C.
Levante UD|Levante UD
Leyton Orient|Leyton Orient F.C.
Los Angeles Aztecs|Los Angeles Aztecs
Los Angeles FC|Los Angeles FC
Malmö FF|Malmö FF
Manchester City|Manchester City F.C.
Manchester United|Manchester United F.C.
Molde FK|Molde FK
Montreal Impact|CF Montréal
Nacional Montevideo|Club Nacional de Football
New York City FC|New York City FC
New York Cosmos|New York Cosmos (1970–1985)
New York MetroStars|New York Red Bulls
New York Red Bulls|New York Red Bulls
Newcastle United|Newcastle United F.C.
Newell’s Old Boys|Newell's Old Boys
Norwich City|Norwich City F.C.
Novara Calcio|Novara FC
OSC Lille|Lille OSC
Olympique Alès|Olympique Alès
Olympique Lyon|Olympique Lyonnais
Olympique Marseille|Olympique de Marseille
Orlando City|Orlando City SC
PSV Eindhoven|PSV Eindhoven
Paris Saint-Germain|Paris Saint-Germain F.C.
Phoenix Rising|Phoenix Rising FC
Preston North End|Preston North End F.C.
Qatar SC|Qatar SC
Querétaro FC|Querétaro F.C.
RB Leipzig|RB Leipzig
RB Salzburg|FC Red Bull Salzburg
RCD Mallorca|RCD Mallorca
RSC Anderlecht|R.S.C. Anderlecht
Real Madrid|Real Madrid CF
Real Sociedad|Real Sociedad
Reggina Calcio|LFA Reggio Calabria
Rosario Central|Rosario Central
Rot Weiss Ahlen|Rot Weiss Ahlen
SSC Neapel|SSC Napoli
Sagan Tosu|Sagan Tosu
Sampdoria Genua|UC Sampdoria
Shanghai Shenhua|Shanghai Shenhua F.C.
SpVgg Greuther Fürth|SpVgg Greuther Fürth
Sparta Prag|AC Sparta Prague
Sporting Lissabon|Sporting CP
Stade Brest|Stade Brestois 29
Stade Rennes|Stade Rennais FC
Stoke City|Stoke City F.C.
Stuttgarter Kickers|Stuttgarter Kickers
Swansea City|Swansea City A.F.C.
Sydney FC|Sydney FC
TSV 1860 München|TSV 1860 Munich
TSV 1861 Nördlingen|TSV 1861 Nördlingen
Tottenham Hotspur|Tottenham Hotspur F.C.
UD Las Palmas|UD Las Palmas
US Boulogne|US Boulogne
US Salernitana|US Salernitana 1919
US Sassuolo|US Sassuolo Calcio
Udinese Calcio|Udinese Calcio
Vancouver Whitecaps|Vancouver Whitecaps FC
VfB Stuttgart|VfB Stuttgart
VfL Bochum|VfL Bochum
VfL Wolfsburg|VfL Wolfsburg
Vissel Kobe|Vissel Kobe
Washington Diplomats|Washington Diplomats
Werder Bremen|SV Werder Bremen
West Bromwich Albion|West Bromwich Albion F.C.
West Ham United|West Ham United F.C.
Znicz Pruszków|Znicz Pruszków
Zrinjski Mostar|HŠK Zrinjski Mostar
İstanbul Başakşehir|İstanbul Başakşehir F.K.
`.trim().split('\n').map((l) => l.split('|')));

// Weitere Vereine (aus careers-more.js): Wikipedia-Artikel für das automatische Wappen-Laden
Object.assign(CLUB_WIKI, Object.fromEntries(`
1. FC Union Berlin|1. FC Union Berlin
1. FSV Mainz 05|1. FSV Mainz 05
1.FC Košice|FC VSS Košice
AC Le Havre|Le Havre AC
AC Pisa|Pisa SC
AEK Athen|AEK Athens F.C.
AFC Bournemouth|AFC Bournemouth
AFC Wimbledon|AFC Wimbledon
AGOVV|AGOVV Apeldoorn
AIK|AIK Fotboll
AJ Auxerre|AJ Auxerre
APOEL Nikosia|APOEL FC
AS Bari|AS Bari
AS Livorno|AS Livorno Calcio
ASEC Mimosas|ASEC Mimosas
ATK|ATK (football club)
AZ Alkmaar|AZ Alkmaar
Abha|Abha Club
Adana Demirspor|Adana Demirspor
Adelaide United|Adelaide United FC
Admira Wacker Mödling|FC Admira Wacker Mödling
Africa Sports|Africa Sports d'Abidjan
Aktobe|FC Aktobe
Al Ahly Kairo|Al Ahly SC
Al Bidda|Al Bidda SC
Al-Ahli Doha|Al Ahli SC (Doha)
Al-Ain|Al Ain FC
Al-Arabi Doha|Al-Arabi SC (Qatar)
Al-Diriyah|Diriyah Club
Al-Duhail|Al-Duhail SC
Al-Ettifaq|Al-Ettifaq Club
Al-Gharafa|Al-Gharafa Doha
Al-Ittifaq|Al-Ittifaq FC (UAE)
Al-Jazira|Al Jazira Club
Al-Nasr Dubai|Al Nasr SC (Dubai)
Al-Rayyan|Al-Rayyan SC
Al-Shahania|Al-Shahania SC
Al-Shamal|Al-Shamal SC
Al-Wahda|Al Wahda FC
Albacete|Albacete Balompié
AlbinoLeffe|UC AlbinoLeffe
Alemannia Aachen|Alemannia Aachen
Alfreton Town|Alfreton Town F.C.
Alianza Lima|Alianza Lima
Alverca|F.C. Alverca
America-RJ|America Football Club (Rio de Janeiro)
América Mineiro|América Futebol Clube (MG)
Arles-Avignon|AC Arles-Avignon
Ascoli Calcio|Ascoli Calcio 1898 FC
Aston Villa|Aston Villa F.C.
Atalanta Bergamo|Atalanta BC
Athletic Bilbao|Athletic Bilbao
Atlanta United|Atlanta United FC
Atlético Dallas|Atlético Dallas
Audax|Grêmio Osasco Audax Esporte Clube
Bahia|Esporte Clube Bahia
Banfield|Club Atlético Banfield
Baniyas|Baniyas SC
Baník Ostrava|FC Baník Ostrava
Barnet|Barnet F.C.
Barnsley|Barnsley F.C.
Basconia|CD Basconia
Bath City|Bath City F.C.
Beerschot|K Beerschot VA
Beira-Mar|S.C. Beira-Mar
Blackburn Rovers|Blackburn Rovers F.C.
Bohemians 1905|Bohemians 1905
Bolton Wanderers|Bolton Wanderers F.C.
Bong Range United|Bong Range United
Borussia Neunkirchen|Borussia Neunkirchen
Boston River|Boston River
Botafogo|Botafogo de Futebol e Regatas
Bradford City|Bradford City A.F.C.
Brentford|Brentford F.C.
Brighton & Hove Albion|Brighton & Hove Albion F.C.
Bristol City|Bristol City F.C.
Brøndby IF|Brøndby IF
Bunyodkor|FC Bunyodkor
Burnley|Burnley F.C.
Burton Albion|Burton Albion F.C.
Bury|Bury F.C.
CA Independiente|Club Atlético Independiente
CA Peñarol|Peñarol
CD Tenerife|CD Tenerife
CFC Genua|Genoa CFC
CS Marítimo|C.S. Marítimo
CSA|Centro Sportivo Alagoano
Cagliari Calcio|Cagliari Calcio
Campinense|Campinense Clube
Cardiff City|Cardiff City F.C.
Carlisle United|Carlisle United F.C.
Cavese|SS Cavese 1919
Celta Vigo|RC Celta de Vigo
Cerezo Osaka|Cerezo Osaka
Charlotte FC|Charlotte FC
Charlton Athletic|Charlton Athletic F.C.
Chennaiyin|Chennaiyin FC
Chesterfield|Chesterfield F.C.
Chievo Verona|AC ChievoVerona
Chongqing Lifan|Chongqing Dangdai Lifan F.C.
Clausenengen|Clausenengen FK
Club Olimpia|Club Olimpia
Cobreloa|C.D. Cobreloa
Colorado Rapids|Colorado Rapids
Como 1907|Como 1907
Consadole Sapporo|Consadole Sapporo
Cornellà|UE Cornellà
Coventry City|Coventry City F.C.
Crystal Palace|Crystal Palace F.C.
Dagenham & Redbridge|Dagenham & Redbridge F.C.
Danubio|Danubio F.C.
Darlington|Darlington F.C.
De Graafschap|De Graafschap
Defensa y Justicia|Defensa y Justicia
Delfino Pescara|Delfino Pescara 1936
Den Bosch|FC Den Bosch
Deportivo Alavés|Deportivo Alavés
Deportivo La Coruña|Deportivo La Coruña
Deportivo Pesquero|Deportivo Wanka
Dinamo Batumi|FC Dinamo Batumi
Dinamo Tbilisi|FC Dinamo Tbilisi
Dordrecht|FC Dordrecht
Dukla Prag|Dukla Prague
Dulwich Hamlet|Dulwich Hamlet F.C.
Durgapur Vox Champions|Durgapur Vox Champions
Dynamo Dresden|Dynamo Dresden
Dynamo Kiew|FC Dynamo Kyiv
Dynamo Moskau|FC Dynamo Moscow
ES Troyes|ES Troyes AC
Eendracht Aalst|S.C. Eendracht Aalst
Eichlinghofen|TuS Eichlinghofen
Empoli|Empoli FC
Esbjerg fB|Esbjerg fB
Estrela da Amadora|C.F. Estrela da Amadora
Estudiantes de La Plata|Estudiantes de La Plata
Exeter City|Exeter City F.C.
FC Augsburg|FC Augsburg
FC Bologna|Bologna FC 1909
FC Brügge|Club Brugge KV
FC Constanța|FC Farul Constanța
FC Emmen|FC Emmen
FC Getafe|Getafe CF
FC Girona|Girona FC
FC Halifax Town|FC Halifax Town
FC Kopenhagen|F.C. Copenhagen
FC Liefering|FC Liefering
FC Lorient|FC Lorient
FC Luzern|FC Luzern
FC Midtjylland|FC Midtjylland
FC Málaga|Málaga CF
FC Nantes|FC Nantes
FC Nordsjælland|FC Nordsjælland
FC Oberneuland|FC Oberneuland
FC Seoul|FC Seoul
FC Sion|FC Sion
FC Sochaux|FC Sochaux-Montbéliard
FC St. Pauli|FC St. Pauli
FC Tokyo|FC Tokyo
FC Toulouse|Toulouse FC
FC Turin|Torino FC
FC Twente|FC Twente
FC Utrecht|FC Utrecht
FC Vaduz|FC Vaduz
FC Valencia|Valencia CF
FC Venedig|Venezia FC
FC Winterthur|FC Winterthur
FC Yuri Gagarin|FC Yuri Gagarin
FK Bodø/Glimt|FK Bodø/Glimt
FK Mladá Boleslav|FK Mladá Boleslav
Fafe|A.D. Fafe
Falkirk|Falkirk F.C.
Ferencváros Budapest|Ferencvárosi TC
Figueirense|Figueirense FC
Fiorenzuola|US Fiorenzuola 1922
Fleetwood Town|Fleetwood Town F.C.
Foggia|US Foggia
Fortaleza|Fortaleza Esporte Clube
Fortuna Düsseldorf|Fortuna Düsseldorf
Fortuna Sittard|Fortuna Sittard
Fulham|Fulham F.C.
Gimnàstic|Gimnàstic de Tarragona
Gladsaxe-Hero|Gladsaxe-Hero Boldklub
Glasgow Rangers|Rangers F.C.
Goa|FC Goa
Goczałkowice-Zdrój|KS Goczałkowice-Zdrój
Grasshopper Zürich|Grasshopper Club Zürich
Grenoble|Grenoble Foot 38
Grosseto|US Grosseto FC
Guadalajara|C.D. Guadalajara
Guangzhou City|Guangzhou City F.C.
Guangzhou Evergrande|Guangzhou Evergrande Taobao F.C.
Guarani|Guarani FC
HSC Montpellier|Montpellier HSC
Haarlem|HFC Haarlem
Halmstads BK|Halmstads BK
Hassia Bingen|BFV Hassia Bingen
Hebei China Fortune|Hebei China Fortune F.C.
Hebros Harmanli|FC Hebros
Hellas Verona|Hellas Verona F.C.
Helsingborgs IF|Helsingborgs IF
Heracles Almelo|Heracles Almelo
Highworth Town|Highworth Town F.C.
Horoya|Horoya AC
Hrvatski Dragovoljac|NK Hrvatski Dragovoljac
Huddersfield Town|Huddersfield Town A.F.C.
Hull City|Hull City A.F.C.
Hvidovre|Hvidovre IF
Hércules|Hércules CF
Högaborgs BK|Högaborgs BK
IF Brommapojkarna|IF Brommapojkarna
IFK Hässleholm|IFK Hässleholm
INF Vichy|INF Vichy
Independiente del Valle|C.S.D. Independiente del Valle
Instituto|Instituto Atlético Central Córdoba
Intercity|CF Intercity
Invincible Eleven|Invincible Eleven
Istres|FC Istres
JS Saint-Pierroise|JS Saint-Pierroise
Juventude|Esporte Clube Juventude
KAA Gent|K.A.A. Gent
KB|Kjøbenhavns Boldklub
KFC Uerdingen 05|KFC Uerdingen 05
KS Częstochowa|KS Częstochowa
KSK Beveren|K.S.K. Beveren
Kabuscorp|Kabuscorp S.C.P.
Kashiwa Reysol|Kashiwa Reysol
Kasımpaşa|Kasımpaşa S.K.
Kawasaki Frontale|Kawasaki Frontale
Kayserispor|Kayserispor
Kerala Blasters|Kerala Blasters FC
Kitchee|Kitchee SC
Lanceros Boyacá|Lanceros Boyacá
Leeds United|Leeds United F.C.
Legon Cities|Legon Cities FC
León|Club León
Liberty Professionals|Liberty Professionals F.C.
Lodigiani|AS Lodigiani
Lokomotiva|NK Lokomotiva
Lokomotive Moskau|FC Lokomotiv Moscow
Lumezzane|FC Lumezzane
MSV Duisburg|MSV Duisburg
Marsala|S.C. Marsala 1912
Marsonia|NK Marsonia
Martigues|FC Martigues
Melbourne City|Melbourne City FC
Melbourne Victory|Melbourne Victory FC
Memphis 901|Memphis 901 FC
Metalurh Donetsk|FC Metalurh Donetsk
Miami FC|Fort Lauderdale Strikers (2006–2016)
Miami United|Miami United FC
Middlesbrough|Middlesbrough F.C.
Mighty Barrolle|Mighty Barrolle
Millonarios|Millonarios F.C.
Milton Keynes Dons|Milton Keynes Dons F.C.
Modena FC|Modena FC 2018
Mogi Mirim|Mogi Mirim Esporte Clube
Mumbai City|Mumbai City FC
NAC Breda|NAC Breda
NEC Nijmegen|NEC Nijmegen
NK Zagreb|NK Zagreb
New England Revolution|New England Revolution
Newcastle Jets|Newcastle Jets FC
Newport County|Newport County A.F.C.
North Jersey Imperials|North Jersey Imperials
NorthEast United|NorthEast United
Northampton Town|Northampton Town F.C.
Nottingham Forest|Nottingham Forest F.C.
Notts County|Notts County F.C.
Nîmes Olympique|Nîmes Olympique
OFK Beograd|OFK Beograd
OGC Nizza|OGC Nice
Olhanense|S.C. Olhanense
Olimpija Ljubljana|NK Olimpija Ljubljana
Olympiakos Piräus|Olympiacos F.C.
Osijek|NK Osijek
Oxford United|Oxford United F.C.
PAOK Thessaloniki|PAOK FC
PEC Zwolle|PEC Zwolle
Pafos|Pafos FC
Palmeiras|SE Palmeiras
Panathinaikos Athen|Panathinaikos F.C.
Paris FC|Paris FC
Partizan Belgrad|FK Partizan
Paços de Ferreira|F.C. Paços de Ferreira
Penafiel|F.C. Penafiel
Persib Bandung|Persib Bandung
Perth Glory|Perth Glory FC
Perugia|Perugia Calcio
Peterborough United|Peterborough United F.C.
Piacenza|Piacenza Calcio
Platense|Club Atlético Platense
Pumas UNAM|Pumas UNAM
Pune City|FC Pune City
Qingdao Huanghai|Qingdao Huanghai F.C.
Queens Park Rangers|Queens Park Rangers F.C.
Quimper|Quimper Kerfeunteun F.C.
RC Lens|RC Lens
RKC Waalwijk|RKC Waalwijk
RNK Split|RNK Split
RS Futebol|Pedrabranca Futebol Clube
Racing Club|Racing Club de Avellaneda
Racing Straßburg|RC Strasbourg Alsace
Radnički Kragujevac|FK Radnički Kragujevac
Ravenna|Ravenna FC
Rayo Vallecano|Rayo Vallecano
Reading|Reading F.C.
Real Betis|Real Betis
Real Saragossa|Real Zaragoza
Real Valladolid|Real Valladolid
Rentistas|C.A. Rentistas
Ribeirão|G.D. Ribeirão
Rio Ave|Rio Ave F.C.
Rio Branco-SP|Rio Branco Esporte Clube
River Plate|Club Atlético River Plate
Roeselare|K.S.V. Roeselare
Rot-Weiß Oberhausen|Rot-Weiß Oberhausen
Roter Stern Belgrad|Red Star Belgrade
Rotherham United|Rotherham United F.C.
Royal Antwerpen|Royal Antwerp F.C.
Royton Town|Royton Town
Rubin Kazan|FC Rubin Kazan
Rustavi|FC Rustavi
Råå IF|Råå IF
SC Amiens|Amiens SC
SC Bastia|SC Bastia
SC Braga|S.C. Braga
SC Freiburg|SC Freiburg
SC Heerenveen|SC Heerenveen
SC Internacional|SC Internacional
SC Paderborn 07|SC Paderborn 07
SCO Angers|Angers SCO
SCR Altach|SC Rheindorf Altach
SD Eibar|SD Eibar
SK Rapid Wien|SK Rapid Wien
SK Sturm Graz|SK Sturm Graz
SM Caen|Stade Malherbe Caen
SV Darmstadt 98|SV Darmstadt 98
SV Meppen|SV Meppen
SV Tiefenbach|SV Tiefenbach
SV Wacker Obercastrop|SV Wacker Obercastrop
Sabail|Sabail FK
Salgueiros|S.C. Salgueiros
San Diego Sockers|San Diego Sockers (2009)
San Jose Earthquakes|San Jose Earthquakes
Sanfrecce Hiroshima|Sanfrecce Hiroshima
Santa Ana|DAV Santa Ana
Santa Cruz|Santa Cruz Futebol Clube
Schachtar Donezk|FC Shakhtar Donetsk
Scunthorpe United|Scunthorpe United F.C.
Seattle Sounders FC|Seattle Sounders FC
Semassi|AC Semassi FC
Servette|Servette FC
Sha Tin|Sha Tin SA
Shabab Al-Ahli Dubai|Shabab Al Ahli Club
Shandong Taishan|Shandong Taishan F.C.
Shanghai Port|Shanghai SIPG F.C.
Sharjah|Sharjah FC
Sheffield United|Sheffield United F.C.
Sheffield Wednesday|Sheffield Wednesday F.C.
Shimizu S-Pulse|Shimizu S-Pulse
Shrewsbury Town|Shrewsbury Town F.C.
Siena|AC Siena
Sivasspor|Sivasspor
Slovan Liberec|FC Slovan Liberec
Sorrento|Sorrento Calcio
Spartak Moskau|FC Spartak Moscow
Spartak Subotica|FK Spartak Subotica
Sporting Charleroi|R. Charleroi S.C.
Sporting Gijón|Sporting de Gijón
Sportul Studențesc|FC Sportul Studențesc București
Srem|FK Srem
St. Louis Strikers|St. Louis Strikers
Stade Laval|Stade Lavallois
Stade Reims|Stade de Reims
Stalybridge Celtic|Stalybridge Celtic F.C.
Standard Lüttich|Standard Liège
Steaua Bukarest|FCSB
Stocksbridge Park Steels|Stocksbridge Park Steels F.C.
Strømsgodset IF|Strømsgodset Toppfotball
São Caetano|Associação Desportiva São Caetano
TSG Hoffenheim|TSG 1899 Hoffenheim
TSV Havelse|TSV Havelse
Talleres|Talleres de Remedios de Escalada
Teleoptik|FK Teleoptik
Tianjin Quanjian|Tianjin Quanjian F.C.
Tianjin Tianhai|Tianjin Tianhai F.C.
Tigres UANL|Tigres UANL
Tokyo Verdy|Tokyo Verdy
Tonnerre Yaoundé|Tonnerre Yaoundé
Toronto FC|Toronto FC
Tours|Tours FC
Trabzonspor|Trabzonspor
Treviso|Treviso FBC
TuS Bövinghausen|TuS Bövinghausen
UD Almería|UD Almería
US Cremonese|US Cremonese
US Lecce|US Lecce
US Palermo|Palermo FC
Union Saint-Gilloise|Royale Union Saint-Gilloise
União São João|União São João Esporte Clube
União de Leiria|U.D. Leiria
VV St. Truiden|Sint-Truidense V.V.
Valenciennes|Valenciennes FC
Vasco da Gama|CR Vasco da Gama
Vejle Boldklub|Vejle Boldklub
Vicenza|Vicenza Calcio
Vigantice|Vigantice
Viktoria Pilsen|FC Viktoria Plzeň
Viterbese|AS Viterbese Calcio
Vitesse Arnheim|SBV Vitesse
Vitória|Esporte Clube Vitória
Vitória Guimarães|Vitória S.C.
Vojvodina Novi Sad|FK Vojvodina
Vélez Sársfield|Club Atlético Vélez Sársfield
Wadi Degla|Wadi Degla SC
Watford|Watford F.C.
Western Sydney Wanderers|Western Sydney Wanderers FC
Weston-super-Mare|Weston-super-Mare A.F.C.
Wigan Athletic|Wigan Athletic F.C.
Wisła Krakau|Wisła Kraków
Wolverhampton Wanderers|Wolverhampton Wanderers F.C.
Worksop Town|Worksop Town F.C.
Wydad Casablanca|Wydad AC
Yokohama F. Marinos|Yokohama F. Marinos
Young Survivors|Young Survivors
Ypiranga|Ypiranga Futebol Clube
ZSKA Moskau|PFC CSKA Moscow
ZSKA Sofia|PFC CSKA Sofia
Zagłębie Lubin|Zagłębie Lubin
Zenit St. Petersburg|FC Zenit Saint Petersburg
`.trim().split('\n').map((l) => l.split('|'))));
