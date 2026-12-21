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
    // cappellino di Natale
    '<g class="rb-hat" transform="rotate(-7 100 40)">' +
    '<path d="M34 50 C34 10 74 -4 112 6 C146 14 166 30 174 56 L34 56 Z" fill="url(#rbHat)" stroke="#101a3a" stroke-width="5" stroke-linejoin="round"/>' +
    '<path d="M60 24 Q76 12 96 12" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".35"/>' +
    '<rect x="26" y="44" width="156" height="24" rx="12" fill="#fff" stroke="#101a3a" stroke-width="5"/>' +
    '<circle cx="176" cy="54" r="15" fill="#fff" stroke="#101a3a" stroke-width="5" class="rb-pom"/></g>';

  // Frammento SVG riutilizzabile (anche nella scena dell'aereo del menu).
  function markup() { return BODY; }

  function createRobert(container, opts) {
    opts = opts || {};
    container.classList.add('robert');
    container.setAttribute('data-mood', 'normal');
    container.innerHTML = '<svg viewBox="-6 -16 212 220" aria-hidden="true"><g class="rb-all">' + BODY + '</g></svg>';
    var timer = null, tt = opts.talkTarget || container;

    function setMood(m) { container.setAttribute('data-mood', m); }

    function react(kind) {
      container.classList.remove('rb-jump', 'rb-shake');
      void container.offsetWidth; // riavvia l'animazione
      container.classList.add(kind === 'shake' ? 'rb-shake' : 'rb-jump');
    }

    // Scrive il testo in un elemento, lettera per lettera. Il becco si muove finché scrive.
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

  window.Robert = { create: createRobert, markup: markup, defs: DEFS };
})();
