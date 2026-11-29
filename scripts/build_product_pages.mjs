import { buildFooter } from './build_footer.mjs';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import { copy, escape, hasStory, pageLead, pages, pageTitle, renderContent, validFeed } from '../public/assets/product_content.js';
import { comparisonPages } from '../public/assets/comparison_content.js';
import { sitePages } from '../public/assets/site_content.js';
import { buildNavigation } from './build_navigation.mjs';

function pageDocument(page, context, symbols, fontScript) {
  const text = copy('ar');
  const { origin } = context;
  const title = `${escape(pageTitle(page, 'ar'))} | ${text.brand}`;
  const description = escape(pageLead(page, 'ar'));
  const data = JSON.stringify(context).replaceAll('<', '\\u003c');
  const path = sitePages[page].path;
  // The architecture page is always black.
  const dark = page === 'architecture';
  return `<!doctype html>
<html lang="ar" dir="rtl" data-theme="${dark ? 'dark' : 'light'}"${dark ? ' data-theme-lock="dark"' : ''} data-density="compact" data-product-page="${page}">
<head>
<meta charset="utf-8">
${fontScript}
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${description}">
<meta name="theme-color" content="${dark ? '#000000' : '#fafafa'}">
<link rel="canonical" href="https://deerapp.co${path}">
<link rel="icon" type="image/svg+xml" href="/favicon.svg?v=deer">
<link rel="apple-touch-icon" href="/apple_touch_icon.png">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="https://deerapp.co${path}">
<meta property="og:image" content="https://deerapp.co/og_ar.png">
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
${Object.hasOwn(comparisonPages, page) ? '<link rel="stylesheet" href="/assets/comparison_page.css">' : ''}
${dark ? '<link rel="stylesheet" href="/assets/architecture_page.css">' : ''}
<script type="module" src="/assets/product_pages.js"></script>
</head>
<body>
<svg width="0" height="0" class="sprite" aria-hidden="true">${symbols}</svg>
${buildNavigation(page)}
<main id="main" class="section product-page${hasStory(page) ? ' product-page--story' : ''}" tabindex="-1">
  <div class="wrap product-page__wrap">
    <div data-product-content>${renderContent(page, 'ar', context)}</div>
    ${page === 'roadmap' ? `<noscript><p class="page-status"><a href="${escape(origin)}/roadmap.json">خريطة الطريق بصيغة JSON</a></p></noscript>` : ''}
  </div>
</main>
${buildFooter(page)}
<script type="application/json" id="product-data">${data}</script>
</body>
</html>
`;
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
  const [changelog, roadmap, productIcons, captureNames] = await Promise.all([
    getFeed('changelog', origin + '/changelog/releases.json'),
    getFeed('roadmap', origin + '/roadmap.json'),
    readFile(root + 'scripts/product_status_icons.svg', 'utf8'),
    readdir(root + 'public/assets/changelog_captures/'),
  ]);
  const common = [...landing.matchAll(/<symbol id="i-(?:moon|sun|arrow|check|plus|chev|menu)"[\s\S]*?<\/symbol>/g)].map(([symbol]) => symbol);
  if (common.length !== 7) throw new Error('Missing product page icons in the landing sprite');
  const symbols = common.join('') + productIcons;
  // About and Changelog share the App contribution record.
  const releases = changelog && { count: changelog.releases.length, latest: changelog.releases[0].version };
  const commits = JSON.parse(await readFile(root + 'scripts/commit_log.json', 'utf8'));
  const activity = { releases, commits };
  const feeds = { roadmap, changelog, join: roadmap, about: activity };
  // The docs have their own builder: scripts/build_docs.mjs.
  const productPages = pages.filter(page => page !== 'docs');
  await Promise.all(productPages.map(async page => {
    const folder = root + 'dist' + sitePages[page].path;
    await mkdir(folder, { recursive: true });
    await writeFile(folder + 'index.html', pageDocument(page, { origin, contactEmail, feed: feeds[page] ?? null, ...(page === 'changelog' ? { activity, captureNames } : {}) }, symbols, fontScript));
  }));
  // Preserve shared links to former paths on static hosts: the assistant, and Files before it became Storage.
  const moved = [['ai/ai-moeen', '/ai/assistant/', 'AI'], ['product/data', '/product/storage/', 'Storage']];
  await Promise.all(moved.map(async ([from, to, name]) => {
    await mkdir(root + 'dist/' + from, { recursive: true });
    await writeFile(root + 'dist/' + from + '/index.html', `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${name} · Deer</title><link rel="canonical" href="https://deerapp.co${to}"><meta http-equiv="refresh" content="0; url=${to}"></head><body><a href="${to}">${name}</a></body></html>`);
  }));
  console.log(`Built ${productPages.length} product, company, comparison and resource pages.`);
}
