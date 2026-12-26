/* ==========================================================================
   ROBERT: pinguino a palla con cappellino di Natale, disegnato in SVG.
   - setMood('normal' | 'happy' | 'sad')
   - say(testo) -> Promise (testo lettera per lettera, becco che si muove; un tocco sul fumetto completa il testo)
   - react('jump' | 'shake')
   ========================================================================== */
(function () {
  'use strict';

  // Definizioni condivise (gradienti) da inserire una volta sola nella pagina.
  var DEFS =
    '<linearGradient id="rbBody" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3d4f94"/><stop offset="1" stop-color="#16204a"/></linearGradient>' +
    '<radialGradient id="rbBelly" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dbe9ff"/></radialGradient>' +
    '<linearGradient id="rbHat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff6a5e"/><stop offset="1" stop-color="#d12f3a"/></linearGradient>' +
    '<linearGradient id="rbBeak" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffc83d"/><stop offset="1" stop-color="#ff9a1f"/></linearGradient>';

  // Il disegno di Robert (viewBox 0 0 200 200). Le parti animate hanno una classe.
  var BODY =
    '<ellipse class="rb-shadow" cx="100" cy="198" rx="62" ry="8" fill="#000" opacity=".22"/>' +
    '<g class="rb-feet"><ellipse cx="66" cy="189" rx="24" ry="11" fill="#ff9a1f" stroke="#101a3a" stroke-width="4"/>' +
    '<ellipse cx="134" cy="189" rx="24" ry="11" fill="#ff9a1f" stroke="#101a3a" stroke-width="4"/></g>' +
    '<g class="rb-flipL"><ellipse cx="24" cy="112" rx="13" ry="34" fill="#1d2a5c" stroke="#101a3a" stroke-width="4" transform="rotate(14 24 112)"/></g>' +
    '<g class="rb-flipR"><ellipse cx="176" cy="112" rx="13" ry="34" fill="#1d2a5c" stroke="#101a3a" stroke-width="4" transform="rotate(-14 176 112)"/></g>' +
    '<circle cx="100" cy="108" r="80" fill="url(#rbBody)" stroke="#101a3a" stroke-width="5"/>' +
    '<ellipse cx="100" cy="128" rx="54" ry="52" fill="url(#rbBelly)"/>' +
    '<ellipse cx="72" cy="52" rx="26" ry="12" fill="#fff" opacity=".13" transform="rotate(-24 72 52)"/>' +
    // occhi normali
    '<g class="rb-eyes rb-eyes-normal"><g class="rb-blink">' +
    '<ellipse cx="76" cy="98" rx="14" ry="16" fill="#fff" stroke="#101a3a" stroke-width="3.5"/>' +
    '<ellipse cx="124" cy="98" rx="14" ry="16" fill="#fff" stroke="#101a3a" stroke-width="3.5"/>' +
    '<g class="rb-pupils"><circle cx="79" cy="100" r="7" fill="#101a3a"/><circle cx="121" cy="100" r="7" fill="#101a3a"/>' +
    '<circle cx="81.5" cy="97" r="2.6" fill="#fff"/><circle cx="123.5" cy="97" r="2.6" fill="#fff"/></g></g></g>' +
    // occhi felici ^ ^
    '<g class="rb-eyes rb-eyes-happy"><path d="M62 102 Q76 82 90 102" fill="none" stroke="#101a3a" stroke-width="6" stroke-linecap="round"/>' +
    '<path d="M110 102 Q124 82 138 102" fill="none" stroke="#101a3a" stroke-width="6" stroke-linecap="round"/></g>' +
    // occhi tristi
    '<g class="rb-eyes rb-eyes-sad"><ellipse cx="76" cy="102" rx="13" ry="14" fill="#fff" stroke="#101a3a" stroke-width="3.5"/>' +
    '<ellipse cx="124" cy="102" rx="13" ry="14" fill="#fff" stroke="#101a3a" stroke-width="3.5"/>' +
    '<circle cx="76" cy="108" r="6.5" fill="#101a3a"/><circle cx="124" cy="108" r="6.5" fill="#101a3a"/>' +
    '<circle cx="78" cy="105.5" r="2.2" fill="#fff"/><circle cx="126" cy="105.5" r="2.2" fill="#fff"/>' +
    '<path d="M60 92 L90 80" stroke="#101a3a" stroke-width="5" stroke-linecap="round"/><path d="M140 92 L110 80" stroke="#101a3a" stroke-width="5" stroke-linecap="round"/>' +
    '<path class="rb-tear" d="M62 116 q-5 9 0 12 q5 -3 0 -12z" fill="#5ad1ff" stroke="#101a3a" stroke-width="2"/></g>' +
    '<ellipse cx="56" cy="122" rx="10" ry="6" fill="#ff7a8a" opacity=".55"/><ellipse cx="144" cy="122" rx="10" ry="6" fill="#ff7a8a" opacity=".55"/>' +
    // becco: parte superiore e inferiore (la inferiore si muove)
    '<g class="rb-beakLow"><path d="M84 124 Q100 148 116 124 Z" fill="#ff8a1f" stroke="#101a3a" stroke-width="4" stroke-linejoin="round"/></g>' +
    '<g class="rb-beakUp"><path d="M80 114 Q100 104 120 114 Q118 130 100 133 Q82 130 80 114 Z" fill="url(#rbBeak)" stroke="#101a3a" stroke-width="4" stroke-linejoin="round"/>' +
    '<path d="M92 114 Q100 111 108 114" stroke="#fff" stroke-width="2.5" stroke-linecap="round" fill="none" opacity=".7"/></g>' +
    '';

  /* ---------------- look: cappelli, viso, collo ---------------- */
  var INK = '#101a3a';
  function stripedScarf() {
    var out = '<path d="M28 138 Q100 170 172 138 L174 160 Q100 192 26 160 Z" fill="#e8433f" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>';
    [0.2, 0.35, 0.5, 0.65, 0.8].forEach(function (t) {
      var x = 28 + 144 * t, y = 138 + 64 * t * (1 - t);
      out += '<path d="M' + x.toFixed(1) + ' ' + (y + 1).toFixed(1) + ' L' + (x + 5).toFixed(1) + ' ' + (y + 21).toFixed(1) + '" stroke="#fff" stroke-width="7" stroke-linecap="butt"/>';
    });
    out += '<path d="M136 156 L160 152 L170 198 L146 202 Z" fill="#e8433f" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
      '<path d="M141 172 L165 168 M144 186 L168 183" stroke="#fff" stroke-width="7"/>';
    return out;
  }
  // Cappellino di Natale in altri colori. left/right: colore della metà sinistra/destra (se right manca, un solo colore);
  // heart: cuore al centro, anche lui metà sinistra e metà destra, con un bordo bianco per staccarlo dal cappello.
  function santa(left, right, heart) {
    var body = 'M34 50 C34 10 74 -4 112 6 C146 14 166 30 174 56 L34 56 Z';
    var out = '<g class="rb-hat" transform="rotate(-7 100 40)"><defs><clipPath id="rbHatR"><rect x="104" y="-20" width="120" height="90"/></clipPath><clipPath id="rbHeartR"><rect x="102" y="0" width="40" height="60"/></clipPath></defs>' +
      '<path d="' + body + '" fill="' + left + '" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>';
    if (right) out += '<path d="' + body + '" fill="' + right + '" clip-path="url(#rbHatR)"/><path d="' + body + '" fill="none" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>';
    out += '<path d="M60 24 Q76 12 96 12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".3"/>';
    if (heart) {
      var hp = 'M103 47 C73 35 75 10 93 11 C99 11 102 15 103 19 C104 15 107 11 113 11 C131 10 133 35 103 47 Z';
      out += '<path d="' + hp + '" fill="#8fb8ff"/><path d="' + hp + '" fill="#e0648b" clip-path="url(#rbHeartR)"/>' +
        '<path d="' + hp + '" fill="none" stroke="#fff" stroke-width="4.5" stroke-linejoin="round"/>';
    }
    return out + '<rect x="26" y="44" width="156" height="24" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' +
      '<circle cx="176" cy="54" r="15" fill="#fff" stroke="' + INK + '" stroke-width="5" class="rb-pom"/></g>';
  }
  var BURGUNDY = '#8c1c3f', BLU = '#2f6fe0';
  var PARTS = {
    hat: {
      natale: '<g class="rb-hat" transform="rotate(-7 100 40)">' +
        '<path d="M34 50 C34 10 74 -4 112 6 C146 14 166 30 174 56 L34 56 Z" fill="url(#rbHat)" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
        '<path d="M60 24 Q76 12 96 12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/>' +
        '<rect x="26" y="44" width="156" height="24" rx="12" fill="#fff" stroke="' + INK + '" stroke-width="5"/>' +
        '<circle cx="176" cy="54" r="15" fill="#fff" stroke="' + INK + '" stroke-width="5" class="rb-pom"/></g>',
      burgundy: santa(BURGUNDY),
      blu: santa(BLU),
      blurgundy: santa(BLU, BURGUNDY, true),
      casco: '<g class="rb-hat" transform="rotate(-4 100 40)">' +
        '<path d="M28 90 C20 22 62 -8 100 -8 C138 -8 180 22 172 90 C168 98 156 96 154 86 C152 52 130 34 100 34 C70 34 48 52 46 86 C44 96 32 98 28 90 Z" fill="#a8743c" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
        '<path d="M96 -6 L96 34 M104 -6 L104 34" stroke="#7a4f27" stroke-width="6"/>' +
        '<path d="M44 40 Q100 12 156 40" fill="none" stroke="#d9a76a" stroke-width="3" stroke-dasharray="6 5"/>' +
        '<ellipse cx="38" cy="86" rx="7" ry="5" fill="#d9a76a" stroke="' + INK + '" stroke-width="3"/><ellipse cx="162" cy="86" rx="7" ry="5" fill="#d9a76a" stroke="' + INK + '" stroke-width="3"/></g>',
      corona: '<g class="rb-hat" transform="rotate(-6 100 40)">' +
        '<path d="M48 54 L52 12 L76 34 L100 2 L124 34 L148 12 L152 54 Z" fill="#ffc43d" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
        '<rect x="46" y="44" width="108" height="18" rx="6" fill="#ffd566" stroke="' + INK + '" stroke-width="5"/>' +
        '<circle cx="52" cy="12" r="6" fill="#e8433f" stroke="' + INK + '" stroke-width="3"/><circle cx="100" cy="2" r="7" fill="#58d3f7" stroke="' + INK + '" stroke-width="3"/><circle cx="148" cy="12" r="6" fill="#e8433f" stroke="' + INK + '" stroke-width="3"/>' +
        '<circle cx="100" cy="53" r="5" fill="#e8433f"/><circle cx="74" cy="53" r="4" fill="#58d3f7"/><circle cx="126" cy="53" r="4" fill="#58d3f7"/></g>'
    },
    face: {
      occhialoni: '<g><path d="M18 94 Q100 66 182 94" fill="none" stroke="#5a3a22" stroke-width="9" stroke-linecap="round"/>' +
        '<path d="M94 98 H106" stroke="#c98a1e" stroke-width="7"/>' +
        '<circle cx="76" cy="98" r="19" fill="#9fe3ff" fill-opacity=".5" stroke="#c98a1e" stroke-width="6"/><circle cx="124" cy="98" r="19" fill="#9fe3ff" fill-opacity=".5" stroke="#c98a1e" stroke-width="6"/>' +
        '<path d="M66 90 Q70 85 77 85" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/><path d="M114 90 Q118 85 125 85" stroke="#fff" stroke-width="3.5" fill="none" stroke-linecap="round"/></g>',
      sole: '<g><path d="M56 88 H96 V105 Q96 117 83 117 H69 Q56 117 56 105 Z" fill="' + INK + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M104 88 H144 V105 Q144 117 131 117 H117 Q104 117 104 105 Z" fill="' + INK + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
        '<path d="M96 93 Q100 88 104 93" fill="none" stroke="' + INK + '" stroke-width="5"/><path d="M56 92 L30 86 M144 92 L170 86" stroke="' + INK + '" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M63 94 L72 94 M111 94 L120 94" stroke="#58d3f7" stroke-width="3.5" stroke-linecap="round"/></g>'
    },
    neck: {
      sciarpa: '<g>' + stripedScarf() + '</g>',
      fiocco: '<g><path d="M100 152 L64 134 L64 170 Z" fill="#e8433f" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
        '<path d="M100 152 L136 134 L136 170 Z" fill="#e8433f" stroke="' + INK + '" stroke-width="5" stroke-linejoin="round"/>' +
        '<circle cx="100" cy="152" r="10" fill="#ffc43d" stroke="' + INK + '" stroke-width="5"/></g>'
    }
  };

  // Catalogo dei look. "req" dice come si sblocca (valutato in game.js):
  //   rank = grado raggiunto (0 Allievo, 1 Pilota, 2 Capitano, 3 Comandante), tubes = provette nel passaporto, all = servono altri look, rush = paesi trovati in una corsa
  var ITEMS = {
    hat: [
      { id: 'natale', nome: 'Cappellino di Natale', req: null },
      { id: 'burgundy', nome: 'Cappellino Burgundy', req: { tubes: 10 } },
      { id: 'blu', nome: 'Cappellino Blu', req: { rush: 15 } },
      { id: 'blurgundy', nome: 'Cappellino Blurgundy', req: { all: ['burgundy', 'blu'] } },
      { id: 'casco', nome: 'Casco da aviatore', req: { rank: 1 } },
      { id: 'corona', nome: 'Corona del Comandante', req: { rank: 3 } },
      { id: 'nessuno', nome: 'Nessun cappello', req: null }
    ],
    face: [
      { id: 'nessuno', nome: 'Niente', req: null },
      { id: 'occhialoni', nome: 'Occhialoni da pilota', req: { rush: 10 } },
      { id: 'sole', nome: 'Occhiali da sole', req: { rush: 25 } }
    ],
    neck: [
      { id: 'nessuno', nome: 'Niente', req: null },
      { id: 'sciarpa', nome: 'Sciarpa a righe', req: { tubes: 5 } },
      { id: 'fiocco', nome: 'Papillon', req: { tubes: 20 } }
    ]
  };

  var outfit = { hat: 'natale', face: 'nessuno', neck: 'nessuno' };
  try { var saved = JSON.parse(localStorage.getItem('robert.outfit')); if (saved) outfit = Object.assign(outfit, saved); } catch (e) { /* nessun look salvato */ }
  var instances = [];

  function look(o) {
    o = o || outfit;
    return (PARTS.neck[o.neck] || '') + (PARTS.face[o.face] || '') + (PARTS.hat[o.hat] || '');
  }


  // Frammento SVG riutilizzabile (anche nella scena dell'aereo del menu e nell'armadio).
  // Ogni Robert ha id propri per sfumature e ritagli: con id uguali, il riferimento puntava al primo Robert della pagina
  // (spesso in una schermata nascosta) e il cappellino Blurgundy usciva tutto burgundy.
  var uidN = 0;
  function markup(o) {
    var u = 'x' + (++uidN);
    return (BODY + look(o)).replace(/(id="|url\(#)(rb[A-Za-z]+)/g, '$1$2' + u);
  }

  function createRobert(container, opts) {
    opts = opts || {};
    container.classList.add('robert');
    container.setAttribute('data-mood', 'normal');
    // opts.outfit = look fisso (per le anteprime); altrimenti segue il look scelto dal giocatore
    container.innerHTML = '<svg viewBox="-6 -16 212 220" aria-hidden="true"><g class="rb-all">' + markup(opts.outfit) + '</g></svg>';
    instances.push({ el: container, fixed: !!opts.outfit });
    var timer = null, tt = opts.talkTarget || container;

    function setMood(m) { container.setAttribute('data-mood', m); }

    function react(kind) {
      container.classList.remove('rb-jump', 'rb-shake');
      void container.offsetWidth; // riavvia l'animazione
      container.classList.add(kind === 'shake' ? 'rb-shake' : 'rb-jump');
    }

    // Scrive il testo in un elemento, lettera per lettera. Il becco si muove finché scrive.
    // Un tocco sul testo lo completa subito.
    function say(el, text, speed) {
      speed = speed || 14;
      return new Promise(function (resolve) {
        if (timer) { clearInterval(timer); timer = null; }
        var i = 0, chars = Array.from(text);
        el.textContent = '';
        tt.classList.add('rb-talking');
        function finish() {
          if (timer) { clearInterval(timer); timer = null; }
          el.textContent = text;
          tt.classList.remove('rb-talking');
          el.removeEventListener('pointerdown', skip);
          resolve();
        }
        function skip(e) { e.preventDefault(); finish(); }
        el.addEventListener('pointerdown', skip);
        timer = setInterval(function () {
          i++;
          el.textContent = chars.slice(0, i).join('');
          if (opts.onChar && chars[i - 1] !== ' ') opts.onChar();
          if (i >= chars.length) finish();
        }, speed);
      });
    }

    function stop() {
      if (timer) { clearInterval(timer); timer = null; }
      tt.classList.remove('rb-talking');
    }

    return { el: container, setMood: setMood, react: react, say: say, stop: stop };
  }

  function setOutfit(o) {
    outfit = Object.assign({}, outfit, o);
    try { localStorage.setItem('robert.outfit', JSON.stringify(outfit)); } catch (e) { /* storage non disponibile */ }
    instances.forEach(function (i) { var g = i.el.querySelector('.rb-all'); if (g && !i.fixed && i.el.isConnected) g.innerHTML = markup(); });
  }

  window.Robert = {
    create: createRobert, markup: markup, defs: DEFS, items: ITEMS, setOutfit: setOutfit,
    outfit: function () { return Object.assign({}, outfit); }
  };
})();
