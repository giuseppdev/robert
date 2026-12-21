/* ==========================================================================
   FUOCHI D'ARTIFICIO su un canvas a schermo intero (sopra l'interfaccia, ignora i tocchi).
   Fx.start({ red: true })  -> lancia razzi in continuo (rosso = stronzio)
   Fx.stop()                -> smette di lanciare; le scintille residue finiscono da sole
   Fx.burst(x, y, colori)   -> una singola esplosione
   ========================================================================== */
(function () {
  'use strict';
  var canvas, c, W = 0, H = 0, dpr = 1, parts = [], rockets = [], running = false, launching = false, redOnly = false, last = 0, nextLaunch = 0;
  var PALETTE = ['#ff4d5a', '#ffc43d', '#58d3f7', '#7dff9a', '#ff8ad8', '#ffffff'];
  var RED = ['#ff2a3c', '#ff5a5f', '#ff8a8f', '#ffd0d0'];
  var MAX_PARTS = 420;

  function resize() {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = canvas.clientWidth; H = canvas.clientHeight;
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    c.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function init(el) {
    canvas = el; c = canvas.getContext('2d');
    resize(); window.addEventListener('resize', resize);
  }

  function burst(x, y, colors, n) {
    colors = colors || PALETTE; n = n || 46;
    if (window.Sfx) Sfx.pop();
    var base = colors[Math.floor(Math.random() * colors.length)];
    for (var i = 0; i < n && parts.length < MAX_PARTS; i++) {
      var a = Math.random() * Math.PI * 2, s = 40 + Math.random() * 150;
      parts.push({
        x: x, y: y, vx: Math.cos(a) * s, vy: Math.sin(a) * s,
        life: 0, max: 0.9 + Math.random() * 0.7,
        col: Math.random() < 0.7 ? base : colors[Math.floor(Math.random() * colors.length)]
      });
    }
    wake();
  }

  function launch() {
    rockets.push({ x: W * (0.15 + Math.random() * 0.7), y: H + 10, vy: -(H * (0.9 + Math.random() * 0.5)), ty: H * (0.12 + Math.random() * 0.35) });
  }

  function wake() { if (!running) { running = true; last = performance.now(); requestAnimationFrame(frame); } }

  function frame(t) {
    var dt = Math.min(0.05, (t - last) / 1000); last = t;
    c.clearRect(0, 0, W, H);

    if (launching) {
      nextLaunch -= dt;
      if (nextLaunch <= 0) { launch(); nextLaunch = 0.45 + Math.random() * 0.6; }
    }
    var i, p, r;
    for (i = rockets.length - 1; i >= 0; i--) {
      r = rockets[i]; r.y += r.vy * dt;
      c.fillStyle = '#fff'; c.fillRect(r.x - 1.5, r.y, 3, 10);
      if (r.y <= r.ty) { burst(r.x, r.y, redOnly ? RED : PALETTE, 52); rockets.splice(i, 1); }
    }
    for (i = parts.length - 1; i >= 0; i--) {
      p = parts[i]; p.life += dt;
      if (p.life >= p.max) { parts.splice(i, 1); continue; }
      p.vy += 95 * dt; p.vx *= 0.985; p.vy *= 0.985;
      p.x += p.vx * dt; p.y += p.vy * dt;
      c.globalAlpha = 1 - p.life / p.max;
      c.fillStyle = p.col; c.fillRect(p.x - 1.6, p.y - 1.6, 3.2, 3.2);
    }
    c.globalAlpha = 1;
    if (launching || parts.length || rockets.length) requestAnimationFrame(frame);
    else { running = false; c.clearRect(0, 0, W, H); }
  }

  window.Fx = {
    init: init,
    burst: burst,
    start: function (o) { redOnly = !!(o && o.red); launching = true; nextLaunch = 0; resize(); wake(); },
    stop: function () { launching = false; },
    clear: function () { launching = false; parts.length = 0; rockets.length = 0; }
  };
})();
