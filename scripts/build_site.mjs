import { buildFooter } from './build_footer.mjs';
import { buildNavigation } from './build_navigation.mjs';
import { buildProductPages } from './build_product_pages.mjs';
import { buildDocs } from './build_docs.mjs';
import { buildWebfonts } from './build_webfonts.mjs';
import { buildDiscovery } from './build_discovery.mjs';
import { swashHeaders } from '../public/assets/swash.js';
import { EN, PAGE_DESCRIPTION, PAGE_TITLE } from '../public/assets/landing_copy.js';
import { escape, lifetimePrice, plans } from '../public/assets/product_content.js';
import { localizeLinks } from '../public/assets/locale_paths.js';
import { englishChrome, faqPage, htmlLanguage, lastModified, organization, seoHead, softwareApplication, webPage, website } from './seo.mjs';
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
if(!landing.includes('<!-- SITE_NAVIGATION -->'))throw Error('Missing site navigation marker.');
if(production && /data-placeholder="proof"/.test(publishable))throw Error('Placeholder proof remains in the production landing page.');
await rm(root+'dist',{recursive:true,force:true});
await rm(root+'dist_docs',{recursive:true,force:true});
await mkdir(root+'dist');
await cp(root+'public',root+'dist',{
  recursive:true,
  filter:source=>!production || !source.startsWith(root+'public/assets/fonts/thmanyah'),
});
const fontScript = production ? await buildWebfonts(root) : '';
const seoMarker = /<!-- SITE_SEO\b[^>]*-->/;
if (!seoMarker.test(landing)) throw Error('Missing site SEO marker.');
// The release the docs describe is the App version the site presents.
const version = JSON.parse(await readFile(root + 'content/docs/sync.json', 'utf8')).app_version;
const email = contactEmail ?? 'team@deerapp.co';

// English landing copy is keyed by data-i18n names; Arabic is the static HTML.
function englishLanding(html) {
  const missing = new Set();
  const swap = (key, value) => (EN[key] === undefined ? (missing.add(key), value) : escape(EN[key]));
  html = html
    .replace(/(<([a-z0-9]+)\b[^>]*\sdata-i18n="([^"]+)"[^>]*>)([^<]*)(<\/\2>)/g, (match, open, tag, key, text, close) => open + swap(key, text) + close)
    .replace(/<[a-z0-9]+\b[^>]*\sdata-i18n-label="([^"]+)"[^>]*>/g, (tag, key) => tag.replace(/aria-label="([^"]*)"/, (attribute, text) => `aria-label="${swap(key, text)}"`))
    .replace(/<img\b[^>]*\sdata-i18n-alt="([^"]+)"[^>]*>/g, (tag, key) => tag.replace(/\salt="([^"]*)"/, (attribute, text) => ` alt="${swap(key, text)}"`))
    .replace(/<img\b[^>]*\sdata-shot="[^"]+"[^>]*>/g, tag => (/\sdata-locale=/.test(tag) ? tag : tag.replace(/(src="\/assets\/shots2\/[^"]*?)_ar_/, '$1_en_')));
  // Text that could not be swapped (nested markup) would stay Arabic on the English page.
  const left = [...html.matchAll(/\sdata-i18n="([^"]+)"[^>]*>[^<]*<(?!\/)/g)].map(match => match[1]).filter(key => EN[key] !== undefined);
  if (left.length) throw Error(`English landing text inside nested markup: ${left.join(', ')}`);
  return { html, missing: [...missing] };
}

const faq = locale => [1, 2, 3, 4, 5].map(index => {
  const arabic = key => publishable.match(new RegExp(`data-i18n="${key}">([^<]*)<`))?.[1];
  const read = key => (locale === 'en' ? EN[key] : arabic(key));
  return { question: read('fq' + index), answer: read('fa' + index) };
}).filter(item => item.question && item.answer);

function homeHead(locale) {
  const graph = [
    organization(email), website(),
    softwareApplication(locale, { plans, lifetimePrice, features: productFeatures(locale), version }),
    ...webPage(locale, '/', { title: PAGE_TITLE[locale], description: PAGE_DESCRIPTION[locale] }),
    faqPage(locale, '/', faq(locale)),
  ];
  // The home page keeps the brand card (public/og_ar.png and og_en.png).
  return seoHead({ locale, path: '/', title: PAGE_TITLE[locale], description: PAGE_DESCRIPTION[locale], graph, home: true });
}

const arabicHome = htmlLanguage(publishable, 'ar')
  .replace(/<main\b[\s\S]*?<\/main>/, swashHeaders)
  .replace(seoMarker, homeHead('ar'))
  .replace('<!-- SITE_NAVIGATION -->', buildNavigation())
  .replace('<!-- SITE_FOOTER -->', buildFooter())
  .replace('<!-- THMANYAH_WEBFONT -->', fontScript);
await writeFile(root + 'dist/index.html', arabicHome);
const english = englishLanding(htmlLanguage(publishable, 'en')
  .replace(seoMarker, homeHead('en'))
  .replace('<!-- SITE_NAVIGATION -->', englishChrome(buildNavigation()))
  .replace('<!-- SITE_FOOTER -->', englishChrome(buildFooter()))
  .replace('<!-- THMANYAH_WEBFONT -->', fontScript));
await mkdir(root + 'dist/en', { recursive: true });
await writeFile(root + 'dist/en/index.html', localizeLinks(english.html, 'en'));
if(production){
  const styles=await readFile(root+'dist/assets/arabic_font.css','utf8');
  const previewFontFiles=/,\n    url\(\/assets\/fonts\/thmanyahsans-[A-Za-z]+\.woff2\) format\("woff2"\)/g;
  await writeFile(root+'dist/assets/arabic_font.css',styles.replace(previewFontFiles,''));
}
// The waitlist has closed. Shared /waitlist/ links open the App's sign-up instead.
const signup='https://app.deerapp.co/signup';
await mkdir(root+'dist/waitlist',{recursive:true});
await writeFile(root+'dist/waitlist/index.html',`<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>دير · Deer</title><meta name="robots" content="noindex"><link rel="canonical" href="${signup}"><meta http-equiv="refresh" content="0; url=${signup}"></head><body><a href="${signup}">جرّب دير · Try Deer</a></body></html>`);
console.log('Built the Deer landing page in Arabic and English.');
// The blog has no published posts yet. Addresses of the unpublished drafts, once live, open the blog
// instead. Render keeps files from earlier deploys and skips redirect rules where a file exists, so
// these pages replace them. A draft that is published later is built over its page below.
for (const { path } of Object.values(draftPosts)) {
  for (const [prefix, lang, dir, label] of [['', 'ar', 'rtl', 'مدوّنة دير'], ['/en', 'en', 'ltr', 'Deer blog']]) {
    const blog = `${prefix}/blog/`;
    await mkdir(root + 'dist' + prefix + path, { recursive: true });
    await writeFile(root + 'dist' + prefix + path + 'index.html', `<!doctype html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8"><title>${label}</title><meta name="robots" content="noindex"><link rel="canonical" href="${blog}"><meta http-equiv="refresh" content="0; url=${blog}"></head><body><a href="${blog}">${label}</a></body></html>`);
  }
}
const product = await buildProductPages(root, endpoint.origin, landing, fontScript, contactEmail, version);
const docs = await buildDocs(root, fontScript);
const homeRoute = { path: '/', lastmod: lastModified(root, ['public/index.html', 'public/assets/landing_copy.js']) };
// The docs are served from docs.deerapp.co, with their own sitemap (see build_discovery.mjs).
await buildDiscovery(root, { routes: [homeRoute, ...product.routes], pages: product.pages, feeds: product.feeds, docs, email, version });
// The link preview cards the pages asked for; build_link_previews.mjs draws them from this list.
await writeCardList(root + '.cache/link_previews.json');
if (english.missing.length) console.warn(`English landing copy falls back to Arabic for: ${english.missing.join(', ')}`);
