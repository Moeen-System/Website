// The five AI pages (the workspace pages are in workspace_pages.js). Each page has its own concept and signature piece, built
// from live HTML and the real product captures; the copy comes from site_content.js and
// page_story_content.js. Examples on these pages are illustrations: they never touch a workspace.
import { capture } from './workspace_pages.js';
import { seam } from './frame.js';
import { infoPages } from './site_content.js';
import { pageStories } from './page_story_content.js';
import { integrationCatalog, integrationCategories } from './integration_catalog.js';

export const featurePageIds = ['ai_moeen', 'mcp', 'knowledge_base', 'skills', 'integrations'];

const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

const PATHS = {
  hash: 'M6 2.5 4.5 13.5M11.5 2.5 10 13.5M2.5 6h11M2 10h11',
  at: 'M10.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Zm0 0v1.2a1.8 1.8 0 0 0 3.5.5A6 6 0 1 0 11 13.2',
  phone: 'M3 2.5h2.6l1.2 3-1.6 1a7.4 7.4 0 0 0 4.3 4.3l1-1.6 3 1.2v2.6a1 1 0 0 1-1 1A11 11 0 0 1 2 3.5a1 1 0 0 1 1-1Z',
  folder: 'M2 4.5a1 1 0 0 1 1-1h3.5l1.5 1.5H13a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1Z',
  file: 'M4 1.8h5.2L12.5 5v9.2H4ZM9 1.8V5h3.5',
  lock: 'M4 7h8v6.5H4ZM5.5 7V5a2.5 2.5 0 0 1 5 0v2',
  users: 'M6 7.5a2.3 2.3 0 1 0 0-4.6 2.3 2.3 0 0 0 0 4.6ZM1.8 13.5c.4-2.4 2-3.8 4.2-3.8s3.8 1.4 4.2 3.8M10.6 3a2.2 2.2 0 0 1 0 4.3M12.2 9.9c1 .5 1.7 1.7 2 3.6',
  clock: 'M8 2a6 6 0 1 1 0 12A6 6 0 0 1 8 2Zm0 3v3.2l2.2 1.4',
  mail: 'M2 3.5h12v9H2ZM2.4 4l5.6 4.5L13.6 4',
  send: 'M2.2 7.6 13.8 2.4 9.6 13.8 7.7 8.4Z',
  pin: 'M9.8 2.2 13.8 6.2 11.6 7l-2.4 2.4.3 3-1.3 1.3-2.4-2.4L3 14l-1-1 2.7-2.8L2.3 7.8 3.6 6.5l3 .3L9 4.4Z',
  shield: 'M8 1.8 13 4v4c0 3-2.2 5-5 6.2C5.2 13 3 11 3 8V4Z',
  key: 'M10 2.2a3.8 3.8 0 1 1-2.6 6.6L3.2 13H2v-2.4l1.4-1.3h1.4V7.9h1.4l.6-.6A3.8 3.8 0 0 1 10 2.2Zm.8 2.4h.1',
  search: 'M7 2.5a4.5 4.5 0 1 1 0 9 4.5 4.5 0 0 1 0-9Zm3.3 7.8 3.4 3.4',
  spark: 'M8 1.5 9.3 6.7 14.5 8 9.3 9.3 8 14.5 6.7 9.3 1.5 8 6.7 6.7Z',
  layers: 'M8 2.2 14 5.2 8 8.2 2 5.2ZM2 8l6 3 6-3M2 10.8l6 3 6-3',
  video: 'M2 4.5h8v7H2ZM10 7l4-2.2v6.4L10 9',
  task: 'M3 2.5h10v11H3ZM5.5 8.2l1.8 1.8 3.3-3.6',
  book: 'M2.5 3c2-.8 3.8-.8 5.5.5 1.7-1.3 3.5-1.3 5.5-.5v10c-2-.8-3.8-.8-5.5.5-1.7-1.3-3.5-1.3-5.5-.5ZM8 3.5v10',
  terminal: 'M2 3h12v10H2ZM4.5 6.5 6.5 8 4.5 9.5M8 10h3.5',
  check: 'm3.5 8.3 3 3 6-6.3',
  plus: 'M8 3v10M3 8h10',
  play: 'M5 3.5v9l7-4.5Z',
  upload: 'M8 10.5V2.5M4.8 5.6 8 2.5l3.2 3.1M2.5 10.5v3h11v-3',
};
export const ic = (name, cls = 'fp-i') => `<svg class="${cls}" viewBox="0 0 16 16" aria-hidden="true"><path d="${PATHS[name]}"/></svg>`;
export const status = (name) => `<svg class="i i--sm fp-status fp-status--${name}" aria-hidden="true"><use href="#i-status-${name}"/></svg>`;
const arrow = '<svg class="i i--sm flip" aria-hidden="true"><use href="#i-arrow"/></svg>';
export const avatar = (seed, size = '') => `<span class="fp-av fp-av--${seed}${size ? ` fp-av--${size}` : ''}" aria-hidden="true"></span>`;
// The home page headline: an ink sentence, then a grey one. swash.js closes the ink sentence.
const stop = (text) => (/[.؟?!]$/.test(text) ? text : `${text}.`);
export const logo = (name, size = 28) => `<img src="/assets/logos/${name}.svg" alt="" width="${size}" height="${size}" loading="lazy">`;

/** What AI answers once the owner or the date is crossed out of the request. */
const markupReply = (owner, due, t) => {
  if (owner && due) return t('أنشأتُ المهمة وأسندتُها إلى سارة، وموعدها الخميس.', 'I created the task and assigned it to Sara, due Thursday.');
  if (owner) return t('أنشأتُ المهمة وأسندتُها إلى سارة. لم تذكر موعداً، فتركتُها بلا موعد.', 'I created the task and assigned it to Sara. You gave no date, so I left it without one.');
  if (due) return t('أنشأتُ المهمة وموعدها الخميس. لم تذكر مسؤولاً، فتركتُها بلا مسؤول.', 'I created the task, due Thursday. You named no owner, so I left it unassigned.');
  return t('أنشأتُ المهمة. لم تذكر مسؤولاً ولا موعداً، فتركتُهما لك.', 'I created the task. You gave no owner or date, so I left both to you.');
};

export function kit(page, locale) {
  const t = (ar, en) => (locale === 'ar' ? ar : en);
  const L = (pair) => esc(pair?.[locale] ?? pair?.ar ?? '');
  const entry = infoPages[page], blocks = pageStories[page]?.blocks ?? [];
  const cta = `<a class="btn btn--solid btn--lg" data-try-deer href="https://app.deerapp.co/signup"><span>${t('جرّب دير', 'Try Deer')}</span><span class="btn__arrow" aria-hidden="true"><svg class="i i--xs flip"><use href="#i-arrow"/></svg></span></a>`;
  const heading = (tag, lead, rest) => {
    const ink = stop(lead);
    return `<${tag}><span>${ink}</span>${rest ? ` <span class="dim">${rest}</span>` : ''}</${tag}>`;
  };
  const hero = (rest) => `<span class="eyebrow">${L(entry.label)}</span>${heading('h1', L(entry.title ?? entry.label), rest)}`;
  const h1 = hero(L(entry.lead));
  const h2 = (lead, rest) => heading('h2', lead, rest);
  const items = (i) => blocks[i]?.items ?? [];
  const title = (i) => L(blocks[i]?.title);
  return { t, L, blocks, cta, hero, h1, h2, items, title };
}

const pages = {
  // ---- AI: a marked-up request ---------------------------------------------------------------
  ai_moeen(locale) {
    const { t, L, cta, h1, blocks, h2 } = kit('ai_moeen', locale);
    const mark = (key, text) => (key === 'owner' || key === 'due' ? `<button type="button" class="mk mk--${key}" data-mark="${key}" aria-pressed="true">${text}</button>` : `<span class="mk mk--${key}">${text}</span>`);
    const field = (key, name, value, empty) => `<div class="slip__row" data-field="${key}"><dt>${name}</dt><dd><span class="mk mk--${key}">${value}</span>${empty ? `<em>${empty}</em>` : ''}</dd></div>`;
    const ask = t(
      `أنشئ مهمة ${mark('title', 'لمراجعة شاشة الترحيب')} في مشروع ${mark('team', 'إطلاق التطبيق')}، وأسنِدها إلى ${mark('owner', 'سارة')}، على أن تنتهي <span class="mk-end">${mark('due', 'يوم الخميس')}.</span>`,
      `Create a task to ${mark('title', 'review the welcome screen')} in the ${mark('team', 'App launch')} project, assign it to ${mark('owner', 'Sara')}, and make it due <span class="mk-end">${mark('due', 'Thursday')}.</span>`,
    );
    const image = (name, alt) => capture(name, alt, locale, 'light', false, 'day__image');
    const day = [
      ['09:10', t('لخّص النقاش', 'Sum up the discussion'), t('ذكره خالد في القناة، فكتب ما بقي قبل الإطلاق وأنشأ المهمة الناقصة.', 'Khalid mentioned it in the channel. It wrote what was left and created the missing task.'),
        `<div class="day__chat">${image('home/ai_question', t('خالد يطلب من AI تلخيص ما بقي قبل الإطلاق', 'Khalid asks AI to summarize what is left'))}${image('home/ai_answer', t('رد AI يذكر المهمة التي أنشأها', 'The AI reply names the task it created'))}</div>`],
      ['11:30', t('أنشئ مهمة لغد', 'Create a task for tomorrow'), t('لم يذكر الطلب مسؤولاً، فبقيت المهمة بلا مسؤول. لا يخمّن من يتولّاها.', 'The request named no owner, so the task stayed unassigned. It doesn’t guess.'),
        `<div class="day__crop">${image('products/plan', t('طلب إنشاء مهمة والنتيجة', 'A task request and the task AI created'))}</div>`],
      ['14:05', t('شارك خطة الإطلاق', 'Share the launch plan'), t('تغيير المشاركة ينتظر صاحب الطلب. يرى الملف ومن سيطّلع عليه، ثم يقرّر.', 'A sharing change waits for the person who asked. They see the file and who will open it, then decide.'),
        `<div class="permit" data-permit><header>${ic('shield')}<b>${t('موافقتك مطلوبة', 'Your approval is needed')}</b></header><div class="permit__body"><h4>${t('مشاركة ملف', 'Share a file')}</h4><dl><div><dt>${t('الملف', 'File')}</dt><dd>${t('خطة الإطلاق التجريبي', 'Beta launch plan')}.md</dd></div><div><dt>${t('سيطّلع عليه', 'Shared with')}</dt><dd>${t('فريق التسويق', 'Marketing team')}</dd></div></dl></div><footer data-permit-ask><button type="button" data-permit-answer="yes">${ic('check')}${t('موافقة وتنفيذ', 'Approve and run')}</button><button type="button" data-permit-answer="no">${t('رفض', 'Reject')}</button></footer><p class="permit__done" data-permit-done aria-live="polite" hidden data-yes="${t('وافقت، فشُورك الملف مع فريق التسويق.', 'You approved it. The file is now shared with Marketing.')}" data-no="${t('رفضت الطلب، ولم تتغيّر المشاركة.', 'You rejected it. Nothing changed.')}"></p></div>`],
      ['16:40', t('اكتب ملخّص اليوم بصيغة فريقك', 'Write today’s recap your team’s way'), t('أرفق مهارة محفوظة مع الطلب، فيكتب بالصيغة التي اتفق عليها الفريق.', 'Attach a saved skill to the request and it follows the format your team agreed on.'),
        `<div class="day__wide">${image('products/skills', t('المهارات المحفوظة في دير', 'Saved skills in Deer'))}</div>`],
    ];
    const bounds = [
      [t('ينفّذه ضمن صلاحياتك', 'Runs within your permissions'), [t('أي إجراء يحق لك تشغيله في دير', 'Any action you may run in Deer'), t('المهام والمستندات والاجتماعات والعملاء', 'Tasks, docs, meetings and CRM'), t('بريدك وإجازاتك في محادثتك الخاصة', 'Your mail and leave, in your private chat'), t('خطة وخطوات يمكنك التراجع عنها', 'A plan, and steps you can undo')]],
      [t('ينتظر موافقتك', 'Waits for your approval'), [t('الحذف', 'Deletion'), t('مشاركة الملفات ونقلها', 'Sharing and moving files'), t('تغيير أعضاء القنوات والمشاريع', 'Changing channel and project members'), t('دعوة الأعضاء وإزالتهم', 'Inviting and removing members')]],
      [t('يبقى للأشخاص وحدهم', 'Stays with people'), [t('كلمات المرور والجلسات', 'Passwords and sessions'), t('الفوترة والخطط', 'Billing and plans'), t('حذف الحسابات ومساحات العمل', 'Deleting accounts and workspaces'), t('الانضمام إلى المكالمات', 'Joining calls')]],
    ];
    const places = [
      [t('في قناة', 'In a channel'), t('اذكر AI ليرى الفريق الطلب والرد. يعتمد الرد على ما يحقّ لأعضاء القناة الاطّلاع عليه.', 'Mention AI so the team sees the request and the reply. The reply uses what the channel’s members may see.')],
      [t('في محادثة خاصة', 'In a private chat'), t('يرجع إلى المستندات والمحادثات المتاحة لك. راجع المصدر قبل أن تنقل الرد إلى قناة.', 'It uses the documents and conversations you can open. Check the source before moving a reply to a channel.')],
      [t('خطتا بلس وبرو', 'The Plus and Pro plans'), `${L(blocks[2]?.items?.[1]?.body)} <a href="/pricing/">${t('قارن الخطط', 'Compare plans')}</a>`],
    ];
    return `<div class="fp fp--ai">
      <header class="fp-hero fp-hero--center"><canvas class="fp-hero__art" data-deer-art="dither_waves" data-manual data-transparent aria-hidden="true"></canvas>${h1}${cta}</header>
      <section class="markup" data-markup aria-label="${t('طلب مكتوب والمهمة التي نتجت عنه', 'A written request and the task it became')}">
        <div class="markup__thread">
          <p class="markup__place">${ic('hash')}${t('المنتج', 'product')}</p>
          <div class="markup__msg">${avatar('b')}<div><p class="markup__by"><b>${t('عمر الزهراني', 'Omar Al-Zahrani')}</b><time dir="ltr">09:20</time></p><p class="markup__text"><span class="markup__at">@AI</span> ${ask}</p></div></div>
          <div class="markup__msg">${avatar('ai')}<div><p class="markup__by"><b>AI</b><time dir="ltr">09:21</time></p><p class="markup__text" data-markup-reply aria-live="polite">${markupReply(true, true, t)}</p></div></div>
        </div>
        <div class="markup__slip"><article class="slip"><header><span dir="ltr">APP-148</span><small>${t('أنشأها', 'Created by')} AI</small></header><dl>
          ${field('title', t('المهمة', 'Task'), t('مراجعة شاشة الترحيب', 'Review the welcome screen'))}
          ${field('team', t('الفريق', 'Team'), t('إطلاق التطبيق', 'App launch'))}
          ${field('owner', t('المسؤول', 'Owner'), t('سارة العتيبي', 'Sara Al-Otaibi'), t('بلا مسؤول', 'Unassigned'))}
          ${field('due', t('الموعد', 'Due'), t('الخميس', 'Thursday'), t('بلا موعد', 'No date'))}</dl></article></div>
        <p class="markup__hint">${t('اضغط «سارة» أو «يوم الخميس» لتشطبها من الطلب، ولاحظ ما يتغيّر في المهمة.', 'Press “Sara” or “Thursday” to cross it out and see what changes in the task.')}</p>
      </section>

      ${seam('hatch')}
      <section class="day">${h2(t('أربعة طلبات في يوم عادي', 'Four requests on an ordinary day'), t('أمثلة من مساحة عمل تجريبية.', 'Examples from a demo workspace.'))}
        <ol>${day.map(([time, name, body, art]) => `<li><div class="day__copy"><h3>${name}</h3><time dir="ltr">${time}</time><p>${body}</p></div><div class="day__art">${art}</div></li>`).join('')}</ol></section>

      ${seam('dots')}
      <section class="bounds">${h2(t('ما ينفّذه، وما ينتظر موافقتك', 'What it runs, and what waits for you'), t('ويمكن لمشرف مساحة العمل أن يطلب موافقة قبل كل تعديل.', 'A workspace admin can also require approval before every change.'))}
        <div class="bounds__cols">${bounds.map(([name, list], i) => `<div class="bounds__col bounds__col--${['run', 'wait', 'off'][i]}"><h3>${name}</h3><ul>${list.map((item) => `<li>${item}</li>`).join('')}</ul></div>`).join('')}</div></section>

      ${seam('cross')}
      <section class="split-faq">${h2(t('أين تكتب طلبك؟', 'Where do you ask?'), t('القناة للفريق، والمحادثة الخاصة لك.', 'A channel for the team, a private chat for you.'))}${places.map(([name, body]) => `<div><h3>${name}</h3><p>${body}</p></div>`).join('')}</section>
    </div>`;
  },

  // ---- MCP: an API reference -------------------------------------------------------------------
  mcp(locale) {
    const { t, L, cta, hero, items, title, blocks, h2 } = kit('mcp', locale);
    const scopes = blocks[0]?.rows ?? [];
    const lanes = [t('العميل الخارجي', 'External client'), t('دير', 'Deer'), t('المسؤول', 'Approver')];
    const seq = [[0, 1, t('يطلب حذف مهمة', 'Requests a task deletion')], [1, 2, t('يعرض الطلب للموافقة', 'Shows the request for approval')], [2, 1, t('يوافق مرة واحدة', 'Approves once')], [0, 1, t('يعيد الطلب مع معرّف الموافقة', 'Retries with the approval ID')]];
    return `<div class="fp fp--mcp">
      <header class="ref-hero">
        <div class="ref-hero__copy">${hero(t('من قراءة المهام إلى وصول كامل، ضمن النطاق الذي يختاره المالك أو المشرف المخوّل.', 'From reading tasks to full access, within the scope an owner or authorized admin chooses.'))}${cta}</div>
        <figure class="editor" aria-label="${t('مثال توضيحي لإعداد عميل', 'An illustrative client configuration')}">
          <figcaption><span class="editor__dots"><i></i><i></i><i></i></span><span dir="ltr">mcp.json</span><span class="editor__tag">${t('مثال', 'Example')}</span></figcaption>
          <pre dir="ltr"><code><span class="c-p">{</span>
  <span class="c-k">"moeen"</span>: <span class="c-p">{</span>
    <span class="c-k">"transport"</span>: <span class="c-s">"streamable-http"</span>,
    <span class="c-k">"url"</span>: <span class="c-s">"&lt;SERVER_URL&gt;"</span>,
    <span class="c-k">"headers"</span>: <span class="c-p">{</span>
      <span class="c-k">"Authorization"</span>: <span class="c-s">"&lt;AUTHORIZATION&gt;"</span>
    <span class="c-p">}</span>
  <span class="c-p">}</span>
<span class="c-p">}</span></code></pre>
          <dl class="editor__legend"><div><dt dir="ltr">SERVER_URL</dt><dd>${t('رابط الخادم الظاهر في إعدادات MCP', 'The server URL shown in MCP settings')}</dd></div><div><dt dir="ltr">AUTHORIZATION</dt><dd>${t('ترويسة المصادقة التي تظهر مرة واحدة', 'The authorization header, shown once')}</dd></div></dl>
        </figure>
      </header>

      ${seam('dots')}
      <section class="scopes">${h2(title(0), t('المهام والمستندات، أو وصول كامل إلى دير.', 'Tasks and docs, or full access to Deer.'))}<div>${scopes.map(([key, value], i) => `<article><header><code dir="ltr">${esc(key.code)}</code><span class="scopes__verb scopes__verb--${key.verb || (i ? 'write' : 'read')}">${key.verb === 'full' ? t('كامل', 'Full') : key.verb === 'both' ? t('قراءة وكتابة', 'Read and write') : i ? t('كتابة', 'Write') : t('قراءة', 'Read')}</span></header><p>${L(value)}</p></article>`).join('')}</div></section>

      ${seam('hatch')}
      <section class="runbook">${h2(title(1), t('من الإعدادات إلى العميل، ثم المراجعة.', 'From settings to the client, then review.'))}<ol>${items(1).map((item, i) => `<li><span dir="ltr">$ ${i + 1}</span><div><h3>${L(item.title)}</h3><p>${L(item.body)}</p></div></li>`).join('')}</ol></section>

      ${seam('cross')}
      <section class="sequence">${h2(title(2), L(blocks[2]?.items?.[0]?.body))}
        <div class="sequence__scroll">
        <div class="sequence__chart" style="--lanes:${lanes.length}">
          ${lanes.map((name, i) => `<b class="sequence__lane" style="--c:${i}">${name}</b>`).join('')}
          ${seq.map(([from, to, label], row) => `<span class="sequence__msg${to < from ? ' is-back' : ''}" style="--from:${Math.min(from, to)};--to:${Math.max(from, to)};--r:${row}"><i>${label}</i></span>`).join('')}
        </div></div></section>
    </div>`;
  },

  // ---- Knowledge base: a reading room ----------------------------------------------------------
  knowledge_base(locale) {
    const { t, L, cta, h1, items, title, blocks, h2 } = kit('knowledge_base', locale);
    const types = ['PDF', 'DOCX', 'XLSX', 'CSV', 'TXT', 'JSON', 'MD'];
    return `<div class="fp fp--kb">
      <header class="fp-hero fp-hero--center"><canvas class="fp-hero__art" data-deer-art="dither_waves" data-manual data-transparent aria-hidden="true"></canvas>${h1}${cta}</header>
      <div class="reading">
        <div class="reading__q">${avatar('a', 'sm')}<p>${L(blocks[0]?.quote)}</p></div>
        <article class="reading__paper">
          <header>${ic('file')}<bdi dir="ltr">shipment_requirements.md</bdi></header>
          <h3>${t('متطلبات تصدير الشحنات', 'Shipment export requirements')}</h3>
          <p class="reading__dim">${t('يغطي هذا القسم تصدير بيانات الشحنات إلى أنظمة الشركاء.', 'This section covers exporting shipment data to partner systems.')}</p>
          <p><mark>${t('يُقبل ملف التصدير إذا احتوى على رقم الشحنة وتاريخ التسليم.', 'An export is accepted when it includes the shipment number and delivery date.')}</mark><sup>1</sup> ${t('تُراجع الحقول الناقصة قبل الإرسال.', 'Missing fields are reviewed before submission.')}</p>
          <p class="reading__dim">${t('تُحفظ نسخة من كل ملف مُرسل لمدة تسعين يوماً.', 'A copy of each sent file is kept for ninety days.')}</p>
        </article>
        <div class="reading__a"><span class="fp-av fp-av--ai"></span><div><p>${t('رقم الشحنة وتاريخ التسليم. لا يحدّد المقتطف من يراجع الحقول الناقصة.', 'The shipment number and delivery date. The excerpt does not say who reviews missing fields.')}</p><span class="reading__cite"><sup>1</sup><bdi dir="ltr">shipment_requirements.md</bdi></span></div></div>
      </div>
      <p class="fp-note">${L(blocks[0]?.note)}</p>

      ${seam('dash')}
      <section class="layers">${h2(title(1), t('الفهرسة، ثم الصلاحيات، ثم المشاركة.', 'Indexing, then access, then sharing.'))}<ol>${items(1).map((item, i) => `<li style="--i:${i}"><h3>${L(item.title)}</h3><p>${L(item.body)}</p>${i === 0 ? `<p class="layers__types">${types.map((x) => `<span dir="ltr">${x}</span>`).join('')}</p>` : ''}</li>`).join('')}</ol></section>

      ${seam('dots')}
      <section class="fp-scene fp-scene--wide"><div>${h2(t('إذا لم يجد AI ما طلبت', 'When a detail cannot be found'))}<p>${t('ابدأ باسم الملف وصلاحية قراءته، ثم تحقّق من حالة الفهرسة. قد يحتاج المستند الممسوح ضوئياً إلى نسخة بنص قابل للاستخراج.', 'Start with the filename and your access, then check indexing. A scanned document may need a version with extractable text.')}</p></div>${capture('products/library', t('المستندات الأخيرة وأصحابها', 'Recent documents and their owners'), locale, 'light', false, 'fp-shot')}</section>
    </div>`;
  },

  // ---- Skills: recipe cards --------------------------------------------------------------------
  skills(locale) {
    const { t, L, cta, hero, items, title, blocks, h2 } = kit('skills', locale);
    const deck = [
      [t('ملخّص الاجتماع', 'Meeting recap'), L(blocks[0]?.quote), 'meetings'],
      [t('تسليم عمل الجمعة', 'Friday handoff'), t('اكتب ما اكتمل، ثم ما بقي، ثم القرار المطلوب من الزميل. اذكر الروابط المتاحة ولا تضف موعداً لم يتفق عليه الفريق.', 'List what is complete, what remains, and the decision the next teammate needs to make. Include available links and leave out dates the team has not agreed on.'), 'handoff'],
      [t('مراجعة المهام الأسبوعية', 'Weekly task review'), t('رتّب المهام المفتوحة حسب الموعد، وأبرز ما ليس له مسؤول، واختم بثلاثة بنود تحتاج إلى قرار.', 'Order open tasks by due date, flag anything without an owner, and end with three items that need a decision.'), 'weekly'],
    ];
    return `<div class="fp fp--skills">
      <header class="deck-hero">
        <div>${hero(t('احفظها في مهارة ترفقها بطلبك إلى AI.', 'Save them as a skill and attach it to a request.'))}${cta}</div>
        <div class="deck" data-deck>${deck.map(([name, body, id], i) => `<button type="button" class="deck__card" data-card="${i}" aria-pressed="${i === 0}" style="--k:${i}"><span class="deck__tag">${ic('book')}${t('مهارة', 'Skill')}</span><b>${name}</b><span class="deck__body">${body}</span><span class="deck__foot" dir="ltr">/${id}</span></button>`).join('')}
          <button type="button" class="deck__next" data-deck-next>${t('المهارة التالية', 'Next skill')}${arrow}</button></div>
      </header>

      ${seam('hatch')}
      <section class="recipe">${h2(t('كيف تكتب مهارة تفيدك؟', 'Build a skill from a recurring request'), t('احتفظ في المهارة بطريقة العمل، واذكر في الطلب ما يخص هذه المرّة.', 'Keep the method in the skill, and put what is specific to this time in the request.'))}
        <div class="recipe__card">
          <div><span class="recipe__label">${t('التعليمات المحفوظة', 'Saved instructions')}</span><p>${deck[1][1]}</p></div>
          <div><span class="recipe__label">${t('طلب هذا الأسبوع', 'This week’s request')}</span><p>${t('حضّر تسليم مهمة مراجعة شاشة الترحيب إلى سارة.', 'Prepare the welcome screen review for handoff to Sara.')}</p></div>
          <div><span class="recipe__label">${t('ما الذي تراجعه؟', 'What to check')}</span><p>${t('أن الملخّص يصف الحالة الفعلية، وأن الروابط متاحة لمن يتسلّم المهمة.', 'That the summary reflects the actual state and the next owner can open the links.')}</p></div>
        </div></section>

      ${seam('cross')}
      <section class="fp-scene fp-scene--wide"><div>${h2(title(1))}<p>${L(blocks[1]?.body)}</p></div>${capture('products/skills', t('قائمة المهارات في مساحة تجريبية', 'Skills in a demo workspace'), locale, 'light', false, 'fp-shot')}</section>
      ${seam('dash')}
      <section class="split-faq">${h2(title(2), t('حين تتكرّر الصيغة، أو تتغيّر طريقة العمل.', 'When a format repeats, or the way of working changes.'))}${items(2).map((q) => `<div><h3>${L(q.title)}</h3><p>${L(q.body)}</p></div>`).join('')}</section>
    </div>`;
  },

  // ---- Integrations: a constellation and a directory -------------------------------------------
  integrations(locale) {
    const { t, L, hero, items, title, h2 } = kit('integrations', locale);
    const ring = ['gmail', 'outlook', 'google_calendar', 'zoom', 'google_drive', 'google_meet', 'github', 'gitlab', 'google_sheets', 'one_drive', 'calendly', 'google_docs'];
    const filters = [['all', t('الكل', 'All')], ...Object.entries(integrationCategories).map(([key, labels]) => [key, t(...labels)])];
    const search = t('ابحث عن تطبيق', 'Find an app');
    return `<div class="fp fp--int">
      <header class="fp-hero fp-hero--center"><canvas class="fp-hero__art" data-deer-art="dither_waves" data-manual data-transparent aria-hidden="true"></canvas>${hero()}
        <p class="int-lead">${L(infoPages.integrations.lead)}</p>
        <a class="btn btn--solid btn--lg" href="#apps">${t('استعرض التطبيقات', 'Browse apps')}<span class="btn__arrow">${arrow}</span></a>
      </header>
      <div class="sky" aria-hidden="true">
        <span class="sky__ring sky__ring--1"></span><span class="sky__ring sky__ring--2"></span>
        <span class="sky__core"><img class="theme-img" src="/assets/brand/mark_black.svg" data-light="/assets/brand/mark_black.svg" data-dark="/assets/brand/mark_white.svg" alt=""></span>
        ${ring.map((name, i) => `<span class="sky__logo" style="--a:${(i * 360) / ring.length}deg;--r:${i % 2 ? 1 : 0}">${logo(name, 24)}</span>`).join('')}
      </div>

      ${seam('hatch')}
      <section class="directory" id="apps" data-directory>
        <h2>${t('دليل التطبيقات', 'App directory')}</h2>
        <p>${t('تعرض صفحة التكاملات في مساحة عملك إمكانات الربط والأذونات لكل تطبيق.', 'Check Integrations in your workspace for connection availability and permissions.')}</p>
        <div class="directory__tools">
          <label class="directory__search">${ic('search')}<input type="search" data-directory-search placeholder="${search}" aria-label="${search}"></label>
          <div class="directory__filters" role="group" aria-label="${t('تصفية التطبيقات', 'Filter apps')}">${filters.map(([key, name], i) => `<button type="button" data-filter="${key}" aria-pressed="${i === 0}">${name}</button>`).join('')}</div>
        </div>
        <ul class="directory__grid" role="list">${integrationCatalog.map(([id, name, kind, icon, ar, en]) => `<li data-app-id="${id}" data-kind="${kind}" data-app-name="${name}" data-category="${integrationCategories[kind].join(' ')}">
          ${logo(icon, 32)}<h3><bdi lang="en">${name}</bdi></h3><p>${t(ar, en)}</p>
        </li>`).join('')}</ul>
        <p class="directory__empty" data-directory-empty role="status" hidden>${t('لم نجد تطبيقًا بهذا الاسم.', 'No matching apps.')}</p>
        <a class="link link--quiet" href="https://app.deerapp.co/integrations">${t('افتح التكاملات في دير', 'Open Integrations in Deer')} ${arrow}</a>
      </section>

      ${seam('dots')}
      <section class="routes">${h2(t('اختر التطبيق الذي تحتاج إليه', 'Choose the app for the job'))}
        <ul>${items(0).map((item) => `<li>${logo(item.logo, 32)}<div><h3>${L(item.title)}</h3><p>${L(item.body)}</p></div></li>`).join('')}</ul></section>

      ${seam('cross')}
      <section class="track">${h2(title(1), t('افتح التفاصيل، وراجع، ثم ارجع إلى عملك.', 'Open the details, review, then return to work.'))}<ol>${items(1).map((item, i) => `<li><span class="track__n">${i + 1}</span><h3>${L(item.title)}</h3><p>${L(item.body)}</p></li>`).join('')}</ol></section>
    </div>`;
  },
};

export function featurePage(page, locale) {
  return pages[page](locale);
}

/** Interactions for the signature pieces, delegated on the content element so they survive
 *  the re-render that follows a language change. */
export function initFeaturePage(content) {
  function filterApps(directory) {
    const category = directory.querySelector('[data-filter][aria-pressed="true"]').dataset.filter;
    const normalize = value => value.toLowerCase().normalize('NFD').replace(/\p{Mark}/gu, '');
    const words = normalize(directory.querySelector('[data-directory-search]').value.trim()).split(/\s+/);
    let matches = 0;
    for (const app of directory.querySelectorAll('.directory__grid li')) {
      const terms = normalize(`${app.dataset.appName} ${app.dataset.category} ${app.dataset.appId}`);
      app.hidden = (category !== 'all' && app.dataset.kind !== category) || !words.every(word => terms.includes(word));
      if (!app.hidden) matches++;
    }
    directory.querySelector('[data-directory-empty]').hidden = matches > 0;
  }

  content.addEventListener('input', event => {
    if (event.target.matches('[data-directory-search]')) filterApps(event.target.closest('[data-directory]'));
  });
  content.addEventListener('click', (event) => {
    const target = event.target;

    const mark = target.closest('[data-mark="owner"], [data-mark="due"]');
    if (mark) {
      const markup = mark.closest('[data-markup]');
      const on = mark.getAttribute('aria-pressed') !== 'true';
      markup.classList.add('is-done');
      mark.setAttribute('aria-pressed', String(on));
      markup.querySelector(`[data-field="${mark.dataset.mark}"]`).classList.toggle('is-empty', !on);
      const has = (key) => markup.querySelector(`[data-mark="${key}"]`).getAttribute('aria-pressed') === 'true';
      markup.querySelector('[data-markup-reply]').textContent = markupReply(has('owner'), has('due'), (ar, en) => (document.documentElement.lang === 'en' ? en : ar));
      return;
    }

    const answer = target.closest('[data-permit-answer]');
    if (answer) {
      const permit = answer.closest('[data-permit]'), done = permit.querySelector('[data-permit-done]');
      permit.querySelector('[data-permit-ask]').hidden = true;
      done.hidden = false;
      done.textContent = done.dataset[answer.dataset.permitAnswer];
      return;
    }

    const deckNext = target.closest('[data-deck-next]');
    const card = deckNext ? (() => { const all = [...deckNext.closest('[data-deck]').querySelectorAll('[data-card]')]; return all.find((c) => c.style.getPropertyValue('--k') === '1') ?? all[1]; })() : target.closest('[data-card]');
    if (card) {
      const deck = card.closest('[data-deck]'), cards = [...deck.querySelectorAll('[data-card]')];
      const order = [cards.indexOf(card), ...cards.map((_, i) => i).filter((i) => i !== cards.indexOf(card))];
      order.forEach((i, k) => { cards[i].style.setProperty('--k', String(k)); cards[i].setAttribute('aria-pressed', String(k === 0)); });
      return;
    }

    const filter = target.closest('[data-filter]');
    if (filter) {
      const directory = filter.closest('[data-directory]');
      directory.querySelectorAll('[data-filter]').forEach((b) => b.setAttribute('aria-pressed', String(b === filter)));
      filterApps(directory);
    }
  });

}

/** Starts the pen animation when the illustration scrolls into view. */
export function mountFeaturePage(content) {
  const markup = content.querySelector('[data-markup]');
  if (!markup || !('IntersectionObserver' in window)) return;
  markup.classList.add('can-run');
  const watch = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { markup.classList.add('is-run'); watch.disconnect(); } }, { threshold: 0.3 });
  watch.observe(markup);
}
