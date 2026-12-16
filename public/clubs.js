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
