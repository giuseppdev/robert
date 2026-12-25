// Controlla i dati del gioco:  node tools/check-data.js
// Verifica: 4 risposte distinte, lunghezze, nota presente, bandiere e mappe coerenti, elemento valido in ogni domanda di chimica,
// almeno 2 domande per ogni elemento disponibile, domande sullo stronzio.
const fs = require('fs'), vm = require('vm'), path = require('path');
const root = path.join(__dirname, '..');
const ctx = { window: {} }; vm.createContext(ctx);
['data/config.js', 'data/testi.js', 'data/elementi.js', 'data/countries.js', 'data/map.js', 'data/world.js', 'data/map50.js'].forEach(f => vm.runInContext(fs.readFileSync(path.join(root, f), 'utf8'), ctx));
const { countries } = ctx.window.GAME_DATA, EL = ctx.window.ELEMENTI, MAP = ctx.window.MAP_DATA, WORLD = ctx.window.WORLD, MAP50 = ctx.window.MAP50;
let problems = 0, nGeo = 0, nChim = 0; const bad = m => { problems++; console.log('PROBLEMA:', m); };
const types = {};
function checkQ(q, where) {
  const all = [q.a, ...q.w];
  if (new Set(all.map(x => x.toLowerCase())).size !== 4) bad(where + ': risposte non distinte -> ' + q.q);
  if (q.q.length > 100) bad(where + ': domanda lunga (' + q.q.length + ') -> ' + q.q);
  all.forEach(a => { if (a.length > 30) bad(where + ': risposta lunga (' + a.length + ') -> ' + a); });
  if (!q.nota) bad(where + ': manca la nota -> ' + q.q);
  if (q.w.some(w => !w)) bad(where + ': risposta vuota');
}
const ids = new Set(), syms = {};
countries.forEach(c => {
  if (ids.has(c.id)) bad('id doppio ' + c.id); ids.add(c.id);
  if (!fs.existsSync(path.join(root, c.flagFile))) bad(c.id + ': manca la bandiera ' + c.flagFile);
  if (!MAP.countries[c.id]) bad(c.id + ': manca nella mappa (data/map.js)');
  if (!(c.lat >= -90 && c.lat <= 90 && c.lon >= -180 && c.lon <= 180)) bad(c.id + ': coordinate');
  if (c.geo.length < 2) bad(c.id + ': meno di 2 domande di geografia');
  if (c.chim.length < 2) bad(c.id + ': meno di 2 domande di chimica');
  c.geo.forEach((q, i) => { nGeo++; types[q.tipo] = (types[q.tipo] || 0) + 1; checkQ(q, c.id + ' geo#' + i); });
  c.chim.forEach((q, i) => {
    nChim++; checkQ(q, c.id + ' chim#' + i);
    if (!EL.bySym[q.el]) bad(c.id + ' chim#' + i + ': elemento sconosciuto "' + q.el + '"');
    else (syms[q.el] = syms[q.el] || []).push(c.id);
  });
});
// stronzio: Regno Unito e Ucraina hanno le domande sullo stronzio come domande di chimica normali
const ua = countries.find(c => c.id === 'ua'), gb = countries.find(c => c.id === 'gb');
if (!ua.chim.some(q => /colore/i.test(q.q) && q.a === 'Rosso')) bad('ua: manca la domanda sul colore della fiamma (rosso)');
if (!ua.chim.some(q => /gruppo/i.test(q.q) && /alcalino-terrosi/.test(q.a))) bad('ua: manca la domanda sul gruppo dello stronzio-90');
if (gb.chim.filter(q => q.el === 'Sr').length < 2) bad('gb: servono 2 domande sullo stronzio');
// tavola periodica: ogni elemento disponibile ha almeno 2 domande
Object.keys(syms).forEach(k => { if (syms[k].length < 2) bad('elemento ' + k + ': ha una sola domanda'); });
// ogni paese dell'avventura ha almeno 2 domande di chimica che danno elementi diversi dalle domande di geografia (nessun vincolo), e una presenza equilibrata
// corsa al tempo
const wids = new Set(); let lv = [0, 0, 0, 0];
WORLD.forEach(w => {
  if (wids.has(w.id)) bad('world: id doppio ' + w.id); wids.add(w.id); lv[w.lv]++;
  if (!fs.existsSync(path.join(root, 'assets/flags/' + w.id + '.svg'))) bad('world: manca la bandiera ' + w.id);
  if (!MAP50.countries[w.id] || !MAP50.pts[w.id]) bad('world: manca nella mappa 50m ' + w.id);
  if (!w.nome || w.nome.length > 24) bad('world: nome da controllare ' + w.id);
});
countries.forEach(c => { if (!wids.has(c.id)) bad('l\'avventura ha ' + c.id + ' ma non è in world.js'); else { const w = WORLD.find(x => x.id === c.id); if (w.nome !== c.nome) console.log('nota: nome diverso', c.id, w.nome, '/', c.nome); } });
if (WORLD.length < 80) bad('servono almeno 80 paesi nella corsa');
console.log('Corsa al tempo:', WORLD.length, 'paesi (livello 1/2/3 =', lv[1] + '/' + lv[2] + '/' + lv[3] + ')');
console.log('Paesi:', countries.length, '| domande geografia:', nGeo, '| chimica:', nChim);
console.log('Tipi di geografia:', JSON.stringify(types));
console.log('Elementi disponibili:', Object.keys(syms).length, '/ 118 | domande per elemento: min', Math.min(...Object.values(syms).map(v => v.length)), 'max', Math.max(...Object.values(syms).map(v => v.length)));
console.log('Elementi non ancora disponibili (grigi):', EL.list.length - Object.keys(syms).length);
console.log(problems ? problems + ' problemi' : 'Tutto ok');
process.exit(problems ? 1 : 0);
