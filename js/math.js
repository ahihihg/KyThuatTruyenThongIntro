/* =========================================================
   Math Engine: KaTeX Rendering + Numerical erfc(x) / Q(x)
   ========================================================= */
(function () {
  function erfc(x) {
    // Abramowitz & Stegun 7.1.26, max error < 1.5e-7
    var sign = x < 0 ? -1 : 1;
    var ax = Math.abs(x);
    var t = 1.0 / (1.0 + 0.3275911 * ax);
    var poly =
      ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t +
        0.254829592) *
      t;
    var val = poly * Math.exp(-ax * ax);
    return sign >= 0 ? val : 2.0 - val;
  }

  function Q(x) {
    return 0.5 * erfc(x / Math.SQRT2);
  }

  function renderMath(el) {
    if (!el) return;
    if (typeof window.renderMathInElement === 'function') {
      try {
        window.renderMathInElement(el, {
          delimiters: [
            { left: '$$', right: '$$', display: true },
            { left: '\\[', right: '\\]', display: true },
            { left: '$', right: '$', display: false },
            { left: '\\(', right: '\\)', display: false }
          ],
          ignoredTags: ['script', 'noscript', 'style', 'textarea', 'pre', 'code', 'svg', 'option'],
          throwOnError: false,
          strict: false
        });
      } catch (e) {
        console.warn('KaTeX render warning:', e);
      }
    }
  }

  // Re-run KaTeX once deferred scripts load
  window.addEventListener('load', function () {
    renderMath(document.body);
  });

  window.KTTT_MATH = {
    erfc: erfc,
    Q: Q,
    renderMath: renderMath
  };
})();
