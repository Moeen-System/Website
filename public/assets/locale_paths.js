// Every public page has two addresses: Arabic at the root and English under /en/.
// Search engines and AI crawlers read the language from the address, so each one is
// published as its own static page. The build and the browser share these helpers.

export const ORIGIN = 'https://deerapp.co';
export const LOCALES = ['ar', 'en'];

// Paths that have an English twin. Assets, feeds and redirect stubs do not.
const localized = /^\/(?:$|#|product\/|ai\/|company\/|blog\/|docs\/|pricing\/|roadmap\/|changelog\/)/;

// The Arabic path of any address, with or without the /en prefix.
export const basePath = path => (path === '/en' || path === '/en/' ? '/' : path.startsWith('/en/') ? path.slice(3) : path);

export function localePath(path, locale) {
  const base = basePath(path);
  return locale === 'en' && localized.test(base) ? '/en' + base : base;
}

export const localeUrl = (path, locale) => ORIGIN + localePath(path, locale);

// Point same-site page links at the page's own language.
export function localizeLinks(html, locale) {
  if (locale !== 'en') return html;
  return html.replace(/href="(\/[^"]*)"/g, (match, path) => (localized.test(path) ? `href="${localePath(path, 'en')}"` : match));
}
