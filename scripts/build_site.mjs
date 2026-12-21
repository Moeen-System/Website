import { buildErpHome } from './build_erp.mjs';
import { buildFooter } from './build_footer.mjs';
import { buildNavigation } from './build_navigation.mjs';
import { buildProductPages } from './build_product_pages.mjs';
import { buildDocs } from './build_docs.mjs';
import { buildWebfonts } from './build_webfonts.mjs';
import { checkDiscovery } from './check_discovery.mjs';
import { buildDiscovery } from './build_discovery.mjs';
import { swashHeaders } from '../public/assets/swash.js';
import { EN, PAGE_DESCRIPTION, PAGE_TITLE } from '../public/assets/landing_copy.js';
import { escape, plans } from '../public/assets/product_content.js';
import { docsUrl, localizeLinks } from '../public/assets/locale_paths.js';
import { ICON_VERSION, checkIcons, englishChrome, faqPage, htmlLanguage, iconLinks, themeColor, lastModified, organization, seoHead, softwareApplication, webPage, website } from './seo.mjs';
import { productFeatures } from './build_product_pages.mjs';
import { draftPosts } from '../public/assets/site_content.js';
import { writeCardList } from './link_previews.mjs';
import { readFile, writeFile, mkdir, cp, rm } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
const root=fileURLToPath(new URL('../',import.meta.url));
try{process.loadEnvFile(root+'.env');}catch(error){if(error.code!=='ENOENT')throw error;}
// WAITLIST_API_URL keeps its Render name; the site now uses only its origin, the App, for public feeds.
const endpoint=new URL(process.env.WAITLIST_API_URL??'');
if(endpoint.pathname!=='/api/public/actions'||endpoint.username||endpoint.password||endpoint.search||endpoint.hash)throw Error('Invalid App public actions URL.');
if(endpoint.protocol!=='https:'&&!['localhost','127.0.0.1'].includes(endpoint.hostname))throw Error('HTTPS is required.');
const contactEmail = process.env.TEAM_EMAIL?.trim() || undefined;
if (contactEmail && (contactEmail.length > 254 || !/^[a-z0-9][a-z0-9._+-]*@[a-z0-9.-]+\.[a-z]{2,}$/i.test(contactEmail))) throw Error('Invalid team email address.');
// Keep fictional customer proof in the local preview only.
const production=Boolean(process.env.RENDER);
const landing=await readFile(root+'public/index.html','utf8');
const publishable=production
  ? landing.replace(/^[ \t]*<(section|a)\b[^>]* data-placeholder="proof"[^>]*>[\s\S]*?<\/\1>\n?/gm,'')
  : landing;
if(!landing.includes('<!-- SITE_ICONS -->'))throw Error('Missing site icons marker.');
if(!landing.includes('<!-- SITE_NAVIGATION -->'))throw Error('Missing site navigation marker.');
if(production && /data-placeholder="proof"/.test(publishable))throw Error('Placeholder proof remains in the production landing page.');
await rm(root+'dist',{recursive:true,force:true});
await rm(root+'dist_docs',{recursive:true,force:true});
await mkdir(root+'dist');
await cp(root+'public',root+'dist',{
  recursive:true,
  filter:source=>!production || !source.startsWith(root+'public/assets/fonts/thmanyah'),
});
// The checkout page is copied as it is; give it the shared icon links.
const checkout = await readFile(root + 'dist/checkout/index.html', 'utf8');
await writeFile(root + 'dist/checkout/index.html', checkout.replace('<!-- SITE_ICONS -->', themeColor(false) + '\n' + iconLinks));
const fontScript = production ? await buildWebfonts(root) : '';
const seoMarker = /<!-- SITE_SEO\b[^>]*-->/;
if (!seoMarker.test(landing)) throw Error('Missing site SEO marker.');
// Use the same validated public feed as the changelog. The docs sync can lag a release.
const product = await buildProductPages(root, endpoint.origin, landing, fontScript, contactEmail);
const version = product.feeds.changelog?.releases[0]?.version;
const email = contactEmail ?? 'team@deerapp.co';

// English landing copy is keyed by data-i18n names; Arabic is the static HTML.
function englishLanding(html, dictionary = EN) {
  const missing = new Set();
  const swap = (key, value) => (dictionary[key] === undefined ? (missing.add(key), value) : escape(dictionary[key]));
  html = html
    .replace('/assets/mobile/hand-ar.webp', '/assets/mobile/hand-en.webp')
    .replace(/(<([a-z0-9]+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (match, open, tag, key, text, close) => open + swap(key, text) + close)
    .replace(/<[a-z0-9]+\b[^>]*\sdata-i18n-label="([^"]+)"[^>]*>/g, (tag, key) => tag.replace(/aria-label="([^"]*)"/, (attribute, text) => `aria-label="${swap(key, text)}"`))
    .replace(/<img\b[^>]*\sdata-i18n-alt="([^"]+)"[^>]*>/g, (tag, key) => tag.replace(/\salt="([^"]*)"/, (attribute, text) => ` alt="${swap(key, text)}"`))
    .replace(/<img\b[^>]*\sdata-shot="[^"]+"[^>]*>/g, tag => (/\sdata-locale=/.test(tag) ? tag : tag.replace(/(src="\/assets\/shots2\/[^"]*?)_ar_/, '$1_en_')))
    .replace(/<(?:img|source)\b[^>]*\sdata-app="[^"]+"[^>]*>/g, tag => tag.replace(/(src(?:set)?="\/assets\/app_shots\/[^"]*?)_ar_/, '$1_en_'));
  // Text that could not be swapped (nested markup) would stay Arabic on the English page.
  const left = [...html.matchAll(/\sdata-i18n="([^"]+)"[^>]*>[^<]*<(?!\/)/g)].map(match => match[1]).filter(key => dictionary[key] !== undefined);
  if (left.length) throw Error(`English landing text inside nested markup: ${left.join(', ')}`);
  return { html, missing: [...missing] };
}

const faq = (locale, source = publishable, dictionary = EN) => Array.from(source.matchAll(/data-i18n="fq(\d+)"/g), ([, index]) => {
  const arabic = key => source.match(new RegExp(`data-i18n="${key}">([^<]*)<`))?.[1];
  const read = key => (locale === 'en' ? dictionary[key] : arabic(key));
  return { question: read('fq' + index), answer: read('fa' + index) };
}).filter(item => item.question && item.answer);

function homeHead(locale) {
  const graph = [
    organization(email, locale), website(),
    softwareApplication(locale, { plans, features: productFeatures(locale), version }),
    ...webPage(locale, '/', { mainEntity: '/#software', title: PAGE_TITLE[locale], description: PAGE_DESCRIPTION[locale] }),
    faqPage(locale, '/', faq(locale)),
  ];
  // Register the two logo cards at their established root PNG addresses.
  return seoHead({ locale, path: '/', title: PAGE_TITLE[locale], description: PAGE_DESCRIPTION[locale], graph, preview: {} });
}

const withIcons = html => html.replace('<!-- SITE_ICONS -->', themeColor(false) + '\n' + iconLinks);
const arabicHome = withIcons(htmlLanguage(publishable, 'ar'))
  .replace(/<main\b[\s\S]*?<\/main>/, swashHeaders)
  .replace(seoMarker, homeHead('ar'))
  .replace('<!-- SITE_NAVIGATION -->', buildNavigation())
  .replace('<!-- SITE_FOOTER -->', buildFooter())
  .replace('<!-- THMANYAH_WEBFONT -->', fontScript);
const directDocs = (html, locale) => html.replace(/href="(\/docs\/[^"]*)"/g, (_, path) => `href="${docsUrl(path, locale)}"`);
await writeFile(root + 'dist/index.html', directDocs(arabicHome, 'ar'));
const english = englishLanding(withIcons(htmlLanguage(publishable, 'en'))
  .replace(seoMarker, homeHead('en'))
  .replace('<!-- SITE_NAVIGATION -->', englishChrome(buildNavigation()))
  .replace('<!-- SITE_FOOTER -->', englishChrome(buildFooter()))
  .replace('<!-- THMANYAH_WEBFONT -->', fontScript));
await mkdir(root + 'dist/en', { recursive: true });
await writeFile(root + 'dist/en/index.html', localizeLinks(directDocs(english.html, 'en'), 'en'));
if(production){
  const styles=await readFile(root+'dist/assets/arabic_font.css','utf8');
  const previewFontFiles=/,\n    url\(\/assets\/fonts\/thmanyahsans-[A-Za-z]+\.woff2\) format\("woff2"\)/g;
  await writeFile(root+'dist/assets/arabic_font.css',styles.replace(previewFontFiles,''));
}
// Render serves dist/404.html for any address that matches no file or route, with a 404 status.
const sprite=[...landing.matchAll(/<symbol id="i-(?:moon|sun|arrow|check|plus|minus|chev|menu|lang|desktop|mail|docs|globe)"[\s\S]*?<\/symbol>/g)].map(([symbol])=>symbol).join('');
const notFoundBody=(locale)=>{
  const ar=locale==='ar';
  const text=ar
    ?{title:'هذه الصفحة غير موجودة',body:'ربما تغيّر الرابط أو لم يعد موجوداً. هذه بعض الأماكن التي قد تبحث عنها.',home:'الصفحة الرئيسية',app:'افتح دير',pricing:'الأسعار',docs:'الدليل',changelog:'سجل التحديثات',status:'حالة النظام',contact:'الدعم'}
    :{title:'This page does not exist',body:'The link may have changed or the page was removed. Here are some places you might be looking for.',home:'Home',app:'Open Deer',pricing:'Pricing',docs:'Docs',changelog:'Changelog',status:'System status',contact:'Support'};
  const base=ar?'':'/en';
  return `<div class="not-found__card" data-locale="${locale}"${ar?'':' hidden'}>
    <p class="not-found__code" aria-hidden="true">404</p>
    <img class="not-found__mark" src="/favicon.svg?v=${ICON_VERSION}" alt="" width="44" height="44">
    <h1>${text.title}</h1>
    <p>${text.body}</p>
    <p class="not-found__path" data-path></p>
    <div class="btn-row">
      <a class="btn btn--solid btn--lg" href="${base}/"><span>${text.home}</span><span class="btn__arrow" aria-hidden="true"><svg class="i i--xs flip"><use href="#i-arrow"/></svg></span></a>
      <a class="btn btn--ghost btn--lg" href="https://app.deerapp.co/">${text.app}</a>
    </div>
    <ul class="not-found__links">
      <li><a href="${base}/pricing/">${text.pricing}</a></li>
      <li><a href="https://docs.deerapp.co${ar?'/':'/en/'}">${text.docs}</a></li>
      <li><a href="${base}/changelog/">${text.changelog}</a></li>
      <li><a href="${base}/status/">${text.status}</a></li>
      <li><a href="${base}/company/support/">${text.contact}</a></li>
    </ul>
  </div>`;
};
await writeFile(root+'dist/404.html',`<!doctype html>
<html lang="ar" dir="rtl" data-theme="light">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>الصفحة غير موجودة · دير</title>
<meta name="robots" content="noindex">
${iconLinks}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=IBM+Plex+Sans+Arabic:wght@400;500;600&amp;family=Newsreader:opsz,wght@6..72,400&amp;family=JetBrains+Mono:wght@400&amp;display=swap" rel="stylesheet">
<script src="/assets/prefs.js"></script>
<link rel="stylesheet" href="/assets/arabic_font.css">
${fontScript}
<link rel="stylesheet" href="/assets/landing.css">
<link rel="stylesheet" href="/assets/not_found.css">
<script type="module" src="/assets/not_found.js"></script>
</head>
<body>
<svg width="0" height="0" class="sprite" aria-hidden="true">${sprite}</svg>
${buildNavigation('not_found')}
<main id="main" class="not-found" tabindex="-1">
  ${notFoundBody('ar')}
  ${notFoundBody('en')}
</main>
${buildFooter('not_found')}
</body>
</html>
`);
// The waitlist has closed. Shared /waitlist/ links open the App's sign-up instead.
const signup='https://app.deerapp.co/signup';
await mkdir(root+'dist/waitlist',{recursive:true});
await writeFile(root+'dist/waitlist/index.html',`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>دير · Deer</title><meta name="robots" content="noindex">${iconLinks}<link rel="canonical" href="${signup}"><meta http-equiv="refresh" content="0; url=${signup}"></head><body><a href="${signup}">جرّب دير · Try Deer</a></body></html>`);
console.log('Built the Deer landing page in Arabic and English.');
// The blog has no published posts yet. Addresses of the unpublished drafts, once live, open the blog
// instead. Render keeps files from earlier deploys and skips redirect rules where a file exists, so
// these pages replace them. A draft that is published later is built over its page below.
for (const { path } of Object.values(draftPosts)) {
  for (const [prefix, lang, dir, label] of [['', 'ar', 'rtl', 'مدوّنة دير'], ['/en', 'en', 'ltr', 'Deer blog']]) {
    const blog = `${prefix}/blog/`;
    await mkdir(root + 'dist' + prefix + path, { recursive: true });
    await writeFile(root + 'dist' + prefix + path + 'index.html', `<!doctype html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8"><title>${label}</title><meta name="robots" content="noindex">${iconLinks}<link rel="canonical" href="${blog}"><meta http-equiv="refresh" content="0; url=${blog}"></head><body><a href="${blog}">${label}</a></body></html>`);
  }
}
const docs = await buildDocs(root, fontScript);
const homeRoute = { path: '/', lastmod: lastModified(root, ['public/index.html', 'public/assets/landing_copy.js']) };
// The docs are served from docs.deerapp.co, with their own sitemap (see build_discovery.mjs).
await buildDiscovery(root, { routes: [homeRoute, ...product.routes], pages: product.pages, feeds: product.feeds, docs, email, version, faq });
// The link preview cards the pages asked for; build_link_previews.mjs draws them from this list.
await writeCardList(root + '.cache/link_previews.json');
if (english.missing.length) console.warn(`English landing copy falls back to Arabic for: ${english.missing.join(', ')}`);
// Every page on both hosts must carry the current favicon links.
await checkIcons([root + 'dist/', root + 'dist_docs/']);
await checkDiscovery(root, version);

if (process.argv.includes('--erp')) {
  await buildErpHome({ root, publishable, fontScript, email, version, englishLanding, faq, withIcons, directDocs });
}
