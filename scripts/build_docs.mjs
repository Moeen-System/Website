import { mkdir, readdir, readFile, writeFile, access, cp } from 'node:fs/promises';
import { escape, render } from './docs_markdown.mjs';
import { DOCS_ORIGIN, ORIGIN, docsPath, docsUrl, isDocsPath, localePath, localizeLinks } from '../public/assets/locale_paths.js';
import { article, iconLinks, lastModified, noindex, themeColor, organization, seoHead, webPage, website } from './seo.mjs';
import { sitePages } from '../public/assets/site_content.js';
import { arabicWordmark, swashHeaders } from '../public/assets/swash.js';

// The App release the docs describe; the docs update records it in content/docs/sync.json.
const sync = JSON.parse(await readFile(new URL('../content/docs/sync.json', import.meta.url), 'utf8'));
const VERSION = sync.app_version;
const CONTACT = 'team@deerapp.co';
const EDIT = 'https://github.com/Moeen-System/Website/edit/main/content/docs/';
const LOCALES = ['ar', 'en'];
const sectionIcons = { spark: 'rocket', grid: 'grid', bot: 'agents', plug: 'integrations', shield: 'shield', code: 'code', book: 'book' };
const pageIcons = {
  introduction: 'book', quickstart: 'rocket', core_concepts: 'layers', navigation: 'command', desktop_app: 'monitor', mobile_app: 'phone',
  home: 'home', activity: 'inbox', tasks: 'tasks', teams: 'board', chat: 'chat', calls: 'meetings', calendar: 'calendar', booking_links: 'link', mail: 'mail', docs: 'docs', files: 'folder', people: 'hr', crm: 'users', find_leads: 'search', engineering: 'code', reminders: 'history', notifications: 'bell',
  overview: 'agents', ai_chats: 'chat', skills: 'zap', knowledge_base: 'database', on_your_mac: 'terminal', approvals: 'shield', usage: 'target',
  integrations: 'integrations', mcp: 'mcp', mcp_tools: 'braces',
  members_and_teams: 'users', roles_and_permissions: 'key', audit_log: 'audit', billing: 'card', data_and_privacy: 'database', move_from_pumble: 'arrow-end', security: 'lock',
  hybrid_model: 'blocks', actions_reference: 'list', api: 'terminal', errors_and_approvals: 'alert',
  glossary: 'book', keyboard_shortcuts: 'keyboard', faq: 'help', releases: 'history', support: 'help',
};

// Guides whose product overview on deerapp.co has another address.
const productSlugs = { teams: 'projects', calendar: 'meetings' };

const pair = (ar, en) => ({ ar, en });
const ui = {
  docs: pair('الدليل', 'Docs'),
  brand: pair('دير', 'Deer'),
  home: pair('دليل دير', 'Deer documentation'),
  search: pair('ابحث في الدليل', 'Search the docs'),
  onThisPage: pair('في هذه الصفحة', 'On this page'),
  previous: pair('السابق', 'Previous'),
  next: pair('التالي', 'Next'),
  copyPage: pair('نسخ الصفحة', 'Copy page'),
  pageCopied: pair('نُسخت الصفحة', 'Page copied'),
  markdown: pair('عرض الصفحة بصيغة Markdown', 'View as Markdown'),
  edit: pair('عدّل هذه الصفحة على GitHub', 'Edit this page on GitHub'),
  top: pair('العودة إلى الأعلى', 'Back to top'),
  menu: pair('قائمة الدليل', 'Docs menu'),
  close: pair('إغلاق', 'Close'),
  cta: pair('جرّب دير', 'Try Deer'),
  signIn: pair('تسجيل الدخول', 'Sign in'),
  changelog: pair('سجل التحديثات', 'Changelog'),
  roadmap: pair('خريطة الطريق', 'Roadmap'),
  site: pair('الموقع', 'Website'),
  skip: pair('تخطَّ إلى المحتوى', 'Skip to content'),
  language: pair('Switch to English', 'التبديل إلى العربية'),
  version: pair(`يصف هذا الدليل الإصدار \u2066${VERSION}\u2069`, `Describes Deer ${VERSION}`),
  help: pair('تحتاج إلى مساعدة؟', 'Need help?'),
  helpLead: pair('راسل فريق دير، وسنرد عليك في أقرب وقت.', 'Write to the Deer team and we will get back to you.'),
  lead: pair('كل ما تحتاج إليه لتنظيم عمل فريقك في دير، وتسليم جزء منه إلى AI ووكلاء البرمجة مع بقاء القرار بيدك.',
    'Everything you need to run your team’s work in Deer, and to hand part of it to AI and your coding agents while the decisions stay with you.'),
  start: pair('ابدأ الآن', 'Start here'),
  startHint: pair('أنشئ مساحة عملك في دقائق', 'Set up your workspace in minutes'),
  starters: pair('ابدأ بهذه الصفحات', 'Good places to start'),
  sections: pair('أقسام الدليل', 'Browse the docs'),
  pages: pair('صفحات', 'pages'),
  copyright: pair('© 2026 دير', '© 2026 Deer'),
};

const icon = (name, classes = 'i') => `<svg class="${classes}" aria-hidden="true"><use href="#d-${name}"/></svg>`;
// Shared templates emit label pairs. Keep only the requested language in the static response.
const bi = (text, tag = 'span', attrs = '') => LOCALES.map(locale => `<${tag} data-locale="${locale}"${attrs}>${escape(text[locale])}</${tag}>`).join('');
const biAttr = (name, text) => `${name}="${escape(text.ar)}" data-${name}-ar="${escape(text.ar)}" data-${name}-en="${escape(text.en)}"`;
const noDashes = /[\u2013\u2014]/;
// Accessible names start in Arabic and docs.js swaps them; English addresses ship them in English.
const englishAttributes = html => html.replace(/(aria-label|placeholder|title)="[^"]*"( data-\1-ar="[^"]*" data-\1-en="([^"]*)")/g, '$1="$3"$2');
// The docs are published at the root of docs.deerapp.co with their own copies of the shared
// assets. Pages are written with /docs/ paths; every other site link goes to deerapp.co.
const HOST_FILES = /^\/(?:assets\/|favicon|apple_touch_icon|icon_|site\.webmanifest)/;
function toDocsHost(html) {
  return html.replace(/(\s(?:href|src))="(\/[^"]*)"/g, (match, attribute, path) => {
    if (isDocsPath(path)) return `${attribute}="${docsPath(path, path.startsWith('/en/') ? 'en' : 'ar')}"`;
    return HOST_FILES.test(path) ? match : `${attribute}="${ORIGIN}${path}"`;
  });
}
function forLocale(html, locale) {
  const localized = html.replace(/<span data-locale="(ar|en)"[^>]*>[^<]*<\/span>/g,
    (label, language) => language === locale ? label : '');
  return toDocsHost(locale === 'en' ? englishAttributes(localizeLinks(localized, 'en')) : localized);
}

async function exists(path) { try { await access(path); return true; } catch { return false; } }

async function loadPages(root) {
  const nav = JSON.parse(await readFile(root + 'content/docs/navigation.json', 'utf8'));
  const sections = [];
  const problems = [];
  for (const section of nav.sections) {
    const pages = [];
    // An entry is a slug, or { page, pages } when more detailed pages sit under it.
    const entries = section.pages.flatMap(entry => typeof entry === 'string' ? [{ slug: entry }] : [{ slug: entry.page }, ...entry.pages.map(slug => ({ slug, parent: entry.page }))]);
    for (const { slug, parent } of entries) {
      const page = { slug, parent, section, url: `/docs/${section.id}/${slug}/`, icon: pageIcons[slug] ?? 'docs', source: {} };
      let complete = true;
      for (const locale of LOCALES) {
        const file = `${root}content/docs/${section.id}/${slug}.${locale}.md`;
        if (!(await exists(file))) { complete = false; problems.push(`missing ${section.id}/${slug}.${locale}.md`); continue; }
        page.source[locale] = await readFile(file, 'utf8');
        if (noDashes.test(page.source[locale])) problems.push(`${section.id}/${slug}.${locale}.md uses an em or en dash`);
      }
      if (complete) pages.push(page);
    }
    if (pages.length) sections.push({ ...section, icon: sectionIcons[section.icon] ?? 'docs', pages });
  }
  return { sections, problems };
}

function brand() {
  return `<a class="brand" href="/docs/" ${biAttr('aria-label', pair('دليل دير', 'Deer documentation'))}>
    <span class="brand__mark" aria-hidden="true"><img class="brand__outline" src="/assets/brand/mark_outline_white.svg" alt="" width="17" height="22"><img class="brand__fill" src="/assets/brand/mark_white.svg" alt="" width="17" height="22"></span>
    <span class="brand__name wordmark">${bi({ ...ui.brand, ar: arabicWordmark })}</span><span class="brand__rule" aria-hidden="true"></span><span class="brand__docs">${bi(ui.docs)}</span>
  </a>`;
}

function topbar() {
  return `<header class="topbar">
  <div class="topbar__inner">
    <button type="button" class="icon-btn topbar__menu" data-sidebar-open aria-controls="docs-sidebar" aria-expanded="false" ${biAttr('aria-label', ui.menu)}>${icon('sidebar')}</button>
    ${brand()}
    <button type="button" class="search-trigger" data-search-open aria-haspopup="dialog">${icon('search', 'i i--sm')}<span class="search-trigger__text">${bi(ui.search)}</span><span class="search-trigger__keys" aria-hidden="true"><kbd data-mod>⌘</kbd><kbd>K</kbd></span></button>
    <nav class="topbar__links" ${biAttr('aria-label', pair('روابط دير', 'Deer links'))}>
      <a href="/changelog/">${bi(ui.changelog)}</a>
      <a href="/roadmap/">${bi(ui.roadmap)}</a>
      <a href="/">${bi(ui.site)}</a>
    </nav>
    <div class="topbar__end">
      <button type="button" class="icon-btn topbar__search" data-search-open ${biAttr('aria-label', ui.search)}>${icon('search')}</button>
      <button type="button" class="icon-btn" data-language ${biAttr('aria-label', ui.language)}>${icon('languages')}</button>
      <a class="btn btn--ghost topbar__signin" href="https://app.deerapp.co/">${bi(ui.signIn)}</a>
      <a class="btn btn--solid" data-try-deer href="https://app.deerapp.co/signup">${bi(ui.cta)}</a>
    </div>
  </div>
</header>`;
}

function sidebar(sections, current) {
  const link = page => `<a href="${page.url}"${current === page ? ' aria-current="page"' : ''}>${page.parent ? '' : icon(page.icon, 'i i--sm')}${bi(pageTitles(page, true))}</a>`;
  const groups = sections.map(section => `<section class="sidebar__group" aria-labelledby="docs-group-${section.id}">
    <h2 class="sidebar__label" id="docs-group-${section.id}">${bi(section.label)}</h2>
    <ul>${section.pages.filter(page => !page.parent).map(page => {
      const children = section.pages.filter(child => child.parent === page.slug);
      return `<li>${link(page)}${children.length ? `<ul>${children.map(child => `<li>${link(child)}</li>`).join('')}</ul>` : ''}</li>`;
    }).join('')}</ul>
  </section>`).join('');
  return `<aside class="sidebar" id="docs-sidebar" ${biAttr('aria-label', ui.menu)}>
  <div class="sidebar__head"><span>${bi(ui.menu)}</span><button type="button" class="icon-btn" data-sidebar-close ${biAttr('aria-label', ui.close)}>${icon('close')}</button></div>
  <nav class="sidebar__scroll">
    <a class="sidebar__home" href="/docs/"${current ? '' : ' aria-current="page"'}>${icon('home', 'i i--sm')}${bi(ui.home)}</a>
    ${groups}
  </nav>
  <p class="sidebar__version"><span class="dot" aria-hidden="true"></span>${bi(ui.version)}</p>
</aside>`;
}

function pageTitles(page, short = false) {
  return Object.fromEntries(LOCALES.map(locale => [locale, (short && page.rendered[locale].data.nav) || page.rendered[locale].data.title || page.slug]));
}

function head({ title, description, path, locale, graph, markdown, preview }) {
  return `<!doctype html>
<html lang="${locale}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}" data-page-locale="${locale}" data-theme="dark" data-theme-lock="dark" class="docs">
<head>
<meta charset="utf-8">
<!-- THMANYAH_WEBFONT -->
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${seoHead({ locale, path: docsPath(path, 'ar'), origin: DOCS_ORIGIN, title: title[locale], description: description[locale], type: markdown ? 'article' : 'website', graph, markdown, preview: { path, ...preview } })}
${themeColor(true)}
<meta name="color-scheme" content="dark">
${iconLinks}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&amp;family=IBM+Plex+Sans+Arabic:wght@400;500;600&amp;family=JetBrains+Mono:wght@400;500&amp;display=swap" rel="stylesheet">
<script src="/assets/prefs.js"></script>
<link rel="stylesheet" href="/assets/arabic_font.css">
<link rel="stylesheet" href="/assets/docs.css">
<script src="/assets/docs.js" defer></script>
</head>
<body data-title-ar="${escape(title.ar)}" data-title-en="${escape(title.en)}">`;
}

function searchDialog() {
  return `<div class="search" id="docs-search" role="dialog" aria-modal="true" ${biAttr('aria-label', ui.search)} hidden>
  <div class="search__backdrop" data-search-close></div>
  <div class="search__panel">
    <label class="search__field">${icon('search')}<input type="search" id="search-input" autocomplete="off" spellcheck="false" ${biAttr('placeholder', pair('ابحث عن صفحة أو موضوع', 'Search for a page or topic'))} aria-controls="search-results"><kbd class="search__esc">Esc</kbd></label>
    <div class="search__results" id="search-results" role="listbox"></div>
    <div class="search__foot" aria-hidden="true">
      <span><kbd>↑</kbd><kbd>↓</kbd>${bi(pair('للتنقل', 'to move'))}</span>
      <span><kbd>↵</kbd>${bi(pair('للفتح', 'to open'))}</span>
      <span><kbd>Esc</kbd>${bi(pair('للإغلاق', 'to close'))}</span>
    </div>
  </div>
</div>`;
}

function footer() {
  return `<footer class="docs-footer">
  <div class="docs-footer__inner">
    <a class="docs-footer__brand" href="/"><img src="/assets/brand/mark_white.svg" alt="" width="14" height="18">${bi(ui.copyright)}</a>
    <nav ${biAttr('aria-label', pair('روابط الموقع', 'Site links'))}>
      <a href="/pricing/">${bi(pair('الأسعار', 'Pricing'))}</a>
      <a href="/changelog/">${bi(ui.changelog)}</a>
      <a href="/roadmap/">${bi(ui.roadmap)}</a>
      <a href="/company/support/">${bi(pair('الدعم', 'Support'))}</a>
      <a href="mailto:team@deerapp.co" dir="ltr">team@deerapp.co</a>
    </nav>
  </div>
</footer>`;
}

function shell(symbols, body) {
  return `<svg width="0" height="0" class="sprite" aria-hidden="true"><defs>${symbols}</defs></svg>
<a class="skip-link" href="#content">${bi(ui.skip)}</a>
<div class="dots" aria-hidden="true"></div>
${topbar()}
${body}
${searchDialog()}
</body>
</html>
`;
}

// The construction frame from the waitlist page, around the Arabic wordmark.
function stage() {
  return `<div class="stage" aria-hidden="true"><span class="v a"></span><span class="v b"></span><svg class="mark" viewBox="-120 -120 1721 837" fill="none">
<defs><pattern id="hatch" width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V18" class="hatch"/></pattern></defs>
<rect x="-120" y="0" width="120" height="597" fill="url(#hatch)"/>
<rect x="1481" y="0" width="120" height="597" fill="url(#hatch)"/>
<rect x="0" y="-120" width="1481" height="120" fill="url(#hatch)"/>
<rect x="0" y="597" width="1481" height="120" fill="url(#hatch)"/>
<rect x="-118" y="-118" width="1717" height="833" class="frame"/>
<image class="outline" href="/assets/brand/wordmark_outline_white.svg" x="-6" y="-6" width="1493" height="609"/>
<image class="fill" href="/assets/brand/wordmark_white.svg" width="1481" height="597"/>
</svg></div>`;
}

function homePage(sections, symbols, locale) {
  const all = sections.flatMap(section => section.pages);
  const find = (section, slug) => all.find(page => page.section.id === section && page.slug === slug);
  const starters = [['get_started', 'quickstart'], ['get_started', 'core_concepts'], ['ai', 'overview'], ['connect', 'mcp'], ['workspace', 'tasks'], ['admin', 'roles_and_permissions']]
    .map(([section, slug]) => find(section, slug)).filter(Boolean);
  const sectionCards = sections.map((section, index) => `<article class="section-card">
    <a class="section-card__head" href="${section.pages[0].url}">
      <span class="section-card__icon">${icon(section.icon)}</span>
      <span class="section-card__index" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>
      <h3>${bi(section.label)}</h3>
      <p>${bi(section.description)}</p>
    </a>
    <ul>${section.pages.slice(0, 5).map(page => `<li><a href="${page.url}">${bi(pageTitles(page, true))}${icon('chevron-end', 'i i--xs flip')}</a></li>`).join('')}</ul>
    ${section.pages.length > 5 ? `<a class="section-card__more" href="${section.pages[0].url}">${bi(pair(`${section.pages.length} صفحات في هذا القسم`, `${section.pages.length} pages in this section`))}</a>` : ''}
  </article>`).join('');
  const description = pair(ui.lead.ar, ui.lead.en);
  const title = pair('دليل دير', 'Deer documentation');
  const graph = [organization(CONTACT, locale), website(DOCS_ORIGIN), ...webPage(locale, docsPath('/docs/', 'ar'), { origin: DOCS_ORIGIN, title: title[locale], description: description[locale], type: 'CollectionPage', crumbs: [[ui.brand[locale], '/'], [ui.docs[locale], docsUrl('/docs/', locale)]] })];
  const preview = { eyebrow: [ui.brand[locale], ui.docs[locale]] };
  return head({ title, description, path: '/docs/', locale, graph, preview }) + shell(symbols, `
<div class="shell shell--home">
${sidebar(sections, null)}
<main id="content" class="home" tabindex="-1">
  <section class="hero">
    ${stage()}
    <p class="eyebrow"><span class="dot" aria-hidden="true"></span>${bi(ui.version)}</p>
    <h1>${bi(ui.home)}</h1>
    <p class="hero__lead">${bi(ui.lead)}</p>
    <div class="hero__actions">
      <button type="button" class="hero__search" data-search-open>${icon('search')}<span>${bi(ui.search)}</span><span class="search-trigger__keys" aria-hidden="true"><kbd data-mod>⌘</kbd><kbd>K</kbd></span></button>
      ${find('get_started', 'quickstart') ? `<a class="btn btn--solid btn--lg" href="${find('get_started', 'quickstart').url}">${bi(ui.start)}${icon('arrow-end', 'i i--sm flip')}</a>` : ''}
    </div>
  </section>
  <section class="home__block">
    <div class="block-head"><h2>${bi(ui.starters)}</h2><span class="block-head__rule" aria-hidden="true"></span></div>
    <div class="starters">${starters.map(page => `<a class="starter" href="${page.url}">
      <span class="starter__icon">${icon(page.icon)}</span>
      <strong>${bi(pageTitles(page))}</strong>
      <span class="starter__text">${LOCALES.map(locale => `<span data-locale="${locale}">${escape(page.rendered[locale].data.description || '')}</span>`).join('')}</span>
      <span class="starter__go">${bi(page.section.label)}${icon('arrow-end', 'i i--xs flip')}</span>
    </a>`).join('')}</div>
  </section>
  <section class="home__block">
    <div class="block-head"><h2>${bi(ui.sections)}</h2><span class="block-head__rule" aria-hidden="true"></span></div>
    <div class="section-grid">${sectionCards}</div>
  </section>
  ${helpBand()}
  ${footer()}
</main>
</div>`);
}

function helpBand() {
  return `<section class="help-band">
    <span class="help-band__icon">${icon('help')}</span>
    <div><h2>${bi(ui.help)}</h2><p>${bi(ui.helpLead)}</p></div>
    <a class="btn btn--ghost" href="mailto:team@deerapp.co" dir="ltr">team@deerapp.co</a>
  </section>`;
}

function articlePage(page, order, sections, symbols, locale, modified) {
  const index = order.indexOf(page);
  const previous = order[index - 1], next = order[index + 1];
  const titles = pageTitles(page);
  const description = Object.fromEntries(LOCALES.map(locale => [locale, page.rendered[locale].data.description || '']));
  // The breadcrumb's section opens that section's first published page.
  const sectionUrl = sections.find(section => section.id === page.section.id).pages[0].url;
  const pager = locale => `<nav class="pager" aria-label="${locale === 'ar' ? 'التنقل بين الصفحات' : 'Page navigation'}">
    ${previous ? `<a class="pager__link pager__link--prev" href="${previous.url}"><span class="pager__dir">${icon('arrow-end', 'i i--xs flip-back')}${escape(ui.previous[locale])}</span><strong>${escape(pageTitles(previous)[locale])}</strong></a>` : '<span></span>'}
    ${next ? `<a class="pager__link pager__link--next" href="${next.url}"><span class="pager__dir">${escape(ui.next[locale])}${icon('arrow-end', 'i i--xs flip')}</span><strong>${escape(pageTitles(next)[locale])}</strong></a>` : '<span></span>'}
  </nav>`;
  // The language switch opens the alternate URL. Emit one article and one set of anchor IDs.
  const { data, html, toc: items } = page.rendered[locale];
  // Return from a module guide to the corresponding product overview in the same language.
  const product = page.section.id === 'workspace' && Object.values(sitePages).find(item => item.path === `/product/${productSlugs[page.slug] ?? page.slug}/`);
  const overview = product && (locale === 'ar' ? `تعرّف إلى ${product.label.ar} في دير` : `Explore Deer ${product.label.en}`);
  const body = `<article class="article" data-locale="${locale}" lang="${locale}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}">
    <header class="article__head">
      <nav class="crumbs" aria-label="${locale === 'ar' ? 'مسار الصفحة' : 'Breadcrumb'}"><a href="/docs/">${escape(ui.docs[locale])}</a>${icon('chevron-end', 'i i--xs flip')}<a href="${sectionUrl}">${escape(page.section.label[locale])}</a></nav>
      <div class="article__title"><span class="article__icon" aria-hidden="true">${icon(page.icon)}</span><h1>${escape(data.title)}</h1>
        <button type="button" class="copy-page" data-copy-page="${markdownPath(page, locale)}" data-done="${escape(ui.pageCopied[locale])}">${icon('copy', 'i i--sm')}${icon('check', 'i i--sm i--done')}<span aria-live="polite">${escape(ui.copyPage[locale])}</span></button></div>
      ${data.description ? `<p class="article__lead">${escape(data.description)}</p>` : ''}
      <span class="article__rule" aria-hidden="true"></span>
    </header>
    <div class="prose">${html}</div>
    <div class="article__meta">
      ${product ? `<a href="${product.path}">${escape(overview)}</a>` : ''}
      <a class="article__edit" href="${EDIT}${page.section.id}/${page.slug}.${locale}.md" target="_blank" rel="noopener">${icon('edit', 'i i--sm')}${escape(ui.edit[locale])}</a>
      <a href="${markdownPath(page, locale)}" data-markdown>${icon('braces', 'i i--sm')}${escape(ui.markdown[locale])}</a>
      <a class="article__top" href="#content">${escape(ui.top[locale])}</a>
    </div>
    ${pager(locale)}
  </article>`;
  const toc = items.length ? `<div class="toc__list" data-locale="${locale}"><p class="toc__label">${icon('list', 'i i--sm')}${escape(ui.onThisPage[locale])}</p><ul>${items.map(item => `<li class="toc__item toc__item--${item.level}"><a href="#${item.id}" data-toc="${item.id}">${escape(item.text)}</a></li>`).join('')}</ul></div>` : '';
  const title = Object.fromEntries(LOCALES.map(locale => [locale, `${titles[locale]} | ${ui.home[locale]}`]));
  const crumbs = [[ui.brand[locale], '/'], [ui.docs[locale], docsUrl('/docs/', locale)], ...(sectionUrl === page.url ? [] : [[page.section.label[locale], docsUrl(sectionUrl, locale)]]), [titles[locale], docsUrl(page.url, locale)]];
  const hostPath = docsPath(page.url, 'ar');
  const graph = [organization(CONTACT, locale), website(DOCS_ORIGIN),
    ...webPage(locale, hostPath, { origin: DOCS_ORIGIN, title: title[locale], description: description[locale], crumbs, mainEntity: '#article' }),
    article(locale, hostPath, { origin: DOCS_ORIGIN, type: 'TechArticle', title: titles[locale], description: description[locale], modified, section: page.section.label[locale] })];
  const preview = { title: titles[locale], eyebrow: [ui.brand[locale], ui.docs[locale]] };
  return head({ title, description, path: page.url, locale, graph, markdown: markdownPath(page, locale), preview }) + shell(symbols, `
<div class="shell">
${sidebar(sections, page)}
<main id="content" class="doc" tabindex="-1">
  <span class="guide guide--a" aria-hidden="true"></span><span class="guide guide--b" aria-hidden="true"></span>
  ${body}
  ${footer()}
</main>
<aside class="toc" ${biAttr('aria-label', ui.onThisPage)}>${toc}</aside>
</div>`);
}

const plain = html => html.replace(/<svg[\s\S]*?<\/svg>/g, '').replace(/<[^>]+>/g, ' ')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

function searchIndex(order) {
  const index = { ar: [], en: [] };
  for (const page of order) {
    for (const locale of LOCALES) {
      const { data, html } = page.rendered[locale];
      const section = page.section.label[locale];
      const parts = html.split(/(?=<h[23] id=")/);
      for (const part of parts) {
        const heading = part.match(/^<h[23] id="([^"]+)">([\s\S]*?)<\/h[23]>/);
        const text = plain(heading ? part.slice(heading[0].length) : part).slice(0, 700);
        index[locale].push({ u: docsPath(page.url, 'ar'), p: data.title, s: section, i: page.icon, ...(heading ? { a: heading[1], h: plain(heading[2]) } : { d: data.description || '' }), x: text });
      }
    }
  }
  return index;
}

// ---- Markdown for AI assistants ------------------------------------------------------
// Each page is also published as plain Markdown next to its address, as llms.txt suggests:
// docs.deerapp.co/<section>/<slug>.md in Arabic and docs.deerapp.co/en/<section>/<slug>.md in English.
const markdownPath = (page, locale) => docsPath(page.url, locale).replace(/\/$/, '.md');

function markdownExport(page, locale) {
  const source = page.source[locale];
  const { data } = page.rendered[locale];
  const body = source.replace(/^---\n[\s\S]*?\n---\n/, '');
  const absolute = path => (isDocsPath(path) ? docsUrl(path, locale) : ORIGIN + localePath(path, locale));
  let fence = false;
  const lines = body.split('\n').map(line => {
    if (/^\s*```/.test(line)) { fence = !fence; return line; }
    if (fence) return line;
    if (/^:::/.test(line)) return '';
    return line
      .replace(/^@@\s+(.+)$/, '#### $1')
      .replace(/\s*\{#[\w-]+\}\s*$/, '')
      .replace(/\{\{badge:([^}]+)\}\}/g, '($1)')
      .replace(/!\[([^\]]*)\]\(view:([\w-]+) "([^"]+)"\)/g, (match, alt, view, caption) => `![${alt}](${DOCS_ORIGIN}/assets/docs_views/${view}_${locale}.webp)\n\n${caption}`)
      .replace(/!\[([^\]]*)\]\(shot:([\w-]+)\)/g, (match, alt, shot) => `![${alt}](${ORIGIN}/assets/shots2/${shot}_${locale}_dark.png)`)
      .replace(/\]\((\/[^)\s]*)\)/g, (match, path) => `](${absolute(path)})`);
  });
  const url = docsUrl(page.url, locale);
  const note = locale === 'ar' ? `المصدر: ${url}` : `Source: ${url}`;
  return `# ${data.title}\n\n> ${data.description || ''}\n\n${note}\n\n${lines.join('\n').replace(/\n{3,}/g, '\n\n').trim()}\n`;
}

// The docs host serves its own copy of the files its pages load, taken from the built site
// (dist/), so production font handling carries over. Screenshots are copied as used.
const SHARED = ['assets/docs.css', 'assets/screenshot_edges.css', 'assets/docs.js', 'assets/prefs.js', 'assets/arabic_font.css', 'assets/brand',
  'assets/fonts', 'assets/thmanyah_web.js', 'favicon.svg', 'favicon.png', 'favicon_16.png', 'favicon_32.png', 'favicon.ico', 'apple_touch_icon.png', 'icon_192.png', 'icon_512.png', 'site.webmanifest'];
async function copyAssets(root, out, order) {
  const shots = new Set(order.flatMap(page => LOCALES.flatMap(locale => page.rendered[locale].shots.map(shot => `assets/shots2/${shot}_${locale}_dark.png`))));
  const pictures = new Set(order.flatMap(page => LOCALES.flatMap(locale => page.rendered[locale].views.flatMap(view => [`assets/docs_views/${view}_${locale}.webp`, `assets/docs_views/${view}_phone_${locale}.webp`]))));
  // The IndexNow key file proves the docs host too (scripts/indexnow.mjs).
  const listing = await readdir(root + 'dist/assets').catch(() => []);
  const packs = listing.filter(name => /^thmanyah_web\.[0-9a-f]{12}\.pack$/.test(name)).map(name => 'assets/' + name);
  const keys = (await readdir(root + 'dist')).filter(name => /^[0-9a-f]{32}\.txt$/.test(name));
  await Promise.all([...SHARED, ...packs, ...keys, ...shots, ...pictures].map(async file => {
    if (await exists(root + 'dist/' + file)) await cp(root + 'dist/' + file, `${out}/${file}`, { recursive: true });
  }));
}

export async function buildDocs(root, fontScript = '') {
  const symbols = await readFile(root + 'scripts/docs_icons.svg', 'utf8');
  const { sections, problems } = await loadPages(root);
  const views = JSON.parse(await readFile(root + 'content/docs/views.json', 'utf8'));
  const order = sections.flatMap(section => section.pages);
  const pagesByUrl = new Map(order.map(page => [page.url, page]));
  for (const page of order) {
    page.rendered = {};
    for (const locale of LOCALES) page.rendered[locale] = render(page.source[locale], { locale, pages: pagesByUrl, views });
    const ids = LOCALES.map(locale => page.rendered[locale].toc.map(item => item.id).join(','));
    if (ids[0] !== ids[1]) problems.push(`${page.url}: Arabic and English heading ids differ`);
  }
  // Every internal docs link must reach a page and, when it names one, a heading.
  for (const page of order) for (const locale of LOCALES) {
    for (const link of page.rendered[locale].links) {
      if (!link.startsWith('/docs/')) continue;
      const [path, hash] = link.split('#');
      const target = pagesByUrl.get(path.endsWith('/') ? path : path + '/');
      if (path !== '/docs/' && !target) problems.push(`${page.url} (${locale}): broken link ${link}`);
      else if (hash && target && !target.rendered[locale].toc.some(item => item.id === hash)) problems.push(`${page.url} (${locale}): missing anchor ${link}`);
    }
    for (const view of page.rendered[locale].views) {
      if (!views[view] || !(await exists(`${root}public/assets/docs_views/${view}_${locale}.webp`)) || !(await exists(`${root}public/assets/docs_views/${view}_phone_${locale}.webp`))) problems.push(`${page.url} (${locale}): missing view ${view}`);
    }
    for (const shot of page.rendered[locale].shots) {
      if (!(await exists(`${root}public/assets/shots2/${shot}_${locale}_dark.png`))) problems.push(`${page.url} (${locale}): missing screenshot ${shot}`);
    }
  }
  // docs.deerapp.co is a separate static site: everything it serves is built into dist_docs/.
  const out = root + 'dist_docs';
  await mkdir(out, { recursive: true });
  const withFont = html => swashHeaders(html).replace('<!-- THMANYAH_WEBFONT -->', fontScript);
  for (const page of order) page.modified = Object.fromEntries(LOCALES.map(locale => [
    locale, lastModified(root, [`content/docs/${page.section.id}/${page.slug}.${locale}.md`]),
  ]));
  // Every docs page is published twice: Arabic at the root and English under /en/.
  // Both carry both languages for the in-page search; the address decides which one shows.
  await Promise.all(LOCALES.map(async locale => {
    const dist = out + docsPath('/docs/', locale);
    await mkdir(dist, { recursive: true });
    await writeFile(dist + 'index.html', withFont(forLocale(homePage(sections, symbols, locale), locale)));
    await Promise.all(order.map(async page => {
      const folder = out + docsPath(page.url, locale);
      await mkdir(folder, { recursive: true });
      await writeFile(folder + 'index.html', withFont(forLocale(articlePage(page, order, sections, symbols, locale, page.modified[locale]), locale)));
      await writeFile(out + markdownPath(page, locale), markdownExport(page, locale));
    }));
    // Section roots open their first page.
    await Promise.all(sections.map(async section => {
      const folder = out + docsPath(`/docs/${section.id}/`, locale);
      await mkdir(folder, { recursive: true });
      const target = docsPath(section.pages[0].url, locale);
      await writeFile(folder + 'index.html', `<!doctype html><html lang="${locale}" dir="${locale === 'ar' ? 'rtl' : 'ltr'}"><head><meta charset="utf-8"><title>${escape(section.label[locale])}</title>${noindex}${iconLinks}<link rel="canonical" href="${DOCS_ORIGIN}${target}"><meta http-equiv="refresh" content="0; url=${target}"></head><body><a href="${target}">${escape(section.label[locale])}</a></body></html>`);
    }));
  }));
  await writeFile(out + '/search_index.json', JSON.stringify(searchIndex(order)));
  await copyAssets(root, out, order);
  for (const problem of problems) console.warn(`docs: ${problem}`);
  if (process.env.DOCS_STRICT && problems.length) throw new Error(`${problems.length} docs problems`);
  console.log(`Built ${order.length} docs pages in ${sections.length} sections, in Arabic and English, with Markdown copies.`);
  const routes = [{ path: '/docs/' }, ...order.map(page => ({ path: page.url, lastmod: page.modified }))];
  const entries = order.map(page => ({
    url: page.url, section: page.section.label, modified: page.modified,
    title: pageTitles(page), description: Object.fromEntries(LOCALES.map(locale => [locale, page.rendered[locale].data.description || ''])),
    markdown: Object.fromEntries(LOCALES.map(locale => [locale, DOCS_ORIGIN + markdownPath(page, locale)])),
    body: Object.fromEntries(LOCALES.map(locale => [locale, markdownExport(page, locale)])),
  }));
  return { pages: entries, sections: sections.map(section => ({ id: section.id, label: section.label, description: section.description })), routes, problems };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const { fileURLToPath } = await import('node:url');
  await buildDocs(fileURLToPath(new URL('../', import.meta.url)));
}
