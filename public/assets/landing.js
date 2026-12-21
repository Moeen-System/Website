import { initNavigation } from './navigation.js';
import { swashHeading } from './swash.js';
import { EN as HOME_EN, PAGE_TITLE as HOME_TITLE } from './landing_copy.js';
import { ERP_COPY, ERP_TITLE } from './erp_copy.js';

// Landing page. Arabic is the static HTML at / and the build pre-renders English at /en/
// from landing_copy.js.
// Menus and answers animate; everything rests under reduced motion.

const root = document.documentElement;
const erp = root.dataset.site === 'erp';
const EN = erp ? { ...HOME_EN, ...ERP_COPY.en } : HOME_EN;
const PAGE_TITLE = erp ? ERP_TITLE : HOME_TITLE;
const still = matchMedia('(prefers-reduced-motion: reduce)');
const AR = { text: {}, label: {}, alt: {} };
document.querySelectorAll('[data-i18n]').forEach((node) => { AR.text[node.dataset.i18n] ??= node.textContent; });
document.querySelectorAll('[data-i18n-label]').forEach((node) => { AR.label[node.dataset.i18nLabel] ??= node.getAttribute('aria-label'); });
document.querySelectorAll('[data-i18n-alt]').forEach((node) => { AR.alt[node.dataset.i18nAlt] ??= node.alt; });

let locale = root.lang === 'en' ? 'en' : 'ar';
const theme = 'light';
const save = (key, value) => { try { localStorage.setItem(key, value); } catch {} };
const pick = (key, store) => (locale === 'en' ? EN[key] ?? store[key] : store[key]);

function render() {
  root.lang = locale;
  root.dir = locale === 'en' ? 'ltr' : 'rtl';
  root.dataset.theme = theme;
  document.title = PAGE_TITLE[locale];
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const text = pick(node.dataset.i18n, AR.text);
    if (node.textContent !== text) node.textContent = text;
  });
  document.querySelectorAll('[data-i18n-label]').forEach((node) => { node.setAttribute('aria-label', pick(node.dataset.i18nLabel, AR.label)); });
  if (locale === 'ar') document.querySelectorAll('main :is(h1, h2, h3, caption)').forEach(swashHeading);
  document.querySelectorAll('[data-i18n-alt]').forEach((node) => { node.alt = pick(node.dataset.i18nAlt, AR.alt); });
  document.querySelectorAll('img[data-light]').forEach((node) => { const src = node.dataset[theme]; if (!node.src.endsWith(src)) node.src = src; });
  document.querySelectorAll('img[data-shot]').forEach((node) => {
    const src = `/assets/shots2/${node.dataset.shot}_${node.dataset.locale ?? locale}_${theme}.png`;
    if (!node.src.endsWith(src)) node.src = src;
  });
  // Captures of the demo workspace shared with the product pages (/assets/app_shots/).
  document.querySelectorAll('source[data-app], img[data-app]').forEach((node) => {
    const src = `/assets/app_shots/${node.dataset.app}_${locale}_${theme}.webp`;
    const attribute = node.tagName === 'SOURCE' ? 'srcset' : 'src';
    if (node.getAttribute(attribute) !== src) node.setAttribute(attribute, src);
  });
  // Match the shortcuts shown in the desktop app, including after a locale change.
  if (/Macintosh/.test(navigator.userAgent)) {
    document.querySelector('[data-modifier]').textContent = '⌘';
    document.querySelectorAll('.bento__card--search p, .bento__card--undo p').forEach(node => {
      // Keep the modifier first in Arabic and keep the entire chord on one line.
      node.textContent = node.textContent.replace(/Ctrl \+ ([KZ])/, '\u2066⌘\u00a0+\u00a0$1\u2069');
    });
  }
  prepareArchitecture();
  renderNavigation(locale, theme);
  root.classList.remove('i18n-pending');
}
// Language changes crossfade where the browser supports view transitions.
const change = (update) => { if (document.startViewTransition && !still.matches) document.startViewTransition(() => { update(); render(); }); else { update(); render(); } };
// The landing page has an English twin at /en/: the switch opens it, and prefs.js saves the choice.
const switchLanguage = () => { if (!window.deerLanguage?.(locale === 'ar' ? 'en' : 'ar')) change(() => { locale = locale === 'ar' ? 'en' : 'ar'; save('moeen.landing.locale', locale); }); };
document.querySelector('[data-language]').addEventListener('click', switchLanguage);
document.querySelector('[data-language-footer]').addEventListener('click', switchLanguage);

const renderNavigation = initNavigation();

// Reveal the paragraph in logical reading order, independent of line wrapping.
const architecture = document.querySelector('.hybrid h2');
let words = [], revealed = 0, pendingFrame = 0;
function prepareArchitecture() {
  const text = architecture.textContent;
  const fragment = document.createDocumentFragment();
  words = text.split(/\s+/).map((word, i) => {
    const span = document.createElement('span');
    span.className = 'hybrid-word';
    span.textContent = word;
    if (i) fragment.append(' ');
    fragment.append(span);
    return span;
  });
  architecture.replaceChildren(fragment);
  if (locale === 'ar') swashHeading(architecture);
  revealed = 0;
  updateArchitecture();
}
function updateArchitecture() {
  pendingFrame = 0;
  const { top, height } = architecture.getBoundingClientRect();
  const distance = innerHeight * .9 - top;
  const range = innerHeight * .36 + height * .72;
  const progress = still.matches ? 1 : Math.max(0, Math.min(1, distance / range));
  const count = Math.round(words.length * progress);
  while (revealed < count) words[revealed++].classList.add('is-read');
  while (revealed > count) words[--revealed].classList.remove('is-read');
}
function queueArchitecture() {
  if (!pendingFrame) pendingFrame = requestAnimationFrame(updateArchitecture);
}
window.addEventListener('scroll', queueArchitecture, { passive: true });
window.addEventListener('resize', queueArchitecture);
still.addEventListener('change', queueArchitecture);
document.fonts.ready.then(queueArchitecture);

// ---- Workspace setup: keep each step in focus for three seconds ---------------------------
const setup = document.getElementById('start');
if (setup) {
  const track = setup.querySelector('.start-steps');
  const steps = [...track.querySelectorAll('.start-step')];
  const playback = setup.querySelector('.start-playback');
  const compact = matchMedia('(max-width: 659px)');
  let active = 0, playing = !still.matches, visible = false, timer, settleTimer;

  function scheduleStep() {
    clearTimeout(timer);
    if (playing && visible && !document.hidden && !track.matches(':focus-within')) {
      timer = setTimeout(() => showStep((active + 1) % steps.length), 3000);
    }
  }
  function setPlaying(value) {
    playing = value;
    playback.toggleAttribute('data-paused', !playing);
    scheduleStep();
  }
  function leadingEdge(node) {
    const bounds = node.getBoundingClientRect();
    return root.dir === 'rtl' ? bounds.right : bounds.left;
  }
  function showStep(index, scroll = true) {
    active = index;
    steps.forEach((step, position) => {
      step.toggleAttribute('data-current', position === index);
      step.querySelector('button').setAttribute('aria-pressed', String(position === index));
    });
    if (compact.matches && scroll) {
      const distance = leadingEdge(steps[index]) - leadingEdge(track);
      track.scrollBy({ left: distance, behavior: still.matches ? 'instant' : 'smooth' });
    }
    scheduleStep();
  }

  setup.setAttribute('data-setup-rotation', '');
  playback.hidden = false;
  setPlaying(playing);
  steps.forEach((step, index) => step.querySelector('button').addEventListener('click', () => {
    setPlaying(false);
    showStep(index);
  }));
  playback.addEventListener('click', () => setPlaying(!playing));
  track.addEventListener('focusin', scheduleStep);
  track.addEventListener('focusout', () => queueMicrotask(scheduleStep));
  // Pause on a changed selection, so scrolling down the page keeps the loop running.
  track.addEventListener('scroll', () => {
    if (!compact.matches) return;
    clearTimeout(settleTimer);
    settleTimer = setTimeout(() => {
      const edge = leadingEdge(track);
      const nearest = steps.reduce((best, step, index) =>
        Math.abs(leadingEdge(step) - edge) < Math.abs(leadingEdge(steps[best]) - edge) ? index : best, active);
      if (nearest === active) return;
      setPlaying(false);
      showStep(nearest, false);
    }, 140);
  }, { passive: true });
  document.addEventListener('visibilitychange', scheduleStep);
  still.addEventListener('change', () => { if (still.matches) setPlaying(false); });
  compact.addEventListener('change', () => showStep(active));
  new MutationObserver(() => showStep(active)).observe(root, { attributeFilter: ['dir'] });
  new IntersectionObserver(([entry]) => {
    visible = entry.intersectionRatio >= .25;
    scheduleStep();
  }, { threshold: .25 }).observe(track);
}

// ---- Questions: answers open and close with their height -------------------------------
for (const details of document.querySelectorAll('.faq details')) {
  const summary = details.querySelector('summary'), body = details.querySelector('.faq__body');
  summary.addEventListener('click', (event) => {
    if (still.matches) return;
    event.preventDefault();
    if (details.dataset.moving) return;
    details.dataset.moving = '1';
    const opening = !details.open;
    if (opening) details.open = true;
    const height = body.scrollHeight;
    details.classList.toggle('is-open', opening);
    const run = body.animate(
      [{ height: opening ? '0px' : `${height}px`, opacity: opening ? 0 : 1 }, { height: opening ? `${height}px` : '0px', opacity: opening ? 1 : 0 }],
      { duration: 280, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' },
    );
    run.onfinish = () => { if (!opening) details.open = false; delete details.dataset.moving; };
  });
  details.classList.toggle('is-open', details.open);
}

// ---- Headings and pictures rise into place once, as they scroll in ---------------------
if (!still.matches && 'IntersectionObserver' in window) {
  root.classList.add('can-reveal');
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) if (entry.isIntersecting) { entry.target.classList.add('is-in'); seen.unobserve(entry.target); }
  }, { rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.reveal').forEach((node) => seen.observe(node));
}

// ---- Download: offer the visitor's own system first; the dock wakes as it scrolls in -----
{
  const agent = navigator.userAgent;
  const system = /Android|iPhone|iPad|iPod/.test(agent) || (/Macintosh/.test(agent) && navigator.maxTouchPoints > 1) ? 'web' : /Windows/.test(agent) ? 'win' : /Macintosh/.test(agent) ? 'mac' : 'web';
  for (const button of document.querySelectorAll('[data-dl]')) button.hidden = button.dataset.dl !== system;
  for (const link of document.querySelectorAll('[data-dl-also]')) link.hidden = link.dataset.dlAlso === system;
  const dock = document.querySelector('[data-dock]');
  if (!still.matches && 'IntersectionObserver' in window) {
    dock.classList.add('can-wake');
    const wake = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { dock.classList.add('is-awake'); wake.disconnect(); } }, { threshold: 0.6 });
    wake.observe(dock);
  }
}

// ---- Integrations: now and then a logo glides to an empty tile ---------------------------
const board = document.querySelector('[data-board]');
if (board && !still.matches) {
  const chips = [...board.querySelectorAll('.chip-logo')];
  const COLS = 10, ROWS = 3;
  let boardTimer;
  const hop = () => {
    const taken = new Set(chips.map((chip) => `${chip.style.getPropertyValue('--c')},${chip.style.getPropertyValue('--r')}`));
    const free = [];
    for (let c = 1; c <= COLS; c += 1) for (let r = 1; r <= ROWS; r += 1) if (!taken.has(`${c},${r}`)) free.push([c, r]);
    const chip = chips[Math.floor(Math.random() * chips.length)];
    const [c, r] = free[Math.floor(Math.random() * free.length)];
    chip.style.setProperty('--c', c); chip.style.setProperty('--r', r);
  };
  new IntersectionObserver(([entry]) => { clearInterval(boardTimer); if (entry.isIntersecting) boardTimer = setInterval(hop, 2200); }, { threshold: 0.3 }).observe(board);
}

// ---- Principles: the arrows move the track one card at a time --------------------------
const track = document.querySelector('.principles__track');
if (track) {
  const arrows = [...document.querySelectorAll('[data-principles]')];
  const step = () => track.querySelector('.principle').getBoundingClientRect().width;
  const update = () => {
    const max = track.scrollWidth - track.clientWidth, at = Math.abs(track.scrollLeft);
    arrows[0].disabled = at < 4; arrows[1].disabled = at > max - 4;
  };
  arrows.forEach((arrow) => arrow.addEventListener('click', () => {
    const forward = Number(arrow.dataset.principles);
    track.scrollBy({ left: forward * step() * (root.dir === 'rtl' ? -1 : 1), behavior: still.matches ? 'auto' : 'smooth' });
  }));
  track.addEventListener('scroll', update, { passive: true });
  addEventListener('resize', update);
  update();
}

render();

// Keep the chapter rail in step with the reading position. Its links also work without JS.
const chapters = [...document.querySelectorAll('.work-chapter')];
const chapterRail = document.querySelector('.work-rail');
const chapterLinks = [...(chapterRail?.querySelectorAll('a') ?? [])];
function markChapter(id) {
  for (const link of chapterLinks) {
    if (link.hash === '#' + id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
if (chapters.length && chapterRail) {
  const railAboveChapters = matchMedia('(max-width: 719px)');
  markChapter(chapters[0].id);
  let railVisible = false;
  let chapterFrame = 0;
  function queueChapter() {
    if (!railVisible || chapterFrame) return;
    chapterFrame = requestAnimationFrame(() => {
      chapterFrame = 0;
      const railEdge = railAboveChapters.matches ? chapterRail.getBoundingClientRect().bottom + 20 : 0;
      const readingLine = Math.max(window.innerHeight * .3, railEdge);
      let active = chapters[0];
      for (const chapter of chapters) {
        if (chapter.getBoundingClientRect().top > readingLine) break;
        active = chapter;
      }
      markChapter(active.id);
    });
  }
  const chapterObserver = new IntersectionObserver(([entry]) => {
    railVisible = entry.isIntersecting;
    queueChapter();
  });
  chapterObserver.observe(document.querySelector('.work-tour'));
  window.addEventListener('scroll', queueChapter, { passive: true });
  window.addEventListener('resize', queueChapter);
}

// Keep the fallback image if a drawing fails to load.
for (const image of document.querySelectorAll('[data-principle-art]')) {
  fetch(image.src).then(response => {
    if (!response.ok) return null;
    return response.text();
  }).then(markup => {
    if (!markup) return;
    const graphic = new DOMParser().parseFromString(markup, 'image/svg+xml').documentElement;
    if (graphic.localName !== 'svg') return;
    graphic.setAttribute('class', image.className);
    graphic.setAttribute('aria-hidden', 'true');
    graphic.setAttribute('focusable', 'false');
    image.replaceWith(graphic);
    if (graphic.querySelector('[data-globe]')) lens(graphic);
  }).catch(() => {});
}

// The globe's hover: dots near the pointer grow and brighten, as if seen through a lens.
function lens(graphic) {
  if (!matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
  const card = graphic.closest('.principle') ?? graphic;
  const dots = [...graphic.querySelectorAll('[data-globe] circle')].map(dot => ({ dot, x: +dot.getAttribute('cx'), y: +dot.getAttribute('cy'), base: +dot.getAttribute('fill-opacity') }));
  let frame = 0, point = null;
  const paint = () => {
    frame = 0;
    for (const { dot, x, y, base } of dots) {
      const near = point ? Math.exp(-((x - point.x) ** 2 + (y - point.y) ** 2) / (2 * 34 ** 2)) : 0;
      dot.style.transform = near > .02 ? `scale(${(1 + near * 2.2).toFixed(2)})` : '';
      dot.style.fillOpacity = near > .02 ? String(Math.min(1, base + near * .8)) : '';
    }
  };
  const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
  card.addEventListener('pointermove', event => {
    const box = graphic.getBoundingClientRect(), view = graphic.viewBox.baseVal;
    point = { x: view.x + ((event.clientX - box.left) / box.width) * view.width, y: view.y + ((event.clientY - box.top) / box.height) * view.height };
    queue();
  });
  card.addEventListener('pointerleave', () => { point = null; queue(); });
}
