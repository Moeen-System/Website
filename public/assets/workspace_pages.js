// The six workspace pages. Each page is the product itself: real captures of the Deer demo
// workspace (Madar) in Arabic and English, light and dark, with short plain copy around them.
// Captures live in /assets/app_shots/<name>_<locale>_<theme>.webp and swap with the language and
// theme. Headlines and leads come from site_content.js.
import { infoPages } from './site_content.js';

export const workspacePageIds = ['tasks', 'chat', 'teams', 'data', 'meetings', 'mail'];

const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Capture sizes in CSS pixels (the files are twice this).
const SIZES = {
  tasks_list: [1440, 900], tasks_board: [1192, 900], tasks_calendar: [1192, 900], tasks_detail: [376, 900],
  chat_channel: [1440, 900], chat_ai: [1192, 330], chat_dm: [1192, 900],
  team_summary: [1440, 900], team_tasks: [1192, 900], teams_list: [1192, 300],
  storage_explorer: [1440, 900], storage_list: [1192, 900],
  meetings_upcoming: [1440, 900], meetings_new: [512, 788],
  mail_read: [1440, 900], mail_totask: [512, 438],
  arch_approval: [376, 600], arch_mcp: [1192, 290], arch_audit: [1192, 900], arch_inbox: [1192, 500],
};

/** A capture of the demo workspace. It swaps with the page's language and theme (product_pages.js). */
export function capture(name, alt, locale, theme = 'light', eager = false) {
  const [width, height] = SIZES[name];
  return `<img class="lp-img" data-app="${name}" src="/assets/app_shots/${name}_${locale}_${theme}.webp" width="${width}" height="${height}" style="--w:${width}px" alt="${esc(alt)}" decoding="async"${eager ? ' fetchpriority="high"' : ' loading="lazy"'}>`;
}

/** The shared parts of a page: the hero, sections and the closing list. */
export function layout(locale, theme = 'light') {
  const t = (ar, en) => (locale === 'ar' ? ar : en);
  const L = (pair) => esc(pair?.[locale] ?? '');
  const cta = (label = t('جرّب دير', 'Try Deer')) => `<a class="btn btn--solid btn--lg" href="https://app.deerapp.co/signup"><span>${label}</span><span class="btn__arrow" aria-hidden="true"><svg class="i i--xs flip"><use href="#i-arrow"/></svg></span></a>`;
  const shot = (name, alt, eager) => capture(name, alt, locale, theme, eager);
  const hero = (page, image, alt) => `<header class="lp-hero">
      <p class="lp-eyebrow">${L(infoPages[page].label)}</p>
      <h1>${L(infoPages[page].title)}</h1>
      <p class="lp-lead">${L(infoPages[page].lead)}</p>
      <div class="lp-actions">${cta()}<a class="btn btn--ghost btn--lg" href="https://app.deerapp.co/">${t('تسجيل الدخول', 'Sign in')}</a></div>
      <figure class="lp-frame lp-frame--stage"><canvas class="lp-frame__art" data-deer-art="tile_wave" data-manual data-transparent aria-hidden="true"></canvas>${shot(image, alt, true)}</figure>
    </header>`;
  const text = (title, body) => `<div class="lp-text"><h2>${title}</h2><p>${body}</p></div>`;
  // A crop: the capture sits inside a soft panel and runs off its far edge.
  const crop = (name, alt, kind = '') => `<figure class="${['lp-crop', ...kind.split(' ').filter(Boolean).map((k) => `lp-crop--${k}`)].join(' ')}">${shot(name, alt)}</figure>`;
  const split = (title, body, name, alt, kind = '', flip = false) => `<section class="lp-sec lp-split${flip ? ' lp-split--flip' : ''}">${text(title, body)}${crop(name, alt, kind)}</section>`;
  const wide = (title, body, name, alt, kind = 'wide') => `<section class="lp-sec">${text(title, body)}${crop(name, alt, kind)}</section>`;
  const pair = (title, body, cards) => `<section class="lp-sec">${text(title, body)}<div class="lp-pair">${cards.map(([name, alt, head, line, kind = '']) => `<article>${crop(name, alt, `card ${kind}`)}<h3>${head}</h3><p>${line}</p></article>`).join('')}</div></section>`;
  const list = (title, items) => `<section class="lp-sec lp-more"><h2>${title}</h2><ul class="lp-list">${items.map(([head, line]) => `<li><h3>${head}</h3><p>${line}</p></li>`).join('')}</ul></section>`;
  const end = (title) => `<section class="lp-end"><h2>${title}</h2>${cta()}</section>`;
  return { t, L, hero, split, wide, pair, list, end, shot, text, crop };
}

const pages = {
  tasks(locale) {
    const { t, hero, pair, split, list, end } = layout(locale);
    return `<div class="lp">
      ${hero('tasks', 'tasks_list', t('قائمة المهام في مساحة عمل تجريبية، مجمّعة حسب الحالة', 'The task list in a demo workspace, grouped by status'))}
      ${pair(t('اللوحة والقائمة والتقويم', 'Board, list and calendar'), t('بدّل طريقة العرض من أعلى الصفحة. تعرض كل طريقة المهام نفسها.', 'Switch views from the top of the page. Each view shows the same tasks.'), [
        ['tasks_board', t('لوحة المهام موزّعة على أعمدة الحالة', 'The task board, in columns by status'), t('اللوحة', 'Board'), t('انقل المهمة بين الحالات حين يبدأ العمل أو ينتهي.', 'Move a task between statuses as work starts or finishes.')],
        ['tasks_calendar', t('المهام على تقويم الشهر حسب موعد كل منها', 'Tasks on the month calendar by due date'), t('التقويم', 'Calendar'), t('اعرض المهام على أيام الشهر بحسب مواعيدها.', 'See tasks laid out on the month by due date.'), 'low'],
      ])}
      ${split(t('كل ما يخص المهمة في لوحة واحدة', 'Everything about a task in one panel'), t('الحالة والمسؤولون والأولوية والفريق والموعد والتكرار وما يعيقها، وتحتها سجل المهمة والتعليقات. تفتح اللوحة بجانب القائمة فلا تفقد مكانك.', 'Status, assignees, priority, team, due date, repeat and blockers, with the task’s activity and comments below. The panel opens beside the list, so you keep your place.'), 'tasks_detail', t('لوحة تفاصيل مهمة مفتوحة بجانب القائمة', 'A task’s details panel open beside the list'), 'tall')}
      ${list(t('وأيضاً', 'Also in Tasks'), [
        [t('مهامي', 'My tasks'), t('ما أُسند إليك وحدك.', 'Only what is assigned to you.')],
        ['AI', t('المهام التي أنشأها AI، بعلامته.', 'Tasks AI created, with its mark.')],
        [t('طرق عرض محفوظة', 'Saved views'), t('احفظ التصفية التي تعود إليها كل أسبوع.', 'Keep the filters you come back to each week.')],
        [t('مهام فرعية', 'Subtasks'), t('قسّم المهمة إلى خطوات أصغر.', 'Break a task into smaller steps.')],
        [t('التكرار', 'Repeat'), t('مهمة تعود في موعد ثابت.', 'A task that comes back on a schedule.')],
        [t('ما يعيقها', 'Blocked by'), t('حدّد ما يجب أن ينتهي قبلها.', 'Mark what has to finish first.')],
      ])}
      ${end(t('خطّط عمل فريقك في دير.', 'Plan your team’s work in Deer.'))}
    </div>`;
  },

  chat(locale) {
    const { t, hero, wide, split, list, end } = layout(locale);
    return `<div class="lp">
      ${hero('chat', 'chat_channel', t('قناة المنتج في مساحة عمل تجريبية، ومكالمة جماعية جارية', 'The product channel in a demo workspace, with a huddle in progress'))}
      ${wide(t('اذكر AI في القناة', 'Mention AI in the channel'), t('يرد AI في القناة نفسها فيرى الفريق الطلب والرد. وما ينشئه من مهام يظهر باسمه.', 'AI replies in the same channel, so the team sees the request and the answer. Tasks it creates carry its name.'), 'chat_ai', t('خالد يطلب من AI تلخيص ما بقي قبل الإطلاق، ورد AI في القناة', 'Khalid asks AI to sum up what is left before beta, and its reply in the channel'), 'strip')}
      ${split(t('رسائل مباشرة', 'Direct messages'), t('تحدّث مع زميل على انفراد، وابدأ مكالمة من المحادثة نفسها حين تحتاج إليها.', 'Talk one to one, and start a call from the same conversation when you need one.'), 'chat_dm', t('محادثة مباشرة مع سارة العتيبي', 'A direct message with Sara Al-Otaibi'), '', true)}
      ${list(t('وأيضاً', 'Also in Chat'), [
        [t('قنوات خاصة', 'Private channels'), t('لمن تضيفهم فقط.', 'Only for the people you add.')],
        [t('مكالمات جماعية', 'Huddles'), t('انضم إلى مكالمة القناة بضغطة.', 'Join the channel’s call in one click.')],
        [t('رسائل مثبّتة', 'Pinned messages'), t('أبقِ القرار في أعلى القناة.', 'Keep a decision at the top of the channel.')],
        [t('مهام من الرسائل', 'Tasks from messages'), t('أرفق مهمة برسالة، فتظهر حالتها فيها.', 'Attach a task to a message and its status shows there.')],
        [t('تفاعلات وصور متحركة', 'Reactions and GIFs'), t('ورسائل صوتية من شريط الكتابة.', 'And voice notes, from the composer.')],
        [t('التعديل والكتم', 'Edit and mute'), t('عدّل رسالتك، أو اكتم قناة لا تتابعها الآن.', 'Edit your message, or mute a channel for now.')],
      ])}
      ${end(t('اجمع نقاش فريقك في دير.', 'Bring your team’s conversations into Deer.'))}
    </div>`;
  },

  teams(locale) {
    const { t, hero, split, wide, list, end } = layout(locale);
    return `<div class="lp">
      ${hero('teams', 'team_summary', t('صفحة مشروع إطلاق التطبيق: الخصائص والملخص والنشاط', 'The Customer App Launch project page: properties, brief and activity'))}
      ${split(t('عمل المشروع في تبويب واحد', 'The project’s work in one tab'), t('لكل مشروع مهامه وأعضاؤه ومستنداته وملفاته وقناته في صفحته. تبدأ أرقام مهامه برمز المشروع، مثل APP-145.', 'Each project keeps its tasks, members, docs, files and channel on its page. Its task numbers start with the project key, like APP-145.'), 'team_tasks', t('تبويب المهام في صفحة مشروع', 'The Tasks tab on a project page'))}
      ${wide(t('كل المشاريع في جدول واحد', 'Every project in one table'), t('الحالة والأعضاء وما اكتمل من المهام لكل مشروع.', 'Status, members and completed tasks for each project.'), 'teams_list', t('قائمة المشاريع في مساحة عمل تجريبية', 'The projects list in a demo workspace'), 'strip')}
      ${list(t('وأيضاً', 'Also in Projects'), [
        [t('الملخص', 'Brief'), t('ما يتولّاه المشروع، لمن ينضم إليه.', 'What the project covers, for whoever joins.')],
        [t('قناة مرتبطة', 'Linked channel'), t('قناة تتبع أعضاء المشروع.', 'A channel that follows the project’s members.')],
        [t('الأعضاء', 'Members'), t('أضف زملاءك أو أزلهم من إدارة أعضاء المشروع.', 'Add or remove people from Manage project members.')],
        [t('المستندات والملفات', 'Docs and files'), t('مستندات المشروع وملفاته ومرفقات قناته.', 'The project’s docs, files and channel attachments.')],
        [t('النشاط', 'Activity'), t('من أنشأ وأسند ونقل، ومتى.', 'Who created, assigned and moved what, and when.')],
        [t('الحالة', 'Status'), t('مشاريع نشطة، وأخرى مؤرشفة.', 'Active projects, and archived ones.')],
      ])}
      ${end(t('أنشئ أول مشروع في دير.', 'Set up your first project in Deer.'))}
    </div>`;
  },

  data(locale) {
    const { t, hero, wide, list, end } = layout(locale);
    return `<div class="lp">
      ${hero('data', 'storage_explorer', t('مجلد ملفات مساحة العمل في المستكشف', 'The workspace files folder in Explorer'))}
      ${wide(t('اعرف من يستطيع فتح كل ملف', 'Know who can open each file'), t('يظهر لكل ملف مالكه ومشاركته. والملف الخاص يبقى خاصاً، حتى عن مشرف مساحة العمل.', 'Every file shows its owner and its sharing. A private file stays private, even from a workspace admin.'), 'storage_list', t('الملفات في عرض القائمة مع المالك والمشاركة', 'Files in List view with owner and sharing'))}
      ${list(t('وأيضاً', 'Also in Storage'), [
        [t('المستكشف والقائمة والشبكة', 'Explorer, list and grid'), t('ثلاث طرق لتصفّح المجلدات.', 'Three ways to browse folders.')],
        [t('مرفقات القنوات', 'Channel attachments'), t('في مجلد يحمل اسم القناة، بصلاحياتها.', 'In a folder named for the channel, with its access.')],
        [t('المعاينة', 'Preview'), t('افتح الملف دون تنزيله.', 'Open a file without downloading it.')],
        [t('سلة المحذوفات', 'Trash'), t('يبقى المحذوف 30 يوماً قبل حذفه نهائياً.', 'Deleted files stay for 30 days.')],
        [t('موافقة على النقل والمشاركة', 'Approval to move and share'), t('حين يطلبها AI أو MCP، تنتظر قرارك.', 'When AI or MCP asks, it waits for you.')],
        [t('قاعدة المعرفة', 'Knowledge base'), t('في خطة برو، يبحث AI في الملفات المتاحة لك.', 'On Pro, AI searches the files you can open.')],
      ])}
      ${end(t('احفظ ملفات فريقك في دير.', 'Keep your team’s files in Deer.'))}
    </div>`;
  },

  meetings(locale) {
    const { t, hero, split, list, end } = layout(locale);
    return `<div class="lp">
      ${hero('meetings', 'meetings_upcoming', t('الاجتماعات المقبلة في مساحة عمل تجريبية', 'Upcoming meetings in a demo workspace'))}
      ${split(t('جدولة في نموذج واحد', 'Schedule in one form'), t('العنوان والضيوف والموعد، وهل يكون عن بُعد أو حضورياً. والضيف زميل في مساحة العمل أو عنوان بريد.', 'Title, guests and time, and whether it is remote or in person. A guest can be a teammate or an email address.'), 'meetings_new', t('نموذج جدولة اجتماع', 'The schedule meeting form'), 'tall')}
      ${list(t('وأيضاً', 'Also in Meetings'), [
        [t('الانضمام من دير', 'Join from Deer'), t('ادخل الاجتماع من القائمة.', 'Join the meeting from the list.')],
        [t('مكالمات القنوات', 'Channel huddles'), t('مكالمة سريعة من القناة.', 'A quick call from a channel.')],
        [t('التقويم المتصل', 'Connected calendar'), t('Google Calendar أو Outlook.', 'Google Calendar or Outlook.')],
        ['Zoom', t('يحتاج إلى حساب Zoom متصل.', 'Needs a connected Zoom account.')],
        [t('المنطقة الزمنية', 'Time zones'), t('المواعيد بتوقيت مساحة العمل.', 'Times in the workspace’s time zone.')],
        [t('التحديثات', 'Updates'), t('تغيير الموعد يصلك في «الإجراءات».', 'Schedule changes reach you in Actions.')],
      ])}
      ${end(t('نظّم اجتماعات فريقك في دير.', 'Run your team’s meetings in Deer.'))}
    </div>`;
  },

  mail(locale) {
    const { t, hero, split, list, end } = layout(locale);
    return `<div class="lp">
      ${hero('mail', 'mail_read', t('رسالة مفتوحة في بريد دير', 'An open message in Deer Mail'))}
      ${split(t('من رسالة إلى مهمة', 'From an email to a task'), t('«إلى مهمة» يفتح مهمة جديدة بعنوان الرسالة، جاهزة لتحدّد مسؤولها وموعدها.', 'To task opens a new task titled after the message, ready for an owner and a date.'), 'mail_totask', t('نموذج إنشاء مهمة من رسالة', 'The create task form from an email'), 'dialog')}
      ${split(t('حين يكتب AI رسالة، أنت من يرسلها', 'When AI writes an email, you send it'), t('الإرسال يخرج من مساحة العمل، فتنتظر الرسالة التي صاغها AI موافقتك. لا يُرسل شيء قبلها.', 'Sending leaves the workspace, so a message AI drafted waits for your approval. Nothing is sent before that.'), 'arch_approval', t('رسالة صاغها AI بانتظار الموافقة', 'An email drafted by AI, waiting for approval'), 'tall', true)}
      ${list(t('وأيضاً', 'Also in Mail'), [
        ['Gmail · Outlook', t('اربط الحساب الذي تعمل منه.', 'Connect the account you work from.')],
        [t('البحث', 'Search'), t('في البريد المتصل.', 'Across connected mail.')],
        [t('الرد والتحويل', 'Reply and forward'), t('من الحساب الذي ستُرسل منه.', 'From the account you send with.')],
        [t('المسوّدات', 'Drafts'), t('احفظ الرد وعد إليه.', 'Save a reply and come back to it.')],
        [t('المرفقات', 'Attachments'), t('نزّلها من الرسالة.', 'Download them from the message.')],
        [t('الأرشفة والتمييز', 'Archive and star'), t('أبقِ البريد الوارد مرتّباً.', 'Keep the inbox in order.')],
      ])}
      ${end(t('تابع بريدك من دير.', 'Follow up on email in Deer.'))}
    </div>`;
  },
};

export function workspacePage(page, locale) {
  return pages[page](locale);
}
