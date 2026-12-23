/* ==========================================================================
   CORSA AL TEMPO: nome e bandiera di un paese, da trovare sulla mappa (zoom e spostamento).
   Parte quando finiscono i cuori. Rush.start() restituisce una promessa con { found, wrong, score }.
   Usa i dati di data/world.js e data/map50.js (quest'ultimo viene caricato solo quando serve).
   ========================================================================== */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var C = window.CONFIG, T = window.TESTI, WORLD = window.WORLD, U; // U = window.GameUI (disponibile dopo l'avvio)
  var $ = function (id) { return document.getElementById(id); };
  var BYID = {}; WORLD.forEach(function (w) { BYID[w.id] = w; });
  var MAXW = 1000, MINW = 70, MAPH = 520;

  var svg, gCountries, gOver, view = { cx: 500, cy: 260, w: 1000 }, built = false, tweenId = 0;
  var paths = {}, smalls = [], R = null, rob = null, tapOn = false;

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  /* ------------------------------ caricamento mappa 50m ------------------------------ */
  var loading = null;
  function loadMap() {
    if (window.MAP50) return Promise.resolve();
    if (loading) return loading;
    loading = new Promise(function (resolve, reject) {
      var s = document.createElement('script'); s.src = 'data/map50.js';
      s.onload = resolve; s.onerror = function () { loading = null; reject(new Error('map50')); };
      document.head.appendChild(s);
    });
    return loading;
  }

  /* ------------------------------ costruzione della mappa ------------------------------ */
  function build() {
    if (built) return;
    var M = window.MAP50, D = window.MAP_DATA;
    svg = $('rMap'); svg.innerHTML = '';
    el('rect', { x: -2000, y: -2000, width: 5000, height: 5000, fill: '#0f1b4d' }, svg);
    var gW = el('g', {}, svg);
    el('path', { d: D.outline, class: 'm-ocean' }, gW);
    el('path', { d: D.graticule, class: 'm-grat' }, gW);
    el('path', { d: M.rest, class: 'm-land' }, gW);
    gCountries = el('g', {}, gW);
    WORLD.forEach(function (w) { paths[w.id] = el('path', { d: M.countries[w.id], class: 'm-country rc', 'data-id': w.id }, gCountries); });
    el('path', { d: M.borders, class: 'm-border' }, gW);
    el('path', { d: D.outline, class: 'm-frame' }, gW);
    gOver = el('g', { class: 'r-over' }, svg);
    smalls = WORLD.filter(function (w) { return M.size[w.id] < 7; }).map(function (w) { return w.id; });
    bindGestures();
    window.addEventListener('resize', function () { if (R) apply(); });
    built = true;
  }

  /* ------------------------------ camera ------------------------------ */
  function rect() { return svg.getBoundingClientRect(); }
  function apply() {
    var r = rect(); if (!r.width) return;
    var w = view.w, h = w * r.height / r.width;
    svg.setAttribute('viewBox', (view.cx - w / 2).toFixed(2) + ' ' + (view.cy - h / 2).toFixed(2) + ' ' + w.toFixed(2) + ' ' + h.toFixed(2));
    svg.style.setProperty('--ps', (w / 1000).toFixed(4));
  }
  function clamp() {
    var r = rect(), h = view.w * r.height / r.width;
    view.w = Math.min(MAXW, Math.max(MINW, view.w));
    view.cx = view.w >= MAXW ? 500 : Math.min(Math.max(view.cx, view.w / 2 - 40), 1040 - view.w / 2);
    view.cy = h >= MAPH + 80 ? 260 : Math.min(Math.max(view.cy, h / 2 - 50), MAPH + 50 - h / 2);
  }
  function toMap(px, py) {
    var r = rect(), w = view.w, h = w * r.height / r.width;
    return [view.cx - w / 2 + (px - r.left) / r.width * w, view.cy - h / 2 + (py - r.top) / r.height * h];
  }
  function tween(v, ms) {
    var id = ++tweenId;
    return new Promise(function (resolve) {
      if (!ms) { view = v; clamp(); apply(); return resolve(); }
      var s = { cx: view.cx, cy: view.cy, w: view.w }, t0 = performance.now();
      (function f(t) {
        if (id !== tweenId) return resolve();
        var p = Math.min(1, (t - t0) / ms), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        view = { cx: s.cx + (v.cx - s.cx) * e, cy: s.cy + (v.cy - s.cy) * e, w: s.w + (v.w - s.w) * e };
        clamp(); apply();
        if (p < 1) requestAnimationFrame(f); else resolve();
      })(t0);
    });
  }
  function worldView() {
    var r = rect(), w = 1000, h = w * r.height / r.width;
    return { cx: 500, cy: h > MAPH ? 262 : 262, w: w };
  }
  function zoomBy(f, cx, cy) {
    tweenId++;
    var r = rect(), px = cx === undefined ? r.left + r.width / 2 : cx, py = cy === undefined ? r.top + r.height / 2 : cy;
    var m = toMap(px, py), nw = Math.min(MAXW, Math.max(MINW, view.w * f)), k = nw / view.w;
    view = { w: nw, cx: m[0] - (m[0] - view.cx) * k, cy: m[1] - (m[1] - view.cy) * k };
    clamp(); apply();
  }
  function smoothZoom(f) {
    var nw = Math.min(MAXW, Math.max(MINW, view.w * f));
    tween({ cx: view.cx, cy: view.cy, w: nw }, 220);
  }

  /* ------------------------------ gesti: tocco, trascinamento, pizzico ------------------------------ */
  function bindGestures() {
    var ptrs = {}, n = 0, g = null;
    function pts() { return Object.keys(ptrs).map(function (k) { return ptrs[k]; }); }
    svg.addEventListener('pointerdown', function (e) {
      if (!R || R.over) return;
      try { svg.setPointerCapture(e.pointerId); } catch (x) { /* ok */ }
      ptrs[e.pointerId] = { x: e.clientX, y: e.clientY }; n++;
      tweenId++;
      if (n === 1) g = { x0: e.clientX, y0: e.clientY, moved: false, multi: false };
      else { var p = pts(); g.multi = true; g.moved = true; g.d0 = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y); g.w0 = view.w; }
      hideHint();
    });
    svg.addEventListener('pointermove', function (e) {
      var p0 = ptrs[e.pointerId]; if (!p0 || !g) return;
      if (n === 1) {
        var dx = e.clientX - p0.x, dy = e.clientY - p0.y;
        if (!g.moved && Math.hypot(e.clientX - g.x0, e.clientY - g.y0) > 8) { g.moved = true; svg.classList.add('moving'); }
        if (g.moved) {
          var r = rect(), k = view.w / r.width;
          view.cx -= dx * k; view.cy -= dy * k; clamp(); apply();
        }
        p0.x = e.clientX; p0.y = e.clientY;
      } else if (n >= 2) {
        p0.x = e.clientX; p0.y = e.clientY;
        var p = pts(), d = Math.hypot(p[0].x - p[1].x, p[0].y - p[1].y), mx = (p[0].x + p[1].x) / 2, my = (p[0].y + p[1].y) / 2;
        if (d > 10 && g.d0) {
          var anchor = toMap(mx, my), nw = Math.min(MAXW, Math.max(MINW, g.w0 * g.d0 / d)), k2 = nw / view.w;
          // il punto sotto le dita resta fermo
          view = { w: nw, cx: anchor[0] - (anchor[0] - view.cx) * k2, cy: anchor[1] - (anchor[1] - view.cy) * k2 };
          clamp(); apply();
        }
        svg.classList.add('moving');
      }
    });
    function end(e) {
      if (!ptrs[e.pointerId]) return;
      var wasTap = g && !g.moved && !g.multi && n === 1 && e.type === 'pointerup';
      delete ptrs[e.pointerId]; n--;
      if (n <= 0) { n = 0; svg.classList.remove('moving'); var gg = g; g = null; if (wasTap && gg) onTap(e.clientX, e.clientY); }
    }
    svg.addEventListener('pointerup', end);
    svg.addEventListener('pointercancel', end);
    svg.addEventListener('wheel', function (e) { e.preventDefault(); if (R && !R.over) zoomBy(e.deltaY < 0 ? 0.8 : 1.25, e.clientX, e.clientY); }, { passive: false });
  }

  // Quale paese è stato toccato? I paesi minuscoli si "agganciano" entro ~18 px dal loro centro.
  // Quale paese ha toccato il giocatore? Prima il punto esatto; i paesi minuscoli hanno un'area di aggancio.
  // Sul mare o su un paese piccolo l'aggancio è largo (18 px); sopra un paese grande è stretto (6 px),
  // così un paese grande non viene "rubato" dal minuscolo vicino.
  function pick(cx, cy) {
    var M = window.MAP50, r = rect(), unitsPerPx = view.w / r.width, m = toMap(cx, cy);
    var t = document.elementFromPoint(cx, cy);
    var direct = t && t.classList && t.classList.contains('rc') ? t.getAttribute('data-id') : null;
    var directBig = direct && M.size[direct] / unitsPerPx > 34;
    var radius = directBig ? 6 : 18, best = null, bd = 1e9;
    smalls.forEach(function (id) {
      if (id === direct) return;
      if (M.size[id] / unitsPerPx > 34) return;            // abbastanza grande da toccare direttamente
      var d = Math.hypot(m[0] - M.pts[id][0], m[1] - M.pts[id][1]) / unitsPerPx;
      if (d < radius && d < bd) { bd = d; best = id; }
    });
    if (best && direct && !directBig) {                    // direct è piccolo: vince il più vicino tra i due
      var dd = Math.hypot(m[0] - M.pts[direct][0], m[1] - M.pts[direct][1]) / unitsPerPx;
      if (dd <= bd) best = direct;
    }
    return best || direct;
  }
  function onTap(cx, cy) {
    if (!R || R.over || R.locked) return;
    var id = pick(cx, cy);
    if (!id) return;                                         // mare o terra fuori gioco: nessun effetto
    answer(id);
  }
  // per i test automatici
  function tapAtCountry(id) {
    var M = window.MAP50, r = rect(), w = view.w, h = w * r.height / r.width, p = M.pts[id];
    var cx = r.left + (p[0] - (view.cx - w / 2)) / w * r.width, cy = r.top + (p[1] - (view.cy - h / 2)) / h * r.height;
    return { x: cx, y: cy };
  }

  /* ------------------------------ bersaglio ------------------------------ */
  function pickTarget() {
    var f = R.found, p1 = Math.max(0.12, 1 - f / 12), p3 = Math.min(0.55, Math.max(0, (f - 6) / 22)), r = Math.random(), lv = r < p1 ? 1 : (r < p1 + (1 - p1 - p3) ? 2 : 3);
    var order = [lv, lv === 1 ? 2 : (lv === 2 ? 1 : 2), lv === 3 ? 1 : 3, 1, 2, 3], c;
    for (var i = 0; i < order.length && !c; i++) {
      var pool = WORLD.filter(function (w) { return w.lv === order[i] && !R.used[w.id]; });
      if (pool.length) c = pool[U.rnd(pool.length)];
    }
    if (!c) { R.used = {}; return pickTarget(); }            // li ha trovati tutti: si ricomincia
    R.used[c.id] = true; return c;
  }

  function nextTarget() {
    var c = R.cur = pickTarget();
    $('rFlag').src = 'assets/flags/' + c.id + '.svg';
    $('rName').textContent = c.nome;
    $('rLv').textContent = '★'.repeat(c.lv) + '☆'.repeat(3 - c.lv);
    var card = $('rTarget'); card.classList.remove('pop'); void card.offsetWidth; card.classList.add('pop');
    // precarica le bandiere dei prossimi paesi
    WORLD.filter(function (w) { return !R.used[w.id]; }).slice(0, 0);
    tween(worldView(), 380);
    R.locked = false;
  }

  function mult(streak) { var m = C.moltiplicatore; return Math.min(m.max, 1 + m.incremento * Math.floor(streak / m.ogniGiuste)); }

  function setClass(id, cls, on) { if (paths[id]) paths[id].classList.toggle(cls, on); }
  function clearOver() { while (gOver.firstChild) gOver.removeChild(gOver.firstChild); }

  function renderHud() {
    $('rFound').textContent = R.found;
    $('rScore').textContent = U.num(R.score);
    var m = mult(R.streak), cb = $('rCombo');
    cb.textContent = 'x' + String(m).replace('.', ',') + (R.streak >= 2 ? ' 🔥' : ''); cb.classList.toggle('hot', m > 1);
  }
  function floatTime(txt, good) {
    var t = $('rTchg'); t.textContent = txt; t.className = 'tchg ' + (good ? 'good' : 'bad'); void t.offsetWidth; t.classList.add('show');
  }
  function toast(txt, ms) {
    var t = $('rToast'); t.textContent = txt; t.classList.add('on');
    clearTimeout(toast.id); toast.id = setTimeout(function () { t.classList.remove('on'); }, ms || 1500);
  }
  function hideHint() { var h = $('rHint'); if (h.classList.contains('on')) { h.classList.remove('on'); U.store.set('rushHint', 1); } }

  /* ------------------------------ risposta ------------------------------ */
  function answer(id) {
    R.locked = true;
    var tgt = R.cur, stats = U.store.get('rush', {});
    var s = stats[tgt.id] || { ok: 0, ko: 0 };
    if (id === tgt.id) {
      var pts = Math.round(C.rush.punti * C.rush.livelli[tgt.lv - 1] * mult(R.streak));
      R.streak++; R.found++; R.score += pts; R.left = Math.min(C.rush.tempoMax, R.left + C.rush.bonus);
      s.ok++; stats[tgt.id] = s; U.store.set('rush', stats);
      Sfx.rushGood(R.streak); U.vib(20);
      setClass(id, 'ok', true); rob.setMood('happy'); rob.react('jump');
      floatTime('+' + C.rush.bonus + ' s', true); toast('+' + pts + '  ' + U.pick(T.rushGiusta), 700);
      if (R.streak > 0 && R.streak % 5 === 0) { Sfx.wow(); }
      renderHud();
      setTimeout(function () {
        setClass(id, 'ok', false); setClass(id, 'found', true);
        rob.setMood('normal');
        if (R.over) return; nextTarget();
      }, 480);
    } else {
      R.streak = 0; R.wrong++; R.left = Math.max(0, R.left - C.rush.penalita); R.pause = true;
      s.ko++; stats[tgt.id] = s; U.store.set('rush', stats);
      Sfx.rushBad(); U.vib([50, 40, 50]);
      rob.setMood('sad'); rob.react('shake'); floatTime('−' + C.rush.penalita + ' s', false);
      var M = window.MAP50, a = M.geo[id], b = M.geo[tgt.id];
      var km = Math.round(window.WorldMap.distKm({ lat: a[1], lon: a[0] }, { lat: b[1], lon: b[0] }) / 10) * 10;
      toast(U.fmt(T.rushSbagliata, { paese: BYID[id].nome, km: U.num(km) }), 1700);
      setClass(id, 'ko', true); setClass(tgt.id, 'blink', true);
      clearOver();
      var pa = M.pts[id], pb = M.pts[tgt.id];
      el('line', { x1: pa[0], y1: pa[1], x2: pb[0], y2: pb[1], class: 'r-line' }, gOver);
      var ring = el('circle', { cx: pb[0], cy: pb[1], r: 14 * view.w / 1000, class: 'r-ring' }, gOver);
      // inquadra i due paesi
      var minx = Math.min(pa[0], pb[0]), maxx = Math.max(pa[0], pb[0]), miny = Math.min(pa[1], pb[1]), maxy = Math.max(pa[1], pb[1]);
      var r = rect(), asp = r.width / r.height, w = Math.min(1000, Math.max(220, (maxx - minx) * 1.7, (maxy - miny) * 1.7 * asp));
      tween({ cx: (minx + maxx) / 2, cy: (miny + maxy) / 2, w: w }, 450);
      renderHud();
      setTimeout(function () {
        setClass(id, 'ko', false); setClass(tgt.id, 'blink', false); clearOver(); rob.setMood('normal');
        R.pause = false;
        if (R.left <= 0) { finish(); return; }
        if (!R.over) nextTarget();
      }, 1700);
    }
  }

  /* ------------------------------ tempo ------------------------------ */
  function loop(now) {
    if (!R || R.over) return;
    var dt = Math.min(0.1, (now - R.last) / 1000); R.last = now;
    if (!R.pause && !R.hold && R.started) R.left -= dt;
    var left = Math.max(0, R.left), fill = $('rTimerFill');
    fill.style.transform = 'scaleX(' + Math.min(1, left / C.rush.tempo).toFixed(4) + ')';
    var sec = Math.ceil(left);
    if (sec !== R.lastSec) {
      R.lastSec = sec; $('rTimerNum').textContent = sec;
      if (sec <= 10 && sec > 0 && R.started) Sfx.tick();
    }
    var hurry = left <= 10 && R.started;
    $('rTimer').classList.toggle('hurry', hurry);
    Sfx.setPanic(hurry ? 1 - left / 10 : 0);
    if (R.left <= 0 && !R.pause && R.started) { finish(); return; }
    requestAnimationFrame(loop);
  }

  var resolveRun = null;
  function finish() {
    if (R.over) return; R.over = true;
    Sfx.rushEnd(); Sfx.setMood('calm'); Sfx.setPanic(0);
    $('rTimer').classList.remove('hurry');
    var c = $('rCount'); c.textContent = 'TEMPO!'; c.className = 'rush-count on end';
    var res = { found: R.found, wrong: R.wrong, score: R.score };
    setTimeout(function () { c.className = 'rush-count'; if (resolveRun) resolveRun(res); }, 1700);
  }

  document.addEventListener('visibilitychange', function () { if (R && !R.over) R.hold = document.hidden; });

  /* ------------------------------ avvio ------------------------------ */
  function start() {
    U = window.GameUI;
    return loadMap().then(function () {
      return new Promise(function (resolve) {
        resolveRun = resolve;
        R = { left: C.rush.tempo, found: 0, wrong: 0, score: 0, streak: 0, used: {}, cur: null, locked: true, over: false, pause: false, hold: false, started: false, last: performance.now(), lastSec: -1 };
        U.goto('rush', function () {
          build();
          Object.keys(paths).forEach(function (id) { paths[id].setAttribute('class', 'm-country rc'); });
          clearOver();
          if (!rob) rob = Robert.create($('rRobert'), { onChar: function () {} });
          rob.setMood('normal');
          view = worldView(); clamp(); apply();
          $('rFound').textContent = '0'; $('rScore').textContent = '0'; $('rTimerNum').textContent = C.rush.tempo;
          $('rTimerFill').style.transform = 'scaleX(1)'; $('rCombo').textContent = 'x1'; $('rCombo').classList.remove('hot');
          $('rTarget').classList.remove('pop'); $('rName').textContent = '…'; $('rFlag').removeAttribute('src'); $('rLv').textContent = '';
          Sfx.setMood('tense');
          requestAnimationFrame(loop);
        }).then(function () {
          // 3, 2, 1, via!
          var c = $('rCount'), n = 3;
          $('rToast').textContent = U.fmt(T.cuoriFiniti, {}); $('rToast').classList.add('on');
          Sfx.rushStart();
          (function tick() {
            if (n > 0) { c.textContent = n; c.className = 'rush-count on'; void c.offsetWidth; c.classList.add('beat'); n--; setTimeout(tick, 650); }
            else {
              c.textContent = 'VIA!'; c.className = 'rush-count on go';
              setTimeout(function () { c.className = 'rush-count'; $('rToast').classList.remove('on'); }, 600);
              R.started = true; R.last = performance.now(); nextTarget();
              if (!U.store.get('rushHint', 0)) { $('rHint').textContent = T.rushSuggerimento; $('rHint').classList.add('on'); setTimeout(hideHint, 6000); }
            }
          })();
        });
      });
    });
  }

  function bindButtons() {
    $('rZoomIn').addEventListener('click', function () { if (R && !R.over) { hideHint(); smoothZoom(0.55); } });
    $('rZoomOut').addEventListener('click', function () { if (R && !R.over) { hideHint(); smoothZoom(1.8); } });
    $('rWorld').addEventListener('click', function () { if (R && !R.over) tween(worldView(), 300); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', bindButtons); else bindButtons();

  window.Rush = {
    start: start, preload: loadMap,
    // utilità per i test automatici
    _t: { state: function () { return R; }, tapAt: tapAtCountry, view: function () { return view; }, pick: pick, setView: function (v) { view = v; clamp(); apply(); }, answer: answer }
  };
})();
