// Every public page has two addresses: Arabic at the root and English under /en/.
// Search engines and AI crawlers read the language from the address, so each one is
// published as its own static page. The build and the browser share these helpers.

export const ORIGIN = 'https://deerapp.co';
// The documentation has its own address. Its pages are written with /docs/ paths (the
// Markdown links and the docs builder use them) and published at the root of this host.
export const DOCS_ORIGIN = 'https://docs.deerapp.co';
export const LOCALES = ['ar', 'en'];

// Every page address has an English twin. Assets, files (anything with an extension, such
// as /roadmap.json or /llms.txt) and the closed waitlist do not. New page folders need no
// change here.
function isPage(path) {
  const [route] = path.split(/[?#]/);
  if (!route.startsWith('/') || /^\/(?:en|assets|waitlist|cdn-cgi)(?:\/|$)/.test(route)) return false;
  return !/\.[a-z0-9]+$/i.test(route.split('/').pop());
}

// The Arabic path of any address, with or without the /en prefix.
export const basePath = path => (path === '/en' || path === '/en/' ? '/' : path.startsWith('/en/') ? path.slice(3) : path);

export function localePath(path, locale) {
  const base = basePath(path);
  return locale === 'en' && isPage(base) ? '/en' + base : base;
}

export const localeUrl = (path, locale) => ORIGIN + localePath(path, locale);

export const isDocsPath = path => /^\/(?:en\/)?docs(?:\/|$)/.test(path);
// '/docs/workspace/tasks/' is '/workspace/tasks/' on the docs host, and '/en/workspace/tasks/' in English.
export function docsPath(path, locale) {
  const route = basePath(path).replace(/^\/docs(?=\/|$)/, '') || '/';
  return localePath(route, locale);
}
export const docsUrl = (path, locale) => DOCS_ORIGIN + docsPath(path, locale);

// Point same-site page links at the page's own language.
export function localizeLinks(html, locale) {
  if (locale !== 'en') return html;
  return html.replace(/href="(\/[^"]*)"/g, (match, path) => (isPage(path) ? `href="${localePath(path, 'en')}"` : match));
}
