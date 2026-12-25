/* ==========================================================================
   AUDIO: tutti i suoni sono sintetizzati con Web Audio (nessun file da caricare).
   I suoni sono sempre attivi. Il browser li sblocca al primo tocco (Sfx.unlock()).
   ========================================================================== */
(function () {
  'use strict';
  var ctx = null, master = null, musicBus = null, started = false, musicTimer = null, mood = 'calm', panic = 0;

  function ensure() {
    if (ctx) return ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain(); master.gain.value = 0.55; master.connect(ctx.destination);
    musicBus = ctx.createGain(); musicBus.gain.value = 0.5; musicBus.connect(master);
    return ctx;
  }

  function tone(freq, when, dur, type, vol, slide, bus) {
    if (!ctx) return;
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type || 'sine';
    o.frequency.setValueAtTime(freq, when);
    if (slide) o.frequency.exponentialRampToValueAtTime(Math.max(20, slide), when + dur);
    g.gain.setValueAtTime(0.0001, when);
    g.gain.exponentialRampToValueAtTime(vol || 0.2, when + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    o.connect(g); g.connect(bus || master);
    o.start(when); o.stop(when + dur + 0.05);
  }

  function noise(when, dur, f0, f1, vol, q) {
    if (!ctx) return;
    var len = Math.floor(ctx.sampleRate * dur), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    var s = ctx.createBufferSource(); s.buffer = buf;
    var f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.Q.value = q || 1;
    f.frequency.setValueAtTime(f0, when); f.frequency.exponentialRampToValueAtTime(Math.max(40, f1), when + dur);
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, when); g.gain.exponentialRampToValueAtTime(vol || 0.3, when + dur * 0.2); g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
    s.connect(f); f.connect(g); g.connect(master); s.start(when); s.stop(when + dur + 0.05);
  }

  function now() { return ctx ? ctx.currentTime : 0; }
  function N(semi) { return 261.63 * Math.pow(2, semi / 12); } // 0 = do centrale

  var Sfx = {
    unlock: function () {
      if (!ensure()) return;
      if (ctx.state === 'suspended') ctx.resume();
      if (!started) { started = true; Sfx.startMusic(); }
    },
    suspend: function () { if (ctx && ctx.state === 'running') ctx.suspend(); },
    resume: function () { if (ctx && ctx.state === 'suspended') ctx.resume(); },

    tap: function () { var t = now(); tone(520, t, 0.07, 'triangle', 0.16, 780); },
    select: function () { var t = now(); tone(660, t, 0.06, 'square', 0.07); tone(990, t + 0.05, 0.08, 'square', 0.06); },
    type: function () { var t = now(); tone(900 + Math.random() * 300, t, 0.025, 'square', 0.025); },
    good: function () { var t = now(); [0, 4, 7, 12].forEach(function (s, i) { tone(N(s + 12), t + i * 0.07, 0.22, 'triangle', 0.2); }); },
    bad: function () { var t = now(); tone(220, t, 0.28, 'sawtooth', 0.15, 110); tone(165, t + 0.12, 0.35, 'sawtooth', 0.14, 70); },
    tick: function () { var t = now(); tone(1200, t, 0.04, 'square', 0.07); },
    timeout: function () { var t = now(); tone(300, t, 0.5, 'sawtooth', 0.15, 80); },
    takeoff: function () { var t = now(); noise(t, 1.3, 300, 2600, 0.35, 0.8); tone(110, t, 1.2, 'sawtooth', 0.07, 260); },
    land: function () { var t = now(); noise(t, 0.9, 1800, 200, 0.25, 0.8); tone(90, t + 0.7, 0.25, 'sine', 0.35, 50); },
    ball: function () { var t = now(); [0, 4, 7, 11, 16].forEach(function (s, i) { tone(N(s + 24), t + i * 0.09, 0.5, 'sine', 0.16); }); },
    // provetta di vetro: tintinnio e bollicine
    tube: function () {
      var t = now();
      [0, 7, 12].forEach(function (st, i) { tone(N(st + 36), t + i * 0.07, 0.5, 'sine', 0.13); });
      tone(3300, t, 0.1, 'triangle', 0.05); tone(4400, t + 0.07, 0.08, 'triangle', 0.04);
      for (var i = 0; i < 6; i++) tone(420 + i * 110, t + 0.3 + i * 0.055, 0.07, 'sine', 0.06, 700 + i * 150);
    },
    aid: function () { var t = now(); tone(500, t, 0.1, 'square', 0.1, 1000); tone(1000, t + 0.1, 0.18, 'square', 0.1, 1500); },
    fuel: function () { var t = now(); for (var i = 0; i < 6; i++) tone(300 + i * 70, t + i * 0.05, 0.08, 'triangle', 0.12); },
    pop: function () { var t = now(); noise(t, 0.35, 3000, 400, 0.35, 0.6); tone(180, t, 0.2, 'sine', 0.3, 50); },
    whistle: function () { var t = now(); tone(900, t, 0.5, 'sine', 0.08, 2600); },
    fanfare: function () {
      var t = now(), seq = [[0, 0], [0, .15], [0, .3], [5, .45], [4, .75], [7, .9], [12, 1.2]];
      seq.forEach(function (n) { tone(N(n[0] + 12), t + n[1], 0.3, 'square', 0.1); tone(N(n[0]), t + n[1], 0.3, 'triangle', 0.12); });
    },
    lose: function () { var t = now(); [0, -2, -4, -7].forEach(function (s, i) { tone(N(s), t + i * 0.22, 0.4, 'triangle', 0.18); }); },

    // Musica di sottofondo: breve giro di accordi in loop, volutamente discreta.
    // Due atmosfere: 'calm' (avventura) e 'tense' (corsa al tempo: più veloce, in minore, con un battito sul basso).
    setMood: function (m) { mood = m; if (musicBus && ctx) musicBus.gain.setTargetAtTime(m === 'tense' ? 0.8 : 0.5, ctx.currentTime, 0.2); },
    // intensità extra negli ultimi secondi della corsa (0-1): accelera ancora la musica
    setPanic: function (v) { panic = v; },

    startMusic: function () {
      if (!ctx || musicTimer) return;
      var step = 0, nextTime = ctx.currentTime + 0.1;
      var calm = { dur: 0.26, chords: [[0, 4, 7], [-5, -1, 2], [-3, 0, 4], [-7, -3, 0]], melody: [12, 16, 19, 16, 14, 11, 7, 11, 12, 9, 12, 16, 14, 12, 11, 7] };
      // La minore, Fa, Re minore, Mi: giro che "chiede" di tornare all'inizio
      var tense = { dur: 0.17, chords: [[-3, 0, 4], [-7, -3, 0], [-10, -7, -3], [-8, -4, -1]], melody: [9, 12, 16, 12, 9, 12, 17, 12, 14, 17, 21, 17, 16, 14, 11, 8] };
      musicTimer = setInterval(function () {
        var P = mood === 'tense' ? tense : calm;
        while (nextTime < ctx.currentTime + 0.35) {
          var bar = Math.floor(step / 8) % 4, s = step % 8, ch = P.chords[bar];
          var dur = P.dur * (1 - 0.3 * panic);
          if (mood === 'tense') {
            tone(N(ch[s % 3] + 12), nextTime, 0.14, 'square', 0.035, null, musicBus);
            if (s % 4 === 0) { tone(75, nextTime, 0.22, 'sine', 0.32, 40, musicBus); }          // battito
            if (s % 4 === 1 && panic > 0) { tone(70, nextTime, 0.16, 'sine', 0.2, 40, musicBus); }
            if (s % 2 === 0) tone(N(ch[0] - 12), nextTime, 0.3, 'sawtooth', 0.045, null, musicBus);
            if (s % 2 === 1) tone(N(P.melody[(step) % 16] + 12), nextTime, 0.13, 'triangle', 0.06, null, musicBus);
          } else {
            tone(N(ch[s % 3] + 12), nextTime, 0.22, 'triangle', 0.07, null, musicBus);
            if (s === 0 || s === 4) tone(N(ch[0] - 12), nextTime, 0.5, 'sine', 0.12, null, musicBus);
            if (s % 2 === 0) tone(N(P.melody[(step / 2) % 16] + 12), nextTime, 0.3, 'sine', 0.06, null, musicBus);
          }
          nextTime += dur; step++;
        }
      }, 100);
    },

    /* ---- suoni della corsa al tempo ---- */
    // risposta giusta: il tono sale con la combo
    rushGood: function (streak) {
      var t = now(), up = Math.min(streak, 10) * 1.2;
      tone(N(7 + up + 12), t, 0.12, 'triangle', 0.2); tone(N(12 + up + 12), t + 0.07, 0.2, 'triangle', 0.2);
    },
    rushBad: function () { var t = now(); tone(180, t, 0.3, 'sawtooth', 0.18, 70); noise(t, 0.2, 800, 200, 0.2, 1); },
    rushStart: function () { var t = now(); [0, 0.5, 1.0].forEach(function (d, i) { tone(i < 2 ? 440 : 880, t + d, 0.22, 'square', 0.12); }); },
    rushEnd: function () { var t = now(); noise(t, 0.6, 2000, 150, 0.25, 0.8); [12, 7, 3, 0].forEach(function (s, i) { tone(N(s), t + i * 0.18, 0.4, 'sawtooth', 0.12); }); },
    wow: function () { var t = now(); noise(t, 0.5, 400, 3000, 0.22, 0.7); [0, 5, 9, 12].forEach(function (s, i) { tone(N(s + 12), t + 0.2 + i * 0.07, 0.3, 'triangle', 0.14); }); },
    turbulence: function () { var t = now(); for (var i = 0; i < 6; i++) { noise(t + i * 0.12, 0.14, 300 + Math.random() * 300, 120, 0.3, 1.2); } tone(70, t, 0.7, 'sawtooth', 0.12, 50); },
    aurora: function () { var t = now(); [0, 4, 7, 11, 14, 19].forEach(function (s, i) { tone(N(s + 12), t + i * 0.14, 0.9, 'sine', 0.1); }); }
  };

  window.Sfx = Sfx;

  document.addEventListener('visibilitychange', function () {
    if (document.hidden) Sfx.suspend(); else Sfx.resume();
  });
})();
