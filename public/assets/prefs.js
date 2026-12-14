// Runs in <head> before the first paint: applies the saved language and theme so the
// page never flashes the wrong one. The docs share these keys.
(function () {
  // deerapp.co replaced moeen.dev. Render still answers the old name from this same site, so
  // visitors continue on the same page at the new address. Every page's canonical link
  // already names deerapp.co, which tells search engines to merge the two.
  if (/(^|\.)moeen\.dev$/.test(location.hostname)) {
    location.replace('https://deerapp.co' + location.pathname + location.search + location.hash);
    return;
  }
  var root = document.documentElement, locale = 'ar', theme = 'light', KEY = 'moeen.landing.locale';
  var savedLocale = null;
  try {
    savedLocale = localStorage.getItem(KEY);
    var savedTheme = localStorage.getItem('moeen.landing.theme');
    if (savedLocale === 'en' || savedLocale === 'ar') locale = savedLocale;
    if (savedTheme === 'dark' || savedTheme === 'light') theme = savedTheme;
  } catch (error) {}
  // A shared link can ask for a language: deerapp.co/?lang=en
  var asked = new URLSearchParams(location.search).get('lang');
  if (asked === 'en' || asked === 'ar') {
    locale = asked;
    try { localStorage.setItem(KEY, locale); } catch (error) {}
  } else asked = null;
  // Pages published in both languages carry the language in their address: Arabic at the
  // root and English under /en/. Their <link rel="alternate"> tags name the other one.
  var pageLocale = root.getAttribute('data-page-locale');
  function twin(next) {
    var link = document.querySelector('link[rel="alternate"][hreflang="' + next + '"]');
    return link && new URL(link.href).pathname;
  }
  // The language buttons call this; it opens the other address and reports whether it did.
  window.deerLanguage = function (next) {
    try { localStorage.setItem(KEY, next); } catch (error) {}
    var path = pageLocale && next !== pageLocale && twin(next);
    if (path) location.assign(path + location.hash);
    return Boolean(path);
  };
  if (pageLocale) {
    // A ?lang= link opens the matching address. Readers who chose English on this device
    // also move on from an Arabic address; an /en/ address is always kept as it is.
    var wanted = asked || (pageLocale === 'ar' && savedLocale === 'en' ? 'en' : null);
    var path = wanted && wanted !== pageLocale && twin(wanted);
    if (path) location.replace(path + location.hash);
    locale = pageLocale;
  }
  // A page can hold one look whatever the saved theme: the architecture page is always black.
  if (root.dataset.themeLock) theme = root.dataset.themeLock;
  root.dataset.theme = theme;
  root.classList.add('js');
  if (locale === 'en' && !pageLocale) {
    root.lang = 'en';
    root.dir = 'ltr';
    root.classList.add('i18n-pending');
  }
})();

// Only the App authenticates people. This optional preference says the browser has
// visited a signed-in workspace before. The App root handles active and expired sessions.
(function () {
  const signup = 'https://app.deerapp.co/signup';
  const app = 'https://app.deerapp.co/';
  const original = new WeakMap();

  let request = 0;
  async function refreshGreeting(returning) {
    const slots = document.querySelectorAll('.nav__welcome');
    const id = ++request;
    for (const slot of slots) {
      slot.hidden = true;
      slot.querySelector('bdi').textContent = '';
    }
    if (!returning || !slots.length || location.origin !== 'https://deerapp.co') return;
    try {
      const response = await fetch(app + 'api/website/greeting', {
        credentials: 'include', cache: 'no-store', redirect: 'error', referrerPolicy: 'no-referrer',
        signal: AbortSignal.timeout(4000),
      });
      if (!response.ok) return;
      const { firstName } = await response.json();
      if (id !== request || typeof firstName !== 'string' || !firstName || firstName.length > 64) return;
      for (const slot of slots) {
        slot.querySelector('bdi').textContent = firstName;
        slot.hidden = false;
      }
    } catch { /* A missing preference or a slow connection leaves the normal navigation. */ }
  }

  function accountLinks() {
    let returning = false;
    try {
      returning = document.cookie.split(';').some(part => part.trim() === '__Secure-deer_returning=1');
    } catch { /* Storage blocked. Keep the public sign-up path. */ }

    for (const link of document.querySelectorAll('a[data-try-deer]')) {
      const saved = original.get(link);
      if (returning && !saved) {
        const secondary = link.parentElement.querySelector(`:scope > a[href="${app}"]`);
        const arrow = link.querySelector('.btn__arrow');
        original.set(link, { nodes: [...link.childNodes], secondary });
        if (secondary) secondary.style.display = 'none';
        link.href = app;
        link.replaceChildren(document.documentElement.lang === 'en' ? 'Sign in' : 'تسجيل الدخول');
        if (arrow) link.append(arrow);
      } else if (!returning && saved) {
        link.href = signup;
        link.replaceChildren(...saved.nodes);
        if (saved.secondary) saved.secondary.style.removeProperty('display');
        original.delete(link);
      }
    }
    return returning;
  }

  window.deerAccountLinks = accountLinks;
  const refresh = () => refreshGreeting(accountLinks());
  document.addEventListener('DOMContentLoaded', refresh);
  window.addEventListener('pageshow', event => { if (event.persisted) refresh(); });
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) refresh();
  });
})();
