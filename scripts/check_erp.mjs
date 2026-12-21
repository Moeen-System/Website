import { readFile, access } from 'node:fs/promises';
import { localePath, ORIGIN } from '../public/assets/locale_paths.js';

const ERP_ORIGIN = 'https://erp.deerapp.co';

// Test both fully rendered pages, including the links that leave the separate
// ERP host for the shared public site. This is also run during the Render build.
export async function checkErp(root) {
  const folder = root + 'dist_erp/';
  for (const locale of ['ar', 'en']) {
    const route = localePath('/', locale);
    const html = await readFile(folder + (locale === 'en' ? 'en/' : '') + 'index.html', 'utf8');
    const address = ERP_ORIGIN + route;
    const assert = (pass, detail) => { if (!pass) throw Error(`ERP ${locale}: ${detail}`); };
    assert(html.includes('data-site="erp"'), 'browser variant marker missing');
    assert(html.includes(`lang="${locale}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}"`), 'incorrect reading direction');
    assert(html.includes(`rel="canonical" href="${address}"`), 'canonical points off the ERP host');
    for (const lang of ['ar', 'en']) assert(html.includes(`hreflang="${lang}" href="${ERP_ORIGIN + localePath('/', lang)}"`), 'language switch points off the ERP host');
    assert(/<h1\b[^>]*>[\s\S]*?ERP[\s\S]*?<\/h1>/.test(html), 'ERP missing from hero');
    assert(!html.includes('data-placeholder="proof"'), 'fictional customer proof included');
    assert(html.includes('data-i18n="fq11"') && html.includes('data-i18n="fa11"'), 'ERP scope FAQ missing');
    assert(html.includes('https://app.deerapp.co/signup'), 'signup link missing');
    assert(html.includes(`href="${ORIGIN}${localePath('/pricing/', locale)}"`), 'pricing link not localized to main host');
    const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
    const paths = new Set();
    for (const [, value] of html.matchAll(/\s(?:href|src|srcset|data-light|data-dark)="((?:\/|#)[^"]*)"/g)) {
      const url = new URL(value, address);
      if (url.hash && url.pathname === route) assert(ids.has(decodeURIComponent(url.hash.slice(1))), 'missing anchor ' + value);
      if (url.pathname === '/' || url.pathname === '/en/') continue;
      if (url.origin === ERP_ORIGIN) paths.add(url.pathname);
    }
    for (const path of paths) {
      try { await access(folder + path.slice(1)); }
      catch { throw Error(`ERP ${locale}: broken local asset or route ${path}`); }
    }
    const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]*)<\/script>/)[1])['@graph'];
    assert(graph.some(node => node['@type'] === 'WebPage' && node.url === address), 'structured page data has incorrect origin');
    const faq = graph.find(node => node['@type'] === 'FAQPage');
    assert(faq['@id'] === address + '#faq' && faq.mainEntity.length === [...html.matchAll(/data-i18n="fq\d+"/g)].length, 'ERP FAQ markup and structured data disagree');
  }
  console.log('Verified ERP homepages, localized navigation, anchors, assets and structured data.');
}
