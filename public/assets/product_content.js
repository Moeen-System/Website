import { guides } from './guide_pages.js';
import { seam } from './frame.js';
import { contributionCalendar } from './contribution_calendar.js';
import { captureFilename } from './release_capture.js';
import { swashHeaders } from './swash.js';
import { blogPosts, infoPages, sitePages } from './site_content.js';
import { ownPage } from './own_page.js';
import { pageStories } from './page_story_content.js';
import { featurePage, featurePageIds } from './feature_pages.js';
import { workspacePage, workspacePageIds } from './workspace_pages.js';
import { teamPage } from './team_page.js';
import { mobilePage } from './mobile_page.js';
import { architecturePage } from './architecture_page.js';
import { statusPage } from './status_page.js';
import { legalPage } from './legal_page.js';
import { companyPage, companyPageIds, pricingPage } from './company_pages.js';
import { comparisonPages } from './comparison_content.js';
import { comparisonPage } from './comparison_page.js';
import { formatUsdPrice, wholePrice } from './pricing_currency.js';

const strings = {
  ar: {
    brand: 'دير',
    trial: 'جرّب دير', login: 'تسجيل الدخول', copyright: '© 2026 دير',
    pricing: 'الأسعار', pricingLead: 'ابدأ مجاناً، وادفع حين يحتاج فريقك الذكاء الاصطناعي.',
    roadmap: 'خريطة الطريق', roadmapLead: 'تابع ما نعمل عليه وما نخطط له وما اكتمل في دير.',
    changelog: 'سجل التحديثات', changelogLead: 'تابع الميزات الجديدة والتحسينات والإصلاحات في كل إصدار من دير.',
    cadence: 'دورة الفوترة', annual: 'سنوي', monthly: 'شهري', perSeat: 'لكل مقعد في الشهر',
    monthlyNote: 'فوترة شهرية', annualNote: amount => `${amount} لكل مقعد في السنة`,
    freeNote: 'مجانية لكل مساحة عمل', freeSeats: count => `حتى ${count} مقاعد`, paidSeats: 'من مقعدين فأكثر',
    workspace: 'المشاريع والمهام والمحادثات', tools: 'الملفات والبريد والاجتماعات والتكاملات', knowledge: 'قاعدة معرفة يبحث فيها الذكاء الاصطناعي في ملفات الشركة',
    priceTerms: 'الأسعار قبل الضريبة، ومقرّبة لأقرب وحدة في العملة التي تختارها. والفاتورة بالدولار الأمريكي.',
    feature: 'جديد', improvement: 'تحسينات', fix: 'إصلاحات', archive: 'الإصدارات السابقة',
    release: (version) => `الإصدار ${version}`,
    in_progress: 'نعمل عليها الآن', planned: 'التالي', later: 'ما بعد ذلك', done: 'اكتملت',
    snapshot: 'تُعرض نسخة محفوظة من خريطة الطريق.', emptyRoadmap: 'سننشر الخطط هنا حين تصبح جاهزة للمشاركة.',
    loading: 'جارٍ تحميل خريطة الطريق…', roadmapError: 'تعذّر تحميل خريطة الطريق.', retry: 'إعادة المحاولة',
    releaseError: 'تعذّر عرض سجل التحديثات الآن.', openReleases: 'افتح سجل التحديثات في دير',
  },
  en: {
    brand: 'Deer',
    trial: 'Try Deer', login: 'Sign in', copyright: '© 2026 Deer',
    pricing: 'Pricing', pricingLead: 'Start free. Pay when your team needs AI.',
    roadmap: 'Roadmap', roadmapLead: 'See what we’re building, what’s planned, and what’s done in Deer.',
    changelog: 'Changelog', changelogLead: 'Follow new features, improvements, and fixes in each Deer release.',
    cadence: 'Billing period', annual: 'Yearly', monthly: 'Monthly', perSeat: 'per seat/month',
    monthlyNote: 'Billed monthly', annualNote: amount => `${amount} per seat, billed yearly`,
    freeNote: 'Free per workspace', freeSeats: count => `Up to ${count} seats`, paidSeats: 'Seats based on subscription',
    workspace: 'Projects, tasks, and chat', tools: 'Files, email, meetings, and integrations', knowledge: 'AI knowledge base',
    priceTerms: 'Prices are before tax and rounded to the nearest whole unit.',
    feature: 'New', improvement: 'Improved', fix: 'Fixed', archive: 'Earlier releases',
    release: (version) => `Release ${version}`,
    in_progress: 'In progress', planned: 'Planned', later: 'Later', done: 'Done',
    snapshot: 'Showing a saved copy of the roadmap.', emptyRoadmap: 'We’ll share plans here when they’re ready.',
    loading: 'Loading the roadmap…', roadmapError: 'The roadmap couldn’t load.', retry: 'Try again',
    releaseError: 'The changelog is temporarily unavailable.', openReleases: 'Open the changelog in Deer',
  },
};

export const pages = Object.keys(sitePages);
export const copy = locale => strings[locale];
export const pageTitle = (page, locale) => sitePages[page].title?.[locale] ?? sitePages[page].label[locale];
// The browser and search result title. Product pages lead with their name and short
// description (Tasks: Status, owner, and due date) instead of the page headline.
// A page can give search results its own title and description (`seo`) without changing the page.
export const documentTitle = (page, locale) => {
  const { label, teaser, seo } = sitePages[page];
  const title = seo?.title?.[locale] ?? (teaser ? `${label[locale]}: ${teaser[locale]}` : pageTitle(page, locale));
  return /(?:^|[^\p{L}])(?:Deer|دير)(?!\p{L})/iu.test(title) ? title : `${title} | ${strings[locale].brand}`;
};
export const pageLead = (page, locale) => sitePages[page].lead?.[locale] ?? copy(locale)[page + 'Lead'] ?? '';
export const pageDescription = (page, locale) => sitePages[page].seo?.description?.[locale] ?? pageLead(page, locale);
export const escape = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);

export const icon = (name, classes = 'i i--sm') =>
  `<svg class="${classes}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

const localized = (value, locale) => escape(value?.[locale] ?? value?.ar ?? '');
const statuses = { in_progress: 'status-progress', planned: 'status-todo', later: 'status-backlog', done: 'status-done' };
const categories = { feature: 'plus', improvement: 'arrow-up', fix: 'status-done' };
const versionPattern = /^\d+\.\d+\.\d+(?:[-+][\w.-]+)?$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;
const bilingual = (ar, en) => ({ ar, en });
const copyPair = value => typeof value?.ar === 'string' && typeof value?.en === 'string';

export function validFeed(page, data) {
  if (data?.schemaVersion !== 1) return false;
  if (page === 'roadmap') return ['github', 'snapshot'].includes(data.source) && Array.isArray(data.items)
    && data.items.every(item => item && Object.hasOwn(statuses, item.status) && copyPair(item.title) && copyPair(item.summary));
  return Array.isArray(data.releases) && data.releases.length > 0 && data.releases.every(release =>
    release && typeof release.version === 'string' && versionPattern.test(release.version)
    && typeof release.date === 'string' && datePattern.test(release.date)
    && Number.isFinite(Date.parse(release.date)) && Array.isArray(release.changes)
    && release.changes.every(change => change && Object.hasOwn(categories, change.kind)
      && copyPair(change.title) && copyPair(change.description)));
}

// Mirrors WORKSPACE_PLANS in App packages/core/src/billing.ts, in USD cents.
export const plans = [
  { id: 'free', title: { ar: 'مجانية', en: 'Free' }, monthly: 0, annual: 0, seats: 3, aiCredits: 0 },
  { id: 'plus', title: { ar: 'بلس', en: 'Plus' }, monthly: 750, annual: 600, aiCredits: 50 },
  { id: 'pro', title: { ar: 'برو', en: 'Pro' }, monthly: 1200, annual: 1050, aiCredits: 200 },
];

const paidPlans = plans.filter(plan => plan.monthly);
const [plusPlan, proPlan] = paidPlans;
const usd = cents => (cents % 100 ? (cents / 100).toFixed(2) : String(cents / 100));

function teamPriceQuestion(seats) {
  const price = rate => formatUsdPrice(rate * seats);
  const priceAr = rate => `${(rate * seats / 100).toLocaleString('en-US')} دولار`;
  const sar = rate => wholePrice(rate * seats, 'SAR').toLocaleString('en-US');
  const details = locale => paidPlans.map(plan => locale === 'ar'
    ? `${plan.title.ar}: ${priceAr(plan.monthly)} في الشهر بالدفع الشهري، أو ${priceAr(plan.annual)} في الشهر (نحو ${sar(plan.annual)} ريال سعودي) بالدفع السنوي، أي ${priceAr(plan.annual * 12)} في السنة`
    : `${plan.title.en} costs ${price(plan.monthly)} per month with monthly billing, or ${price(plan.annual)} (about SAR ${sar(plan.annual)}) per month with yearly billing of ${price(plan.annual * 12)}`);
  return {
    title: bilingual(`كم يكلّف دير فريقاً من ${seats} ${seats === 10 ? 'أعضاء' : 'عضواً'}؟`, `How much does Deer cost for a ${seats}-person team?`),
    body: bilingual(
      `${details('ar').join('. ')}. الأسعار قبل الضريبة، والفاتورة بالدولار الأمريكي.`,
      `For ${seats} paid seats, ${details('en').join('. ')}. Prices are before tax and billed in USD.`,
    ),
  };
}

export const pricingQuestions = {
  kind: 'faq',
  title: bilingual('أسئلة عن الاشتراك', 'Questions about billing'),
  items: [
    {
      title: bilingual('كيف تُحسب المقاعد؟', 'What counts as a seat?'),
      body: bilingual('كل عضو في مساحة العمل يشغل مقعداً، والمالك منهم. وفي الخطة المجانية، تشغل الدعوة مقعداً أيضاً حتى تنتهي صلاحيتها. والخطط المدفوعة تبدأ من مقعدين.', 'Every member of a workspace takes a seat, including the owner. On Free, an invitation also takes a seat until it expires. Paid plans start at two seats.'),
    },
    {
      title: bilingual('ما الفرق بين الدفع الشهري والسنوي؟', 'How do monthly and yearly billing differ?'),
      body: bilingual(`الدفع السنوي أرخص: المقعد في بلس ${usd(plusPlan.annual)} دولار في الشهر بدل ${usd(plusPlan.monthly)}، وفي برو ${usd(proPlan.annual)} بدل ${usd(proPlan.monthly)}. وتدفع مبلغ السنة كله مرة واحدة: السعر الشهري × 12 × عدد المقاعد.`, `Yearly is cheaper: a Plus seat is $${usd(plusPlan.annual)} a month instead of $${usd(plusPlan.monthly)}, and a Pro seat is $${usd(proPlan.annual)} instead of $${usd(proPlan.monthly)}. You pay for the year up front: the monthly rate × 12 × seats.`),
    },
    {
      title: bilingual('هل رصيد الذكاء الاصطناعي مشترك بين أعضاء الفريق؟', 'Are AI credits shared across the team?'),
      body: bilingual(
        `نعم. كل مقعد في بلس يضيف ${plusPlan.aiCredits} رصيداً في الشهر، وفي برو ${proPlan.aiCredits}، وتجتمع كلها في رصيد واحد للفريق. فريق من 10 أعضاء مثلاً يتشارك ${plusPlan.aiCredits * 10} رصيد في بلس، أو ${(proPlan.aiCredits * 10).toLocaleString('en-US')} في برو. يتجدد الرصيد أول كل شهر ميلادي بتوقيت UTC، وتختلف تكلفة كل طلب حسب النموذج وحجم العمل.`,
        `Yes. Each Plus seat adds ${plusPlan.aiCredits} monthly AI credits to the workspace, and each Pro seat adds ${proPlan.aiCredits}. A 10-seat team shares ${plusPlan.aiCredits * 10} credits on Plus or ${proPlan.aiCredits * 10} on Pro. Credits renew at the start of each calendar month (UTC). Usage depends on the model and the work requested.`,
      ),
      link: { path: '/docs/admin/billing/#ai-tokens', label: bilingual('طريقة حساب رصيد الذكاء الاصطناعي', 'How AI credits work') },
    },
    {
      title: bilingual('هل دير مجاني لفريق من ثلاثة أشخاص؟', 'Is Deer free for a team of three?'),
      body: bilingual('نعم. الخطة المجانية تكفي المالك وزميلين في مساحة عمل واحدة، مع المحادثات والمهام والمشاريع والمستندات. لكن كل رسالة في محادثات الفريق تُحذف بعد 60 يوماً من إرسالها، والذكاء الاصطناعي المدمج في دير يحتاج إلى بلس أو برو.', 'Yes. Free covers the owner and two teammates in one workspace, with chat, tasks, projects and docs. Team chat messages are deleted 60 days after they are sent, and built-in Deer AI needs Plus or Pro.'),
    },
    teamPriceQuestion(10),
    teamPriceQuestion(20),
    {
      title: bilingual('هل أحتاج إلى برو لحفظ الملفات؟', 'Do I need Pro to store files?'),
      body: bilingual('لا. رفع الملفات وتنظيمها متاح في كل الخطط: 5 غ.ب في المجانية، و250 غ.ب في بلس، و1 ت.ب في برو، لمساحة العمل كلها. ويضيف برو قاعدة معرفة يبحث فيها الذكاء الاصطناعي داخل محتوى ملفاتك.', 'No. You can upload and organize files on every plan: 5 GB on Free, 250 GB on Plus and 1 TB on Pro, for the whole workspace. Pro adds a knowledge base where AI searches inside your files.'),
    },
  ],
};

function pricing(locale, contactEmail) {
  const text = copy(locale);
  return pricingPage(locale, { plans, questions: pricingQuestions, text, title: pageTitle('pricing', locale), lead: text.pricingLead, label: text.pricing, contactEmail });
}

// Changelog and roadmap open with the home page's two-tone headline.
function pageHead(page, locale, extra = '') {
  const label = (sitePages[page].navLabel ?? sitePages[page].label)[locale];
  return `<header class="fp-hero fp-hero--center page-head"><span class="eyebrow">${escape(label)}</span>
    <h1><span>${escape(pageTitle(page, locale))}.</span> <span class="dim">${escape(pageLead(page, locale))}</span></h1>${extra}</header>`;
}

const roadmapDefinitions = {
  in_progress: bilingual('بدأ العمل على هذه البنود.', 'Work has started on these items.'),
  planned: bilingual('بنود على قائمتنا لم يبدأ تنفيذها بعد.', 'Items on our list that haven’t started yet.'),
  later: bilingual('أفكار نعود إليها لاحقاً.', 'Ideas to revisit later.'),
  done: bilingual('بنود اكتمل تنفيذها.', 'Work that has been completed.'),
};

function roadmap(locale, feed, status) {
  const text = copy(locale);
  const groups = Object.entries(statuses).map(([id, marker]) => ({
    id, marker, items: feed?.items.filter(item => item.status === id) ?? [],
  }));
  const key = `<ul class="road-key" role="list">${groups.map(({ id, marker, items }) => {
    const label = `${icon(marker)}<span>${text[id]}</span>`;
    return `<li data-tone="${id}">${items.length ? `<a href="#roadmap-${id}">${label}<bdi>${items.length}</bdi></a>` : `<span>${label}</span>`}</li>`;
  }).join('')}</ul>`;
  const head = pageHead('roadmap', locale, key);
  if (!feed) return head + `<p role="status" class="page-status">${status === 'error' ? text.roadmapError : text.loading}</p>
    ${status === 'error' ? `<button type="button" class="btn btn--ghost" data-retry>${text.retry}</button>` : ''}`;
  const patterns = ['hatch', 'dots', 'cross', 'dash'];
  const rows = groups.filter(group => group.items.length).map(({ id, marker, items }, index) => `${seam(patterns[index])}
    <section class="road" data-tone="${id}" aria-labelledby="roadmap-${id}">
      <header><h2 id="roadmap-${id}">${icon(marker)}<span>${text[id]}</span></h2><p>${localized(roadmapDefinitions[id], locale)}</p></header>
      <ul role="list">${items.map(item => `<li><h3>${localized(item.title, locale)}</h3><p>${localized(item.summary, locale)}</p></li>`).join('')}</ul>
    </section>`).join('');
  return head + (rows || `<p class="page-status">${text.emptyRoadmap}</p>`) + seam('hatch')
    + `<div class="road-end"><a class="link" href="/changelog/">${text.changelog}${icon('arrow', 'i flip')}</a>${feed.source === 'snapshot' || status === 'error' ? `<span>${text.snapshot}</span>` : ''}</div>`;
}

function releaseImage(release, locale, captureFiles) {
  const themes = ['light', 'dark'];
  if (!themes.every(theme => captureFiles.has(captureFilename(release.version, locale, theme)))) return '';
  return `<figure class="release-image">${themes.map(theme => `<img data-color="${theme}"
    src="/assets/changelog_captures/${captureFilename(release.version, locale, theme)}"
    loading="lazy" decoding="async" alt="">`).join('')}</figure>`;
}

function releaseMarkup(release, locale, captureFiles) {
  const text = copy(locale);
  const version = escape(release.version);
  const date = new Intl.DateTimeFormat(locale, { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(release.date));
  return `<article class="release page-rows" id="v${version}" aria-labelledby="title-${version}">
    <header class="release-meta">
      <h2 id="title-${version}"><a href="#v${version}" aria-label="${escape(text.release(version))}"><bdi dir="ltr">v${version}</bdi></a></h2>
      <time datetime="${release.date}">${escape(date)}</time>
    </header>
    <div class="release-body">
      ${releaseImage(release, locale, captureFiles)}
      ${Object.entries(categories).map(([kind, symbol]) => {
        const changes = release.changes.filter(change => change.kind === kind);
        if (!changes.length) return '';
        return `<section class="release-changes" aria-labelledby="${version}-${kind}">
          <h3 class="page-marker" data-tone="${kind}" id="${version}-${kind}">${icon(symbol)}${text[kind]}</h3>
          <ul>${changes.map(change => `<li><strong>${localized(change.title, locale)}</strong><p>${localized(change.description, locale)}</p></li>`).join('')}</ul>
        </section>`;
      }).join('')}
    </div>
  </article>`;
}

function changelog(locale, feed, origin, activity, captureNames) {
  const text = copy(locale);
  const calendar = activity ? contributionCalendar(activity, locale) : '';
  const head = pageHead('changelog', locale) + (calendar ? seam('hatch') + calendar : '') + seam('hatch');
  if (!feed) return head + `<p class="page-status">${text.releaseError}</p><a class="link" href="${escape(origin)}/settings/changelog">${text.openReleases}</a>`;
  const latest = feed.releases[0];
  const highlight = latest.changes.find(change => change.id === latest.artwork?.featureId) ?? latest.changes[0];
  const index = `<div class="changelog-index">
    <div class="changelog-latest">
      <p class="story-kicker">${locale === 'ar' ? 'أحدث إصدار' : 'Latest release'}</p>
      <a href="#v${escape(latest.version)}"><bdi dir="ltr">v${escape(latest.version)}</bdi>
        ${highlight ? `<strong>${localized(highlight.title, locale)}</strong>` : ''}${icon('arrow', 'i flip')}
      </a>
    </div>
    <details class="version-index"><summary>${locale === 'ar' ? 'انتقل إلى إصدار' : 'Jump to a version'}${icon('chev')}</summary>
      <ul role="list">${feed.releases.map(release => `<li><a href="#v${escape(release.version)}"><bdi dir="ltr">v${escape(release.version)}</bdi></a></li>`).join('')}</ul>
    </details>
  </div>`;
  const captureFiles = new Set(captureNames);
  const recent = feed.releases.slice(0, 6).map(release => releaseMarkup(release, locale, captureFiles)).join('');
  const archive = feed.releases.slice(6).map(release => releaseMarkup(release, locale, captureFiles)).join('');
  return head + index + recent + (archive ? `<details class="release-archive"><summary>${text.archive}${icon('chev')}</summary>${archive}</details>` : '');
}

export const hasStory = page => Object.hasOwn(pageStories, page) || page === 'blog';

function storySection(part, locale) {
  const title = localized(part.title, locale);
  const heading = `<h2>${title}</h2>`;
  const titleOf = item => localized(item.title, locale);
  const body = item => `<p>${localized(item.body, locale)}</p>`;
  if (part.kind === 'scene') {
    return `<section class="story-section story-scene">${heading}${body(part)}</section>`;
  }
  if (part.kind === 'example') {
    return `<section class="story-section story-example">${heading}<blockquote>${localized(part.quote, locale)}</blockquote>
      ${part.note ? `<p>${localized(part.note, locale)}</p>` : ''}</section>`;
  }
  if (part.kind === 'matrix') {
    return `<section class="story-section story-matrix">
      <table><caption>${title}</caption>
        <thead><tr>${part.headings.map(cell => `<th scope="col">${localized(cell, locale)}</th>`).join('')}</tr></thead>
        <tbody>${part.rows.map(([key, value]) => `<tr>
          <th scope="row">${key.code ? `<code dir="ltr">${escape(key.code)}</code>` : localized(key, locale)}</th>
          <td>${localized(value, locale)}</td></tr>`).join('')}</tbody>
      </table>
    </section>`;
  }
  if (part.kind === 'faq') {
    return `<section class="story-section story-faq">${heading}<div class="story-answers">
      ${part.items.map(item => `<details><summary><span>${titleOf(item)}</span>${icon('chev')}</summary>${body(item)}</details>`).join('')}
    </div></section>`;
  }
  if (part.kind === 'resources') {
    return `<section class="story-section story-resources">${heading}<ul role="list">
      ${part.items.map(item => `<li><a href="${escape(item.href)}"><div><h3>${titleOf(item)}</h3>${body(item)}</div>${icon('arrow', 'i flip')}</a></li>`).join('')}
    </ul></section>`;
  }
  if (part.kind === 'prose' || part.kind === 'notice') {
    return `<section class="story-section story-${part.kind}">${heading}
      ${part.items.map(item => `<div><h3>${titleOf(item)}</h3>${body(item)}</div>`).join('')}
    </section>`;
  }

  const ordered = ['steps', 'timeline', 'pipeline'].includes(part.kind);
  const listTag = ordered ? 'ol' : 'ul';
  return `<section class="story-section story-${part.kind}">${heading}<${listTag} role="list">
    ${part.items.map((item, index) => `<li>
      ${part.kind === 'steps' ? `<span class="story-step" aria-hidden="true">${String(index + 1).padStart(2, '0')}</span>` : ''}
      ${item.logo ? `<img class="story-provider-logo" src="/assets/logos/${item.logo}.svg" alt="" width="28" height="28" loading="lazy">` : ''}
      <div><h3>${titleOf(item)}</h3>${body(item)}</div>
    </li>`).join('')}
  </${listTag}></section>`;
}

function blog(locale) {
  const ar = locale === 'ar';
  if (!blogPosts.length) return `${pageHead('blog', locale)}${seam('hatch')}
    <section class="blog-soon">
      <canvas class="blog-soon__art" data-deer-art="tile_wave" data-manual data-transparent aria-hidden="true"></canvas>
      <span class="blog-soon__tag">${ar ? 'قريباً' : 'Soon'}</span>
      <h2>${ar ? 'لا توجد مقالات بعد.' : 'No posts yet.'}</h2>
      <p>${ar ? 'نكتب الآن أول المقالات. وإلى أن تُنشر، تجد في سجل التحديثات كل ما يُضاف إلى دير.' : 'We are writing the first posts. Until they are out, the changelog lists everything new in Deer.'}</p>
      <a class="btn btn--ghost" href="${sitePages.changelog.path}">${ar ? 'سجل التحديثات' : 'Changelog'}${icon('arrow', 'i i--xs flip')}</a>
    </section>`;
  return `${pageHead('blog', locale)}${seam('hatch')}
    <ul class="posts" role="list">${blogPosts.map(id => infoPages[id]).map(entry => `<li><a href="${entry.path}">
      <small>${localized(entry.topic, locale)}</small><div><h2>${localized(entry.label, locale)}</h2><p>${localized(entry.lead, locale)}</p></div>${icon('arrow', 'i i--sm flip')}
    </a></li>`).join('')}</ul>`;
}

// Articles read as one quiet column: topic, title, then the text.
function post(page, locale) {
  const entry = infoPages[page];
  return `<article class="post"><header><span class="eyebrow">${localized(entry.topic, locale)}</span><h1>${localized(entry.label, locale)}</h1><p>${localized(entry.lead, locale)}</p></header>
    ${pageStories[page].blocks.map(part => storySection(part, locale)).join('')}</article>`;
}

function pageComposition(page, locale, feed, contactEmail) {
  if (Object.hasOwn(guides, page)) return guides[page](locale, { questions: pricingQuestions.items, contactEmail });
  if (workspacePageIds.includes(page)) return workspacePage(page, locale);
  if (featurePageIds.includes(page)) return featurePage(page, locale);
  if (companyPageIds.includes(page)) return companyPage(page, locale, { questions: pricingQuestions.items, feed, contactEmail });
  if (page === 'own') return ownPage(locale, contactEmail);
  if (page === 'mobile') return mobilePage(locale);
  if (page === 'architecture') return architecturePage(locale);
  return post(page, locale);
}

function information(page, locale, feed, contactEmail) {
  if (page === 'docs') return '';
  if (page === 'blog') return blog(locale);

  const entry = infoPages[page];
  const links = entry.related?.map(id => sitePages[id]) ?? [];
  return `
    ${pageComposition(page, locale, feed, contactEmail)}
    ${links.length ? `${seam('hatch')}<aside class="related" style="--n:${links.length}">
      <h2>${locale === 'ar' ? 'اقرأ كذلك' : 'Explore related pages'}</h2>
      ${links.map(link => `<a href="${link.path}"><strong>${localized(link.label, locale)}</strong>${link.teaser ? `<small>${localized(link.teaser, locale)}</small>` : ''}${icon('arrow', 'i i--sm flip')}</a>`).join('')}
    </aside>` : ''}`;
}

export function renderContent(page, locale, { feed, origin, status, activity, captureNames, contactEmail, workflow } = {}) {
  const html = page === 'pricing' ? pricing(locale, contactEmail)
    : page === 'roadmap' ? roadmap(locale, feed, status)
    : page === 'changelog' ? changelog(locale, feed, origin, activity, captureNames)
    : page === 'status' ? statusPage(locale, origin)
    : ['privacy', 'terms', 'refund'].includes(page) ? legalPage(page, locale, contactEmail)
    : workflow ? teamPage(page, locale, workflow, { escape, icon })
    : Object.hasOwn(comparisonPages, page) ? comparisonPage(page, locale, plans)
    : information(page, locale, feed, contactEmail);
  return locale === 'ar' ? swashHeaders(html) : html;
}
