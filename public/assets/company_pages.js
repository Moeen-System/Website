import { capture } from './workspace_pages.js';
import { seam } from './frame.js';
import { contributionCalendar } from './contribution_calendar.js';
import { ic, kit } from './feature_pages.js';
import { customOfferTitle, infoPages, sitePages, upcomingModules } from './site_content.js';
import { comparisonPages } from './comparison_content.js';
import { docsUrl } from './locale_paths.js';
import { CURRENCY_OPTIONS, DEFAULT_CURRENCY, formatPrice, formatUsdPrice, wholePrice } from './pricing_currency.js';

export const companyPageIds = ['join', 'about'];

const defaultTeamEmail = 'team@deerapp.co';

const arrow = '<svg class="i i--sm flip" aria-hidden="true"><use href="#i-arrow"/></svg>';
const check = '<svg class="i i--sm" aria-hidden="true"><use href="#i-check"/></svg>';
const mark = (alt = '') => `<img src="/assets/brand/mark_black.svg" data-light="/assets/brand/mark_black.svg" data-dark="/assets/brand/mark_white.svg" alt="${alt}" width="26" height="20">`;

const pages = {
  // ---- Join us: the open-roles board, then what the team is building ----------------------------------
  join(locale, { feed }) {
    const { t, L, h1, h2, items, title } = kit('join', locale);
    const notice = items(1)[0];
    const columns = [t('الدور', 'Role'), t('الفريق', 'Team'), t('مكان العمل', 'Location'), t('الحالة', 'Status')];
    const widths = [[62, 44, 38, 50], [48, 56, 46, 50], [70, 36, 40, 50], [54, 48, 34, 50], [60, 40, 44, 50]];
    const next = (feed?.items ?? []).filter((item) => item.status === 'in_progress' || item.status === 'planned').slice(0, 4);
    const stage = { in_progress: ['status-progress', t('نعمل عليها الآن', 'In progress')], planned: ['status-todo', t('التالي', 'Planned')] };
    const vision = [
      ['globe', t('تجربة متقنة في تفاصيلها', 'Polish you notice every day'), t('نعتني بسرعة الاستجابة ووضوح الواجهة، ليبقى التركيز على العمل حتى في أكثر الأيام ازدحاماً.', 'We make the interface responsive and clear so your team can stay focused on the work, even on busy days.')],
      ['rings', t('إصدارات بلا أخطاء', 'A goal of zero bugs'), t('هدفنا أن يصلك كل إصدار خالياً من الأخطاء. لذلك نختبر المسارات التي يعتمد عليها فريقك ونعطي الأولوية لإصلاح الأعطال.', 'We aim for every release to reach you bug-free. We test the workflows teams depend on and prioritize fixing defects.')],
      ['chart', t('جديد كل أسبوع', 'Something new each week'), t('نسعى إلى إصدار تحديث كل أسبوع، وإضافة مزايا ووحدات جديدة حين تكتمل.', 'We aim to ship updates weekly, introducing features and modules when they’re ready.')],
      ['log', t('وحدات يعتمد عليها فريقك', 'Modules your team can rely on'), t('نبني كل وحدة لتتابع بها عملك من بدايته إلى نهايته، مع ما تحتاج إليه من تفاصيل في الاستخدام اليومي.', 'We aim for each module to carry a workflow from start to finish, with the depth teams need for everyday work.')],
    ];
    return `<div class="fp fp--join">
      <header class="fp-hero fp-hero--center">${h1}</header>
      <section class="roles" aria-labelledby="roles-title">
        <div class="roles__table" aria-hidden="true"><div class="roles__head">${columns.map((name) => `<span>${name}</span>`).join('')}</div>
          ${widths.map((row) => `<div class="roles__row">${row.map((w) => `<span><i style="inline-size:${w}%"></i></span>`).join('')}</div>`).join('')}</div>
        <div class="roles__empty"><h2 id="roles-title">${title(1)}</h2><h3>${t('لا توجد وظائف حالياً.', 'No jobs yet.')} ${L(notice.title)}</h3><p>${L(notice.body)}</p><a class="btn btn--ghost" href="/company/about/">${t('تعرّف على دير', 'Get to know Deer')}${arrow}</a></div>
      </section>

      ${seam('dots')}
      <section class="co-section">${h2(title(0), t('واجهة بلغتين، ووكلاء تراجع عملهم.', 'One interface in two languages, and agents you can review.'))}
        <div class="build">
          <article class="build__tile"><header><h3>${L(items(0)[0].title)}</h3><p>${L(items(0)[0].body)}</p></header><div class="build__art build__art--pair">${capture('products/tasks_list', '', locale, 'light', false, 'is-back')}${capture('high_class/board', '', locale, 'light', false, 'is-front')}</div></article>
          <article class="build__tile"><header><h3>${L(items(0)[1].title)}</h3><p>${L(items(0)[1].body)}</p></header><div class="build__art build__art--log">${capture('home/audit', '', locale, 'light', false, 'is-log')}</div></article>
          ${next.length ? `<ul class="build__next">${next.map((item) => `<li data-tone="${item.status}"><small><svg class="i" aria-hidden="true"><use href="#i-${stage[item.status][0]}"/></svg>${stage[item.status][1]}</small><h3>${L(item.title)}</h3><p>${L(item.summary)}</p></li>`).join('')}</ul>` : ''}
        </div></section>

      <section class="vision"><div class="vision__head">${h2(t('رؤيتنا لدير', 'Our vision for Deer'), t('ما نسعى إليه في كل إصدار.', 'What we aim for in each release.'))}</div>
        <ol>${vision.map(([art, name, body], i) => `<li><span dir="ltr">0${i + 1}</span><img src="/assets/principles/${art}.svg" alt="" width="360" height="240" loading="lazy"><h3>${name}</h3><p>${body}</p></li>`).join('')}</ol></section>
    </div>`;
  },
};

// ---- About: a letter over the living dither field, then the record of what shipped ------------------------
pages.about = (locale, { feed }) => {
  const { t, L } = kit('about', locale);
  const entry = infoPages.about;
  const note = [
    t(
      'رسالتنا أن نصنع برمجيات عمل متقنة تبدأ بالعربية. في دير نجمع ما يحتاج إليه الفريق ليخطّط ويناقش ويتابع عمله في مساحة واحدة. نريد أن يفهم كل عضو ما اتّفق عليه الفريق، وما الذي يحتاج إلى قراره.',
      'Our mission is to build well-made software for teams, starting with Arabic. Deer gives a team one place to plan, discuss and follow through on its work. We want everyone to know what the team has agreed and which decisions need their attention.',
    ),
    t(
      'نعتني بطريقة بناء المنتج من أول قرار في التصميم إلى صيانته بعد الإطلاق. نسأل ما الذي تحلّه الميزة، وكيف تنسجم مع بقية المنتج، وما الذي يراه المستخدم إذا تعذّر حفظ عمله. نختبر هذه التفاصيل قبل إطلاق الميزة، ونعود إلى ما بنيناه لنصلح ما يظهر من مشكلات.',
      'We care about how the product is built, from the first design decision through maintenance after release. We ask what a feature solves, how it fits with the rest of the product, and what someone sees if their work fails to save. We test those details before release and keep improving the parts we’ve already built.',
    ),
    t(
      'تبدأ قرارات التصميم عندنا من العربية. نكتب بها الواجهة، ونرتّبها من اليمين إلى اليسار، ونختبر كيف يظهر اسم ملف بالإنجليزية داخل تعليق عربي. ويمكن لكل عضو اختيار العربية أو الإنجليزية، والعمل مع زملائه على المهام والمحادثات نفسها.',
      'We design in Arabic from the start. We write the interface in Arabic, lay it out from right to left, and check how an English filename reads inside an Arabic comment. Each teammate can choose Arabic or English while working on the same tasks and conversations.',
    ),
    t(
      'رؤيتنا أن يعمل الناس ووكلاء الذكاء الإصطناعي معاً في نظام واحد، وأن تبقى القرارات بيد من يتحمّل مسؤوليتها. لهذا بنينا دير كنظام هجين. يستخدم الوكيل الإجراءات نفسها التي يستخدمها الفريق، ضمن صلاحيات من فوّضه. ويعرض دير تفاصيل الإجراءات الحسّاسة قبل الموافقة عليها، ويبيّن سجل التدقيق ما نُفّذ ومن نفّذه.',
      'Our vision is for people and AI agents to work together in one system, with decisions in the hands of the people responsible for them. That’s why we built Deer as a hybrid system. An agent uses the same actions as the team and works within the permissions of the person who asked. Deer shows the details of sensitive actions before approval, and the audit log shows what ran and who ran it.',
    ),
  ];
  const record = feed?.commits ? contributionCalendar(feed, locale) : '';
  return `<div class="fp fp--about">
    <section class="letter"><canvas class="letter__bg" data-deer-art="dither_waves" data-manual data-transparent aria-hidden="true"></canvas><div class="letter__fade" aria-hidden="true"></div>
      <header><span class="eyebrow">${L(entry.label)}</span><h1><span>${L(entry.title)}</span></h1></header>
      <article class="letter__paper">
        ${note.map(text => `<p>${text}</p>`).join('')}
        <footer><span class="letter__sign" aria-hidden="true" lang="ar" dir="rtl">دير</span><b>${t('فريق دير', 'The Deer team')}</b><small dir="ltr">deerapp.co</small></footer></article></section>
    ${record ? `${seam('hatch')}${record}` : ''}
  </div>`;
};

export function companyPage(page, locale, context) {
  return pages[page](locale, context);
}

// ---- Pricing --------------------------------------------------------------------------------------

const MAX_TOOL_PRICE = 50_000;
const money = (cents) => `<bdi dir="ltr" data-usd-cents="${cents}">${formatPrice(cents, DEFAULT_CURRENCY)}</bdi>`;
const SEATS = { ar: { one: 'مقعد واحد', two: 'مقعدان', few: 'مقاعد', many: 'مقعداً', other: 'مقعد' }, en: { one: 'seat', other: 'seats' } };
function seatCount(count, locale) {
  const form = new Intl.PluralRules(locale).select(count), word = SEATS[locale][form] ?? SEATS[locale].other;
  return locale === 'ar' && (form === 'one' || form === 'two') ? word : `${count} ${word}`;
}

// Paid per-seat rates with annual billing, in USD cents. Visitors can edit every rate.
const TOOL_CATEGORIES = {
  chat: ['المحادثات', 'Chat'],
  tasks: ['المهام', 'Tasks'],
  docs: ['الملفات والمستندات', 'Files and documents'],
  meetings: ['المكالمات والاجتماعات', 'Calls and meetings'],
  mail: ['البريد والتقويم', 'Email and calendar'],
  ai: ['الذكاء الاصطناعي', 'AI'],
};
function competitorTool(id, category, options) {
  const { name, plan, cents } = comparisonPages[id];
  return { id, name: `${name} ${plan}`, category, cents, ...options };
}
const TOOLS = [
  competitorTool('slack', 'chat', { selected: true }),
  competitorTool('pumble', 'chat', { logo: null }),
  { id: 'jira', name: 'Jira', category: 'tasks', cents: 791, selected: true },
  competitorTool('asana', 'tasks'),
  competitorTool('trello', 'tasks'),
  competitorTool('linear', 'tasks'),
  competitorTool('notion', 'docs', { selected: true }),
  competitorTool('google_workspace', 'mail', { logo: 'gmail' }),
  { id: 'zoom', name: 'Zoom', category: 'meetings', cents: 1333 },
  { id: 'chatgpt', name: 'ChatGPT Business', category: 'ai', cents: 2000, selected: true },
  { id: 'claude', name: 'Claude Team', category: 'ai', cents: 2000 },
];
const AI_TOOLS = new Set(TOOLS.filter(tool => tool.category === 'ai').map(tool => tool.id));
const calculatorAmount = (cents, currency) => currency === 'USD' ? cents / 100 : wholePrice(cents, currency);
const calculatorPrice = (cents, currency) => currency === 'USD' ? formatUsdPrice(cents) : formatPrice(cents, currency);

/** Yearly totals in cents. AI or more than three seats need Plus; otherwise Free is enough. */
function savings(tools, seats, rates) {
  const now = tools.reduce((sum, [, cents]) => sum + cents, 0) * seats * 12;
  const plan = tools.some(([id]) => AI_TOOLS.has(id)) || seats > 3 ? 'plus' : 'free';
  // Paid plans start at two seats, so a one-person team on Plus pays for two.
  const deer = rates[plan] * (plan === 'free' ? seats : Math.max(2, seats)) * 12;
  return { now, plan, deer, save: Math.max(0, now - deer), share: now ? Math.min(100, Math.round((deer / now) * 100)) : 0 };
}

const DEFAULT_SEATS = 5, MIN_SEATS = 2, MAX_SEATS = 1000;
const checkoutHref = (plan, cadence, seats) => `https://app.deerapp.co/settings/plans?plan=${plan}&cadence=${cadence}&seats=${seats}`;

/** Recalculates each paid plan's total and checkout link from its seat count and the selected billing period. */
export function refreshSeatPickers(content) {
  const cadence = content.querySelector('input[name="cadence"]:checked')?.value === 'monthly' ? 'monthly' : 'annual';
  const currency = content.querySelector('[data-pricing-currency]')?.value ?? DEFAULT_CURRENCY;
  for (const picker of content.querySelectorAll('[data-seat-picker]')) {
    const input = picker.querySelector('[data-seat-count]');
    const seats = Math.min(MAX_SEATS, Math.max(MIN_SEATS, Math.floor(input.valueAsNumber) || MIN_SEATS));
    for (const total of picker.querySelectorAll('[data-rate] [data-usd-cents]')) {
      const id = total.closest('[data-rate]').dataset.rate;
      total.dataset.usdCents = String(Number(picker.dataset[id]) * seats * (id === 'annual' ? 12 : 1));
      total.textContent = formatPrice(Number(total.dataset.usdCents), currency);
    }
    picker.querySelector('[data-seat-checkout]').href = checkoutHref(picker.dataset.seatPicker, cadence, seats);
  }
}

export function pricingPage(locale, { plans, questions, text, title, lead, label, contactEmail = defaultTeamEmail }) {
  const t = (ar, en) => (locale === 'ar' ? ar : en);
  const L = (pair) => pair[locale];
  const cta = `<a class="btn pr-btn" data-try-deer href="https://app.deerapp.co/signup">${text.trial}</a>`;
  const about = {
    free: t('لفريق صغير يريد أن يجمع عمله في مكان واحد.', 'For a small team bringing its work into one place.'),
    plus: t('لفريق يريد الذكاء الاصطناعي في عمله اليومي: ملخصات، وكتابة، ومهام تُنشأ من المحادثة.', 'For teams that want AI in daily work: summaries, writing and tasks created from chat.'),
    pro: t('لفريق يفوّض إلى الذكاء الاصطناعي عملاً أكبر، ويريده أن يعرف ملفات الشركة.', 'For teams that delegate more to AI and want it to know company files.'),
  };
  const base = [t('المشاريع والمهام', 'Projects and tasks'), t('المحادثات والمكالمات والاجتماعات', 'Chat, calls and meetings'), t('المستندات والملفات والبريد والتقويم', 'Docs, files, mail and calendar'), t('العملاء والموارد البشرية والهندسة', 'CRM, People and Engineering'), t('التكاملات وMCP ووكلاء البرمجة', 'Integrations, MCP and coding agents'), t('تطبيق الويب وسطح المكتب والهاتف', 'Web, desktop and phone apps'), t('5 غ.ب تخزين لمساحة العمل، والملف حتى 10 م.ب', '5 GB workspace storage, files up to 10 MB'), t('تبقى محادثات الفريق 60 يوماً', 'Team chat kept for 60 days')];
  const plusCredits = plans.find(plan => plan.id === 'plus').aiCredits;
  const proCredits = plans.find(plan => plan.id === 'pro').aiCredits;
  const privateSupport = t('دعم مباشر في مجموعة خاصة، طوال الأسبوع', 'Private group support 7 days a week');
  const featureRequest = t('اطلب أي ميزة تحتاجها', 'Request any feature you’d like');
  const featureRequestLink = `<a href="mailto:${contactEmail}?subject=${encodeURIComponent(t('اقتراح ميزة لدير', 'Deer feature request'))}">${featureRequest}</a>`;
  const supportChannels = `<span class="pr-plan__channels">
    <img src="/assets/logos/whatsapp.svg" alt="WhatsApp" width="16" height="16">
    <img src="/assets/logos/slack.svg" alt="Slack" width="16" height="16">
    ${mark(text.brand)}
  </span>`;
  const modules = `<div class="pr-plan__modules"><h3>${t('الوحدات القادمة', 'Upcoming modules')}</h3>
    <ul class="upcoming-list">${upcomingModules.map(name => `<li><span>${L(name)}</span><small>${t('قريباً', 'Soon')}</small></li>`).join('')}</ul></div>`;
  const includes = {
    free: [null, [text.freeSeats(3), ...base]],
    plus: [t('كل ما في المجانية، ويضاف إليه:', 'Everything in Free, plus:'), [text.paidSeats, t(`الذكاء الاصطناعي مع ${plusCredits} رصيداً في الشهر لكل مقعد، يتشاركها الفريق`, `AI with ${plusCredits} credits per seat/month, pooled`), t('مساعد الذكاء الاصطناعي والكتابة مع الذكاء الاصطناعي والملخص اليومي', 'AI assistant, Write with AI and the Daily Brief'), t('250 غ.ب تخزين لمساحة العمل، والملف حتى 25 م.ب', '250 GB workspace storage, files up to 25 MB'), t('سجل المحادثات كاملاً بلا حذف', 'Full chat history, never deleted'), t('النقل من تطبيق آخر', 'Move from another app'), `${privateSupport}${supportChannels}`]],
    pro: [t('كل ما في بلس، ويضاف إليه:', 'Everything in Plus, plus:'), [t(`${proCredits} رصيد الذكاء الاصطناعي لكل مقعد في الشهر`, `${proCredits} AI credits per seat/month`), text.knowledge, t('1 ت.ب تخزين لمساحة العمل، والملف حتى 50 م.ب', '1 TB workspace storage, files up to 50 MB'), featureRequestLink]],
  };
  const customFeatures = [
    ['spark', t('شعارك وهويتك البصرية', 'Your logo and branding')],
    ['terminal', t('الدخول عبر <bdi dir="ltr">SSH</bdi>', 'SSH access')],
    ['layers', t('استضافة ذاتية أو سحابية', 'Self-hosted or cloud-hosted')],
    ['plus', t('نضيف لك أي ميزة تحتاجها', 'Add any feature you need')],
    ['clock', t('تحديثات مدى الحياة', 'Lifetime updates')],
    ['users', t('دعم لمدة سنة', 'One year of support')],
  ];
  // Paid plans choose a seat count here and continue to Plans in the app, which opens Paddle checkout for that quote.
  const buy = (plan) => !plan.monthly ? `<div class="pr-buy">
      <p class="pr-seats pr-seats--fixed"><span>${t('المقاعد', 'Seats')}</span><b>${t('حتى 3', 'Up to 3')}</b></p>
      <p class="pr-buy__total">${t('بلا رسوم شهرية', 'No monthly fee')}</p>
      ${cta}
    </div>` : `<div class="pr-buy" data-seat-picker="${plan.id}" data-annual="${plan.annual}" data-monthly="${plan.monthly}">
      <div class="pr-seats">
        <label for="seats-${plan.id}">${t('المقاعد', 'Seats')}</label>
        <span class="pr-seats__stepper" dir="ltr">
          <button type="button" data-seat-step="-1" aria-label="${t('مقعد أقل', 'One seat fewer')}"><svg class="i i--xs" aria-hidden="true"><use href="#i-minus"/></svg></button>
          <input id="seats-${plan.id}" type="number" inputmode="numeric" min="${MIN_SEATS}" max="${MAX_SEATS}" value="${DEFAULT_SEATS}" data-seat-count>
          <button type="button" data-seat-step="1" aria-label="${t('مقعد إضافي', 'One more seat')}"><svg class="i i--xs" aria-hidden="true"><use href="#i-plus"/></svg></button>
        </span>
      </div>
      <p class="pr-buy__total" aria-live="polite">${['annual', 'monthly'].map((id) => `<span data-rate="${id}"${id === 'monthly' ? ' hidden' : ''}><b>${money(plan[id] * DEFAULT_SEATS * (id === 'annual' ? 12 : 1))}</b> ${id === 'annual' ? t('في السنة قبل الضريبة', 'a year, before tax') : t('في الشهر قبل الضريبة', 'a month, before tax')}</span>`).join('')}</p>
      <a class="btn pr-btn" data-seat-checkout href="${checkoutHref(plan.id, 'annual', DEFAULT_SEATS)}">${t('متابعة إلى الدفع', 'Continue to payment')}</a>
    </div>`;
  const save = (plan) => Math.round((1 - plan.annual / plan.monthly) * 100);
  const yes = `<span class="pr-yes">${check}</span><span class="page-sr">${t('مشمول', 'Included')}</span>`;
  const no = `<span class="pr-no" aria-hidden="true"></span><span class="page-sr">${t('غير مشمول', 'Not included')}</span>`;
  const every = plans.map(() => yes), pro = plans.map((plan) => (plan.id === 'pro' ? yes : no)), paidOnly = plans.map((plan) => (plan.id === 'free' ? no : yes));
  const table = [
    [t('الفريق', 'Team'), [[t('المقاعد', 'Seats'), plans.map((plan) => (plan.seats ? text.freeSeats(plan.seats) : text.paidSeats))], [t('الأدوار والصلاحيات وقواعد المالك', 'Roles, permissions and owner rules'), every], [t('سجل التدقيق وتصدير مساحة العمل', 'Audit log and workspace export'), every]]],
    [t('العمل', 'Work'), [[t('المشاريع', 'Projects'), every], [t('المهام', 'Tasks'), every], [t('المحادثات والمكالمات', 'Chat and calls'), every], [t('الاجتماعات', 'Meetings'), every], [t('المستندات والملفات', 'Docs and files'), every], [t('البريد والتقويم', 'Mail and calendar'), every], [t('العملاء والموارد البشرية والهندسة', 'CRM, People and Engineering'), every], [t('التكاملات وMCP ووكلاء البرمجة', 'Integrations, MCP and coding agents'), every], [t('تطبيق الويب وسطح المكتب والهاتف', 'Web, desktop and phone apps'), every]]],
    [t('التخزين', 'Storage'), [[t('تخزين مساحة العمل', 'Workspace storage'), plans.map(plan => ({ free: t('5 غ.ب', '5 GB'), plus: t('250 غ.ب', '250 GB'), pro: t('1 ت.ب', '1 TB') })[plan.id])], [t('سجل محادثات الفريق', 'Team chat history'), plans.map(plan => plan.id === 'free' ? t('60 يوماً', '60 days') : t('كامل', 'Full'))], [t('حجم الملف', 'File size'), plans.map(plan => ({ free: t('حتى 10 م.ب', 'Up to 10 MB'), plus: t('حتى 25 م.ب', 'Up to 25 MB'), pro: t('حتى 50 م.ب', 'Up to 50 MB') })[plan.id])]]],
    [t('الذكاء الاصطناعي', 'AI'), [[t('رصيد الذكاء الاصطناعي الشهري', 'Monthly AI credits'), plans.map(plan => plan.aiCredits ? t(`${plan.aiCredits} لكل مقعد، يتشاركها الفريق`, `${plan.aiCredits} per seat, pooled`) : no)], [t('مساعد الذكاء الاصطناعي ومحادثاته', 'AI assistant and AI chats'), paidOnly], [t('الكتابة مع الذكاء الاصطناعي', 'Write with AI'), paidOnly], [t('الملخص اليومي', 'Daily Brief'), paidOnly], [t('طلبات صوتية إلى الذكاء الاصطناعي', 'Voice requests to AI'), paidOnly], [t('شراء رصيد الذكاء الاصطناعي إضافي', 'Extra AI credit packs'), paidOnly], [text.knowledge, pro]]],
    [t('الانتقال والدعم', 'Moving and support'), [[t('النقل من تطبيق آخر', 'Move from another app'), paidOnly], [privateSupport, paidOnly], [featureRequest, pro]]],
  ];
  const paid = plans.filter((plan) => plan.monthly);
  const start = savings(TOOLS.filter(tool => tool.selected).map(({ id, cents }) => [id, cents]), 10, Object.fromEntries(plans.map((plan) => [plan.id, plan.annual])));
  return `<div class="fp fp--pricing">
    <header class="fp-hero fp-hero--center"><span class="eyebrow">${label}</span><h1><span>${title}.</span> <span class="dim">${lead}</span></h1>
      <div class="pr-controls">
        <fieldset class="pr-cadence" data-plan-cadence><legend class="page-sr">${text.cadence}</legend>
          ${['annual', 'monthly'].map((id) => `<label><input type="radio" name="cadence" value="${id}"${id === 'annual' ? ' checked' : ''}><span>${text[id]}${id === 'annual' ? `<em>${t('وفّر حتى', 'Save up to')} <bdi dir="ltr">${Math.max(...paid.map(save))}%</bdi></em>` : ''}</span></label>`).join('')}
        </fieldset>
        <label class="pr-currency">
          <span class="page-sr">${t('العملة', 'Currency')}</span>
          <select data-pricing-currency>${Object.entries(CURRENCY_OPTIONS).map(([id, option]) => `<option value="${id}">${option.label}</option>`).join('')}</select>
          <svg class="i i--xs" aria-hidden="true"><use href="#i-chev"/></svg>
        </label>
      </div>
    </header>
    <section class="pr-plans" aria-label="${t('الخطط', 'Plans')}">${plans.map((plan) => { const [intro, list] = includes[plan.id]; return `<article class="pr-plan pr-plan--${plan.id}">
      <img class="pr-plan__art" alt="" width="96" height="76" src="/assets/iso/light/plan_${plan.id}.svg" data-light="/assets/iso/light/plan_${plan.id}.svg" data-dark="/assets/iso/dark/plan_${plan.id}.svg">
      <header><h2 class="pr-name pr-name--${plan.id}">${L(plan.title)}</h2>${plan.id !== 'free' ? '<span class="tile__tag" dir="ltr">AI</span>' : ''}</header>
      <p class="pr-plan__for">${about[plan.id]}</p>
      <div class="pr-plan__cost">${['annual', 'monthly'].map((id) => `<div data-rate="${id}"${id === 'monthly' ? ' hidden' : ''}><p><strong>${money(plan[id])}</strong><span>${plan.monthly ? text.perSeat : ''}</span></p><small>${plan.monthly ? (id === 'annual' ? text.annualNote(money(plan.annual * 12)) : text.monthlyNote) : text.freeNote}</small></div>`).join('')}</div>
      ${buy(plan)}
      <div class="pr-plan__list">${intro ? `<p>${intro}</p>` : ''}<ul>${list.map((item) => `<li>${check}<span>${item}</span></li>`).join('')}</ul></div>
      ${plan.monthly ? modules : `<p class="pr-plan__for">${t('رسوم تفعيل لمرة واحدة 0.99 دولار أمريكي، قبل الضريبة.', 'USD $0.99 one-time activation fee before tax.')}</p>`}
    </article>`; }).join('')}
      <article class="pr-custom" aria-labelledby="pr-custom-title">
        <header class="pr-custom__head">
          <h2 id="pr-custom-title">${L(customOfferTitle)}</h2>
          <p>${t('دفعة واحدة', 'One-time purchase')}</p>
        </header>
        <ul class="pr-custom__features" role="list">
          ${customFeatures.map(([glyph, feature]) => `<li>${ic(glyph)}<span>${feature}</span></li>`).join('')}
        </ul>
        <a class="btn btn--solid btn--lg pr-custom__cta" href="mailto:${contactEmail}?subject=${encodeURIComponent(t('عرض سعر لنسخة مخصّصة من دير', 'Own your Deer quote request'))}">${t('اطلب عرض سعر', 'Request a quote')}${arrow}</a>
      </article>
    </section>
    <p class="pr-terms">${text.priceTerms}</p>

    ${seam('hatch')}
    <section class="calc" data-nosnippet id="calculator" data-calc data-currency="${DEFAULT_CURRENCY}" data-plans="${plans.map((plan) => `${plan.id}:${plan.annual}`).join(',')}">
      <div class="calc__tools"><h2><span>${t('كم تدفع اليوم على أدوات متفرقة؟', 'What do separate tools cost you today?')}</span> <span class="dim">${t('اختر أدواتك، ونحسب لك الفرق.', 'Pick yours and we’ll do the math.')}</span></h2>
        <ul>${TOOLS.map(({ id, name, category, cents, selected, logo = id }) => {
          const compared = comparisonPages[id];
          const glyph = logo ? `<img src="/assets/logos/${logo}.svg" alt="" width="18" height="18"${id === 'chatgpt' ? ' data-mono="chatgpt"' : ''}>` : ic('hash', 'i calc__tool-glyph');
          return `<li>
            <label><input type="checkbox" data-calc-tool="${id}"${selected ? ' checked' : ''}>${glyph}<span><b><bdi>${name}</bdi></b><small>${t(...TOOL_CATEGORIES[category])}</small></span></label>
            ${compared ? `<a class="calc__compare" href="${compared.path}" aria-label="${t(`قارن دير مع ${compared.name}`, `Compare Deer with ${compared.name}`)}">${t('قارن', 'Compare')}</a>` : ''}
            <span class="calc__price" dir="ltr"><span data-calc-unit>$</span><input type="number" inputmode="decimal" min="0" max="${calculatorAmount(MAX_TOOL_PRICE, DEFAULT_CURRENCY)}" step="0.01" value="${calculatorAmount(cents, DEFAULT_CURRENCY)}" data-calc-price="${id}" data-calc-cents="${cents}" aria-label="${t(`سعر المقعد شهرياً في ${name}`, `${name} price per seat per month`)}" aria-describedby="calc-currency"></span>
          </li>`;
        }).join('')}</ul>
        <p>${t('أسعار تقريبية لكل مقعد في الشهر بالفوترة السنوية، راجعناها في نوفمبر 2026. غيّرها إلى ما تدفعه فعلاً، فالخطط تختلف، ودير لا يغطي كل ميزة في كل أداة. والخطط المدفوعة في دير تبدأ من مقعدين.', 'Guide prices per seat per month, billed yearly, checked in November 2026. Change them to what you actually pay: plans differ, and Deer doesn’t cover every feature of every tool. Deer’s paid plans start at two seats.')}</p></div>
      <span id="calc-currency" class="page-sr">${DEFAULT_CURRENCY}</span>
      <div class="calc__result" aria-live="polite">
        <label class="calc__seats"><span>${t('عدد المقاعد', 'Seats')}</span><output data-calc-seats>${seatCount(10, locale)}</output><input type="range" min="1" max="100" value="10" data-calc-range aria-label="${t('عدد المقاعد', 'Seats')}"></label>
        <p class="calc__save"><small>${t('التوفير المتوقع في السنة', 'Estimated savings a year')}</small><strong data-calc-save dir="ltr">${calculatorPrice(start.save, DEFAULT_CURRENCY)}</strong></p>
        <div class="calc__bars"><div><p><span>${t('اشتراكاتك اليوم', 'Your subscriptions today')}</span><b data-calc-now dir="ltr">${calculatorPrice(start.now, DEFAULT_CURRENCY)}</b></p><i class="is-now" data-calc-bar-now></i></div>
          <div><p><span>${t('دير', 'Deer')} <em data-calc-plan>${L(plans.find((plan) => plan.id === start.plan).title)}</em></span><b data-calc-deer dir="ltr">${calculatorPrice(start.deer, DEFAULT_CURRENCY)}</b></p><i class="is-moeen" data-calc-bar style="inline-size:${start.share}%"></i></div></div>
        <p class="calc__none" data-calc-none hidden>${t('بهذه الأرقام لا يظهر توفير. أضف أداة أو غيّر السعر.', 'These numbers show no saving. Add a tool or change a price.')}</p>
      </div>
    </section>

    ${seam('dots')}
    <section class="pr-table"><table><caption><span>${t('كل الخطط جنباً إلى جنب.', 'Every plan, side by side.')}</span></caption>
      <thead><tr><td></td>${plans.map((plan) => `<th scope="col"><b class="pr-name pr-name--${plan.id}">${L(plan.title)}</b>${['annual', 'monthly'].map((id) => `<small data-rate="${id}"${id === 'monthly' ? ' hidden' : ''}>${money(plan[id])}${plan.monthly ? ` ${text.perSeat}` : ''}</small>`).join('')}</th>`).join('')}</tr></thead>
      ${table.map(([name, rows]) => `<tbody><tr><th colspan="4" scope="rowgroup">${name}</th></tr>${rows.map(([row, cells]) => `<tr><th scope="row">${row}</th>${cells.map((cell) => `<td>${cell}</td>`).join('')}</tr>`).join('')}</tbody>`).join('')}
    </table></section>

    ${seam('cross')}
    <section class="split-faq pr-faq"><h2><span>${L(questions.title)}.</span></h2>${questions.items.map((q) => `<div><h3>${L(q.title)}</h3><p>${L(q.body)}${q.link ? ` <a href="${docsUrl(q.link.path, locale)}">${L(q.link.label)}${arrow}</a>` : ''}</p></div>`).join('')}</section>
  </div>`;
}

// ---- Interactions ------------------------------------------------------------------------------------

async function copyText(button, value) {
  try { await navigator.clipboard.writeText(value); } catch { return; }
  button.dataset.label ??= button.textContent;
  button.textContent = button.dataset.copied;
  clearTimeout(Number(button.dataset.timer));
  button.dataset.timer = String(setTimeout(() => { button.textContent = button.dataset.label; }, 1800));
}

function updateSavings(calc) {
  const seats = Number(calc.querySelector('[data-calc-range]').value);
  const tools = [...calc.querySelectorAll('[data-calc-tool]:checked')].map((box) => {
    const id = box.dataset.calcTool;
    const input = calc.querySelector(`[data-calc-price="${id}"]`);
    return [id, Number(input.dataset.calcCents)];
  });
  const rates = Object.fromEntries(calc.dataset.plans.split(',').map((plan) => plan.split(':')).map(([id, rate]) => [id, Number(rate)]));
  const result = savings(tools, seats, rates);
  const { currency } = calc.dataset;
  calc.querySelector('[data-calc-range]').style.setProperty('--at', `${((seats - 1) / 99) * 100}%`);
  calc.querySelector('[data-calc-seats]').textContent = seatCount(seats, document.documentElement.lang);
  calc.querySelector('[data-calc-now]').textContent = calculatorPrice(result.now, currency);
  calc.querySelector('[data-calc-deer]').textContent = calculatorPrice(result.deer, currency);
  calc.querySelector('[data-calc-save]').textContent = calculatorPrice(result.save, currency);
  calc.querySelector('[data-calc-bar]').style.inlineSize = `${result.share}%`;
  calc.querySelector('[data-calc-bar-now]').style.inlineSize = result.now ? '100%' : '0';
  calc.querySelector('[data-calc-none]').hidden = result.save > 0;
  calc.querySelector('[data-calc-plan]').textContent = document.querySelector(`.pr-plan--${result.plan} h2`).textContent;
}

export function applyPricingCurrency(content, currency) {
  content.querySelector('[data-pricing-currency]').value = currency;
  for (const amount of content.querySelectorAll('[data-usd-cents]')) {
    amount.textContent = formatPrice(Number(amount.dataset.usdCents), currency);
  }
  const calc = content.querySelector('[data-calc]');
  calc.dataset.currency = currency;
  calc.querySelector('#calc-currency').textContent = currency;
  for (const unit of calc.querySelectorAll('[data-calc-unit]')) {
    unit.textContent = CURRENCY_OPTIONS[currency].unit;
  }
  for (const input of calc.querySelectorAll('[data-calc-price]')) {
    input.step = currency === 'USD' ? '0.01' : '1';
    input.inputMode = currency === 'USD' ? 'decimal' : 'numeric';
    input.max = calculatorAmount(MAX_TOOL_PRICE, currency);
    input.value = calculatorAmount(Number(input.dataset.calcCents), currency);
  }
  updateSavings(calc);
  refreshSeatPickers(content);
}

function updateEditedPrice(input, currency) {
  const amount = Math.min(Number(input.max), Math.max(0, input.valueAsNumber || 0));
  const decimals = currency === 'USD' ? 100 : 1;
  const rounded = Math.round(amount * decimals) / decimals;
  input.dataset.calcCents = Math.round(rounded * 100) / CURRENCY_OPTIONS[currency].rate;
  return rounded;
}

/** Delegated on the content element, so they survive the re-render after a language change. */
export function initCompanyPage(content) {
  content.addEventListener('click', (event) => {
    const { target } = event;
    const copy = target.closest('[data-copy]');
    if (copy) { void copyText(copy, copy.dataset.copy); return; }
    const step = target.closest('[data-seat-step]');
    if (step) {
      const input = step.closest('[data-seat-picker]').querySelector('[data-seat-count]');
      input.value = String(Math.min(MAX_SEATS, Math.max(MIN_SEATS, (Math.floor(input.valueAsNumber) || MIN_SEATS) + Number(step.dataset.seatStep))));
      refreshSeatPickers(content);
    }
  });
  content.addEventListener('change', (event) => {
    const input = event.target.closest('[data-seat-count]');
    if (!input) return;
    input.value = String(Math.min(MAX_SEATS, Math.max(MIN_SEATS, Math.floor(input.valueAsNumber) || MIN_SEATS)));
    refreshSeatPickers(content);
  });

  content.addEventListener('input', (event) => {
    const { target } = event;
    if (target.matches('[data-seat-count]')) { refreshSeatPickers(content); return; }
    const calc = target.closest('[data-calc]');
    if (!calc) return;
    if (target.matches('[data-calc-price]')) updateEditedPrice(target, calc.dataset.currency);
    updateSavings(calc);
  });

  content.addEventListener('change', (event) => {
    const input = event.target;
    if (!input.matches('[data-calc-price]')) return;
    input.value = updateEditedPrice(input, input.closest('[data-calc]').dataset.currency);
  });
}
