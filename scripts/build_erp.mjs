import { checkErp } from './check_erp.mjs';
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import { EN } from '../public/assets/landing_copy.js';
import { ERP_COPY, ERP_DESCRIPTION, ERP_TITLE } from '../public/assets/erp_copy.js';
import { escape, plans } from '../public/assets/product_content.js';
import { localePath, localizeLinks, ORIGIN } from '../public/assets/locale_paths.js';
import { swashHeaders } from '../public/assets/swash.js';
import { buildFooter } from './build_footer.mjs';
import { buildNavigation } from './build_navigation.mjs';
import { productFeatures } from './build_product_pages.mjs';
import { checkIcons, englishChrome, faqPage, htmlLanguage, iconLinks, organization, seoHead, softwareApplication, webPage, website } from './seo.mjs';

const ERP_ORIGIN = 'https://erp.deerapp.co';

function arabicVariant(source) {
  const question = '<details><summary><span data-i18n="fq11"></span><svg class="i i--sm" aria-hidden="true"><use href="#i-plus"/></svg></summary><div class="faq__body"><p data-i18n="fa11"></p></div></details>';
  const before = '<details><summary><span data-i18n="fq5">';
  if (!source.includes(before)) throw Error('ERP FAQ insertion point missing from the shared homepage.');
  source = source.replace(before, question + '\n        ' + before);
  const used = new Set();
  const replace = (key, previous) => {
    if (!(key in ERP_COPY.ar)) return previous;
    used.add(key);
    return escape(ERP_COPY.ar[key]);
  };
  const rendered = source
    .replace(/(<([a-z0-9]+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g,
      (match, open, tag, key, text, close) => open + replace(key, text) + close)
    .replace(/<[a-z0-9]+\b[^>]*\sdata-i18n-label="([^"]+)"[^>]*>/g,
      (tag, key) => tag.replace(/aria-label="([^"]*)"/, (_, text) => `aria-label="${replace(key, text)}"`));
  const unused = Object.keys(ERP_COPY.ar).filter(key => !used.has(key));
  if (unused.length) throw Error('ERP copy no longer matches the homepage: ' + unused.join(', '));
  return rendered;
}

// This host has only the two homepages. Product, pricing, comparison and other
// routes link to the same locale on the main website. Assets and homepage anchors
// stay local, so scripts, layout and navigation continue to work as before.
function externalizeLinks(html) {
  return html.replace(/href="(\/(?!\/)[^"]*)"/g, (match, path) => {
    if (/^(?:\/en)?\/(?:[?#].*)?$/.test(path) || /^\/(?:assets\/|favicon|apple_touch_icon|site\.webmanifest)/.test(path)) return match;
    return `href="${ORIGIN}${path}"`;
  });
}

function erpChrome(html) {
  return html
    .replaceAll('data-nav-en="Workspace">مساحة العمل', 'data-nav-en="ERP modules">وحدات النظام')
    .replaceAll('data-nav-en="Workspace tools">أدوات مساحة العمل', 'data-nav-en="Business tools">أدوات الأعمال');
}

export async function buildErpHome({ root, publishable, fontScript, email, version, englishLanding, faq, withIcons, directDocs }) {
  // Never publish fictional customer proof, even for the ERP preview build.
  const source = arabicVariant(publishable.replace(/^[ \t]*<(section|a)\b[^>]* data-placeholder="proof"[^>]*>[\s\S]*?<\/\1>\n?/gm, ''));
  const output = root + 'dist_erp/';
  await rm(output, { recursive: true, force: true });
  await mkdir(output + 'en/', { recursive: true });
  // Use the production-filtered, fully built assets (including the optional licensed font bundle).
  await cp(root + 'dist/assets', output + 'assets', { recursive: true });
  for (const file of ['favicon.ico', 'favicon.svg', 'favicon.png', 'favicon_32.png', 'favicon_16.png', 'apple_touch_icon.png', 'site.webmanifest', 'icon_192.png', 'icon_512.png', 'og_ar.png', 'og_en.png']) {
    await cp(root + 'dist/' + file, output + file);
  }
  const dictionary = { ...EN, ...ERP_COPY.en };
  for (const locale of ['ar', 'en']) {
    const address = ERP_ORIGIN + localePath('/', locale);
    const title = ERP_TITLE[locale], description = ERP_DESCRIPTION[locale];
    const graph = [
      organization(email, locale),
      { ...website(ERP_ORIGIN), name: 'Deer ERP', alternateName: ['دير ERP'] },
      { ...softwareApplication(locale, { plans, features: productFeatures(locale), version }),
        description, applicationSubCategory: locale === 'ar' ? 'تخطيط موارد المؤسسات' : 'Enterprise resource planning (ERP)' },
      ...webPage(locale, '/', { origin: ERP_ORIGIN, mainEntity: ORIGIN + '/#software', title, description }),
      { ...faqPage(locale, '/', faq(locale, source, dictionary)), '@id': address + '#faq' },
    ];
    const head = seoHead({ locale, path: '/', origin: ERP_ORIGIN, title, description, graph });
    const chrome = html => locale === 'en' ? englishChrome(erpChrome(html)) : erpChrome(html);
    let html = withIcons(htmlLanguage(source, locale))
      .replace('<html ', '<html data-site="erp" ')
      .replace(/<!-- SITE_SEO\b[^>]*-->/, head)
      .replace('<!-- SITE_NAVIGATION -->', chrome(buildNavigation()))
      .replace('<!-- SITE_FOOTER -->', chrome(buildFooter()))
      .replace('<!-- THMANYAH_WEBFONT -->', fontScript);
    if (locale === 'ar') html = html.replace(/<main\b[\s\S]*?<\/main>/, swashHeaders);
    else {
      const english = englishLanding(html, dictionary);
      if (english.missing.length) throw Error('ERP English landing missing copy: ' + english.missing.join(', '));
      html = english.html;
    }
    html = externalizeLinks(localizeLinks(directDocs(html, locale), locale));
    await writeFile(output + (locale === 'en' ? 'en/' : '') + 'index.html', html);
  }
  await writeFile(output + 'robots.txt', `User-agent: *\nAllow: /\nSitemap: ${ERP_ORIGIN}/sitemap.xml\n`);
  await writeFile(output + 'sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${['ar', 'en'].map(locale => `<url><loc>${ERP_ORIGIN + localePath('/', locale)}</loc><xhtml:link rel="alternate" hreflang="ar" href="${ERP_ORIGIN}/"/><xhtml:link rel="alternate" hreflang="en" href="${ERP_ORIGIN}/en/"/><xhtml:link rel="alternate" hreflang="x-default" href="${ERP_ORIGIN}/en/"/></url>`).join('\n')}\n</urlset>\n`);
  await writeFile(output + 'llms.txt', `# Deer ERP | دير ERP\n\n> ${ERP_DESCRIPTION.en}\n> ${ERP_DESCRIPTION.ar}\n\n${ERP_COPY.en.fa11}\n${ERP_COPY.ar.fa11}\n\n- [English ERP homepage](${ERP_ORIGIN}/en/)\n- [الصفحة العربية](${ERP_ORIGIN}/)\n- [Product, pricing and resources](${ORIGIN}/en/)\n- [Documentation](https://docs.deerapp.co/en/)\n`);
  await writeFile(output + '404.html', `<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex"><title>Deer ERP</title>${iconLinks}</head><body><h1>Page not found</h1><p><a href="/en/">Deer ERP</a> · <a href="/">دير ERP</a> · <a href="${ORIGIN}/en/">Deer website</a></p></body></html>`);
  await checkIcons([output]);
  await checkErp(root);
  console.log('Built the bilingual Deer ERP homepage in dist_erp/.');
}
