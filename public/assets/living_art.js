// Starts the Deer living art on this page (deer_art.js draws it). A canvas marked data-manual follows the
// page's light or dark theme and restarts when the theme changes; data-art-theme fixes it to dark, light or blue.
// The drawings pause off screen and hold one frame when the reader asks for reduced motion.
(() => {
  const root = document.documentElement, running = new Map();
  const themeOf = (canvas) => canvas.dataset.artTheme ?? (root.dataset.theme === 'dark' ? 'dark' : 'light');
  function start(canvas) {
    running.get(canvas)?.stop();
    running.set(canvas, globalThis.DEER_ART.mount(canvas, canvas.dataset.deerArt, { theme: themeOf(canvas), transparent: canvas.hasAttribute('data-transparent') }));
  }
  const all = () => document.querySelectorAll('canvas[data-deer-art][data-manual]');
  all().forEach(start);
  new MutationObserver(() => all().forEach((canvas) => { if (!canvas.dataset.artTheme) start(canvas); })).observe(root, { attributes: true, attributeFilter: ['data-theme'] });
})();
