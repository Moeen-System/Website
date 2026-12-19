// Search and answer-engine metadata shared by every page builder: titles, canonical and
// hreflang links, social cards, structured data, and the switch of shared chrome to English.
import { execFileSync } from 'node:child_process';
import { DOCS_ORIGIN, ORIGIN, localePath, localeUrl } from '../public/assets/locale_paths.js';
import { escape } from '../public/assets/product_content.js';
import { previewCard } from './link_previews.mjs';
import { SOCIAL_PROFILES, X_HANDLE } from '../public/assets/social_links.js';

export const SITE_NAME = 'دير · Deer';
const CARD = {
  ar: { image: '/og_ar.png', alt: 'دير', og: 'ar_AR' },
  en: { image: '/og_en.png', alt: 'Deer', og: 'en_US' },
};
const ROBOTS = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

// Owners add these in Render to prove the site to Google Search Console, Bing Webmaster
// Tools (which also feeds ChatGPT search and Copilot) and Yandex.
const VERIFICATION = [
  ['google-site-verification', 'GOOGLE_SITE_VERIFICATION'],
  ['msvalidate.01', 'BING_SITE_VERIFICATION'],
  ['yandex-verification', 'YANDEX_VERIFICATION'],
];
const verification = origin => VERIFICATION
  .map(([name, key]) => [name, process.env[origin === DOCS_ORIGIN ? 'DOCS_' + key : key]?.trim()])
  .filter(([, value]) => value && /^[\w-]{6,120}$/.test(value))
  .map(([name, value]) => `<meta name="${name}" content="${value}">`).join('\n');

const json = data => JSON.stringify(data).replaceAll('<', '\\u003c');

/**
 * Head tags for one language of one page. `path` is the Arabic path on `origin`; the English
 * twin is derived from it. Pages with `twin: false` exist in one address only (no hreflang).
 * `preview` describes the page's own link preview card (see link_previews.mjs).
 */
export function seoHead({ locale, path, title, description, type = 'website', image, imageAlt, graph = [], twin = true, markdown, origin = ORIGIN, preview }) {
  const card = CARD[locale];
  const address = (route, lang) => origin + (twin ? localePath(route, lang) : route);
  const url = address(path, locale);
  const drawn = preview && previewCard({ path, locale, title, description, url, ...preview });
  const picture = drawn?.image ?? image ?? ORIGIN + card.image;
  const alt = drawn?.imageAlt ?? imageAlt ?? card.alt;
  const alternates = twin ? [
    ['ar', address(path, 'ar')], ['en', address(path, 'en')], ['x-default', address(path, 'en')],
  ].map(([lang, href]) => `<link rel="alternate" hreflang="${lang}" href="${href}">`).join('\n') : '';
  const other = locale === 'ar' ? 'en' : 'ar';
  return [
    `<title>${escape(title)}</title>`,
    `<meta name="description" content="${escape(description)}">`,
    `<meta name="robots" content="${ROBOTS}">`,
    path === '/' ? verification(origin) : '',
    `<link rel="canonical" href="${url}">`,
    alternates,
    markdown ? `<link rel="alternate" type="text/markdown" href="${origin}${markdown}" title="Markdown">` : '',
    `<link rel="describedby" type="text/plain" href="${origin}/llms.txt" title="llms.txt">`,
    `<meta property="og:type" content="${type}">`,
    `<meta property="og:site_name" content="${SITE_NAME}">`,
    `<meta property="og:title" content="${escape(title)}">`,
    `<meta property="og:description" content="${escape(description)}">`,
    `<meta property="og:url" content="${url}">`,
    `<meta property="og:locale" content="${card.og}">`,
    twin ? `<meta property="og:locale:alternate" content="${CARD[other].og}">` : '',
    `<meta property="og:image" content="${picture}">`,
    image && !drawn ? '' : '<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${escape(alt)}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:site" content="${X_HANDLE}">`,
    `<meta name="twitter:title" content="${escape(title)}">`,
    `<meta name="twitter:description" content="${escape(description)}">`,
    `<meta name="twitter:image" content="${picture}">`,
    `<meta name="twitter:image:alt" content="${escape(alt)}">`,
    graph.length ? `<script type="application/ld+json">${json({ '@context': 'https://schema.org', '@graph': graph })}</script>` : '',
  ].filter(Boolean).join('\n');
}

// ---- Icons ----------------------------------------------------------------------------

// Bump ICON_VERSION whenever a favicon file changes, so browsers and Safari drop the cached icon.
export const ICON_VERSION = 'deer_3';
const v = '?v=' + ICON_VERSION;
// Every page, redirect stubs included, carries the full set: SVG for modern browsers, PNG for Safari and
// older browsers, the .ico some crawlers and readers request, the Apple touch icon and the manifest.
export const iconLinks = [
  `<link rel="icon" href="/favicon.ico${v}" sizes="48x48">`,
  `<link rel="icon" type="image/svg+xml" href="/favicon.svg${v}">`,
  `<link rel="icon" type="image/png" sizes="32x32" href="/favicon_32.png${v}">`,
  `<link rel="icon" type="image/png" sizes="16x16" href="/favicon_16.png${v}">`,
  `<link rel="apple-touch-icon" href="/apple_touch_icon.png${v}">`,
  `<link rel="manifest" href="/site.webmanifest${v}">`,
].join('\n');
/** The browser bar colour: black on dark-only pages, otherwise light or black with the system theme. */
export const themeColor = dark => (dark
  ? '<meta name="theme-color" content="#000000">'
  : '<meta name="theme-color" content="#fafafa">');
/** Fails the build when a built page lacks the current icon links. */
export async function checkIcons(folders) {
  const { readdir, readFile } = await import('node:fs/promises');
  const missing = [];
  for (const folder of folders) {
    for (const file of await readdir(folder, { recursive: true })) {
      if (!file.endsWith('.html')) continue;
      const html = await readFile(folder + file, 'utf8');
      if (!html.includes(`/favicon.svg${v}`) || !html.includes(`/favicon_32.png${v}`) || !html.includes('rel="apple-touch-icon"')) missing.push(folder.split('/').at(-2) + '/' + file);
    }
  }
  if (missing.length) throw Error(`Pages without the current favicon links: ${missing.join(', ')}`);
}

// Redirect stubs and other pages that should pass their signal on and stay out of results.
export const noindex = '<meta name="robots" content="noindex, follow">';

// ---- Structured data ------------------------------------------------------------------

const ID = { org: ORIGIN + '/#organization', app: ORIGIN + '/#software' };
const ref = id => ({ '@id': id });

// Deer is a web product open to teams everywhere, written first for the Arabic-speaking region.
const MENA = ['Saudi Arabia', 'United Arab Emirates', 'Qatar', 'Kuwait', 'Bahrain', 'Oman', 'Jordan', 'Egypt', 'Iraq', 'Lebanon', 'Palestine', 'Syria', 'Yemen', 'Morocco', 'Algeria', 'Tunisia', 'Libya', 'Sudan', 'Mauritania'];
const areaServed = [
  { '@type': 'Place', name: 'Worldwide' },
  { '@type': 'Place', name: 'Middle East and North Africa' },
  ...MENA.map(name => ({ '@type': 'Country', name })),
];

export function organization(email, locale) {
  return {
    '@type': 'Organization', '@id': ID.org,
    name: 'Deer', alternateName: ['دير', 'Deer App', 'deerapp.co'],
    url: ORIGIN + '/',
    description: locale === 'ar'
      ? 'دير (Deer) على deerapp.co مساحة عمل للفرق تجمع المحادثات والمهام والمشاريع والمستندات والبريد والعملاء، صُمّمت بالعربية من البداية.'
      : 'Deer (دير) is Arabic-first team collaboration and work management software at deerapp.co, with chat, tasks, projects, documents, connected email and CRM.',
    mainEntityOfPage: localeUrl('/company/about/', locale),
    logo: { '@type': 'ImageObject', url: ORIGIN + '/apple_touch_icon.png', width: 180, height: 180 },
    email,
    contactPoint: [{ '@type': 'ContactPoint', contactType: 'customer support', email, availableLanguage: ['ar', 'en'] }],
    areaServed,
    knowsLanguage: ['ar', 'en'],
    sameAs: SOCIAL_PROFILES.map(profile => profile.url),
  };
}

export function website(origin = ORIGIN) {
  return {
    '@type': 'WebSite', '@id': origin + '/#website', url: origin + '/',
    name: origin === ORIGIN ? 'Deer' : 'Deer Docs',
    alternateName: origin === ORIGIN ? ['دير', 'Deer App'] : ['دليل دير'],
    inLanguage: ['ar', 'en'], publisher: ref(ID.org),
  };
}

const APP_COPY = {
  ar: {
    name: 'دير',
    description: 'دير (Deer) على deerapp.co مساحة عمل للفرق تجمع المحادثات والمهام والمشاريع والمستندات والاجتماعات والبريد والعملاء بواجهتين عربية وإنجليزية. يعمل الذكاء الاصطناعي ضمن صلاحيات الفريق.',
    category: 'مساحة عمل بالذكاء الاصطناعي',
  },
  en: {
    name: 'Deer',
    description: 'Deer (دير) at deerapp.co is an Arabic-first team workspace for chat, tasks, projects, documents, meetings, connected email and CRM. AI acts within the team’s permissions.',
    category: 'AI workspace',
  },
};

/** `plans` mirror the App's seat prices in USD cents. */
export function softwareApplication(locale, { plans, features, version }) {
  const text = APP_COPY[locale];
  const usd = cents => (cents / 100).toFixed(2);
  const offer = (plan, yearly = false) => {
    const price = usd(yearly ? plan.annual * 12 : plan.monthly);
    const cadence = yearly ? (locale === 'ar' ? 'سنوي' : 'yearly') : (locale === 'ar' ? 'شهري' : 'monthly');
    const unit = yearly ? (locale === 'ar' ? 'لكل مقعد في السنة' : 'per seat per year') : (locale === 'ar' ? 'لكل مقعد في الشهر' : 'per seat per month');
    return {
      '@type': 'Offer', name: plan.monthly ? `${plan.title[locale]} (${cadence})` : plan.title[locale], price, priceCurrency: 'USD',
      url: localeUrl('/pricing/', locale), availability: 'https://schema.org/InStock',
      ...(plan.monthly ? { priceSpecification: { '@type': 'UnitPriceSpecification', price, priceCurrency: 'USD', unitText: unit, billingDuration: yearly ? 'P1Y' : 'P1M' } } : {}),
    };
  };
  const offers = plans.flatMap(plan => plan.monthly ? [offer(plan), offer(plan, true)] : [offer(plan)]);
  return {
    '@type': 'SoftwareApplication', '@id': ID.app,
    name: 'Deer', alternateName: ['دير', 'Deer App', 'deerapp.co'],
    description: text.description,
    url: localeUrl('/', locale),
    applicationCategory: 'BusinessApplication',
    applicationSubCategory: text.category,
    operatingSystem: 'Web, macOS, Windows',
    downloadUrl: 'https://github.com/Moeen-System/Downloads/releases',
    installUrl: 'https://app.deerapp.co/signup',
    ...(version ? { softwareVersion: version } : {}),
    inLanguage: ['ar', 'en'],
    featureList: features,
    screenshot: `${ORIGIN}/assets/app_shots/home/workspace_board_${locale}_light.webp`,
    image: ORIGIN + CARD[locale].image,
    offers,
    publisher: ref(ID.org),
    provider: ref(ID.org),
  };
}

// Crumb paths are site paths, or absolute addresses for crumbs on another host.
export function webPage(locale, path, { title, description, type = 'WebPage', crumbs, mainEntity, image, twin = true, origin = ORIGIN } = {}) {
  const url = origin + (twin ? localePath(path, locale) : path);
  const page = {
    '@type': type, '@id': url + '#webpage', url, name: title, description,
    inLanguage: locale, isPartOf: ref(origin + '/#website'), about: ref(ID.app), publisher: ref(ID.org),
    ...(mainEntity ? { mainEntity: ref(new URL(mainEntity, url).href) } : {}),
    ...(image ? { primaryImageOfPage: { '@type': 'ImageObject', url: image } } : {}),
  };
  const graph = [page];
  if (crumbs?.length) {
    page.breadcrumb = ref(url + '#breadcrumb');
    graph.push({
      '@type': 'BreadcrumbList', '@id': url + '#breadcrumb',
      itemListElement: crumbs.map(([name, crumbPath], index) => ({
        '@type': 'ListItem', position: index + 1, name,
        item: /^https?:/.test(crumbPath) ? crumbPath : twin ? localeUrl(crumbPath, locale) : ORIGIN + crumbPath,
      })),
    });
  }
  return graph;
}

export function faqPage(locale, path, items) {
  return {
    '@type': 'FAQPage', '@id': localeUrl(path, locale) + '#faq', inLanguage: locale,
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question', name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

export function article(locale, path, { type = 'Article', title, description, image, modified, section, origin = ORIGIN }) {
  const url = origin + localePath(path, locale);
  return {
    '@type': type, '@id': url + '#article', headline: title, description,
    inLanguage: locale, mainEntityOfPage: ref(url + '#webpage'),
    author: ref(ID.org), publisher: ref(ID.org), about: ref(ID.app),
    ...(section ? { articleSection: section } : {}),
    ...(image ? { image } : {}),
    ...(modified ? { dateModified: modified } : {}),
  };
}

// ---- Shared chrome in English ---------------------------------------------------------

/**
 * The navigation and footer are written in Arabic with their English text in data
 * attributes (build_navigation.mjs). The /en/ pages carry the English text statically.
 */
export function englishChrome(html) {
  return html
    .replace(/(<([a-z0-9]+)\b[^>]*\sdata-nav-en="([^"]*)"[^>]*>)[^<]*(<\/\2>)/g, '$1$3$4')
    .replace(/aria-label="[^"]*"( data-nav-en-label="([^"]*)")/g, 'aria-label="$2"$1')
    .replace(/href="[^"]*"([^>]*?) data-href-en="([^"]*)"/g, 'href="$2"$1 data-href-en="$2"')
    .replace('data-language aria-label="Switch to English"', 'data-language aria-label="التبديل إلى العربية"');
}

// Language attributes on <html>: the address decides the language (see prefs.js).
export function htmlLanguage(html, locale) {
  return html.replace(/<html\b([^>]*)>/, (tag, attributes) => {
    const rest = attributes.replace(/\s(?:lang|dir|data-page-locale)="[^"]*"/g, '');
    return `<html lang="${locale}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}" data-page-locale="${locale}"${rest}>`;
  });
}

// ---- Dates ----------------------------------------------------------------------------

const dates = new Map();
const checkouts = new Map();
/** Report a source date only for clean files with complete Git history. */
export function lastModified(root, files) {
  const key = [root, ...files].join('\n');
  if (!dates.has(key)) {
    let date = null;
    try {
      // A shallow checkout can make every file look as fresh as the deployment.
      const git = args => execFileSync('git', args, { cwd: root, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim();
      if (!checkouts.has(root)) {
        checkouts.set(root, null);
        if (git(['rev-parse', '--is-shallow-repository']) === 'false') {
          checkouts.set(root, new Set(git(['ls-files', '-z', '--modified', '--others', '--exclude-standard']).split('\0')));
        }
      }
      const changed = checkouts.get(root);
      if (changed && files.every(file => !changed.has(file))) {
        date = git(['log', '-1', '--format=%cs', '--', ...files]) || null;
      }
    } catch {}
    dates.set(key, date);
  }
  return dates.get(key);
}

export { localePath, localeUrl, ORIGIN };
