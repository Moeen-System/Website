// The workspace and module pages. Each page is the product itself: real captures of the Deer demo
// workspace (Madar) in Arabic and English, light and dark, with short plain copy around them.
// Captures live in /assets/app_shots/<name>_<locale>_<theme>.webp and swap with the language and
// theme. Headlines and leads come from site_content.js.
import { docsUrl } from './locale_paths.js';
import { seam } from './frame.js';
import { infoPages } from './site_content.js';
import { moduleExamples } from './module_examples.js';
import { modulePreview, icon } from './module_previews.js';

export const moduleIds = ['tasks', 'chat', 'teams', 'data', 'meetings', 'mail', 'crm', 'people', 'engineering', 'documents'];
export const workspacePageIds = [...moduleIds, 'mac_agent'];

const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Capture sizes in CSS pixels (the files are twice this).
const SIZES = {
  'high_class/huddle': [1440, 810], 'high_class/calendar': [1440, 810],
  'high_class/invitation': [1440, 810], 'blocks/crm': [960, 600],
  'home/project': [640, 400], 'home/email': [640, 400], 'home/writing': [1200, 750],
  'home/ai_library': [530, 360],
  'high_class/board': [1440, 810], 'high_class/hiring': [1440, 810],
  'high_class/environments': [1440, 810], 'high_class/repositories': [1440, 810],
  'blocks/chat_to_task': [960, 600], 'blocks/booking': [960, 600], 'blocks/issue_to_review': [1440, 810],
  'blocks/doc_folders': [960, 600], 'product_views/layer_issue': [1200, 675],
  'home/ai_question': [408, 110], 'home/ai_answer': [408, 200], 'home/audit': [640, 400],
  'home/conversation': [1200, 750],
  'products/tasks_list': [1200, 750], 'products/tasks_calendar': [960, 600], 'products/tasks_detail': [960, 600],
  'products/chat_channel': [1200, 750], 'products/chat_ai': [1000, 440], 'products/chat_dm': [960, 600],
  'products/team_summary': [1200, 750], 'products/team_tasks': [960, 600], 'products/teams_list': [1000, 440],
  'products/storage_explorer': [1200, 750], 'products/storage_list': [1000, 440],
  'products/meetings_upcoming': [1200, 750], 'products/meetings_new': [960, 600],
  'products/mail_read': [1200, 750], 'products/mail_totask': [960, 600],
  'products/crm_board': [1200, 750], 'products/crm_record': [960, 600], 'products/crm_companies': [1000, 440],
  'products/people_overview': [1200, 750], 'products/people_leave': [960, 600], 'products/people_payroll': [960, 600],
  'products/eng_overview': [1200, 750], 'products/docs_recent': [1200, 750],
  'products/arch_approval': [960, 600], 'products/arch_mcp': [1000, 440], 'products/arch_audit': [1000, 440],
  'products/skills': [1000, 440], 'products/plan': [960, 600], 'products/library': [1000, 440],
};

/** A capture of the demo workspace. It swaps with the page's language and theme (product_pages.js). */
export function capture(name, alt, locale, theme = 'light', eager = false, cls = 'lp-img') {
  const [width, height] = SIZES[name];
  return `<img class="${cls} deer-visual" data-app="${name}" src="/assets/app_shots/${name}_${locale}_${theme}.webp" width="${width}" height="${height}" style="--w:${width}px" alt="${esc(alt)}" decoding="async"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
}

/** The shared parts of a page: the hero, sections and the closing list. */
export function layout(locale, theme = 'light') {
  const t = (ar, en) => (locale === 'ar' ? ar : en);
  const L = (pair) => esc(pair?.[locale] ?? '');
  const cta = (label = t('جرّب دير', 'Try Deer')) => `<a class="btn btn--solid btn--lg" data-try-deer href="https://app.deerapp.co/signup"><span>${label}</span><span class="btn__arrow" aria-hidden="true"><svg class="i i--xs flip"><use href="#i-arrow"/></svg></span></a>`;
  const shot = (name, alt, eager) => capture(name, alt, locale, theme, eager);
  const text = (title, body) => `<div class="lp-text"><h2>${title}</h2>${body ? `<p>${body}</p>` : ''}</div>`;
  const list = (title, items) => `<section class="lp-sec lp-more"><h2>${title}</h2><ul class="lp-list">${items.map(([head, line]) => `<li><h3>${head}</h3><p>${line}</p></li>`).join('')}</ul></section>`;
  const end = (title) => `<section class="lp-end"><h2>${title}</h2>${cta()}</section>`;
  // Questions from the page's faq in site_content.js. The same list feeds the page's FAQPage data.
  const faq = (page) => infoPages[page].faq ? `<section class="lp-sec lp-faq">${text(t('أسئلة شائعة', 'Questions'), '')}<div class="faq">${infoPages[page].faq.map(([question, answer], index) => `<details${index ? '' : ' open'}><summary><span>${L(question)}</span><svg class="i i--sm" aria-hidden="true"><use href="#i-plus"/></svg></summary><div class="faq__body"><p>${L(answer)}</p></div></details>`).join('')}</div></section>` : '';
  // A hero with one of the brand's line drawings instead of a capture, for work that runs outside the web app.
  const heroArt = (page, drawing) => `<header class="lp-hero">
      <p class="lp-eyebrow">${L(infoPages[page].label)}</p>
      <h1>${L(infoPages[page].title)}</h1>
      <p class="lp-lead">${L(infoPages[page].lead)}</p>
      <div class="lp-actions">${cta()}<a class="btn btn--ghost btn--lg" href="/#download">${t('نزّل تطبيق Mac', 'Get the Mac app')}</a></div>
      <figure class="lp-frame lp-frame--art"><img class="lp-art" src="/assets/drawings/${theme}/${drawing}.svg" data-light="/assets/drawings/light/${drawing}.svg" data-dark="/assets/drawings/dark/${drawing}.svg" width="480" height="320" alt="" fetchpriority="high"></figure>
    </header>`;
  return { t, L, cta, heroArt, list, end, faq, shot, text };
}

// A small, editable example from the Madar demo. Dates match the November launch captures.
function taskPreview(t) {
  const stages = {
    todo: t('للتنفيذ', 'To do'),
    progress: t('قيد التنفيذ', 'In progress'),
    review: t('قيد المراجعة', 'In review'),
    done: t('منجزة', 'Done'),
  };
  const people = {
    khalid: t('خالد المنصور', 'Khalid Al-Mansour'),
    sara: t('سارة العتيبي', 'Sara Al-Otaibi'),
    yousef: t('يوسف الحداد', 'Yousef Haddad'),
    omar: t('عمر الزهراني', 'Omar Al-Zahrani'),
    hind: t('هند السالم', 'Hind Al-Salem'),
  };
  const priorities = { medium: t('متوسطة', 'Medium'), high: t('عالية', 'High'), urgent: t('عاجلة', 'Urgent') };
  const tasks = [
    [144, t('إعداد خطة الإطلاق التجريبي', 'Prepare beta launch plan'), 'todo', 'khalid', 24, 'high'],
    [146, t('كتابة نصوص شاشات الترحيب', 'Write onboarding screen copy'), 'todo', 'sara', 26, 'medium'],
    [142, t('مراجعة تجربة تسجيل الدخول بالجوال', 'Review mobile sign-in flow'), 'progress', 'yousef', 23, 'high'],
    [145, t('إصلاح تأخّر تحميل قائمة الشحنات', 'Fix slow loading of shipments list'), 'progress', 'omar', 25, 'medium'],
    [143, t('ربط بوابة الدفع «مدى»', 'Integrate Mada payment gateway'), 'review', 'hind', 24, 'urgent'],
    [147, t('اختبار الإشعارات على أندرويد', 'Test Android notifications'), 'done', 'hind', 22, 'medium'],
  ];
  const views = { board: t('لوحة', 'Board'), list: t('قائمة', 'List'), calendar: t('تقويم', 'Calendar') };
  const weekdays = t(['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'], ['Sun','Mon','Tue','Wed','Thu','Fri','Sat']);
  const november = t('نوفمبر', 'Nov');
  const options = items => Object.entries(items).map(([id, label]) => `<option value="${id}">${label}</option>`).join('');
  function card([key, title, status, owner, date, priority]) {
    return `<button type="button" class="task-card" data-status="${status}" data-day="${date}" data-owner="${owner}" aria-haspopup="dialog" draggable="true">
      <bdi class="task-key" dir="ltr">APP-${key}</bdi>
      <span class="task-priority" data-priority="${priority}" role="img" aria-label="${priorities[priority]}" title="${priorities[priority]}"></span>
      <span class="task-name">${title}</span>
      <span class="task-owner"><span aria-hidden="true">${people[owner][0]}</span><span>${people[owner].split(' ')[0]}</span></span>
      <time datetime="2026-11-${date}">${icon('calendar')}${date} ${november}</time>
      <span class="task-state">${stages[status]}</span>
    </button>`;
  }
  return `<section class="task-preview" data-nosnippet data-view="board" aria-label="${t('تجربة تفاعلية للمهام', 'Interactive task preview')}">
    <div class="task-toolbar">
      <strong>${icon('folder')}${t('إطلاق تطبيق العملاء', 'Customer App Launch')}</strong>
      <div role="group" aria-label="${t('طريقة العرض', 'Task view')}">
        ${Object.entries(views).map(([id, label]) => `<button type="button" data-view-choice="${id}" aria-pressed="${id === 'board'}">${icon(id)}${label}</button>`).join('')}
      </div>
    </div>
    <div class="task-lanes">
      ${Object.entries(stages).map(([stage, label]) => {
        const group = tasks.filter(task => task[2] === stage);
        return `<div class="task-lane" data-stage="${stage}">
          <div class="task-heading">${label}<span>${group.length}</span></div>
          ${group.map(card).join('')}
        </div>`;
      }).join('')}
    </div>
    <div class="task-week" hidden>
      ${weekdays.map((day, i) => `<div data-date="${22+i}"><div class="task-heading">${day} ${22+i} ${november}</div></div>`).join('')}
    </div>
    <div class="task-hint">
      <span>${t('جرّب فتح مهمة لتغيير حالتها أو إسنادها إلى زميل.', 'Open a sample task to change its status or assignee.')}</span>
      <button type="button" data-reset-tasks>${t('إعادة ضبط', 'Reset')}${icon('history')}</button>
    </div>
    <dialog aria-labelledby="sample-title">
      <form method="dialog">
        <div><bdi dir="ltr"></bdi><button type="button" data-close-task aria-label="${t('إغلاق', 'Close')}">${icon('close')}</button></div>
        <h3 id="sample-title" data-plain></h3>
        <label>${t('الحالة', 'Status')}<select name="status">${options(stages)}</select></label>
        <label>${t('المسؤول', 'Assignee')}<select name="owner">${options(people)}</select></label>
        <button class="btn btn--solid" value="apply">${t('تحديث المهمة', 'Update task')}</button>
      </form>
    </dialog>
  </section>`;
}

function modulePage(page, locale) {
  const { t, L, cta, shot, faq } = layout(locale);
  const entry = infoPages[page];
  const { symbol, heading, sources, features, end } = moduleExamples[page](t);
  const docs = docsUrl(entry.path.replace('/product/', '/docs/workspace/'), locale);
  return `<article class="module-page">
    <header class="module-hero">
      <canvas data-deer-art="dither_waves" data-manual data-transparent aria-hidden="true"></canvas>
      <div class="module-label">${icon(symbol)}${L(entry.label)}</div>
      <h1>${L(entry.title)}</h1>
      <p>${L(entry.lead)}</p>
      <div class="module-actions">${cta()}<a href="${docs}">${t('اقرأ الدليل', 'Read the guide')}${icon('arrow-up-right')}</a></div>
    </header>
    ${page === 'tasks' ? taskPreview(t) : modulePreview(page, t, symbol)}
    ${seam('hatch')}
    <section class="module-sources" data-demo>
      <div>
        <h2>${heading}</h2>
        <div role="group" aria-label="${heading}">
          ${sources.map((source, i) => `<button type="button" data-pick="${i}" aria-pressed="${i === 0}">
            ${icon(source.icon)}<span>${source.title}</span>${icon('chevron-end')}
          </button><p data-example="${i}"${i ? ' hidden' : ''}>${source.body}</p>`).join('')}
        </div>
      </div>
      <figure aria-live="polite">${sources.map((source, i) =>
        `<div data-example="${i}"${i ? ' hidden' : ''}>${shot(source.image, source.alt)}</div>`).join('')}</figure>
    </section>
    <div class="module-pair">
      ${features.map(item => `<section>
        <h2>${item.title}</h2>
        <p>${item.body}</p>
        ${shot(item.image, item.alt)}
        <a href="${item.href.startsWith('#') ? docs + item.href : item.href}">${item.link}${icon('arrow-up-right')}</a>
      </section>`).join('')}
    </div>
    ${faq(page)}
    <section class="module-end">
      <h2>${end}</h2>
      ${cta()}
    </section>
  </article>`;
}

const pages = {
  mac_agent(locale) {
    const { t, heroArt, list, faq, end, text } = layout(locale);
    return `<div class="lp">
      ${heroArt('mac_agent', 'agents')}
      <section class="lp-sec">${text(t('طريقتان للعمل', 'Two ways to work'), t('اختر الوكيل والنموذج ومستوى الصلاحية من منتقي المحرّك في شريط الكتابة، تحت «على هذا الجهاز».', 'Choose the agent, model and permission level in the composer’s engine picker, under On this Mac.'))}
        <ul class="lp-list">
          <li><h3>${t('وضع المساعد', 'Assistant mode')}</h3><p>${t('يعمل Claude Code أو Codex نموذجاً خلف أدوات دير، فيجيب ويستخدم إجراءات دير.', 'Claude Code or Codex works as the model behind Deer’s own tools, answering and running Deer actions.')}</p></li>
          <li><h3>${t('الوكيل الكامل', 'Full agent')}</h3><p>${t('يعمل الوكيل بأدواته في مجلد ~/Deer Agent على جهازك. تُنسخ ملفات طلبك إليه، وتعود الملفات التي يحفظها مرفقةً بالرد.', 'The agent works with its own tools in ~/Deer Agent on your Mac. Your request’s files are copied in, and the files it saves come back attached to the reply.')}</p></li>
          <li><h3>${t('بعلامة واضحة', 'Clearly marked')}</h3><p>${t('يظهر الرد باسم الذكاء الاصطناعي مع اسم المحرّك، ويُسجَّل كل إجراء في سجل التدقيق.', 'The reply shows as AI with the engine’s name, and every action is in the audit log.')}</p></li>
        </ul>
      </section>
      ${list(t('ما يجب معرفته', 'Good to know'), [
        [t('محادثتك الخاصة فقط', 'Your private chat only'), t('الوكلاء المخصّصون والقنوات المشتركة يستخدمون الذكاء الاصطناعي في دير.', 'Custom agents and shared channels keep using Deer AI.')],
        [t('بلا أرصدة', 'No credits used'), t('لا يستهلك أرصدة الذكاء الاصطناعي في دير.', 'It uses no Deer AI credits.')],
        [t('من الويب أو الهاتف', 'From the web or a phone'), t('ينتظر الطلب تطبيق Mac، أو أجب عنه بالذكاء الاصطناعي في دير.', 'The request waits for the Mac app, or answer it with Deer AI.')],
        [t('موافقة أولى', 'First-run consent'), t('يطلب التطبيق موافقتك أول مرة في كل مساحة عمل.', 'The app asks for consent the first time in each workspace.')],
        [t('مستوى الصلاحية', 'Permission level'), t('وصول كامل، أو تعديل مجلد العمل، أو القراءة فقط.', 'Full access, editing its work folder, or read only.')],
        [t('قاعدة المالك', 'Owner rule'), t('يحدد المالك الأدوار التي تستخدمه.', 'The owner decides which roles may use it.')],
      ])}
      ${faq('mac_agent')}
      ${end(t('نزّل دير على Mac وجرّبه.', 'Get Deer for Mac and try it.'))}
    </div>`;
  },
};

export function workspacePage(page, locale) {
  return moduleIds.includes(page) ? modulePage(page, locale) : pages[page](locale);
}
