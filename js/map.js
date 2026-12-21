/* ==========================================================================
   MAPPA DEL MONDO (SVG). Usa data/map.js (Natural Earth 1:110m, già proiettato).
   - proiezione Natural Earth riscritta qui, con gli stessi parametri usati per generare i path
   - destinazioni evidenziate e toccabili, paesi visitati in oro
   - aereo che vola lungo un arco; la "camera" (viewBox) zooma sulla tratta
   ========================================================================== */
(function () {
  'use strict';
  var NS = 'http://www.w3.org/2000/svg';
  var D, svg, gWorld, gRoute, gMarks, gPlane, plane, view = { cx: 500, cy: 260, w: 1000 }, tween = null;
  var marks = [], visitedMarks = [], routeEl = null, onPick = null, curRoute = null, hoverAnim = null;
  var COLORS = ['#e8433f', '#ffc43d', '#58d3f7'];

  function el(name, attrs, parent) {
    var e = document.createElementNS(NS, name);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }

  // Natural Earth (stessa formula di d3.geoNaturalEarth1)
  function project(lon, lat) {
    var l = lon * Math.PI / 180, p = lat * Math.PI / 180, p2 = p * p, p4 = p2 * p2;
    var x = l * (0.8707 - 0.131979 * p2 + p4 * (-0.013791 + p4 * (0.003971 * p2 - 0.001529 * p4)));
    var y = p * (1.007226 + p2 * (0.015085 + p4 * (-0.044475 + 0.028874 * p2 - 0.005916 * p4)));
    return [D.proj.translate[0] + D.proj.scale * x, D.proj.translate[1] - D.proj.scale * y];
  }

  // distanza sulla sfera (km)
  function distKm(a, b) {
    var R = 6371, r = Math.PI / 180;
    var dLat = (b.lat - a.lat) * r, dLon = (b.lon - a.lon) * r;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }

  function init(svgEl) {
    D = window.MAP_DATA; svg = svgEl;
    svg.innerHTML = '';
    el('rect', { x: -1500, y: -1500, width: 4000, height: 4000, fill: '#0f1b4d' }, svg);
    gWorld = el('g', { id: 'world' }, svg);
    el('path', { d: D.outline, class: 'm-ocean' }, gWorld);
    el('path', { d: D.graticule, class: 'm-grat' }, gWorld);
    el('path', { d: D.land, class: 'm-land' }, gWorld);
    var gC = el('g', { id: 'mc' }, gWorld);
    for (var id in D.countries) el('path', { d: D.countries[id], id: 'c-' + id, class: 'm-country' }, gC);
    el('path', { d: D.borders, class: 'm-border' }, gWorld);
    el('path', { d: D.outline, class: 'm-frame' }, gWorld);
    gRoute = el('g', {}, svg);
    gMarks = el('g', {}, svg);
    gPlane = el('g', { class: 'm-planeg' }, svg);
    buildPlane();
    applyView();
    window.addEventListener('resize', applyView);
  }

  function buildPlane() {
    plane = el('g', { class: 'm-plane' }, gPlane);
    var inner = el('g', { class: 'm-plane-in' }, plane);
    // piccolo aereo a elica visto di lato, lungo ~34 unità, punta verso +x
    el('ellipse', { cx: 0, cy: 14, rx: 14, ry: 3, fill: '#000', opacity: 0.18, class: 'm-pshadow' }, inner);
    el('path', { d: 'M-17 -2 L-24 -11 L-19 -11 L-9 -3 Z', fill: '#e8433f', stroke: '#101a3a', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, inner); // coda
    el('path', { d: 'M-6 1 L-14 11 L-6 11 L6 1 Z', fill: '#d12f3a', stroke: '#101a3a', 'stroke-width': 1.6, 'stroke-linejoin': 'round' }, inner); // ala
    el('ellipse', { cx: 0, cy: -1, rx: 19, ry: 7.5, fill: '#fff', stroke: '#101a3a', 'stroke-width': 1.8 }, inner); // fusoliera
    el('path', { d: 'M-17 -1 L17 -1', stroke: '#e8433f', 'stroke-width': 2.6 }, inner);
    el('circle', { cx: 4, cy: -4.6, r: 4, fill: '#9fe3ff', stroke: '#101a3a', 'stroke-width': 1.4 }, inner); // cabina
    el('circle', { cx: 4, cy: -5.4, r: 2.4, fill: '#2b3a67' }, inner);      // Robert (testa)
    el('path', { d: 'M2 -8.2 Q4 -12 8 -8.8 L8.4 -7.6 Z', fill: '#e8433f', stroke: '#101a3a', 'stroke-width': 1 }, inner); // cappellino
    el('rect', { x: 18, y: -5, width: 3, height: 8, rx: 1, fill: '#555', class: 'm-prop' }, inner);
    plane.style.display = 'none';
  }

  /* ----------------------------- camera ----------------------------- */
  function aspect() { var w = svg.clientWidth || 390, h = svg.clientHeight || 260; return w / h; }

  function applyView() {
    if (!svg) return;
    var a = aspect(), w = view.w, h = w / a;
    svg.setAttribute('viewBox', (view.cx - w / 2).toFixed(1) + ' ' + (view.cy - h / 2).toFixed(1) + ' ' + w.toFixed(1) + ' ' + h.toFixed(1));
    var k = w / 1000;
    svg.style.setProperty('--k', k.toFixed(4));
    marks.concat(visitedMarks).forEach(function (m) { m.g.setAttribute('transform', 'translate(' + m.x.toFixed(1) + ' ' + m.y.toFixed(1) + ') scale(' + k.toFixed(3) + ')'); });
    if (plane.__pos) placeAt(plane.__pos.x, plane.__pos.y, plane.__pos.ang);
  }

  // Calcola la vista che contiene un insieme di punti
  function fitPoints(pts, pad, minW) {
    var minx = 1e9, miny = 1e9, maxx = -1e9, maxy = -1e9;
    pts.forEach(function (p) { minx = Math.min(minx, p[0]); maxx = Math.max(maxx, p[0]); miny = Math.min(miny, p[1]); maxy = Math.max(maxy, p[1]); });
    var a = aspect(), bw = (maxx - minx) * (1 + pad * 2), bh = (maxy - miny) * (1 + pad * 2);
    var w = Math.max(bw, bh * a, minW || 300);
    if (w > 1000) w = 1000;
    var h = w / a, cx = (minx + maxx) / 2, cy = (miny + maxy) / 2;
    if (w >= 1000) cx = 500; else cx = Math.min(Math.max(cx, w / 2 - 40), 1000 - w / 2 + 40);
    if (h >= 520) cy = 260; else cy = Math.min(Math.max(cy, h / 2 - 10), 520 - h / 2 + 10);
    return { cx: cx, cy: cy, w: w };
  }

  function viewTo(v, ms) {
    return new Promise(function (resolve) {
      if (tween) cancelAnimationFrame(tween);
      if (!ms) { view = v; applyView(); resolve(); return; }
      var s = { cx: view.cx, cy: view.cy, w: view.w }, t0 = performance.now();
      (function step(t) {
        var p = Math.min(1, (t - t0) / ms), e = p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
        view = { cx: s.cx + (v.cx - s.cx) * e, cy: s.cy + (v.cy - s.cy) * e, w: s.w + (v.w - s.w) * e };
        applyView();
        if (p < 1) tween = requestAnimationFrame(step); else { tween = null; resolve(); }
      })(t0);
    });
  }

  function viewWorld(ms) { return viewTo({ cx: 500, cy: 260, w: 1000 }, ms); }

  /* ----------------------------- aereo e rotte ----------------------------- */
  function placeAt(x, y, ang) {
    plane.__pos = { x: x, y: y, ang: ang };
    var k = view.w / 1000 * 1.7;
    plane.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + ang.toFixed(1) + ') scale(' + k.toFixed(3) + ')');
    // l'aereo non deve capovolgersi: se va verso sinistra lo specchio sull'asse y
    var flip = Math.abs(ang) > 90;
    plane.firstChild.setAttribute('transform', flip ? 'scale(1 -1)' : '');
  }

  function parkPlane(lon, lat) {
    var p = project(lon, lat);
    plane.style.display = '';
    placeAt(p[0], p[1] - 10 * (view.w / 1000), -8);
    plane.__home = p;
  }

  function makeRoute(a, b) {
    var p = project(a.lon, a.lat), q = project(b.lon, b.lat);
    var dx = q[0] - p[0], dy = q[1] - p[1], dist = Math.sqrt(dx * dx + dy * dy);
    var cx = (p[0] + q[0]) / 2, cy = (p[1] + q[1]) / 2 - Math.max(20, dist * 0.28);
    var d = 'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ' Q' + cx.toFixed(1) + ' ' + cy.toFixed(1) + ' ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1);
    return { d: d, p: p, q: q };
  }

  function showRoute(a, b, cls) {
    clearRoute();
    var r = makeRoute(a, b);
    routeEl = el('path', { d: r.d, class: 'm-route ' + (cls || '') }, gRoute);
    curRoute = r; r.el = routeEl; r.len = routeEl.getTotalLength();
    return r;
  }
  function clearRoute() { while (gRoute.firstChild) gRoute.removeChild(gRoute.firstChild); routeEl = null; curRoute = null; }

  // Vola lungo l'ultima rotta mostrata da t0 a t1 (0..1) in "ms" millisecondi.
  function fly(t0, t1, ms) {
    return new Promise(function (resolve) {
      var r = curRoute; if (!r) return resolve();
      plane.style.display = '';
      plane.classList.add('flying');
      var start = performance.now();
      (function step(now) {
        var p = Math.min(1, (now - start) / ms), e = p < .5 ? 2 * p * p : 1 - Math.pow(-2 * p + 2, 2) / 2;
        var t = t0 + (t1 - t0) * e, L = r.len;
        var a = r.el.getPointAtLength(L * t), b = r.el.getPointAtLength(L * Math.min(1, t + 0.01)), c = r.el.getPointAtLength(L * Math.max(0, t - 0.01));
        var ang = Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI;
        placeAt(a.x, a.y, ang);
        if (p < 1) requestAnimationFrame(step); else { plane.classList.remove('flying'); resolve(); }
      })(start);
    });
  }

  /* ----------------------------- destinazioni ----------------------------- */
  function clearMarks() {
    marks.forEach(function (m) { gMarks.removeChild(m.g); if (m.path) m.path.classList.remove('is-dest', 'is-sel'); });
    marks = [];
  }

  // list: [{id, lat, lon, ok}] ; cb(id) chiamata quando si tocca un segnaposto
  function setDestinations(list, cb) {
    clearMarks(); onPick = cb;
    list.forEach(function (d, i) {
      var p = project(d.lon, d.lat), g = el('g', { class: 'm-mark' + (d.ok ? '' : ' off'), 'data-id': d.id }, gMarks);
      el('circle', { r: 58, fill: 'transparent', class: 'hit' }, g);
      el('circle', { r: 30, fill: COLORS[i], opacity: 0.35, class: 'pulse' }, g);
      el('circle', { r: 21, fill: COLORS[i], stroke: '#101a3a', 'stroke-width': 4 }, g);
      var tx = el('text', { y: 8, 'text-anchor': 'middle', class: 'm-num' }, g); tx.textContent = String(i + 1);
      var path = document.getElementById('c-' + d.id);
      if (path) path.classList.add('is-dest');
      var m = { g: g, x: p[0], y: p[1], id: d.id, path: path };
      g.addEventListener('pointerdown', function (e) { e.preventDefault(); if (onPick) onPick(d.id); });
      marks.push(m);
    });
    applyView();
  }

  function select(id) {
    marks.forEach(function (m) { var on = m.id === id; m.g.classList.toggle('sel', on); if (m.path) m.path.classList.toggle('is-sel', on); });
  }

  function destPoints(list) { return list.map(function (d) { return project(d.lon, d.lat); }); }

  // paesi già visitati: [{id, lat, lon, ball (bool), hue}]
  function setVisited(list) {
    visitedMarks.forEach(function (m) { gMarks.removeChild(m.g); });
    visitedMarks = [];
    Array.prototype.forEach.call(document.querySelectorAll('.m-country.visited'), function (p) { p.classList.remove('visited'); });
    list.forEach(function (v) {
      var path = document.getElementById('c-' + v.id); if (path) path.classList.add('visited');
      var p = project(v.lon, v.lat), g = el('g', { class: 'm-visit' }, gMarks);
      if (v.ball) {
        el('line', { x1: 0, y1: -8, x2: 0, y2: -22, stroke: '#101a3a', 'stroke-width': 3 }, g);
        el('circle', { cx: 0, cy: 0, r: 15, fill: 'hsl(' + v.hue + ' 80% 55%)', stroke: '#101a3a', 'stroke-width': 4 }, g);
        el('circle', { cx: -5, cy: -5, r: 4, fill: '#fff', opacity: 0.7 }, g);
      } else {
        el('circle', { r: 10, fill: '#ffc43d', stroke: '#101a3a', 'stroke-width': 4 }, g);
      }
      visitedMarks.push({ g: g, x: p[0], y: p[1] });
    });
    applyView();
  }

  window.WorldMap = {
    init: init, project: project, distKm: distKm,
    viewTo: viewTo, viewWorld: viewWorld, fitPoints: fitPoints, destPoints: destPoints,
    parkPlane: parkPlane, showRoute: showRoute, clearRoute: clearRoute, fly: fly,
    setDestinations: setDestinations, clearMarks: clearMarks, select: select, setVisited: setVisited,
    refresh: applyView
  };
})();
