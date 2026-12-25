// Genera data/map.js a partire da Natural Earth (via il pacchetto npm "world-atlas", scala 1:110m).
//
// Uso (serve solo se vuoi rigenerare la mappa, il gioco NON ne ha bisogno per girare):
//   cd tools && npm install world-atlas topojson-client d3-geo
//   node build-map.mjs ../data/map.js
//
// La proiezione è "Natural Earth" (d3.geoNaturalEarth1). Nel gioco (js/map.js) la stessa
// formula è riscritta a mano, usando i valori scale/translate salvati in MAP_DATA.proj.
import { createRequire } from 'node:module';
import { writeFileSync } from 'node:fs';
import { geoPath, geoNaturalEarth1, geoGraticule } from 'd3-geo';
import * as topojson from 'topojson-client';

const require = createRequire(import.meta.url);
const world = require('world-atlas/countries-110m.json');

const W = 1000;
const H = 520;
const sphere = { type: 'Sphere' };
const projection = geoNaturalEarth1().fitExtent([[6, 6], [W - 6, H - 6]], sphere);
const path = geoPath(projection).digits(1);

// nome in Natural Earth -> codice ISO 3166-1 alpha-2 usato in data/countries.js
const NAMES = {
  Italy: 'it', France: 'fr', Germany: 'de', Poland: 'pl', Russia: 'ru', Sweden: 'se',
  Spain: 'es', Norway: 'no', Denmark: 'dk', Finland: 'fi', Japan: 'jp', China: 'cn',
  India: 'in', Australia: 'au', Chile: 'cl', Brazil: 'br', Egypt: 'eg', Mexico: 'mx',
  Canada: 'ca', 'United States of America': 'us', Mozambique: 'mz', 'South Africa': 'za',
  Turkey: 'tr', Morocco: 'ma', 'Dem. Rep. Congo': 'cd', Indonesia: 'id', Argentina: 'ar',
  'United Kingdom': 'gb', Ukraine: 'ua',
  Greece: 'gr', Iceland: 'is', 'South Korea': 'kr', Israel: 'il', Romania: 'ro', Bolivia: 'bo', Peru: 'pe',
  Colombia: 'co', Czechia: 'cz', Kazakhstan: 'kz', Austria: 'at', 'New Zealand': 'nz', Portugal: 'pt',
  Belgium: 'be', Switzerland: 'ch', Jordan: 'jo', Hungary: 'hu', Ghana: 'gh', Cuba: 'cu', Malaysia: 'my', Iran: 'ir'
};

const features = topojson.feature(world, world.objects.countries).features;
const countries = {};
for (const f of features) {
  const code = NAMES[f.properties.name];
  if (code) countries[code] = path(f);
}
const missing = Object.values(NAMES).filter((c) => !countries[c]);
if (missing.length) throw new Error('Paesi mancanti nella mappa: ' + missing.join(', '));

const land = path(topojson.feature(world, world.objects.land));
const borders = path(topojson.mesh(world, world.objects.countries, (a, b) => a !== b));
const graticule = path(geoGraticule().step([30, 30])());
const outline = path(sphere);

const data = {
  width: W,
  height: H,
  proj: { scale: +projection.scale().toFixed(4), translate: projection.translate().map((v) => +v.toFixed(4)) },
  outline, graticule, land, borders, countries
};

const out = process.argv[2] || 'map.js';
writeFileSync(out, '/* Generato da tools/build-map.mjs (Natural Earth 1:110m). Non modificare a mano. */\nwindow.MAP_DATA = ' + JSON.stringify(data) + ';\n');
console.log('Scritto', out, (JSON.stringify(data).length / 1024).toFixed(0) + ' KB');
