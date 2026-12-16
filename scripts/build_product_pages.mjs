import { LEGAL_UPDATED, PRIVACY } from '../public/assets/legal_content.js';
import { moduleIds } from '../public/assets/workspace_pages.js';
import { guides } from '../public/assets/guide_pages.js';
import { teamPages } from '../public/assets/team_content.js';
import { teamWorkflows } from './team_workflows.mjs';
import { comparisonPages } from '../public/assets/comparison_content.js';
import { buildFooter } from './build_footer.mjs';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { copy, documentTitle, escape, hasStory, lifetimePrice, pageDescription, pages, pageTitle, plans, pricingQuestions, renderContent, validFeed } from '../public/assets/product_content.js';
import { blogPosts, plannedModules, sitePages } from '../public/assets/site_content.js';
import { LOCALES, localePath, localizeLinks } from '../public/assets/locale_paths.js';
import { buildNavigation } from './build_navigation.mjs';
import { article, englishChrome, faqPage, iconLinks, noindex, themeColor, organization, seoHead, softwareApplication, webPage, website, ORIGIN } from './seo.mjs';

const pageTypes = { about: 'AboutPage', support: 'ContactPage', blog: 'CollectionPage' };
export function productFeatures(locale) {
  return Object.values(sitePages).filter(entry => entry.teaser).map(entry => `${entry.label[locale]}: ${entry.teaser[locale]}`);
}

function imagePath(image, locale, theme) {
  const path = image.path ?? `shots2/${image.shot}`;
  return `assets/${path}_${locale}_${theme}.${image.extension ?? 'png'}`;
}

function structuredData(page, locale, { contactEmail, version }) {
  const entry = sitePages[page];
  const path = entry.path;
  const title = documentTitle(page, locale);
  const description = pageDescription(page, locale);
  const post = blogPosts.includes(page);
  const image = entry.image && `${ORIGIN}/${imagePath(entry.image, locale, 'light')}`;
  const home = [copy(locale).brand, '/'];
  const crumbs = post ? [home, [pageTitle('blog', locale), sitePages.blog.path], [pageTitle(page, locale), path]] : [home, [pageTitle(page, locale), path]];
  const graph = [organization(contactEmail), website(), ...webPage(locale, path, { title, description, type: pageTypes[page] ?? 'WebPage', crumbs, image })];
  if (post) graph.push(article(locale, path, { type: 'BlogPosting', title: entry.label[locale], description, image, section: entry.topic?.[locale] }));
  // Module pages carry their own questions (site_content.js), shown on the page and marked up here.
  if (entry.faq) graph.push(faqPage(locale, path, entry.faq.map(([question, answer]) => ({ question: question[locale], answer: answer[locale] }))));
  if (page === 'pricing') {
    graph.push(softwareApplication(locale, { plans, lifetimePrice, features: productFeatures(locale), version }));
    graph.push(faqPage(locale, path, pricingQuestions.items.map(item => ({ question: item.title[locale], answer: item.body[locale] }))));
  }
  return { title, description, image, imageAlt: entry.image?.alt[locale], graph, type: post ? 'article' : 'website' };
}

// ---- Link preview cards ---------------------------------------------------------------
// Each page's card shows its own screenshot, a block drawn from the page's data, or its icon.
const cardSections = {
  compare: { ar: 'مقارنة', en: 'Compare' },
  'use-cases': { ar: 'حالات الاستخدام', en: 'Use cases' },
  product: { ar: 'المنتج', en: 'Product' }, ai: { ar: 'الذكاء الاصطناعي', en: 'AI' },
  company: { ar: 'الشركة', en: 'Company' }, blog: { ar: 'المدوّنة', en: 'Blog' },
};
const cardIcons = { about: 'bulb', affiliate: 'link', support: 'help', join: 'users', blog: 'edit', changelog: 'history', roadmap: 'milestone', pricing: 'card', status: 'check', privacy: 'lock', terms: 'docs', refund: 'card' };
const price = cents => `$${Number.isInteger(cents / 100) ? cents / 100 : (cents / 100).toFixed(2)}`;

function cardVisual(page, locale, feed) {
  const entry = sitePages[page];
  if (entry.image) return { type: 'shot', src: 'public/' + imagePath(entry.image, locale, 'light') };
  const ar = locale === 'ar';
  if (page === 'pricing') return { type: 'blocks', kind: 'plans', items: plans.map(plan => ({
    title: plan.title[locale],
    value: price(plan.monthly ?? 0),
    note: plan.monthly ? (ar ? 'لكل مقعد شهرياً' : 'per seat / month') : (ar ? `حتى ${plan.seats} مقاعد` : `Up to ${plan.seats} seats`),
  })) };
  if (page === 'roadmap') return { type: 'blocks', kind: 'upcoming', label: ar ? 'قريباً' : 'Coming soon', items: plannedModules.map(name => ({ title: name[locale] })) };
  if (page === 'changelog' && feed?.releases?.length) return { type: 'blocks', kind: 'releases', items: feed.releases.slice(0, 3).map(release => ({
    title: release.version, note: release.changes?.[0]?.title?.[locale] ?? '', value: release.date,
  })) };
  return { type: 'icon', name: cardIcons[page] ?? 'docs' };
}

function cardFor(page, locale, feed) {
  const entry = sitePages[page];
  const section = cardSections[entry.path.split('/')[1]];
  return {
    title: entry.title?.[locale] ?? pageTitle(page, locale),
    description: pageDescription(page, locale),
    eyebrow: [copy(locale).brand, ...(section ? [section[locale]] : []), entry.label[locale]],
    visual: cardVisual(page, locale, feed),
  };
}

function pageDocument(page, locale, context, symbols, fontScript, seo, rendered) {
  const { origin } = context;
  const data = JSON.stringify(context).replaceAll('<', '\\u003c');
  const path = sitePages[page].path;
  const meta = structuredData(page, locale, seo);
  const dark = page === 'architecture' || page === 'mobile';
  const chrome = html => (locale === 'en' ? englishChrome(html) : html);
  const roadmapFeed = locale === 'ar' ? 'خريطة الطريق بصيغة JSON' : 'The roadmap as JSON';
  const document = `<!doctype html>
<html lang="${locale}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}" data-page-locale="${locale}" data-theme="${dark ? 'dark' : 'light'}"${dark ? ' data-theme-lock="dark"' : ''} data-density="compact" data-product-page="${page}">
<head>
<meta charset="utf-8">
${fontScript}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${seoHead({ locale, path, ...meta, preview: cardFor(page, locale, context.feed) })}
${themeColor(dark)}
${iconLinks}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=IBM+Plex+Sans+Arabic:wght@400;500;600&amp;family=Noto+Naskh+Arabic:wght@400;500&amp;family=Newsreader:opsz,wght@6..72,400&amp;family=JetBrains+Mono:wght@400&amp;display=swap" rel="stylesheet">
<script src="/assets/prefs.js"></script>
<link rel="stylesheet" href="/assets/arabic_font.css">
<link rel="stylesheet" href="/assets/landing.css">
<link rel="stylesheet" href="/assets/product_pages.css">
<link rel="stylesheet" href="/assets/feature_pages.css">
<link rel="stylesheet" href="/assets/workspace_pages.css">
<link rel="stylesheet" href="/assets/company_pages.css">
${moduleIds.includes(page) ? '<link rel="stylesheet" href="/assets/module_pages.css">\n<script type="module" src="/assets/guide_actions.js"></script>' : ''}
${page === 'tasks' ? '<link rel="stylesheet" href="/assets/tasks_page.css">\n<script type="module" src="/assets/tasks_page.js"></script>' : ''}
${Object.hasOwn(teamPages, page) ? '<link rel="stylesheet" href="/assets/team_page.css">\n<script type="module" src="/assets/team_prompt.js"></script>' : ''}
${Object.hasOwn(comparisonPages, page) || Object.hasOwn(guides, page) ? '<link rel="stylesheet" href="/assets/guide_pages.css">\n<script type="module" src="/assets/guide_actions.js"></script>' : ''}
${Object.hasOwn(comparisonPages, page) ? '<link rel="stylesheet" href="/assets/comparison_page.css">' : ''}
${dark ? `<link rel="stylesheet" href="/assets/${page}_page.css">` : ''}
${page === 'mobile' ? '<script type="module" src="/assets/mobile_film.js"></script>' : ''}
<script type="module" src="/assets/product_pages.js"></script>
<script type="module" src="/assets/status_pill.js"></script>
<script type="module" src="/assets/smooth_details.js"></script>
${page === 'status' ? '<link rel="stylesheet" href="/assets/status_page.css">\n<script type="module" src="/assets/status_client.js"></script>' : ''}
<script src="/assets/deer_art.js" defer></script>
<script src="/assets/living_art.js" defer></script>
</head>
<body>
<svg width="0" height="0" class="sprite" aria-hidden="true">${symbols}</svg>
${chrome(buildNavigation(page))}
<main id="main" class="section product-page${hasStory(page) ? ' product-page--story' : ''}" tabindex="-1">
  <div class="wrap product-page__wrap">
    <div data-product-content>${rendered}</div>
    ${page === 'roadmap' ? `<noscript><p class="page-status"><a href="${escape(origin)}/roadmap.json">${roadmapFeed}</a></p></noscript>` : ''}
  </div>
</main>
${chrome(buildFooter(page))}
<script type="application/json" id="product-data">${data}</script>
</body>
</html>
`;
  return localizeLinks(document, locale);
}

async function getFeed(page, url) {
  try {
    const response = await fetch(url, { signal: AbortSignal.timeout(8000) });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const feed = await response.json();
    if (!validFeed(page, feed)) throw new Error('Unsupported feed');
    return feed;
  } catch (error) {
    console.warn(`${page}: initial feed unavailable (${error.message}).`);
    return null;
  }
}

export async function buildProductPages(root, origin, landing, fontScript, contactEmail) {
  const [changelog, roadmap, productIcons, captureNames, docsIcons] = await Promise.all([
    getFeed('changelog', origin + '/changelog/releases.json'),
    getFeed('roadmap', origin + '/roadmap.json'),
    readFile(root + 'scripts/product_status_icons.svg', 'utf8'),
    readdir(root + 'public/assets/changelog_captures/'),
    readFile(root + 'scripts/docs_icons.svg', 'utf8'),
  ]);
  // The architecture page also uses the bolt, shield, audit, language, desktop, mail, docs and globe glyphs.
  const common = [...landing.matchAll(/<symbol id="i-(?:moon|sun|arrow|check|plus|minus|chev|menu|bolt|shield|audit|lang|desktop|mail|docs|globe)"[\s\S]*?<\/symbol>/g)].map(([symbol]) => symbol);
  if (common.length !== 16) throw new Error('Missing product page icons in the landing sprite');
  const symbols = common.join('') + productIcons;
  for (const page of Object.keys(teamPages)) {
    const { examples } = teamWorkflows[page];
    const ids = new Set(examples.map(example => example.id));
    if (ids.size !== examples.length || examples.filter(example => example.visual.items).length !== 1) {
      throw new Error(`Expected unique workflow anchors and one checklist for ${page}`);
    }
  }
  const teamIcons = docsIcons.match(/<symbol id="d-(?:board|chat|docs|code|tasks|folder|hr|mail|meetings|database|copy|agents)"[\s\S]*?<\/symbol>/g).join('');
  const moduleIcons = docsIcons.match(/<symbol id="d-(?:tasks|arrow-up-right|board|list|calendar|folder|history|chat|mail|code|close|chevron-end|database|meetings|hr|docs|users|check|hash|link|inbox|edit|rocket|grid|book)"[\s\S]*?<\/symbol>/g).join('');
  // About and Changelog share the App contribution record.
  const releases = changelog && { count: changelog.releases.length, latest: changelog.releases[0].version };
  const commits = JSON.parse(await readFile(root + 'scripts/commit_log.json', 'utf8'));
  const activity = { releases, commits };
  const feeds = { roadmap, changelog, join: roadmap, about: activity };
  // The docs have their own builder: scripts/build_docs.mjs.
  const productPages = pages.filter(page => page !== 'docs');
  const version = releases?.latest;
  const seo = { contactEmail: contactEmail ?? 'team@deerapp.co', version };
  const content = Object.fromEntries(productPages.map(page => [page, {}]));
  // Each page is published twice: Arabic at its path and English under /en/.
  await Promise.all(productPages.flatMap(page => LOCALES.map(async locale => {
    const folder = root + 'dist' + localePath(sitePages[page].path, locale);
    await mkdir(folder, { recursive: true });
    const context = { origin, contactEmail, feed: feeds[page] ?? null, ...(page === 'changelog' ? { activity, captureNames } : {}) };
    if (Object.hasOwn(teamPages, page)) context.workflow = teamWorkflows[page];
    const rendered = content[page][locale] = renderContent(page, locale, context);
    const pageIcons = context.workflow ? teamIcons : moduleIds.includes(page) ? moduleIcons : '';
    await writeFile(folder + 'index.html', pageDocument(page, locale, context, symbols + pageIcons, fontScript, seo, rendered));
  })));
  // Preserve shared links to former paths on static hosts, in both languages: the assistant, Files
  // (once /product/data/ and then /product/storage/) and Projects (once /product/teams/).
  const moved = [['ai/ai-moeen', '/ai/assistant/', 'AI'], ['product/data', '/product/files/', 'Files'], ['product/storage', '/product/files/', 'Files'], ['product/teams', '/product/projects/', 'Projects']];
  await Promise.all(moved.flatMap(([from, to, name]) => [['', 'ar', 'rtl'], ['/en', 'en', 'ltr']].map(async ([prefix, lang, dir]) => {
    const target = prefix + to;
    await mkdir(root + 'dist' + prefix + '/' + from, { recursive: true });
    await writeFile(root + 'dist' + prefix + '/' + from + '/index.html', `<!doctype html><html lang="${lang}" dir="${dir}"><head><meta charset="utf-8"><title>${name} · Deer</title>${noindex}${iconLinks}<link rel="canonical" href="https://deerapp.co${target}"><meta http-equiv="refresh" content="0; url=${target}"></head><body><a href="${target}">${name}</a></body></html>`);
  })));
  console.log(`Built ${productPages.length} product, company, comparison and resource pages in Arabic and English.`);
  // Shared copy bundles cannot reliably date individual routes. Use explicit release and policy dates.
  const released = changelog?.releases[0]?.date;
  const legal = { privacy: PRIVACY.updated, terms: LEGAL_UPDATED, refund: LEGAL_UPDATED };
  const routes = productPages.map(page => ({
    path: sitePages[page].path,
    lastmod: page === 'changelog' ? released : legal[page] ? new Date(legal[page].en + ' UTC').toISOString().slice(0, 10) : null,
  }));
  const pagesText = productPages.map(page => ({ id: page, path: sitePages[page].path, content: content[page] }));
  return { routes, pages: pagesText, feeds: { changelog, roadmap } };
}
