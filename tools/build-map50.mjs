// Genera data/map50.js (Natural Earth 1:50m) per la Corsa al tempo.
//
// Uso (serve solo se cambi data/world.js):
//   cd tools && npm install world-atlas topojson-client d3-geo
//   node build-map50.mjs ../data/map50.js
//
// Per ogni paese di data/world.js salva: il tracciato SVG, un punto rappresentativo (centro del
// poligono più grande (geo = [lon, lat], pts = stesso punto proiettato)) e la dimensione in unità-mappa, usata dal gioco per rendere toccabili
// anche i paesi minuscoli. Tutto il resto delle terre emerse è disegnato come sfondo non toccabile.
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync } from 'node:fs';
import vm from 'node:vm';
import { geoPath, geoNaturalEarth1, geoCentroid, geoArea } from 'd3-geo';
import * as topojson from 'topojson-client';

const require = createRequire(import.meta.url);
const world = require('world-atlas/countries-50m.json');

const ctx = { window: {} }; vm.createContext(ctx);
vm.runInContext(readFileSync(new URL('../data/world.js', import.meta.url), 'utf8'), ctx);
const LIST = ctx.window.WORLD;

// stessa proiezione e stesso riquadro di build-map.mjs (1000 x 520)
const W = 1000, H = 520, sphere = { type: 'Sphere' };
const projection = geoNaturalEarth1().fitExtent([[6, 6], [W - 6, H - 6]], sphere);
const path = geoPath(projection).digits(1);

const features = topojson.feature(world, world.objects.countries).features;
const byName = new Map(features.map((f) => [f.properties.name, f]));
const used = new Set(), countries = {}, pts = {}, geo = {}, size = {};

for (const c of LIST) {
  const f = byName.get(c.ne);
  if (!f) throw new Error('Non trovato in Natural Earth: ' + c.id + ' (' + c.ne + ')');
  used.add(f);
  countries[c.id] = path(f);
  // poligono più grande (geo = [lon, lat], pts = stesso punto proiettato)
  const polys = f.geometry.type === 'MultiPolygon' ? f.geometry.coordinates.map((p) => ({ type: 'Polygon', coordinates: p })) : [f.geometry];
  const big = polys.sort((a, b) => geoArea(b) - geoArea(a))[0];
  const [lon, lat] = geoCentroid(big);
  const p = projection([lon, lat]);
  pts[c.id] = [+p[0].toFixed(1), +p[1].toFixed(1)];
  geo[c.id] = [+lon.toFixed(2), +lat.toFixed(2)];
  const [[x0, y0], [x1, y1]] = geoPath(projection).bounds(big);
  size[c.id] = +Math.max(x1 - x0, y1 - y0).toFixed(2);
  if (!countries[c.id]) throw new Error('Tracciato vuoto: ' + c.id);
}

const rest = { type: 'FeatureCollection', features: features.filter((f) => !used.has(f)) };
const data = {
  proj: { scale: +projection.scale().toFixed(4), translate: projection.translate().map((v) => +v.toFixed(4)) },
  rest: path(rest),
  borders: path(topojson.mesh(world, world.objects.countries, (a, b) => a !== b)),
  countries, pts, geo, size
};
const out = process.argv[2] || 'map50.js';
const text = '/* Generato da tools/build-map50.mjs (Natural Earth 1:50m). Non modificare a mano. */\nwindow.MAP50 = ' + JSON.stringify(data) + ';\n';
writeFileSync(out, text);
console.log('Scritto', out, (text.length / 1024).toFixed(0) + ' KB,', LIST.length, 'paesi');
