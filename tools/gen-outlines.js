// Erzeugt neue Länderumrisse (npm i world-atlas topojson-client d3-geo in einem Arbeitsordner, dann: node gen-outlines.js > outlines.js; node simplify-outlines.js > out.js).
const topo = require('world-atlas/countries-50m.json');
const { feature } = require('topojson-client');
const d3 = require('d3-geo');
const all = feature(topo, topo.objects.countries).features;
const L = {
 1: [['Canada','Kanada'],['Russia','Russland']],
 2: [['South Korea','Südkorea'],['Indonesia','Indonesien'],['Philippines','Philippinen'],['Israel','Israel']],
 3: [['Iraq','Irak'],['Algeria','Algerien'],['Ethiopia','Äthiopien'],['Ecuador','Ecuador'],['Uruguay','Uruguay'],['Jamaica','Jamaika'],['Slovakia','Slowakei'],['Luxembourg','Luxemburg'],['Cyprus','Zypern'],['Malaysia','Malaysia'],['North Korea','Nordkorea'],['Taiwan','Taiwan'],['Libya','Libyen'],['Tunisia','Tunesien'],['Panama','Panama'],['Estonia','Estland']],
 4: [['Syria','Syrien'],['Jordan','Jordanien'],['Sudan','Sudan'],['Tanzania','Tansania'],['Ghana','Ghana'],['Cameroon','Kamerun'],['Angola','Angola'],['Mozambique','Mosambik'],['Zimbabwe','Simbabwe'],['Dem. Rep. Congo','Demokratische Republik Kongo'],['Guatemala','Guatemala'],['Costa Rica','Costa Rica'],['Dominican Rep.','Dominikanische Republik'],['Haiti','Haiti'],['Latvia','Lettland'],['Lithuania','Litauen'],['Slovenia','Slowenien'],['Bosnia and Herz.','Bosnien und Herzegowina'],['Georgia','Georgien'],['Oman','Oman'],['Yemen','Jemen'],['Bangladesh','Bangladesch'],['Myanmar','Myanmar'],['Papua New Guinea','Papua-Neuguinea'],['United Arab Emirates','Vereinigte Arabische Emirate'],['Qatar','Katar']],
 5: [['Montenegro','Montenegro'],['Armenia','Armenien'],['Azerbaijan','Aserbaidschan'],['Honduras','Honduras'],['Nicaragua','Nicaragua'],['El Salvador','El Salvador'],['Malawi','Malawi'],['Senegal','Senegal'],['Guinea','Guinea'],['Ivory Coast','Elfenbeinküste'],["Côte d'Ivoire",'Elfenbeinküste'],['Mauritania','Mauretanien'],['Eritrea','Eritrea'],['Kyrgyzstan','Kirgisistan'],['Tajikistan','Tadschikistan'],['Turkmenistan','Turkmenistan'],['Zambia','Sambia'],['Gabon','Gabun']],
};
const far = { 'Canada': 30, 'Russia': 60, 'Indonesia': 30, 'Philippines': 15, 'Malaysia': 12, 'Papua New Guinea': 8,  'Japan': 20, 'New Zealand': 9, 'Chile': 40, 'Norway': 10, 'United States of America': 22, 'France': 8, 'Netherlands': 4, 'Spain': 8, 'Portugal': 5, 'Denmark': 6, 'Ecuador': 6 };
const area = (poly) => d3.geoArea({ type: 'Polygon', coordinates: poly });
const out = [];
for (const [lvl, list] of Object.entries(L)) for (const [en, de] of list) {
  const f = all.find((x) => x.properties.name === en);
  if (!f) { console.error('MISSING', en); continue; }
  let geom = f.geometry;
  if (geom.type === 'MultiPolygon') {
    const polys = geom.coordinates.map((p) => ({ p, a: area(p), c: d3.geoCentroid({ type: 'Polygon', coordinates: p }) }));
    polys.sort((a, b) => b.a - a.a);
    const big = polys[0];
    const lim = far[en] ?? 12;
    const keep = polys.filter((x) => x.a >= big.a * 0.004 && d3.geoDistance(x.c, big.c) * 180 / Math.PI <= lim);
    geom = { type: 'MultiPolygon', coordinates: keep.map((x) => x.p) };
  }
  const fe = { type: 'Feature', geometry: geom };
  const cen = d3.geoCentroid(fe); const proj = d3.geoMercator().rotate([-cen[0], 0]).fitExtent([[8, 8], [232, 232]], fe);
  const path = d3.geoPath(proj).digits(1)(fe);
  out.push({ id: 'ol-' + en.toLowerCase().replace(/[^a-z]+/g, '-'), lvl: +lvl, a: de, d: path });
}
console.error(out.length, 'countries', JSON.stringify(out).length, 'bytes');
console.log('// Generiert aus world-atlas (Natural Earth, gemeinfrei) – Länderumrisse fürs Quiz-Duell. Pfad im 240×240-Raster.\nmodule.exports = ' + JSON.stringify(out) + ';');
