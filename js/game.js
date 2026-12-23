/* ==========================================================================
   IL GIRO DEL MONDO DI ROBERT: logica di gioco e interfaccia.
   Dati in data/, bilanciamento in data/config.js, frasi in data/testi.js.
   ========================================================================== */
(function () {
  'use strict';

  var C = window.CONFIG, T = window.TESTI, DATA = window.GAME_DATA, WORLD = window.WORLD;
  var COUNTRIES = DATA.countries;
  var BY_ID = {}; COUNTRIES.forEach(function (c) { BY_ID[c.id] = c; });
  var $ = function (id) { return document.getElementById(id); };
  var NUM_COLORS = ['#e8433f', '#ffc43d', '#58d3f7'];
  var AID_NAMES = { fifty: '50/50', radar: 'Radar', vento: 'Vento in coda' };

  /* ------------------------------ utilità ------------------------------ */
  function rnd(n) { return Math.floor(Math.random() * n); }
  function pick(a) { return Array.isArray(a) ? a[rnd(a.length)] : a; }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function fmt(s, v) { return String(s).replace(/\{(\w+)\}/g, function (m, k) { return v && v[k] !== undefined ? v[k] : m; }); }
  function num(n) { return Math.round(n).toLocaleString('it-IT'); }
  function sleep(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }
  function vib(p) { try { if (navigator.vibrate) navigator.vibrate(p); } catch (e) { /* non supportata */ } }
  function hueOf(z) { return (z * 37 + 20) % 360; }

  var store = {
    get: function (k, d) { try { var v = localStorage.getItem('robert.' + k); return v ? JSON.parse(v) : d; } catch (e) { return d; } },
    set: function (k, v) { try { localStorage.setItem('robert.' + k, JSON.stringify(v)); } catch (e) { /* storage non disponibile */ } }
  };

  /* ------------------------------ schermate ------------------------------ */
  var current = 'load', switching = false, switchP = Promise.resolve();
  function showScreen(name) {
    Array.prototype.forEach.call(document.querySelectorAll('.screen'), function (s) { s.classList.remove('active'); });
    $('s-' + name).classList.add('active'); current = name;
  }
  // Cambio schermata con sipario a iride, come in un videogioco.
  // Se un cambio è già in corso, il nuovo si mette in coda (così un tocco veloce non va perso).
  function goto(name, onShown) {
    if (switching) return switchP.then(function () { return goto(name, onShown); });
    switching = true;
    var w = $('wipe');
    switchP = new Promise(function (resolve) {
      w.className = 'cover';
      setTimeout(function () {
        showScreen(name);
        if (onShown) onShown();
        w.className = 'reveal';
        setTimeout(function () { w.className = ''; switching = false; resolve(); }, 390);
      }, 330);
    });
    return switchP;
  }

  /* ------------------------------ passaporto ------------------------------ */
  var passport = store.get('passport', { stamps: {}, balls: {} });
  function savePassport() { store.set('passport', passport); }

  var ballUid = 0;
  function ballSVG(sym, z) {
    var u = 'bl' + (++ballUid), h = hueOf(z), fs = sym.length > 1 ? 34 : 42;
    return '<svg viewBox="0 0 100 116" aria-hidden="true"><defs><radialGradient id="' + u + '" cx=".35" cy=".3" r=".85">' +
      '<stop offset="0" stop-color="hsl(' + h + ' 95% 80%)"/><stop offset=".55" stop-color="hsl(' + h + ' 80% 52%)"/><stop offset="1" stop-color="hsl(' + h + ' 75% 30%)"/></radialGradient></defs>' +
      '<path d="M50 14 V3" stroke="#101a3a" stroke-width="4" stroke-linecap="round"/>' +
      '<rect x="38" y="12" width="24" height="15" rx="4" fill="#ffc43d" stroke="#101a3a" stroke-width="4"/>' +
      '<circle cx="50" cy="70" r="44" fill="url(#' + u + ')" stroke="#101a3a" stroke-width="5"/>' +
      '<path d="M18 68 Q50 54 82 68" fill="none" stroke="#fff" stroke-width="3" opacity=".35"/>' +
      '<ellipse cx="34" cy="48" rx="10" ry="6" fill="#fff" opacity=".55" transform="rotate(-35 34 48)"/>' +
      '<text x="50" y="58" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="14" fill="#fff" stroke="#101a3a" stroke-width="3" paint-order="stroke">' + z + '</text>' +
      '<text x="50" y="90" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="' + fs + '" fill="#fff" stroke="#101a3a" stroke-width="6" paint-order="stroke" stroke-linejoin="round">' + sym + '</text></svg>';
  }

  // Albero di Natale: 29 posti, uno per paese. Ogni pallina vinta con la chimica va appesa all'albero.
  // file di posti [y, quanti, passo]: calcolate perché ogni pallina resti dentro la sua falda dell'albero (29 posti)
  var TREE_ROWS = [[66, 1, 0], [100, 2, 34], [132, 3, 34], [166, 3, 38], [200, 4, 36], [244, 4, 32], [278, 5, 36], [312, 7, 32]];
  function treeSlots() {
    var slots = [];
    TREE_ROWS.forEach(function (r) {
      for (var k = 0; k < r[1]; k++) slots.push({ x: 150 + (k - (r[1] - 1) / 2) * r[2], y: r[0] });
    });
    return slots;
  }
  function renderTree() {
    var slots = treeSlots(), out = '<svg class="tree-svg" viewBox="0 0 300 380" aria-label="Albero di Natale">' +
      '<rect x="128" y="340" width="44" height="30" rx="4" fill="#7a4f27" stroke="#101a3a" stroke-width="4"/>' +
      '<polygon points="150,158 10,350 290,350" fill="#2fa36b" stroke="#101a3a" stroke-width="5" stroke-linejoin="round"/>' +
      '<polygon points="150,88 48,236 252,236" fill="#38b878" stroke="#101a3a" stroke-width="5" stroke-linejoin="round"/>' +
      '<polygon points="150,26 86,142 214,142" fill="#43c585" stroke="#101a3a" stroke-width="5" stroke-linejoin="round"/>' +
      '<polygon points="150,2 156,16 171,17 160,27 163,42 150,34 137,42 140,27 129,17 144,16" fill="#ffc43d" stroke="#101a3a" stroke-width="3.5" stroke-linejoin="round"/>';
    COUNTRIES.forEach(function (c, i) {
      var p = slots[i]; if (!p) return;
      if (passport.balls[c.id]) {
        out += '<g class="tball" data-id="' + c.id + '" style="--i:' + i + '"><svg x="' + (p.x - 16).toFixed(1) + '" y="' + (p.y - 14).toFixed(1) + '" width="32" height="37" ' + ballSVG(c.elemento.s, c.elemento.z).slice(5);
        out += '</g>';
      } else out += '<circle class="slot" cx="' + p.x.toFixed(1) + '" cy="' + (p.y + 6).toFixed(1) + '" r="11"/>';
    });
    out += '</svg><div class="tree-cap" id="treeCap">Tocca una pallina</div>';
    $('ppTree').innerHTML = out;
  }

  function renderWorldTab() {
    var stats = store.get('rush', {}), grid = $('ppWorld'), found = 0; grid.innerHTML = '';
    WORLD.forEach(function (w) {
      var s = stats[w.id], ok = s && s.ok > 0; if (ok) found++;
      var d = document.createElement('div'); d.className = 'pw' + (ok ? '' : ' lock');
      d.innerHTML = (ok ? '<img class="fl" loading="lazy" src="assets/flags/' + w.id + '.svg" alt="">' : '<div class="fl">?</div>') +
        '<div class="st">' + (ok ? '★'.repeat(Math.min(3, s.ok)) : '') + '</div><div>' + (ok ? w.nome : '???') + '</div>';
      grid.appendChild(d);
    });
    return found;
  }

  var ppTab = 'tree';
  function setPpTab(tab) {
    ppTab = tab;
    $('ppWrap').setAttribute('data-tab', tab);
    Array.prototype.forEach.call(document.querySelectorAll('#ppTabs .tab'), function (b) { b.classList.toggle('on', b.getAttribute('data-tab') === tab); });
    $('ppWrap').scrollTop = 0;
    var n = ppCounts;
    $('ppSum').textContent = tab === 'tree' ? '🎄 Palline ' + n.balls + '/' + COUNTRIES.length
      : tab === 'stamps' ? '🛂 Timbri ' + n.stamps + '/' + COUNTRIES.length
      : '🌍 Paesi trovati ' + n.found + '/' + WORLD.length + ' (' + Math.round(n.found / WORLD.length * 100) + '%)';
  }
  var ppCounts = { balls: 0, stamps: 0, found: 0 };

  function renderPassport() {
    var stamps = 0, balls = 0;
    var grid = $('ppGrid'); grid.innerHTML = '';
    COUNTRIES.forEach(function (c, i) {
      var st = passport.stamps[c.id], ball = passport.balls[c.id];
      if (st) stamps++; if (ball) balls++;
      var d = document.createElement('div'); d.className = 'pp-slot';
      var stamp = st
        ? '<div class="pp-stamp" style="--r:' + (((i * 53) % 21) - 10) + 'deg"><img src="' + c.flagFile + '" alt=""><span class="cnt">×' + st.n + '</span></div>'
        : '<div class="pp-stamp locked"><span>?</span></div>';
      var b = ball ? '<div class="pp-ball">' + ballSVG(c.elemento.s, c.elemento.z) + '</div>' : '<div class="pp-ball empty">' + ballSVG('?', 0) + '</div>';
      d.innerHTML = stamp + '<div class="pp-name">' + (st ? c.nome : '???') + '</div>' + b;
      grid.appendChild(d);
    });
    renderTree();
    ppCounts = { balls: balls, stamps: stamps, found: renderWorldTab() };
    setPpTab(ppTab);
  }

  /* ------------------------------ armadio di Robert ------------------------------ */
  var clSlot = 'hat', clRobert = null, clReturn = 'menu';
  function renderCloset() {
    if (!clRobert) clRobert = Robert.create($('closetRobert'));
    var look = Robert.outfit(), newOnes = store.get('newLooks', []), grid = $('clGrid'); grid.innerHTML = '';
    Array.prototype.forEach.call(document.querySelectorAll('#clTabs .tab'), function (b) { b.classList.toggle('on', b.getAttribute('data-slot') === clSlot); });
    Robert.items[clSlot].forEach(function (it) {
      var open = isUnlocked(it), b = document.createElement('button');
      b.className = 'cl-item' + (look[clSlot] === it.id ? ' sel' : '') + (open ? '' : ' lock') + (newOnes.indexOf(clSlot + ':' + it.id) >= 0 ? ' new' : '');
      var prev = document.createElement('div'); prev.className = 'robert-wrap';
      var o = Object.assign({}, look); o[clSlot] = it.id; Robert.create(prev, { outfit: o });
      var txt = document.createElement('div'); txt.innerHTML = '<b>' + it.nome + '</b>' + (open ? '' : '<small>' + reqText(it) + '</small>');
      b.appendChild(prev); b.appendChild(txt);
      b.addEventListener('click', function () {
        if (!open) { Sfx.bad(); vib(30); return; }
        var o2 = {}; o2[clSlot] = it.id; Robert.setOutfit(o2); Sfx.good(); clRobert.react('jump'); buildHero(); renderCloset();
      });
      grid.appendChild(b);
    });
    var all = unlockedIds().length, tot = 0; Object.keys(Robert.items).forEach(function (k) { tot += Robert.items[k].length; });
    $('clSum').textContent = '🎁 Look sbloccati ' + all + '/' + tot;
  }
  function openCloset(from) {
    clReturn = from; renderCloset();
    goto('closet', function () { clRobert.setMood('happy'); setTimeout(function () { clRobert.setMood('normal'); }, 900); });
    store.set('newLooks', []);
  }

  /* ------------------------------ Robert ------------------------------ */
  var charCount = 0;
  function blip() { if ((++charCount) % 3 === 0) Sfx.type(); }
  var robert, resRobert, menuRobert;

  // Scena del menu: Robert nella cabina dell'aereo
  function buildHero() {
    var svg = '<svg viewBox="0 -20 300 210" data-mood="normal" id="heroSvg" aria-hidden="true">' +
      '<ellipse cx="150" cy="182" rx="110" ry="6" fill="#000" opacity=".18"/>' +
      '<path d="M26 112 L6 62 L40 62 L70 104 Z" fill="#e8433f" stroke="#101a3a" stroke-width="5" stroke-linejoin="round"/>' +
      '<g transform="translate(58 -16) scale(.8)">' + Robert.markup() + '</g>' +
      '<path d="M18 128 C18 98 70 92 150 92 C228 92 282 106 282 130 C282 156 230 168 150 168 C70 168 18 158 18 128 Z" fill="#fff" stroke="#101a3a" stroke-width="5"/>' +
      '<path d="M22 134 C60 144 240 144 278 134" fill="none" stroke="#e8433f" stroke-width="12"/>' +
      '<path d="M22 134 C60 144 240 144 278 134" fill="none" stroke="#101a3a" stroke-width="2" opacity=".4" transform="translate(0 7)"/>' +
      '<path d="M96 96 C100 88 118 86 130 90" fill="none" stroke="#101a3a" stroke-width="5" stroke-linecap="round"/>' +
      '<path d="M110 128 L84 178 L140 178 L174 126 Z" fill="#d12f3a" stroke="#101a3a" stroke-width="5" stroke-linejoin="round"/>' +
      '<circle cx="214" cy="126" r="7" fill="#9fe3ff" stroke="#101a3a" stroke-width="3.5"/><circle cx="240" cy="128" r="7" fill="#9fe3ff" stroke="#101a3a" stroke-width="3.5"/>' +
      '<circle cx="284" cy="130" r="9" fill="#e8433f" stroke="#101a3a" stroke-width="4"/>' +
      '<rect class="prop" x="287" y="96" width="9" height="68" rx="4" fill="#4a4f6b" stroke="#101a3a" stroke-width="3"/></svg>';
    $('heroPlane').innerHTML = svg;
  }

  /* ------------------------------ caricamento ------------------------------ */
  function boot() {
    $('svgDefs').innerHTML = Robert.defs;
    Fx.init($('fx'));
    buildHero();
    snow($('snowMenu'), 22); snow($('snowRes'), 18);
    robert = Robert.create($('robert'), { onChar: blip });
    resRobert = Robert.create($('resRobert'), { onChar: blip });
    menuRobert = Robert.create(document.createElement('div'), { onChar: blip, talkTarget: $('heroPlane') });
    $('menuRecord').textContent = num(store.get('record', 0)); $('menuRush').textContent = store.get('rushRecord', 0);
    bindUI();

    var urls = COUNTRIES.map(function (c) { return c.flagFile; });
    var done = 0, total = urls.length + 1, t0 = Date.now();
    function step() { done++; $('loadFill').style.width = Math.round(done / total * 100) + '%'; }
    var msgs = ['Scaldo i motori…', 'Appendo le palline…', 'Spolvero la mappa…', 'Robert allaccia il cappellino…'];
    var mi = setInterval(function () { $('loadTxt').textContent = msgs[rnd(msgs.length)]; }, 700);
    var jobs = urls.map(function (u) { return new Promise(function (res) { var im = new Image(); im.onload = im.onerror = function () { step(); res(); }; im.src = u; }); });
    jobs.push((document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve()).then(step));
    Promise.all(jobs).then(function () { return sleep(Math.max(0, 1300 - (Date.now() - t0))); }).then(function () {
      clearInterval(mi); $('loadTxt').textContent = 'Pronti!';
      return sleep(250);
    }).then(function () { goToMenu(); setTimeout(function () { if (window.Rush) Rush.preload().catch(function () { /* offline: la corsa riproverà */ }); }, 2500); });
  }

  function snow(box, n) {
    for (var i = 0; i < n; i++) {
      var f = document.createElement('span'); f.className = 'flake'; f.textContent = Math.random() < .5 ? '❄' : '•';
      f.style.left = rnd(100) + '%'; f.style.fontSize = (8 + rnd(14)) + 'px';
      f.style.animationDuration = (7 + rnd(8)) + 's'; f.style.animationDelay = '-' + rnd(14) + 's'; f.style.setProperty('--dx', (rnd(80) - 40) + 'px');
      box.appendChild(f);
    }
  }

  /* ------------------------------ menu ------------------------------ */
  function goToMenu() {
    run++; Fx.clear();
    goto('menu', function () {
      $('menuRecord').textContent = num(store.get('record', 0)); $('menuRush').textContent = store.get('rushRecord', 0);
      buildHero();
      $('menuText').textContent = '';
      menuRobert.say($('menuText'), T.menu, 22);
    });
  }

  /* ------------------------------ stato di partita ------------------------------ */
  var S = null, run = 0, mapReady = false;

  function newGame() {
    S = {
      stage: 0, giro: 1, hearts: C.cuori, fuel: C.carburanteIniziale, score: 0, streak: 0, shownScore: 0, qTime: C.tempoDomanda,
      aids: { fifty: 0, radar: 0, vento: 0 }, visited: [], balls: [], stops: 0, lastId: null, newGiro: false, rush: null,
      lookAtStart: unlockedIds(),
      pos: { lat: -90, lon: 0, nome: 'Polo Sud' }, options: [], dest: null, q: null, over: false, paused: false, timer: null
    };
  }

  function mult(streak) {
    var m = C.moltiplicatore;
    return Math.min(m.max, 1 + m.incremento * Math.floor(streak / m.ogniGiuste));
  }

  /* ------------------------------ HUD ------------------------------ */
  var HEART = '<svg viewBox="0 0 26 24" class="heart"><path d="M13 22 C-6 9 4 -3 13 5.5 C22 -3 32 9 13 22Z" fill="#ff4d5a" stroke="#101a3a" stroke-width="2.6" stroke-linejoin="round"/><ellipse cx="8" cy="8" rx="3" ry="2" fill="#fff" opacity=".6"/></svg>';
  function renderHearts(hitIndex) {
    var h = $('hearts'); h.innerHTML = '';
    for (var i = 0; i < C.cuori; i++) {
      var d = document.createElement('span'); d.innerHTML = HEART;
      var svg = d.firstChild; if (i >= S.hearts) svg.classList.add('lost'); if (i === hitIndex) svg.classList.add('hit');
      h.appendChild(svg);
    }
  }
  function renderFuel() {
    $('fuelFill').style.width = Math.max(0, S.fuel / C.carburanteMax * 100) + '%';
    $('fuelNum').textContent = Math.round(S.fuel);
    $('fuelBox').classList.toggle('low', S.fuel < 25);
  }
  function renderCombo(bump) {
    var m = mult(S.streak), el = $('combo');
    el.textContent = 'x' + String(m).replace('.', ',') + (S.streak >= 2 ? ' 🔥' : '');
    el.classList.toggle('hot', m > 1);
    if (bump) { el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); }
  }
  function renderScore() {
    var from = S.shownScore, to = S.score, t0 = performance.now(), el = $('score');
    if (from === to) { el.textContent = num(to); return; }
    (function f(t) {
      var p = Math.min(1, (t - t0) / 600);
      S.shownScore = Math.round(from + (to - from) * p); el.textContent = num(S.shownScore);
      if (p < 1) requestAnimationFrame(f);
    })(t0);
  }
  function renderAids() {
    var q = S.q, active = q && q.active && !S.paused;
    Array.prototype.forEach.call(document.querySelectorAll('.aid'), function (b) {
      var k = b.getAttribute('data-aid'), n = S.aids[k];
      b.querySelector('em').textContent = n;
      var ok = active && n > 0;
      if (k === 'fifty') ok = ok && !q.fifty;
      if (k === 'vento') ok = ok && S.fuel < C.carburanteMax;
      b.disabled = !ok;
    });
  }
  function renderHud() {
    renderHearts(); renderFuel(); renderCombo(); renderAids();
    $('score').textContent = num(S.shownScore);
    $('stageNo').textContent = stageNoText();
  }
  function stageNoText() { return 'Meta ' + (S.stage + 1) + (S.giro > 1 ? ' · giro ' + S.giro : ''); }
  function popGain(text) {
    var g = $('gain'); g.textContent = text; g.classList.remove('show'); void g.offsetWidth; g.classList.add('show');
  }
  var tagTimer = null;
  function flashTag(text, ms) {
    var t = $('stageTag'); t.textContent = text;
    clearTimeout(tagTimer);
    tagTimer = setTimeout(function () { t.textContent = stageLabel(); }, ms || 2600);
  }
  function stageLabel() { return '📍 ' + S.pos.nome; }

  function setPane(id) {
    ['paneDest', 'paneQ', 'paneNext'].forEach(function (p) { $(p).classList.toggle('on', p === id); });
    if (mapReady) requestAnimationFrame(function () { WorldMap.refresh(); });   // l'altezza della mappa cambia con il pannello
  }

  /* ------------------------------ avvio partita ------------------------------ */
  function startGame() {
    run++; newGame(); Fx.clear();
    goto('game', function () {
      if (!mapReady) { WorldMap.init($('map')); mapReady = true; }
      WorldMap.setVisited([]); WorldMap.clearMarks(); WorldMap.clearRoute();
      WorldMap.viewTo({ cx: 500, cy: 260, w: 1000 }, 0);
      WorldMap.parkPlane(0, -90);
      $('pauseOv').classList.remove('on');
      renderHud(); $('stageTag').textContent = stageLabel();
      showChoice();
    });
  }

  /* ------------------------------ scelta della destinazione ------------------------------ */
  function legInfo(c) {
    var km = WorldMap.distKm(S.pos, c);
    return { c: c, km: km, cost: Math.max(C.consumoMinimo, Math.round(km / C.kmPerCarburante)), bonus: Math.round(km / C.km.perPunto) };
  }

  // Mete disponibili in questo giro, dalla più vicina alla più lontana. Quando ne restano meno di 3 comincia un nuovo giro.
  function buildPool() {
    var seen = S.visited.map(function (v) { return v.id; });
    var pool = COUNTRIES.filter(function (c) { return seen.indexOf(c.id) < 0 && c.id !== S.lastId; });
    if (pool.length < 3) {
      S.giro++; S.visited = []; S.newGiro = true; WorldMap.setVisited([]);
      pool = COUNTRIES.filter(function (c) { return c.id !== S.lastId; });
    }
    return pool.map(legInfo).sort(function (a, b) { return a.km - b.km; });
  }

  function chooseOptions(pool) {
    if (pool[0].cost > S.fuel) return null;                     // nemmeno la più vicina è raggiungibile
    var n = pool.length, t = Math.floor(n / 3);
    var groups = [pool.slice(0, t), pool.slice(t, 2 * t), pool.slice(2 * t)];
    var opts = groups.map(function (g) { return g[rnd(g.length)]; });
    if (!opts.some(function (o) { return o.cost <= S.fuel; })) opts[0] = pool[0];
    return opts;
  }

  // Serbatoio troppo vuoto per qualsiasi meta: atterraggio d'emergenza, costa un cuore.
  async function emergency(pool) {
    var my = run;
    S.hearts--; S.fuel = Math.max(C.carburanteEmergenza, pool[0].cost);
    renderHearts(S.hearts); renderFuel(); Sfx.bad(); vib([80, 40, 80]);
    robert.setMood('sad'); robert.react('shake');
    setPane(null);
    await robert.say($('bubbleText'), T.emergenza);
    await sleep(900); if (my !== run) return;
    if (S.hearts <= 0) loseHearts(); else showChoice();
  }

  async function showChoice() {
    var my = run;
    S.q = null; S.dest = null; S.phase = null; renderAids();
    $('stageNo').textContent = stageNoText();
    $('stageTag').textContent = stageLabel();
    var pool = buildPool(), opts = chooseOptions(pool);
    if (!opts) { return emergency(pool); }
    S.options = opts;
    WorldMap.clearRoute();
    WorldMap.parkPlane(S.pos.lon, S.pos.lat);

    // schede
    var list = $('destList'); list.innerHTML = '';
    opts.forEach(function (o, i) {
      var ok = o.cost <= S.fuel, b = document.createElement('button');
      b.className = 'dcard' + (ok ? '' : ' off'); b.setAttribute('data-id', o.c.id); b.style.setProperty('--nc', NUM_COLORS[i]);
      b.innerHTML = '<span class="num">' + (i + 1) + '</span><img class="flag" src="' + o.c.flagFile + '" alt="">' +
        '<span><div class="nm">' + o.c.nome + '</div><div class="st"><span>✈️ ' + num(o.km) + ' km</span><span class="' + (ok ? '' : 'nofuel') + '">⛽ −' + o.cost + (ok ? '' : ' (non basta)') + '</span><span>⭐ +' + o.bonus + '</span></div></span>';
      b.addEventListener('pointerdown', function (e) { e.preventDefault(); selectDest(o.c.id); });
      list.appendChild(b);
    });
    var go = $('btnGo'); go.disabled = true; go.textContent = 'Scegli una meta';
    setPane('paneDest');

    WorldMap.setDestinations(opts.map(function (o) { return { id: o.c.id, lat: o.c.lat, lon: o.c.lon, ok: o.cost <= S.fuel }; }), selectDest);
    var pts = WorldMap.destPoints(opts.map(function (o) { return o.c; })).concat([WorldMap.project(S.pos.lon, S.pos.lat)]);
    WorldMap.viewTo(WorldMap.fitPoints(pts, 0.25, 420), 700);

    robert.setMood('normal');
    var line = S.stage === 0 ? T.primaTappa : T.tappaSuccessiva;
    if (S.newGiro) { line = T.nuovoGiro + ' ' + T.tappaSuccessiva; S.newGiro = false; }
    await robert.say($('bubbleText'), line);
  }

  function selectDest(id, silent) {
    if (!S || S.phase === 'flying') return;
    var o = S.options.filter(function (x) { return x.c.id === id; })[0];
    if (!o) return;
    if (o.cost > S.fuel) { Sfx.bad(); vib(40); return; }
    S.dest = o;
    if (!silent) Sfx.select();
    Array.prototype.forEach.call(document.querySelectorAll('.dcard'), function (b) { b.classList.toggle('sel', b.getAttribute('data-id') === id); });
    WorldMap.select(id);
    WorldMap.showRoute(S.pos, o.c);
    var go = $('btnGo'); go.disabled = false; go.textContent = 'DECOLLA! ✈️';
  }

  /* ------------------------------ volo ------------------------------ */
  async function takeoff() {
    if (!S.dest || S.phase === 'flying') return;
    var my = run, o = S.dest; S.phase = 'flying';
    $('btnGo').disabled = true;
    S.fuel = Math.max(0, S.fuel - o.cost); renderFuel();
    S.qTime = Math.max(C.tempoMinimo, C.tempoDomanda - S.stage);   // il timer cala a ogni meta
    Sfx.takeoff(); vib(25);
    var pts = [WorldMap.project(S.pos.lon, S.pos.lat), WorldMap.project(o.c.lon, o.c.lat)];
    WorldMap.clearMarks();
    WorldMap.viewTo(WorldMap.fitPoints(pts, 0.35, 300), 800);
    var flight = WorldMap.fly(0, 0.55, 1700);
    if (Math.random() < C.eventiVolo.probabilita) flightEvent();
    askGeo();
    await flight;
  }

  // Evento casuale durante il volo: turbolenza (perdi carburante) o aurora boreale (ne guadagni).
  async function flightEvent() {
    var my = run; await sleep(650); if (my !== run || !S.q) return;
    var stage = $('stage');
    if (rnd(2) === 0) {
      var lost = Math.min(S.fuel, C.eventiVolo.turbolenza);
      S.fuel -= lost; renderFuel(); Sfx.turbulence(); vib([80, 40, 80, 40, 80]);
      stage.classList.remove('turb'); void stage.offsetWidth; stage.classList.add('turb');
      flashTag('🌩 ' + fmt(T.turbolenza, { carburante: lost }), 3000); popGain('−' + lost + ' ⛽');
    } else {
      var gain = Math.min(C.carburanteMax - S.fuel, C.eventiVolo.aurora);
      S.fuel += gain; renderFuel(); Sfx.aurora();
      stage.classList.remove('aurora'); void stage.offsetWidth; stage.classList.add('aurora');
      flashTag('🌌 ' + fmt(T.aurora, { carburante: C.eventiVolo.aurora }), 3000); popGain('+' + gain + ' ⛽');
    }
    renderAids();
  }

  /* ------------------------------ domande ------------------------------ */
  var seen = store.get('seen', {});
  function pickQuestion(list, key) {
    var used = seen[key] || [], free = [];
    list.forEach(function (q, i) { if (used.indexOf(i) < 0) free.push(i); });
    if (!free.length) { used = []; list.forEach(function (q, i) { free.push(i); }); }
    var i = free[rnd(free.length)]; used.push(i); seen[key] = used; store.set('seen', seen);
    return list[i];
  }

  async function ask(q, intro, kind) {
    var my = run, c = S.dest.c;
    S.q = { q: q, kind: kind, active: false, fifty: false, items: shuffle([{ t: q.a, ok: true }].concat(q.w.map(function (t) { return { t: t, ok: false }; }))) };
    setPane(null); renderAids();
    robert.setMood('normal');
    var text = fmt(intro, { paese: c.nome, bandiera: c.flag, domanda: q.q });
    await robert.say($('bubbleText'), text);
    if (my !== run) return;
    // risposte
    var box = $('answers'); box.className = 'answers'; box.innerHTML = '';
    S.q.items.forEach(function (it, i) {
      var b = document.createElement('button'); b.className = 'ans'; b.style.setProperty('--i', i); b.textContent = it.t;
      b.addEventListener('pointerdown', function (e) { e.preventDefault(); answer(i); });
      box.appendChild(b);
    });
    setPane('paneQ');
    S.q.active = true; renderAids();
    startTimer();
  }

  function askGeo() {
    var c = S.dest.c, q = pickQuestion(c.geo, c.id + ':g');
    return ask(q, T.geoDomanda, 'geo');
  }
  function askChem() {
    var c = S.dest.c, q = pickQuestion(c.chim, c.id + ':c');
    return ask(q, T.chimDomanda, 'chim');
  }

  /* ------------------------------ timer ------------------------------ */
  function startTimer() {
    stopTimer();
    var total = S.qTime, tm = S.timer = { left: total, last: performance.now(), raf: 0, lastSec: total };
    var fill = $('timerFill'), numEl = $('timerNum'), box = fill.parentNode;
    box.classList.remove('hurry'); fill.style.transform = 'scaleX(1)'; numEl.textContent = total;
    (function f(now) {
      if (S.timer !== tm) return;
      var dt = Math.min(0.1, (now - tm.last) / 1000); tm.last = now;
      if (!S.paused) tm.left -= dt;
      var left = Math.max(0, tm.left);
      fill.style.transform = 'scaleX(' + (left / total).toFixed(4) + ')';
      var sec = Math.ceil(left);
      if (sec !== tm.lastSec) { tm.lastSec = sec; numEl.textContent = sec; if (sec <= 5 && sec > 0) Sfx.tick(); }
      box.classList.toggle('hurry', left <= 5);
      if (tm.left <= 0) { S.timer = null; answer(-1); return; }
      tm.raf = requestAnimationFrame(f);
    })(tm.last);
  }
  function stopTimer() { if (S && S.timer) { cancelAnimationFrame(S.timer.raf); S.timer = null; } }

  /* ------------------------------ risposta ------------------------------ */
  function bonusTempo() { return Math.round(Math.max(0, S.timer ? S.timer.left : 0) * C.bonusTempoPerSecondo); }

  function answer(idx) {
    var q = S && S.q; if (!q || !q.active || S.paused) return;
    q.active = false;
    var left = S.timer ? Math.max(0, S.timer.left) : 0, timedOut = idx < 0;
    var tb = Math.round(left * C.bonusTempoPerSecondo);
    stopTimer(); renderAids();
    var btns = $('answers').children, ok = !timedOut && q.items[idx].ok;
    $('answers').classList.add('done');
    Array.prototype.forEach.call(btns, function (b, i) {
      b.disabled = true;
      if (q.items[i].ok) b.classList.add('right'); else if (i === idx) b.classList.add('wrong');
    });
    if (timedOut) Sfx.timeout();
    if (q.kind === 'geo') resolveGeo(ok, timedOut, tb); else resolveChem(ok, timedOut, tb);
  }

  function addScore(pts) { S.score += pts; renderScore(); popGain('+' + num(pts)); }

  function maybeGrantAid() {
    if (S.streak > 0 && S.streak % C.aiutoOgniGiuste === 0) {
      var k = pick(['fifty', 'radar', 'vento']);
      S.aids[k]++; Sfx.aid(); renderAids();
      var b = document.querySelector('.aid[data-aid="' + k + '"]'); b.classList.remove('fresh'); void b.offsetWidth; b.classList.add('fresh');
      flashTag('🎁 ' + fmt(T.comboAiuto, { aiuto: AID_NAMES[k] }), 3200);
    }
  }

  // 5 risposte giuste di fila restituiscono un cuore (se ne manca qualcuno)
  function maybeHeal() {
    if (S.streak > 0 && S.streak % C.cuoreOgniGiuste === 0 && S.hearts < C.cuori) {
      S.hearts++; renderHearts(); Sfx.aid(); vib([20, 20, 20]);
      var h = $('hearts').children[S.hearts - 1]; if (h) { h.classList.add('gain'); }
      flashTag('❤ ' + T.cuoreRecuperato, 3200);
    }
  }

  async function resolveGeo(ok, timedOut, tb) {
    var my = run, q = S.q;
    var prefix = timedOut ? T.tempoScaduto + ' ' : '';
    if (ok) {
      var m = mult(S.streak), pts = Math.round((C.puntiGeo + S.dest.bonus + tb) * m);
      S.streak++; addScore(pts); renderCombo(true); Sfx.good(); vib(30);
      robert.setMood('happy'); robert.react('jump');
      maybeGrantAid(); maybeHeal();
      await robert.say($('bubbleText'), T.giusta);
      await sleep(900); if (my !== run) return;
      land();
    } else {
      S.streak = 0; S.hearts--; renderCombo(); renderHearts(S.hearts); Sfx.bad(); vib([60, 40, 60]);
      robert.setMood('sad'); robert.react('shake');
      var text = prefix + pick(T.geoSbagliata) + ' ' + fmt(T.geoSbagliataRisposta, { risposta: q.q.a });
      await robert.say($('bubbleText'), text); if (my !== run) return;
      await showNote(q.q.nota, 'Avanti');
      if (my !== run) return;
      if (S.hearts <= 0) loseHearts(); else land();
    }
  }

  async function resolveChem(ok, timedOut, tb) {
    var my = run, q = S.q, c = S.dest.c;
    var prefix = timedOut ? T.tempoScaduto + ' ' : '';
    if (ok) {
      var m = mult(S.streak), pts = Math.round((C.puntiChimica + tb) * m);
      S.streak++; addScore(pts); renderCombo(true);
      S.fuel = Math.min(C.carburanteMax, S.fuel + C.pienoChimica); renderFuel();
      Sfx.good(); setTimeout(Sfx.fuel, 350); vib([30, 30, 30]);
      robert.setMood('happy'); robert.react('jump');
      maybeGrantAid(); maybeHeal();
      if (q.q.fx === 'sr') { Fx.start({ red: true }); setTimeout(Fx.stop, 2600); }   // stronzio = fuochi rossi
      await robert.say($('bubbleText'), T.giusta + ' ' + fmt(T.chimGiusta, { carburante: C.pienoChimica, punti: num(pts) }));
      if (my !== run) return;
      if (S.balls.indexOf(c.id) < 0) S.balls.push(c.id);
      var fresh = !passport.balls[c.id]; passport.balls[c.id] = true; savePassport();
      WorldMap.setVisited(visitedForMap());
      await sleep(350);
      await showBall(c, fresh); if (my !== run) return;
      await showNote(q.q.nota, 'Avanti');
    } else {
      S.streak = 0; renderCombo(); Sfx.bad(); vib([60, 40, 60]);
      robert.setMood('sad'); robert.react('shake');
      await robert.say($('bubbleText'), prefix + fmt(T.chimSbagliata, { risposta: q.q.a }));
      if (my !== run) return;
      await showNote(q.q.nota, 'Avanti');
    }
    if (my !== run) return;
    afterStop();
  }

  function showNote(nota, label) {
    return new Promise(function (resolve) {
      $('noteBox').innerHTML = nota ? '💡 ' + nota : '';
      $('btnNext').textContent = label || 'Avanti';
      setPane('paneNext');
      S.onNext = function () { S.onNext = null; resolve(); };
    });
  }

  function showBall(c, fresh) {
    return new Promise(function (resolve) {
      var ov = $('ballOv'), e = c.elemento;
      ov.innerHTML = '<div class="ball-big">' + ballSVG(e.s, e.z) + '</div><h3>Pallina di ' + e.nome + '!</h3>' +
        '<p>' + (fresh ? 'Nuova nel tuo passaporto ✨' : 'Ce l\'avevi già, ma è sempre bellissima') + '</p><small>Tocca per continuare</small>';
      ov.classList.add('on'); Sfx.ball(); vib([20, 30, 60]);
      setTimeout(function () {
        function close() { ov.removeEventListener('pointerdown', close); ov.classList.remove('on'); resolve(); }
        ov.addEventListener('pointerdown', close);
      }, 700);
    });
  }

  function visitedForMap() {
    return S.visited.map(function (v) {
      var c = BY_ID[v.id];
      return { id: c.id, lat: c.lat, lon: c.lon, ball: S.balls.indexOf(c.id) >= 0, hue: hueOf(c.elemento.z) };
    });
  }

  /* ------------------------------ atterraggio ------------------------------ */
  async function land() {
    var my = run, o = S.dest, c = o.c;
    setPane(null); S.q = null; renderAids();
    $('bubbleText').textContent = '';
    await WorldMap.fly(0.55, 1, 1300); if (my !== run) return;
    Sfx.land(); vib(40);
    S.pos = { lat: c.lat, lon: c.lon, nome: c.nome }; S.lastId = c.id;
    S.visited.push({ id: c.id }); S.stops++;
    var st = passport.stamps[c.id] || { n: 0 }; st.n++; passport.stamps[c.id] = st; savePassport();
    WorldMap.setVisited(visitedForMap());
    WorldMap.clearRoute(); WorldMap.parkPlane(c.lon, c.lat);
    $('stageTag').textContent = stageLabel();
    await sleep(350); if (my !== run) return;
    askChem();
  }

  // Radar usato durante la domanda di geografia: si salta e si atterra
  async function radarGeo() {
    var my = run;
    stopTimer(); S.q.active = false;
    Sfx.whistle();
    Array.prototype.forEach.call($('answers').children, function (b) { b.disabled = true; });
    await robert.say($('bubbleText'), T.radarGeo);
    await sleep(500); if (my !== run) return;
    land();
  }
  async function radarChem() {
    var my = run;
    stopTimer(); S.q.active = false; Sfx.whistle();
    Array.prototype.forEach.call($('answers').children, function (b) { b.disabled = true; });
    await robert.say($('bubbleText'), T.radarChim);
    await sleep(600); if (my !== run) return;
    afterStop();
  }

  function useAid(k) {
    var q = S.q; if (!q || !q.active || S.aids[k] <= 0) return;
    if (k === 'fifty') {
      if (q.fifty) return;
      q.fifty = true; S.aids.fifty--; Sfx.aid();
      var wrong = []; q.items.forEach(function (it, i) { if (!it.ok) wrong.push(i); });
      shuffle(wrong).slice(0, 2).forEach(function (i) { var b = $('answers').children[i]; b.classList.add('gone'); b.disabled = true; });
      flashTag('½  ' + T.aiutoCinquanta, 2400);
    } else if (k === 'vento') {
      if (S.fuel >= C.carburanteMax) return;
      S.aids.vento--; Sfx.fuel();
      S.fuel = Math.min(C.carburanteMax, S.fuel + C.ventoInCoda); renderFuel();
      flashTag('💨 ' + fmt(T.aiutoVento, { carburante: C.ventoInCoda }), 2600);
    } else if (k === 'radar') {
      S.aids.radar--; renderAids();
      if (q.kind === 'geo') radarGeo(); else radarChem();
      return;
    }
    renderAids();
  }

  /* ------------------------------ dopo una meta ------------------------------ */
  async function afterStop() {
    if (S.over) return;
    S.stage++; S.phase = null;
    renderHud();
    showChoice();
  }

  /* ------------------------------ cuori finiti: corsa al tempo ------------------------------ */
  async function loseHearts() {
    if (S.over) return;
    var my = run; stopTimer(); setPane(null); Sfx.lose();
    robert.setMood('sad');
    await sleep(500); if (my !== run) return;
    var res = null;
    try { res = await Rush.start(); } catch (e) { res = null; }   // se la mappa non si carica, si passa direttamente al risultato
    if (my !== run) return;
    S.rush = res || { found: 0, wrong: 0, score: 0 };
    S.score += S.rush.score;
    finishRun(!res);
  }

  /* ------------------------------ look sbloccabili ------------------------------ */
  function rankIndex(score) { var r = 0; C.gradi.forEach(function (g, i) { if (score >= g.min) r = i; }); return r; }
  function isUnlocked(item) {
    var r = item.req; if (!r) return true;
    var st = store.get('stats', { rank: 0, rush: 0 }), balls = Object.keys(passport.balls).length;
    return (r.rank === undefined || st.rank >= r.rank) && (r.balls === undefined || balls >= r.balls) && (r.rush === undefined || st.rush >= r.rush);
  }
  function reqText(item) {
    var r = item.req; if (!r) return '';
    if (r.rank !== undefined) return 'Raggiungi il grado ' + C.gradi[r.rank].nome;
    if (r.balls !== undefined) return 'Raccogli ' + r.balls + ' palline';
    return 'Trova ' + r.rush + ' paesi in una corsa';
  }
  function unlockedIds() {
    var out = [];
    Object.keys(Robert.items).forEach(function (slot) { Robert.items[slot].forEach(function (it) { if (isUnlocked(it)) out.push(slot + ':' + it.id); }); });
    return out;
  }
  function itemName(key) { var p = key.split(':'); return Robert.items[p[0]].filter(function (i) { return i.id === p[1]; })[0].nome; }

  /* ------------------------------ risultato ------------------------------ */
  function rankOf(score) { return C.gradi[rankIndex(score)]; }

  function finishRun(noRush) {
    if (S.over) return; S.over = true; stopTimer();
    var my = run, record = store.get('record', 0), isNew = S.score > record;
    var rushRec = store.get('rushRecord', 0), rushNew = S.rush.found > rushRec;
    if (isNew) store.set('record', S.score);
    if (rushNew) store.set('rushRecord', S.rush.found);
    var st = store.get('stats', { rank: 0, rush: 0 });
    st.rank = Math.max(st.rank, rankIndex(S.score)); st.rush = Math.max(st.rush, S.rush.found); store.set('stats', st);
    var newLooks = unlockedIds().filter(function (k) { return S.lookAtStart.indexOf(k) < 0; });
    if (newLooks.length) store.set('newLooks', (store.get('newLooks', []).concat(newLooks)));
    var rank = rankOf(S.score), good = rankIndex(S.score) >= 1;
    var line = good ? T.vittoria : T.sconfitta;
    var shown = S.stops, rushFound = S.rush.found;
    goto('result', function () {
      Fx.clear();
      $('resBanner').textContent = 'Giro finito!';
      $('resRank').textContent = rank.nome;
      $('resScore').textContent = num(S.score);
      $('resRecord').textContent = num(Math.max(record, S.score));
      $('resStops').textContent = shown;
      $('resHearts').textContent = '🌍 ' + rushFound;
      $('resNew').classList.toggle('on', isNew && S.score > 0);
      $('resRush').textContent = noRush ? '' : '🌍 Corsa al tempo: ' + rushFound + (rushFound === 1 ? ' paese' : ' paesi') + ', +' + num(S.rush.score) + ' punti' + (rushNew && rushFound > 0 ? ' · nuovo record!' : '');
      $('resUnlock').textContent = newLooks.length ? '🎁 ' + fmt(T.nuovoLook, { nome: newLooks.map(itemName).join(', ') }) : '';
      var bx = $('resBalls'); bx.innerHTML = '';
      S.balls.slice(0, 12).forEach(function (id, i) {
        var c = BY_ID[id], d = document.createElement('div'); d.className = 'pp-ball'; d.style.setProperty('--i', i);
        d.innerHTML = ballSVG(c.elemento.s, c.elemento.z); bx.appendChild(d);
      });
      resRobert.setMood(good ? 'happy' : 'sad');
      $('resText').textContent = '';
      resRobert.say($('resText'), line, 16);
      if (isNew && S.score > 0) { Sfx.fanfare(); Fx.start({ red: false }); setTimeout(Fx.stop, 5200); }
    });
  }

  /* ------------------------------ pausa ------------------------------ */
  function pause(on) {
    if (!S || current !== 'game' || S.over) return;
    S.paused = on; $('pauseOv').classList.toggle('on', on);
    if (S.timer) S.timer.last = performance.now();
    renderAids();
  }

  /* ------------------------------ collegamenti UI ------------------------------ */
  var ppReturn = 'menu';
  function openPassport(from) { ppReturn = from; renderPassport(); goto('passport'); $('s-passport').querySelector('.pp-grid-wrap').scrollTop = 0; }

  function bindUI() {
    document.addEventListener('pointerdown', function (e) {
      Sfx.unlock();
      var b = e.target.closest && e.target.closest('button');
      if (b && !b.disabled && !b.classList.contains('ans') && !b.classList.contains('dcard')) { Sfx.tap(); vib(8); }
    }, true);
    document.addEventListener('gesturestart', function (e) { e.preventDefault(); });
    document.addEventListener('dblclick', function (e) { e.preventDefault(); });
    document.addEventListener('contextmenu', function (e) { e.preventDefault(); });
    document.addEventListener('touchmove', function (e) {
      if (!(e.target.closest && e.target.closest('.pp-grid-wrap, .note, .closet-grid'))) e.preventDefault();
    }, { passive: false });
    document.addEventListener('visibilitychange', function () { if (document.hidden && S && S.q && S.q.active) pause(true); });

    $('btnPlay').addEventListener('click', startGame);
    $('btnPassport').addEventListener('click', function () { openPassport('menu'); });
    $('btnPpBack').addEventListener('click', function () { if (ppReturn === 'result') goto('result'); else goToMenu(); });
    $('btnGo').addEventListener('click', takeoff);
    $('btnNext').addEventListener('click', function () { if (S && S.onNext) S.onNext(); });
    $('btnPause').addEventListener('click', function () { pause(true); });
    $('btnResume').addEventListener('click', function () { pause(false); });
    $('btnQuit').addEventListener('click', function () { $('pauseOv').classList.remove('on'); S.paused = false; goToMenu(); });
    Array.prototype.forEach.call(document.querySelectorAll('.aid'), function (b) {
      b.addEventListener('pointerdown', function (e) { e.preventDefault(); if (!b.disabled) useAid(b.getAttribute('data-aid')); });
    });
    $('btnAgain').addEventListener('click', startGame);
    $('btnResPassport').addEventListener('click', function () { openPassport('result'); });
    $('btnResMenu').addEventListener('click', goToMenu);
    $('btnCloset').addEventListener('click', function () { openCloset('menu'); });
    $('btnResCloset').addEventListener('click', function () { openCloset('result'); });
    $('btnClBack').addEventListener('click', function () { if (clReturn === 'result') goto('result'); else goToMenu(); });
    Array.prototype.forEach.call(document.querySelectorAll('#clTabs .tab'), function (b) {
      b.addEventListener('click', function () { clSlot = b.getAttribute('data-slot'); renderCloset(); });
    });
    Array.prototype.forEach.call(document.querySelectorAll('#ppTabs .tab'), function (b) {
      b.addEventListener('click', function () { setPpTab(b.getAttribute('data-tab')); });
    });
    $('ppTree').addEventListener('click', function (e) {
      var g = e.target.closest && e.target.closest('.tball'); if (!g) return;
      var c = BY_ID[g.getAttribute('data-id')];
      Array.prototype.forEach.call(document.querySelectorAll('.tball'), function (x) { x.classList.remove('sel'); });
      g.classList.add('sel'); Sfx.ball();
      $('treeCap').textContent = c.elemento.nome + ' (' + c.elemento.s + ') · ' + c.nome;
    });
  }

  /* per i test automatici */
  window.GameUI = { goto: goto, store: store, num: num, fmt: fmt, rnd: rnd, pick: pick, shuffle: shuffle, sleep: sleep, vib: vib };
  window.RobertGame = { state: function () { return S; }, config: C, data: DATA, loseHearts: function () { S.hearts = 0; renderHearts(0); loseHearts(); } };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
