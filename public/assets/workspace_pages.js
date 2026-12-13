// The workspace and module pages. Each page is the product itself: real captures of the Deer demo
// workspace (Madar) in Arabic and English, light and dark, with short plain copy around them.
// Captures live in /assets/app_shots/<name>_<locale>_<theme>.webp and swap with the language and
// theme. Headlines and leads come from site_content.js.
import { infoPages } from './site_content.js';

export const workspacePageIds = ['tasks', 'chat', 'teams', 'data', 'meetings', 'mail', 'crm', 'people', 'engineering', 'documents', 'mac_agent'];

const esc = (value) => String(value ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

// Capture sizes in CSS pixels (the files are twice this).
const SIZES = {
  project_repos: [760, 468], booking_hours: [1060, 580],
  task_issues: [1112, 568], weekly_time: [1112, 568], pull_body: [400, 540],
  tasks_list: [1440, 900], tasks_board: [1192, 900], tasks_calendar: [1192, 900], tasks_detail: [376, 900],
  chat_channel: [1440, 900], chat_ai: [1192, 330], chat_dm: [1192, 900],
  team_summary: [1440, 900], team_tasks: [1192, 900], teams_list: [1192, 300],
  storage_explorer: [1440, 900], storage_list: [1192, 900],
  meetings_upcoming: [1440, 900], meetings_new: [512, 788],
  mail_read: [1440, 900], mail_totask: [512, 438],
  meetings_booking: [1192, 900],
  crm_board: [1440, 900], crm_record: [1192, 900], crm_companies: [1192, 900],
  people_overview: [1440, 900], people_leave: [1192, 900], people_payroll: [1192, 900], people_recruit: [1192, 900],
  eng_overview: [1440, 900], eng_pulls: [1192, 900], eng_deploy: [1192, 900], eng_issues: [1192, 900],
  docs_recent: [1440, 900], docs_page: [1192, 900],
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
  const text = (title, body) => `<div class="lp-text"><h2>${title}</h2>${body ? `<p>${body}</p>` : ''}</div>`;
  // A crop: the capture sits inside a soft panel and runs off its far edge.
  const crop = (name, alt, kind = '') => `<figure class="${['lp-crop', ...kind.split(' ').filter(Boolean).map((k) => `lp-crop--${k}`)].join(' ')}">${shot(name, alt)}</figure>`;
  const split = (title, body, name, alt, kind = '', flip = false) => `<section class="lp-sec lp-split${flip ? ' lp-split--flip' : ''}">${text(title, body)}${crop(name, alt, kind)}</section>`;
  const wide = (title, body, name, alt, kind = 'wide') => `<section class="lp-sec">${text(title, body)}${crop(name, alt, kind)}</section>`;
  const pair = (title, body, cards) => `<section class="lp-sec">${text(title, body)}<div class="lp-pair">${cards.map(([name, alt, head, line, kind = '']) => `<article>${crop(name, alt, `card ${kind}`)}<h3>${head}</h3><p>${line}</p></article>`).join('')}</div></section>`;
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
  return { t, L, hero, heroArt, split, wide, pair, list, end, faq, shot, text, crop };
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
      ${split(t('مشكلات المستودعات في القائمة نفسها', 'Repository issues in the same list'), t('تظهر مشكلات GitHub وGitLab من المستودعات التي يقرأها دير بجانب مهام الفريق. أغلق المشكلة أو أعد فتحها، أو غيّر المكلّفين بها، أو حوّلها إلى مهمة. وعند تفعيل المزامنة، يؤدي إنهاء المهمة إلى إغلاق المشكلة المرتبطة بها.', 'GitHub and GitLab issues from the repositories Deer reads appear beside your team’s tasks. Close or reopen an issue, change its assignees, or plan it as a task. With issue sync enabled, finishing the linked task also closes the issue.'), 'task_issues', t('مشكلات المستودعات ومهام المشروع في قائمة المهام', 'Repository issues and project tasks side by side in the task list'), '', true)}
      ${split(t('كل ما يخص المهمة في لوحة واحدة', 'Everything about a task in one panel'), t('الحالة والمسؤولون والأولوية والفريق والموعد والتكرار وما يعيقها، وتحتها سجل المهمة والتعليقات. تفتح اللوحة بجانب القائمة فلا تفقد مكانك.', 'Status, assignees, priority, team, due date, repeat and blockers, with the task’s activity and comments below. The panel opens beside the list, so you keep your place.'), 'tasks_detail', t('لوحة تفاصيل مهمة مفتوحة بجانب القائمة', 'A task’s details panel open beside the list'), 'tall')}
      ${split(t('راجع أين ذهب وقتك هذا الأسبوع', 'See where your week went'), t('شغّل المؤقت من المهمة أو أضف الوقت يدويًا. يجمع عرض الوقت السجلات بحسب المهمة والمشروع، بما فيها الوقت الذي سجّلته على مهمة فرعية.', 'Start a timer on a task or enter the time yourself. The Time view shows your entries with their tasks, subtasks and projects.'), 'weekly_time', t('سجل الوقت مع المهام والمشاريع والمدة', 'Time entries with task keys, projects and durations'))}
      ${list(t('وأيضاً', 'Also in Tasks'), [
        [t('مهامي', 'My tasks'), t('ما أُسند إليك وحدك.', 'Only what is assigned to you.')],
        [t('طرق عرض محفوظة', 'Saved views'), t('احفظ التصفية التي تعود إليها كل أسبوع.', 'Keep the filters you come back to each week.')],
        [t('القوالب', 'Templates'), t('ابدأ مهمة جديدة من قالب بمهامه الفرعية.', 'Start a task from a template with its subtasks.')],
        [t('من الرسالة إلى مهمة', 'From a message to a task'), t('حوّل رسالة محادثة أو بريد إلى مهمة، ويظهر الرابط في الجهتين.', 'Turn a chat message or email into a task, linked both ways.')],
        [t('التكرار وما يعيقها', 'Repeat and blockers'), t('مهمة تعود في موعد ثابت، أو تنتظر ما قبلها.', 'A task that comes back on a schedule, or waits for another.')],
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
        [t('مكالمات صوت وصورة', 'Voice and video calls'), t('مكالمة القناة أو مكالمة مباشرة، مع مشاركة الشاشة، في مربع عائم يمكنك تحريكه.', 'A channel call or a direct call, with screen sharing, in a floating box you can move.')],
        [t('رسائل مثبّتة', 'Pinned messages'), t('أبقِ القرار في أعلى القناة.', 'Keep a decision at the top of the channel.')],
        [t('مهام من الرسائل', 'Tasks from messages'), t('أرفق مهمة برسالة، فتظهر حالتها فيها.', 'Attach a task to a message and its status shows there.')],
        [t('الشيفرة والجداول', 'Code and tables'), t('شيفرة بزر نسخ وجداول مرتبة في الرسائل.', 'Code with a copy button, and tables, in messages.')],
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
      ${split(t('اربط المشروع بمستودعاته', 'Connect the project to its repositories'), t('اختر المستودعات في ملخّص المشروع. إذا كانت مشكلات المستودعات مفعّلة ولديك صلاحية فتح الهندسة، فستجد مشكلاتها في عرض المهام الخاص بالمشروع.', 'Select repositories in the project summary. With repository issues enabled and access to Engineering, you can see their issues in the project’s task view.'), 'project_repos', t('مستودعان مرتبطان بمشروع إطلاق تطبيق العملاء', 'Two repositories linked to the Customer App Launch project'))}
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
      ${list(t('وأيضاً', 'Also in Files'), [
        [t('المستكشف والقائمة والشبكة', 'Explorer, list and grid'), t('ثلاث طرق لتصفّح المجلدات.', 'Three ways to browse folders.')],
        [t('رفع مجلد كامل', 'Upload a whole folder'), t('بمجلداته الفرعية، مع مؤشر لما رُفع.', 'With its subfolders, and progress as it uploads.')],
        [t('مرفقات القنوات', 'Channel attachments'), t('في مجلد يحمل اسم القناة، بصلاحياتها.', 'In a folder named for the channel, with its access.')],
        [t('المساحة المستخدمة', 'Storage used'), t('من الإعدادات، وما رفعه كل عضو.', 'In Settings, with each member’s uploads.')],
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
      ${split(t('روابط الحجز', 'Booking links'), t('شارك رابطًا يختار منه أي شخص خارج مساحة العمل وقتًا يناسبه من أوقات فراغك، دون حساب في دير. ويظهر الاجتماع المحجوز في اجتماعاتك.', 'Share a link where anyone outside the workspace picks a time from your free hours, without a Deer account. The booked meeting appears in your meetings.'), 'booking_hours', t('روابط الحجز ومواعيد الضيوف وساعات العمل', 'Booking links, guest bookings and working hours'), '', true)}
      ${split(t('جدولة في نموذج واحد', 'Schedule in one form'), t('العنوان والضيوف والموعد، وهل يكون عن بُعد أو حضورياً. والضيف زميل في مساحة العمل أو عنوان بريد.', 'Title, guests and time, and whether it is remote or in person. A guest can be a teammate or an email address.'), 'meetings_new', t('نموذج جدولة اجتماع', 'The schedule meeting form'), 'tall')}
      ${list(t('وأيضاً', 'Also in Meetings'), [
        [t('الانضمام من دير', 'Join from Deer'), t('ادخل الاجتماع من القائمة.', 'Join the meeting from the list.')],
        [t('جدولة من رسالة', 'Schedule from an email'), t('اجتماع بعنوان الرسالة ومن فيها.', 'A meeting titled after the email, with everyone on it.')],
        [t('التقويم المتصل', 'Connected calendar'), t('Google Calendar أو Outlook.', 'Google Calendar or Outlook.')],
        ['Zoom', t('يحتاج إلى حساب Zoom متصل.', 'Needs a connected Zoom account.')],
        [t('المنطقة الزمنية', 'Time zones'), t('المواعيد بتوقيت مساحة العمل.', 'Times in the workspace’s time zone.')],
        [t('تعديل الحجز', 'Reschedule a booking'), t('يستطيع الضيف تغيير موعده أو إلغاء الحجز من الرابط الخاص به.', 'Guests can reschedule or cancel with their personal booking link.')],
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
        [t('محادثات', 'Conversations'), t('الرسائل المتتابعة في محادثة واحدة.', 'Replies grouped into one conversation.')],
        [t('المهم وأخرى', 'Focus and Other'), t('النشرات والإشعارات الآلية في «أخرى».', 'Newsletters and automated mail go to Other.')],
        [t('إرسال لاحق', 'Send later'), t('اختر وقت الإرسال، وتراجع بعد الضغط على «إرسال».', 'Pick a send time, and undo right after Send.')],
        [t('جهات اتصالك', 'Your contacts'), t('من تراسلهم يظهرون أولًا حين تكتب اسمًا.', 'People you email come first as you type a name.')],
        [t('الأرشفة والتمييز', 'Archive and star'), t('أبقِ البريد الوارد مرتّباً.', 'Keep the inbox in order.')],
      ])}
      ${end(t('تابع بريدك من دير.', 'Follow up on email in Deer.'))}
    </div>`;
  },
  crm(locale) {
    const { t, hero, split, wide, list, faq, end } = layout(locale);
    return `<div class="lp">
      ${hero('crm', 'crm_board', t('لوحة الصفقات في مساحة عمل تجريبية، موزّعة على المراحل', 'The deals board in a demo workspace, by stage'))}
      ${split(t('كل ما يخص الصفقة في لوحة واحدة', 'Everything about a deal in one panel'), t('المرحلة والقيمة والشركة والمسؤول وموعد الإغلاق، وتحتها النشاط والملاحظات والمهام المرتبطة. تفتح اللوحة بجانب اللوحة الرئيسية فلا تفقد مكانك.', 'Stage, value, company, owner and close date, with activity, notes and linked tasks below. The panel opens beside the board, so you keep your place.'), 'crm_record', t('لوحة صفقة مفتوحة بجانب لوحة الصفقات', 'A deal panel open beside the deals board'))}
      ${wide(t('الشركات والأشخاص في جداول', 'Companies and people in tables'), t('أضف أعمدتك، واحفظ طرق العرض، وصفِّ السجلات وابحث فيها بالعربية أو الإنجليزية.', 'Add your own columns, save views, and filter or search records in Arabic or English.'), 'crm_companies', t('جدول الشركات في قسم العملاء', 'The companies table in CRM'))}
      ${list(t('وأيضاً', 'Also in CRM'), [
        [t('مهام المتابعة', 'Follow-up tasks'), t('مهام عادية في دير، مرتبطة بالسجل.', 'Ordinary Deer tasks, linked to the record.')],
        [t('الاستيراد', 'Import'), t('من ملف CSV أو Excel، مع مراجعة الأعمدة.', 'From a CSV or Excel file, with a column review.')],
        [t('جهات الاتصال من البريد', 'Contacts from email'), t('اقتراحات من مراسلاتك، يفعّلها المالك.', 'Suggestions from your mail, turned on by the owner.')],
        [t('توقّعات الصفقات', 'Pipeline totals'), t('القيمة المفتوحة والمرجّحة والمكسوبة.', 'Open, weighted and won value.')],
        [t('جداولك الخاصة', 'Your own tables'), t('أنشئ جدولًا لما تتابعه شركتك.', 'Create a table for whatever your company tracks.')],
        ['AI · MCP', t('يقرأ AI السجلات ويحدّثها ضمن صلاحياتك.', 'AI reads and updates records within your permissions.')],
      ])}
      ${faq('crm')}
      ${end(t('تابع عملاءك في دير.', 'Track your customers in Deer.'))}
    </div>`;
  },

  people(locale) {
    const { t, hero, pair, split, list, faq, end } = layout(locale);
    return `<div class="lp">
      ${hero('people', 'people_overview', t('نظرة عامة على الموارد البشرية في مساحة عمل تجريبية', 'The People overview in a demo workspace'))}
      ${pair(t('الإجازات والرواتب', 'Time off and payroll'), t('يصل طلب الإجازة إلى من يقرره مع رصيد الموظف ومن يغيب من القسم. وتبدأ دورة الرواتب من الرواتب الثابتة، ثم تُراجع وتُعتمد.', 'A leave request reaches the person who decides, with the balance and who else in the department is away. A payroll run starts from standing pay, then goes for review and approval.'), [
        ['people_leave', t('طلبات الإجازة بانتظار القرار', 'Leave requests awaiting a decision'), t('الإجازات', 'Time off'), t('اطلب إجازة، واتخذ القرار، وراجع الأرصدة وتقويم الفريق.', 'Request leave, decide it, and check balances and the team calendar.')],
        ['people_payroll', t('دورات الرواتب شهرًا بشهر', 'Payroll runs month by month'), t('الرواتب', 'Payroll'), t('أنشئ دورة، وعدّل القسائم، ثم اعتمدها.', 'Create a run, adjust payslips, then approve it.')],
      ])}
      ${split(t('التوظيف من الوظيفة إلى العضوية', 'Hiring, from job to member'), t('انشر وظيفة، وأضف المرشحين، وانقلهم بين المراحل، وجدول المقابلات وقيّمها. وحين تعيّن مرشحًا، ادعُه إلى مساحة العمل بسجل موظف جاهز.', 'Publish a job, add candidates, move them through stages, and schedule and score interviews. When you hire someone, invite them to the workspace with an employee record ready.'), 'people_recruit', t('الوظائف المفتوحة ومراحل المرشحين', 'Open jobs and candidate stages'), '', true)}
      ${list(t('وأيضاً', 'Also in People'), [
        [t('دليل الموظفين', 'Employee directory'), t('والهيكل التنظيمي، مع التصدير.', 'And the org chart, with export.')],
        [t('الأقسام', 'Departments'), t('تأتي أقسام الأعضاء من الموارد البشرية.', 'Member departments come from People.')],
        [t('العقود والمواعيد', 'Contracts and dates'), t('تنبيه قبل انتهاء العقد أو الهوية أو فترة التجربة.', 'A reminder before a contract, ID or probation ends.')],
        [t('الرواتب الثابتة', 'Standing pay'), t('الراتب والبدلات الثابتة لكل موظف.', 'Each employee’s salary and fixed allowances.')],
        [t('الصلاحيات', 'Permissions'), t('يحدد المالك من يرى الرواتب ومن يعدّلها.', 'The owner decides who sees and edits pay.')],
        ['AI', t('يلخّص الطلبات ويجهّز المسوّدات ضمن صلاحياتك.', 'Summarizes requests and prepares drafts within your permissions.')],
      ])}
      ${faq('people')}
      ${end(t('أدر فريقك في دير.', 'Run your team in Deer.'))}
    </div>`;
  },

  engineering(locale) {
    const { t, hero, split, wide, list, faq, end } = layout(locale);
    return `<div class="lp">
      ${hero('engineering', 'eng_overview', t('نظرة عامة على الهندسة: طلبات الدمج وعمليات النشر في مساحة عمل تجريبية', 'The Engineering overview: pull requests and deployments in a demo workspace'))}
      ${wide(t('عمليات النشر', 'Deployments'), t('بيئات كل مستودع وما نُشر فيها. انشر نسخة أو تراجع عنها من دير، وتنتظر عمليات النشر التي تحتاج إلى موافقة قرارك.', 'Each repository’s environments and what is deployed there. Deploy or roll back from Deer, and deployments that need approval wait for you.'), 'eng_deploy', t('صفحة عمليات النشر مع البيئات والسجل', 'The Deployments page with environments and history'))}
      ${split(t('المشكلات والمهام معًا', 'Issues and tasks together'), t('حوّل المشكلة إلى مهمة أو اربطها بمهمة موجودة، فتظهر الشيفرة في المهمة والمهمة في المشكلة.', 'Create a task from an issue or link an existing one, so the task shows its code and the issue shows its task.'), 'eng_issues', t('قائمة المشكلات مع المهام المرتبطة', 'The issues list with linked tasks'), '', true)}
      ${split(t('طلبات الدمج', 'Pull requests'), t('ما ينتظر مراجعتك، وحالة الفحوص، وMarkdown منسّق في الوصف. ادمج الطلب أو أغلقه من دير، أو اطلب من AI أن يشرحه.', 'What waits for your review, check status, and formatted Markdown descriptions. Merge or close from Deer, or ask AI to explain the change.'), 'pull_body', t('وصف طلب الدمج بقائمة المراجعة والصور', 'A pull request description with a checklist and images'), 'tall')}
      ${list(t('وأيضاً', 'Also in Engineering'), [
        ['GitHub · GitLab', t('حسابك أو منظمة، والمستودعات التي تختارها.', 'Your account or an organization, and the repositories you choose.')],
        [t('مسارات التشغيل', 'Pipelines'), t('ما فشل ومتى، في كل مستودع.', 'What failed and when, in each repository.')],
        [t('المستودعات', 'Repositories'), t('طلبات الدمج والمشكلات لكل مستودع.', 'Pull requests and issues for each one.')],
        [t('مؤشرات الفريق', 'Team metrics'), t('زمن الدمج وعدد عمليات النشر ونسبة الإخفاق.', 'Time to merge, deployments and change failure rate.')],
        [t('قواعد المالك', 'Owner rules'), t('من يدمج ومن ينشر في الإنتاج.', 'Who merges and who deploys to production.')],
        ['AI', t('يراجع التغيير ويلخّص المشكلة لغير المبرمجين.', 'Reviews a change and summarizes an issue for non-engineers.')],
      ])}
      ${faq('engineering')}
      ${end(t('اجمع عمل الهندسة في دير.', 'Bring engineering work into Deer.'))}
    </div>`;
  },

  documents(locale) {
    const { t, hero, split, list, faq, end } = layout(locale);
    return `<div class="lp">
      ${hero('documents', 'docs_recent', t('المستندات الأخيرة في مساحة عمل تجريبية مع أماكنها', 'Recent docs in a demo workspace, with where each one lives'))}
      ${split(t('صفحات داخل المستند', 'Pages inside a doc'), t('قسّم المستند الطويل إلى صفحات تحته، واكتب بالعناوين والقوائم والجداول والشيفرة. وتصبح المستندات التي تضم صفحات مجلدات في عرض الشبكة.', 'Split a long doc into pages under it, and write with headings, lists, tables and code. Docs with pages show as folders in the grid view.'), 'docs_page', t('مستند مفتوح في دير مع صفحاته', 'An open doc in Deer with its pages'))}
      ${list(t('وأيضاً', 'Also in Docs'), [
        [t('المشاركة', 'Sharing'), t('مع أشخاص محددين، أو مع المشروع كله.', 'With chosen people, or the whole project.')],
        [t('التعليقات', 'Comments'), t('على مقطع محدد أو على المستند كله.', 'On a passage or on the whole doc.')],
        [t('سجل النسخ', 'Version history'), t('حتى 500 نسخة، وأي نسخة تعود بنقرة.', 'Up to 500 versions, any one back in a click.')],
        [t('الاستيراد والتصدير', 'Import and export'), t('من Markdown وDOCX وHTML، وإلى Markdown وPDF.', 'From Markdown, DOCX and HTML, to Markdown and PDF.')],
        [t('مجلد لكل مشروع', 'A folder per project'), t('ومستنداتك وصفحات مساحة العمل.', 'Plus your docs and workspace pages.')],
        ['AI · MCP', t('يكتب AI المستند من رسالة أو اجتماع أو موجز.', 'AI writes a doc from a message, a meeting or a brief.')],
      ])}
      ${faq('documents')}
      ${end(t('اكتب مستندات فريقك في دير.', 'Write your team’s docs in Deer.'))}
    </div>`;
  },

  mac_agent(locale) {
    const { t, heroArt, list, faq, end, text } = layout(locale);
    return `<div class="lp">
      ${heroArt('mac_agent', 'agents')}
      <section class="lp-sec">${text(t('طريقتان للعمل', 'Two ways to work'), t('اختر الوكيل والنموذج ومستوى الصلاحية من منتقي المحرّك في شريط الكتابة، تحت «على هذا الجهاز».', 'Choose the agent, model and permission level in the composer’s engine picker, under On this Mac.'))}
        <ul class="lp-list">
          <li><h3>${t('وضع المساعد', 'Assistant mode')}</h3><p>${t('يعمل Claude Code أو Codex نموذجًا خلف أدوات دير، فيجيب ويستخدم إجراءات دير.', 'Claude Code or Codex works as the model behind Deer’s own tools, answering and running Deer actions.')}</p></li>
          <li><h3>${t('الوكيل الكامل', 'Full agent')}</h3><p>${t('يعمل الوكيل بأدواته في مجلد ~/Deer Agent على جهازك. تُنسخ ملفات طلبك إليه، وتعود الملفات التي يحفظها مرفقةً بالرد.', 'The agent works with its own tools in ~/Deer Agent on your Mac. Your request’s files are copied in, and the files it saves come back attached to the reply.')}</p></li>
          <li><h3>${t('بعلامة واضحة', 'Clearly marked')}</h3><p>${t('يظهر الرد باسم AI مع اسم المحرّك، ويُسجَّل كل إجراء في سجل التدقيق.', 'The reply shows as AI with the engine’s name, and every action is in the audit log.')}</p></li>
        </ul>
      </section>
      ${list(t('ما يجب معرفته', 'Good to know'), [
        [t('محادثتك الخاصة فقط', 'Your private chat only'), t('الوكلاء المخصّصون والقنوات المشتركة يستخدمون AI في دير.', 'Custom agents and shared channels keep using Deer AI.')],
        [t('بلا أرصدة', 'No credits used'), t('لا يستهلك أرصدة AI في دير.', 'It uses no Deer AI credits.')],
        [t('من الويب أو الهاتف', 'From the web or a phone'), t('ينتظر الطلب تطبيق Mac، أو أجب عنه بـ AI في دير.', 'The request waits for the Mac app, or answer it with Deer AI.')],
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
  return pages[page](locale);
}
