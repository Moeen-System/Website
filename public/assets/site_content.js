import { teamPages } from './team_content.js';
import { comparisonPages } from './comparison_content.js';

const pair = (ar, en) => ({ ar, en });
export const customOfferTitle = pair('امتلك نسختك من دير', 'Own your Deer');
const image = (shot, width, height, ar, en) => ({ shot, width, height, alt: pair(ar, en) });

const productImage = (name, ar, en, block = false) => ({
  path: block ? `app_shots/blocks/${name}` : `app_shots/products/${name}`,
  extension: block ? 'png' : 'webp',
  alt: pair(ar, en),
});

export const infoPages = {
  tasks: {
    seo: { title: pair('إدارة مهام الفريق وتتبّع المواعيد', 'Task management and progress tracking for teams') },
    path: '/product/tasks/', label: pair('المهام', 'Tasks'), teaser: pair('لكل مهمة حالة ومسؤول وموعد', 'Status, owner, and due date'),
    title: pair('من يتولّى كل مهمة؟', 'Who’s working on what?'),
    lead: pair('أي طلب يصلك في المحادثة أو البريد، حوّله إلى مهمة. أسندها لزميل، وحدّد موعدها، وتابعها من الرسالة نفسها.', 'Turn a chat message or email into a task. Assign it, set a due date, and follow its progress from the original message.'),
    image: productImage('tasks_list', 'قائمة المهام وتفاصيل خطة الإطلاق', 'Task list and launch plan details'),
    faq: [
      [pair('كيف أرى مهامي أنا فقط؟', 'How do I see just my work?'),
        pair('افتح «مهامي» لترى ما أُسند إليك. صفِّها حسب المشروع أو الأولوية، واحفظ العرض لتفتحه كل صباح.', 'Open Mine to see your assignments. Filter by project or priority, then save the view for tomorrow.')],
      [pair('هل أقدر أن أكرر قائمة مراجعة كل أسبوع؟', 'Can I reuse a weekly checklist?'),
        pair('نعم. أضف البنود مهامَّ فرعية واختر التكرار الأسبوعي. حين تنهي المهمة، ينشئ دير مهمة الأسبوع التالي بقائمة جديدة.', 'Add each item as a subtask and set the task to repeat weekly. When you finish it, Deer creates next week’s task with a fresh checklist.')],
      [pair('كيف أبيّن ما يؤخر الإطلاق؟', 'How do I show what’s blocking the launch?'),
        pair('في حقل «تنتظر»، اختر المهام التي يجب أن تنتهي قبل الإطلاق، مثل مراجعة الدفع. ويظهر قفل بجانب المهمة المنتظِرة في القائمة.', 'Use Blocked by to link the launch task to work that must finish first, such as the payment review. A lock in the list marks the waiting task.')],
      [pair('هل يرى الفريق تعليقات المهام في القناة؟', 'Can the team follow task comments in chat?'),
        pair('نعم. اختر من قنوات المشروع ما تريد أن تصله التعليقات، فيظهر كل تعليق فيها مع رمز المهمة وعنوانها.', 'Yes. Choose which of the project’s linked channels should receive comments. Each shared comment includes the task key and title.')],
    ],
  },
  chat: {
    seo: { title: pair('محادثات الفريق والقنوات والمكالمات', 'Team chat, channels and calls') },
    path: '/product/chat/', label: pair('المحادثات', 'Chat'), teaser: pair('قنوات، ورسائل مباشرة، ومكالمات', 'Channels, direct messages and calls'),
    title: pair('اتفق الفريق، فمن سيتابع؟', 'Who’s taking this on?'),
    lead: pair('ناقش الإطلاق مع فريقك في القناة، وحوّل رسالة زميلك إلى مهمة بضغطة. والكل يتابع تقدّمها من المحادثة نفسها.', 'Talk through a launch in a channel. Turn a message into a task and let the team follow its progress right there in the conversation.'),
    image: productImage('chat_channel', 'محادثة قناة المنتج ومكالمة جارية', 'Product channel with a live huddle'),
    faq: [
      [pair('من يرى القناة الخاصة؟', 'Who can see a private channel?'),
        pair('أعضاؤها فقط. وأضف إليها من تحتاجه في النقاش.', 'Only its members. Add colleagues when you want them to join the conversation.')],
      [pair('كيف أرجع إلى قرار قديم؟', 'How do I find a decision later?'),
        pair('ثبّت الرسالة التي تلخّص القرار، فيجدها زملاؤك في الرسائل المثبّتة ويرجعون منها إلى النقاش.', 'Pin the message that sums up the decision. Teammates can open the channel’s pins to get back to the discussion.')],
      [pair('هل أحتاج إلى دعوة لبدء مكالمة؟', 'Do I need a calendar invite for a call?'),
        pair('لا. ابدأ مكالمة صوتية أو فيديو من أعلى القناة، ويدخل زملاؤك منها مباشرة.', 'No. Start a huddle or video meeting from the channel header. Teammates can join from the channel.')],
    ],
  },
  teams: {
    seo: { title: pair('إدارة المشاريع والمهام ومشاركة المستندات', 'Project management with tasks, docs and team chat') },
    path: '/product/projects/', label: pair('المشاريع', 'Projects'), teaser: pair('الأعضاء والمهام والمستندات والقناة في مكان واحد', 'Members, tasks, docs, and a channel'),
    title: pair('أين وصل المشروع؟', 'How’s the launch going?'),
    lead: pair('افتح المشروع وتعرف على الفور ما انتهى ومن عليه الخطوة التالية. الخطة والمهام والمستندات وقناة الفريق كلها في صفحة واحدة.', 'Open a project to see what’s done and who’s up next. The brief, tasks, documents and team channel are all within reach.'),
    image: productImage('team_summary', 'ملخص المشروع وآخر نشاط للفريق', 'Project summary and recent activity'),
    faq: [
      [pair('هل أقدر أن أجعل المشروع لأعضائه فقط؟', 'Can I limit a project to its members?'),
        pair('نعم. اجعله لأعضائه فقط، وأضف من يعمل عليه.', 'Yes. Set access to project members and add the people working on it.')],
      [pair('هل أقدر أن أربط قناة موجودة؟', 'Can I use an existing channel?'),
        pair('نعم. اخترها من ملخّص المشروع. تبقى رسائلها كما هي، وتبقى عضويتها مستقلة.', 'Yes. Pick a channel from Summary. Its messages stay in place and you manage its members separately.')],
      [pair('وإذا أنشأت قناة من المشروع؟', 'What if I create a channel from the project?'),
        pair('ينضم إليها أعضاء المشروع تلقائياً. ومن تضيفه إلى المشروع أو تزيله منه، يضيفه دير إلى القناة أو يزيله منها أيضاً.', 'The channel starts with the project members. As people join or leave the project, Deer updates the channel membership too.')],
    ],
  },
  data: {
    seo: { title: pair('مشاركة الملفات وإدارة صلاحيات الوصول', 'Team file sharing and access controls') },
    path: '/product/files/', label: pair('الملفات', 'Files'), teaser: pair('ملفات ومجلدات، ولكل منها من يراه', 'Files, folders, and access controls'),
    title: pair('من يستطيع فتح الملف؟', 'Who can open this file?'),
    lead: pair('افتح الملف قبل أن تشاركه. أبقِ المسودة لك، أو شاركها مع أعضاء المشروع، أو مع مساحة العمل كلها.', 'Preview a file before sharing it. Keep a draft private, share it with a project or make it available to the whole workspace.'),
    image: productImage('storage_explorer', 'مجلدات وملفات في المستكشف', 'Folders and files in Explorer'),
    faq: [
      [pair('هل أقدر أن أرفع مجلداً كاملاً؟', 'Can I upload a whole folder?'),
        pair('نعم. ارفعه من المستكشف، ويبقى ترتيب مجلداته كما هو.', 'Yes. Upload a folder in Explorer to keep its subfolders together.')],
      [pair('من يرى المرفقات في القناة؟', 'Who sees a channel attachment?'),
        pair('من يرى المحادثة يقدر أن يفتح المرفق.', 'The attachment follows access to the conversation. People who can see the conversation can open the file.')],
      [pair('كيف أسترجع ملفاً حذفته؟', 'Can I recover a deleted file?'),
        pair('نعم، من سلة المحذوفات، خلال 30 يوماً من حذفه.', 'Open Trash and restore the file within 30 days of deleting it.')],
    ],
  },
  meetings: {
    seo: { title: pair('جدولة الاجتماعات وروابط الحجز', 'Meeting scheduling, booking links and follow-ups') },
    path: '/product/meetings/', label: pair('الاجتماعات', 'Meetings'), teaser: pair('التقويم وروابط الحجز والمتابعة', 'Calendar, booking links and follow-ups'),
    title: pair('متى يناسبك؟', 'What time works for you?'),
    lead: pair('أرسل لضيفك رابط حجز يعرض أوقات فراغك بتوقيته هو. وبعد اللقاء، حوّل ما اتفقتما عليه إلى مهام للفريق.', 'Share a booking link that shows your free times in your guest’s time zone. After the call, turn decisions into tasks for your team.'),
    image: productImage('meetings_upcoming', 'مكالمة جارية ومواعيد الفريق', 'Live huddle and upcoming meetings'),
    faq: [
      [pair('هل يحتاج الضيف إلى حساب في دير؟', 'Does a guest need a Deer account?'),
        pair('لا. يفتح الرابط، ويختار الوقت، ويكتب اسمه وبريده، وانتهى.', 'No. Your guest opens the link, picks a time and enters a name and email address.')],
      [pair('كيف أتجنب حجز موعدين في الوقت نفسه؟', 'How do I avoid double bookings?'),
        pair('اربط تقويمك وحدّد ساعات الحجز، ودير يخفي تلقائياً كل وقت مشغول.', 'Connect your calendar and set booking hours. Deer excludes busy times from connected calendars.')],
      [pair('هل أقدر أن أستخدم Zoom؟', 'Can I use Zoom?'),
        pair('نعم. اربط حسابك واختر Zoom حين تجدول الاجتماع.', 'Yes. Connect Zoom and choose it when scheduling the meeting.')],
    ],
  },
  mail: {
    seo: { title: pair('بريد الفريق وتحويل الرسائل إلى مهام', 'Email and task management for teams') },
    path: '/product/mail/', label: pair('البريد', 'Mail'), teaser: pair('بريدك بجانب عملك، مرتّب كمحادثات', 'Your email as conversations, beside your work'),
    title: pair('أي رسالة تنتظر منك رداً؟', 'Which emails need a follow-up?'),
    lead: pair('اربط Gmail أو Outlook بدير. حوّل طلب العميل إلى مهمة لها موعد، وارجع إلى رسالته الأصلية حين ترد.', 'Connect Gmail or Outlook. Give a customer request a deadline in Tasks and reopen the original email when you’re ready to reply.'),
    image: productImage('mail_read', 'رسالة مفتوحة في بريد دير', 'An open message in Deer Mail'),
    faq: [
      [pair('كيف أجد الرسائل المهمة؟', 'How do I find important mail?'),
        pair('ابدأ بتبويب «المهم»، ثم «أخرى». وتقدر أن تنقل أي مرسل بين التبويبين.', 'Start with Focus, then check Other. You can move a sender between tabs.')],
      [pair('أرسلت بالخطأ، هل أقدر أن أتراجع؟', 'Can I undo a send?'),
        pair('نعم. اضغط «تراجع» خلال خمس ثوانٍ وترجع الرسالة مسودة.', 'Yes. Choose Undo within five seconds to return to your draft.')],
      [pair('إذا جدولت رسالة، هل يجب أن يبقى دير مفتوحاً؟', 'Do I have to keep Deer open for a scheduled email?'),
        pair('لا. اختر وقت الإرسال وأغلق التطبيق، ودير يرسلها في موعدها.', 'No. Pick a delivery time and close the app. Deer sends the message at the time you chose.')],
    ],
  },
  crm: {
    seo: { title: pair('العملاء في دير: الأشخاص والشركات والصفقات', 'Deer CRM: people, companies and deals') },
    image: productImage('crm_board', 'الصفقات في مراحل البيع', 'Deals grouped by stage'),
    path: '/product/crm/', label: pair('العملاء', 'CRM'), teaser: pair('الأشخاص والشركات والصفقات', 'People, companies and deals'),
    title: pair('ما الخطوة التالية لكل صفقة؟', 'What’s next for each deal?'),
    lead: pair('لكل صفقة قيمتها، وفرصة إغلاقها، وآخر ما قيل مع العميل. أسند المتابعة لزميل، وتظهر مباشرة في قائمة مهامه.', 'Check the value, odds of closing and latest notes on each deal. Assign the next call to a teammate and it appears in their task list.'),
    faq: [
      [pair('ماذا يحفظ قسم العملاء؟', 'What does CRM hold?'), pair('الأشخاص والشركات والصفقات. ولكل منها أعمدة تضيفها كما تريد، وللصفقات مراحلها، وتقدر أن تحفظ طرق العرض.', 'People, companies and deals, each with columns you can add, deal stages and saved views.')],
      [pair('هل أقدر أن أنقل عملائي من أداة أخرى؟', 'Can I import my customers from another tool?'), pair('نعم. استورد ملف CSV أو Excel، وراجع الأعمدة، وقرّر ماذا يحدث للسجلات المكررة.', 'Yes. Import a CSV or Excel file, review the columns and choose what happens to duplicates.')],
      [pair('هل يضيف دير جهات الاتصال من بريدي؟', 'Does Deer add contacts from my email?'), pair('فقط إذا فعّل المالك هذه الميزة، وهي متوقفة في البداية.', 'It suggests them only if the owner turns this on. It is off by default.')],
      [pair('هل يعمل الذكاء الاصطناعي على سجلات العملاء؟', 'Can AI work on CRM records?'), pair('نعم، ضمن صلاحياتك. وكل ما ينشئه أو يغيّره يظهر بعلامته في نشاط السجل.', 'Yes, within your permissions. What it creates or changes carries its mark in the record’s activity.')],
    ],
  },
  people: {
    seo: { title: pair('الموارد البشرية في دير: الموظفون والإجازات والرواتب والتوظيف', 'Deer People: employees, time off, payroll and hiring') },
    image: productImage('people_overview', 'طلبات الموظفين والأقسام والتوظيف', 'People requests, departments and hiring'),
    path: '/product/people/', label: pair('الموارد البشرية', 'People'), teaser: pair('الإجازات والرواتب والتوظيف', 'Time off, payroll and hiring'),
    title: pair('من في إجازة هذا الأسبوع؟', 'Who’s away this week?'),
    lead: pair('قبل أن توافق على إجازة، ترى رصيد الموظف ومن سيغيب معه من القسم. والتوظيف والرواتب في القسم نفسه.', 'Check leave balances and overlapping dates before approving time off. Manage hiring, employee records and payslips in the same workspace.'),
    faq: [
      [pair('من يفتح قسم الموارد البشرية؟', 'Who can open People?'), pair('المالك يحدد ذلك من الأدوار والصلاحيات. وكل عضو يرى سجله وطلبات إجازته.', 'The owner decides in Roles and permissions. Every member sees their own record and leave requests.')],
      [pair('كيف تعمل الإجازات؟', 'How does time off work?'), pair('يطلب الموظف إجازته، فتصل إلى صاحب القرار ومعها رصيده ومن سيغيب من القسم في الوقت نفسه.', 'An employee requests leave, and it reaches the person who decides with their balance and who else in the department is away.')],
      [pair('هل يحسب دير الرواتب؟', 'Does Deer run payroll?'), pair('أنشئ دورة رواتب من الرواتب الثابتة، وعدّل القسائم، وأرسلها للمراجعة، ثم اعتمدها وسجّلها مدفوعة. لكن دير لا يحوّل الأموال بنفسه.', 'Create a run from standing pay, adjust payslips, send it for review, then approve it and mark it paid. Deer does not move money itself.')],
    ],
  },
  engineering: {
    seo: { title: pair('الهندسة في دير: طلبات الدمج والمشكلات وعمليات النشر', 'Deer Engineering: pull requests, issues and deployments') },
    image: productImage('eng_overview', 'عمليات النشر وطلبات الدمج', 'Deployments and pull requests'),
    path: '/product/engineering/', label: pair('الهندسة', 'Engineering'), teaser: pair('طلبات الدمج والمشكلات وعمليات النشر', 'Pull requests, issues and deployments'),
    title: pair('هل الإصلاح جاهز للنشر؟', 'Is the fix ready to ship?'),
    lead: pair('اربط GitHub أو GitLab، وتابع البلاغ من المهمة حتى طلب الدمج. وقبل النشر، راجع التغييرات ونتائج الفحوص.', 'Connect GitHub or GitLab. Follow a bug from the task to its pull request, review the changes and check the build before you deploy.'),
    faq: [
      [pair('ما المنصات المدعومة؟', 'Which providers are supported?'), pair('GitHub وGitLab. اختر حسابك أو منظمتك، ثم المستودعات التي يقرأها دير.', 'GitHub and GitLab. Choose your account or an organization, then the repositories Deer reads.')],
      [pair('هل أقدر أن أدمج وأنشر من دير؟', 'Can I merge and deploy from Deer?'), pair('نعم، بصلاحياتك على المنصة. وقواعد المراجعة والفحوص وحماية الفروع تبقى عند GitHub أو GitLab كما هي.', 'Yes, with your access on the provider. GitHub or GitLab still enforces its own reviews, checks and branch protection.')],
      [pair('كيف تظهر المشكلات في المهام؟', 'How do issues show up in Tasks?'), pair('تظهر مشكلات المستودع في قائمة المهام. أغلقها أو أعد فتحها أو حوّلها إلى مهمة، وحين تنتهي المهمة تُغلق المشكلة معها.', 'Repository issues appear in the task list. Close, reopen or plan them as tasks, and an issue closes when its linked task is done.')],
    ],
  },
  documents: {
    seo: { title: pair('المستندات في دير: صفحات ومجلدات ومشاركة', 'Deer Docs: pages, folders and sharing') },
    image: productImage('docs_recent', 'مستندات الفريق الأخيرة', 'Recent team documents'),
    path: '/product/docs/', label: pair('المستندات', 'Docs'), teaser: pair('صفحات ومجلدات ومشاركة', 'Pages, folders and sharing'),
    title: pair('أي صيغة اتفقنا عليها؟', 'Which version did we agree on?'),
    lead: pair('اكتب المواصفات مع فريقك، وناقش كل تعديل بجانب فقرته، وارجع إلى أي نسخة سابقة متى احتجت.', 'Write a spec together, discuss edits beside the passage they affect and go back to an earlier version whenever you need it.'),
    faq: [
      [pair('هل أقدر أن أنقل مستنداتي من Notion أو Google Docs؟', 'Can I bring my docs from Notion or Google Docs?'), pair('نعم. استورد ملفات Markdown أو HTML أو DOCX أو النصوص، حتى 10 ميغابايت للملف.', 'Yes. Import Markdown, HTML, DOCX or text files up to 10 MB.')],
      [pair('من يرى المستند؟', 'Who can see a doc?'), pair('حسب مكانه ومع من شاركته: مستنداتك لك وحدك حتى تشاركها، ومستندات المشروع لأعضائه.', 'Its place and its sharing: your docs are yours until you share them, and project docs are for the project’s members.')],
      [pair('هل يحتفظ دير بالنسخ السابقة؟', 'Does Deer keep earlier versions?'), pair('نعم، حتى 500 نسخة لكل مستند، وتقدر أن تستعيد أيًّا منها.', 'Yes, up to 500 versions of each doc, and you can restore any of them.')],
    ],
  },
  mobile: {
    path: '/product/mobile/', label: pair('تطبيق الجوال', 'Mobile app'),
    teaser: pair('مهامك وبريدك وعملاؤك على جوّالك', 'Tasks, email and CRM on your phone'),
    seo: { title: pair('تطبيق دير للجوال، المهام والبريد وإدارة العملاء', 'Deer mobile app – Tasks, email and CRM') },
    title: pair('مساحة عملك في جيبك.', 'Your workspace, in your pocket.'),
    lead: pair('ملخص يومك، ومهامك، وردودك على الفريق والعملاء، كلها في جوالك.', 'Catch up on your day, check what’s due and reply to your team and clients from your phone.'),
  },
  architecture: {
    seo: { title: pair('كيف تجمع بنية دير الهجينة بين البشر ووكلاء الذكاء الاصطناعي؟', 'Hybrid software architecture for people and AI agents') },
    path: '/product/architecture/', label: pair('بنية دير الهجينة', 'Hybrid architecture'), teaser: pair('إجراءات وصلاحيات مشتركة للفريق ووكلاء الذكاء الاصطناعي', 'Shared actions and permissions'),
    title: pair('الفريق والوكيل يعملان بالإجراءات نفسها.', 'People and agents work through the same actions.'),
    lead: pair('الفريق والوكلاء يعملون على السجلات نفسها، وكل إجراء يمر بالصلاحيات والموافقات نفسها، حسب من ينفّذه وماذا يطلب.', 'People and agents work on the same records. Each action follows the applicable permissions and approvals for the requester and the operation.'),
    image: productImage('arch_approval', 'رسالة تنتظر الموافقة قبل إرسالها', 'Email waiting for approval'),
    related: ['ai_moeen', 'mcp', 'knowledge_base'],
  },
  ai_moeen: {
    seo: { title: pair('مساعد دير الذكي لتلخيص المحادثات وإنشاء المهام', 'Deer AI for chat summaries and task creation') },
    path: '/ai/assistant/', label: pair('المساعد الذكي', 'AI'), teaser: pair('وكيل يلخّص النقاش وينشئ المهام', 'Summarize discussions and create tasks'),
    title: pair('النقاش يصير مهاماً، مع الذكاء الاصطناعي', 'Turn team conversations into tasks with Deer AI'),
    lead: pair('اطلب من الذكاء الاصطناعي أن يلخّص النقاش وينشئ المهام الناقصة. يعمل بصلاحياتك أنت، ويستأذنك قبل أن يرسل أي شيء خارج دير.', 'Ask AI to catch up on a discussion and create the missing tasks. It works with your permissions and asks before sending anything outside Deer.'),
    image: productImage('plan', 'طلب إنشاء مهمة والنتيجة', 'A task request and the task AI created'),
    related: ['mac_agent', 'mcp', 'skills'],
  },
  mac_agent: {
    seo: {
      title: pair('Claude Code أو Codex على جهاز Mac في دير', 'Claude Code or Codex on your Mac, in Deer'),
      description: pair('استخدم حسابك في Claude Code أو Codex على جهاز Mac للرد في محادثتك الخاصة داخل دير دون استهلاك رصيد الذكاء الاصطناعي في دير.', 'Use Claude Code or Codex on your Mac to answer private chats in Deer with your own account, without using Deer AI credits.'),
    },
    image: productImage('mac_agents', 'وكلاء البرمجة على جهاز Mac', 'Coding agents on Mac', true),
    path: '/ai/mac/', label: pair('على جهاز Mac', 'On your Mac'), teaser: pair('Claude Code أو Codex يجيبان في دير', 'Claude Code or Codex answering in Deer'),
    title: pair('شغّل Claude Code أو Codex داخل دير.', 'Let Claude Code or Codex work in Deer.'),
    lead: pair('في تطبيق دير على Mac، اختر Claude Code أو Codex المثبت عندك ليرد في محادثتك الخاصة مع الذكاء الاصطناعي. يعمل على جهازك وبحسابك، ولا يستهلك شيئاً من رصيد الذكاء الاصطناعي في دير.', 'In the Deer app for Mac, choose the Claude Code or Codex installed on your computer to answer your private AI conversation. It runs on your Mac with your own account and uses no Deer AI credits.'),
    related: ['ai_moeen', 'mcp'],
    faq: [
      [pair('هل أحتاج إلى تطبيق سطح المكتب؟', 'Do I need the desktop app?'), pair('نعم. يجب أن يكون تطبيق دير على Mac مفتوحاً، وClaude Code أو Codex مثبتاً ومسجّلاً الدخول على الجهاز نفسه.', 'Yes. The Deer app for Mac must be open, with Claude Code or Codex installed and signed in on the same computer.')],
      [pair('ماذا يقدر الوكيل أن يفعل في دير؟', 'What can the agent do in Deer?'), pair('يستخدم إجراءات دير نفسها بصلاحياتك، وكل ما يفعله يُسجَّل في سجل التدقيق باسم الذكاء الاصطناعي عبر MCP.', 'It reaches the same Deer actions with your permissions, and everything it does is recorded in the audit log as AI through MCP.')],
      [pair('من يقرر من يستخدمه؟', 'Who decides who can use it?'), pair('المالك، من قاعدة في الأدوار والصلاحيات. وهو متاح للأعضاء في البداية.', 'The owner, with a rule in Roles and permissions. Members can use it by default.')],
    ],
  },
  mcp: {
    seo: {
      title: pair('ربط Claude Code وCodex بخادم MCP في دير', 'Connect Claude Code and Codex to the Deer MCP server'),
      description: pair('اربط عميل MCP بمساحة عملك في دير. حدّد صلاحيات الوصول إلى المهام والمستندات وراجع إجراءات الوكيل في سجل التدقيق.', 'Connect an MCP client to Deer, choose access to tasks and docs, and review agent actions in the workspace audit log.'),
    },
    image: productImage('arch_mcp', 'إعداد عميل MCP', 'MCP client configuration'),
    path: '/ai/mcp/', label: pair('MCP', 'MCP'), teaser: pair('اربط Claude Code أو Codex أو أي عميل MCP', 'Connect Claude Code, Codex or any MCP client'),
    title: pair('اعمل في دير من وكيلك أنت.', 'Work in Deer from your own agent.'),
    lead: pair('اربط Claude Code أو Codex أو أي عميل MCP بمساحة عملك. يستخدم إجراءات دير نفسها باسمك، وينتظر موافقتك حيث تلزم، وكل عمله يظهر في سجل التدقيق.', 'Connect Claude Code, Codex or any MCP client to your workspace. It reaches the same Deer actions as you, waits for your approval where one is needed, and its work appears in the audit log.'),
    related: ['architecture', 'integrations'],
  },
  knowledge_base: {
    seo: { title: pair('قاعدة معرفة الشركة والبحث بالذكاء الاصطناعي', 'AI knowledge base for company documents') },
    path: '/ai/knowledge-base/', label: pair('قاعدة المعرفة', 'Knowledge base'), teaser: pair('سياق العمل من مستنداتك', 'Work context from your documents'),
    title: pair('اسأل، وتأكد من المصدر بنفسك', 'Ask a question. Check the source.'),
    lead: pair('اسأل الذكاء الاصطناعي عن أي شيء في ملفات فريقك، وافتح الصفحة أو الصف أو الشريحة التي جاءت منها الإجابة.', 'Ask AI about your team’s files, then check the page, row or slide behind the answer.'),
    image: productImage('library', 'مكتبة المستندات في دير', 'Document library in Deer'),
    related: ['data', 'ai_moeen'],
  },
  skills: {
    seo: { title: pair('مهارات الذكاء الاصطناعي لحفظ تعليمات الفريق', 'Reusable AI skills and instructions for teams') },
    image: productImage('skills', 'مهارات محفوظة في دير', 'Saved skills in Deer'),
    path: '/ai/skills/', label: pair('المهارات', 'Skills'), teaser: pair('تعليمات تستخدمها في أكثر من طلب', 'Instructions you can reuse'),
    title: pair('اكتب الطريقة مرة واحدة، واستخدمها كل مرة.', 'Write the steps once.'),
    lead: pair('احفظ خطوات العمل المتكرر في مهارة. الذكاء الاصطناعي يختار المهارة المناسبة لطلبك، وتقدر أن تختارها أنت.', 'Save the steps for recurring work as a skill. AI picks the right skill for your request, and you can still choose one yourself.'),
    related: ['ai_moeen', 'knowledge_base'],
  },
  integrations: {
    seo: {
      title: pair('تكاملات البريد والتقويم وZoom وGitHub وGitLab', 'Email, calendar, Zoom, GitHub and GitLab integrations'),
      description: pair('اربط بريدك وتقويمك بدير، وجدول اجتماعات Zoom، وتابع طلبات الدمج من GitHub وGitLab مع فريقك.', 'Connect your email and calendar to Deer, schedule Zoom meetings and follow GitHub pull requests and GitLab merge requests with your team.'),
    },
    path: '/ai/integrations/', label: pair('التكاملات', 'Integrations'), teaser: pair('البريد والتقويم وZoom وGitHub وGitLab', 'Mail, calendars, Zoom, GitHub and GitLab'),
    title: pair('أدواتك كما هي، مربوطة بدير.', 'Keep your tools connected to Deer.'),
    lead: pair('اربط بريدك وتقويمك وأدواتك بدير، وتابعها من مكان واحد.', 'Connect your mail, calendar and tools.'),
    image: productImage('integrations', 'تطبيقات متصلة بدير', 'Apps connected to Deer', true),
    related: ['mail', 'engineering', 'mcp'],
  },
  own: {
    path: '/own-deer/', label: pair('امتلك دير', 'Own Deer'), contentUpdated: '2027-01-01',
    badge: pair('للشركات الناشئة والمؤسسات', 'For startups & organizations'),
    seo: { title: pair('امتلك دير: استضافة ذاتية بدفعة واحدة', 'Own Deer: self-hosted with a one-time payment') },
    title: customOfferTitle,
    lead: pair('ادفع مرة واحدة، وشغّل دير على خادمك بشعار شركتك وبالميزات التي يحتاجها فريقك.', 'Pay once and run Deer on your own server, with your logo and the features your team needs.'),
    faq: [
      [pair('كم السعر؟', 'How much does it cost?'),
        pair('نرسل لك عرض سعر يناسب طلبك. أخبرنا بعدد أعضاء الفريق، وأين تريد تشغيل دير، والميزات التي تريد إضافتها.', 'We quote each request. Tell us your team size, where you want to run Deer and any features you want added.')],
      [pair('هل أدفع شيئاً بعد ذلك؟', 'Are there any costs after that?'),
        pair('لا تدفع اشتراكاً لدير. تبقى تكلفة الاستضافة، وما تستهلكه من الخدمات الخارجية التي تربطها، مثل الذكاء الاصطناعي والمكالمات.', 'There is no Deer subscription. You still pay for hosting and for any outside services you connect, such as AI and calls.')],
      [pair('هل تخرج بياناتنا من خادمنا؟', 'Does our data leave our server?'),
        pair('تبقى سجلات مساحة العمل في قاعدة بياناتك. وإذا ربطت خدمة خارجية، يصلها ما تحتاجه لتؤدي عملها. فطلب الذكاء الاصطناعي مثلاً يذهب إلى المزوّد الذي اخترته.', 'Workspace records stay in your database. If you connect an outside service, it receives what it needs to do its job. An AI request, for example, goes to the provider you chose.')],
      [pair('هل تعمل تطبيقات الجوال وسطح المكتب مع نسختنا؟', 'Do the phone and desktop apps work with our version?'),
        pair('تفتح نسختك من المتصفح على الكمبيوتر والجوال. أما التطبيقات المنشورة فتتصل بسحابة دير، فاذكر في طلبك إن كنت تحتاج تطبيقات لنسختك.', 'Your version opens in a browser on a computer or phone. The published apps connect to Deer’s cloud, so tell us in your request if you need apps for your version.')],
      [pair('هل أقدر أن أجرّب دير أولاً؟', 'Can I try Deer first?'),
        pair('نعم. افتح مساحة عمل على سحابة دير بالخطة المجانية مع زميلين، وتعرّف على الأقسام قبل أن تطلب نسختك.', 'Yes. Open a workspace on Deer’s cloud with two teammates on the Free plan and get to know the modules before you request your own.')],
    ],
  },
  about: {
    path: '/company/about/', label: pair('من نحن', 'About us'),
    title: pair('لماذا بنينا دير؟', 'Why we built Deer'),
    lead: pair('رسالة دير في بناء برمجيات عمل متقنة تبدأ بالعربية، ورؤيتنا لنظام يعمل فيه الناس ووكلاء الذكاء الإصطناعي معاً.', 'Deer’s mission to build well-made software starting with Arabic, and our vision for people and AI agents working together.'),
    related: ['architecture', 'roadmap', 'blog'],
  },
  affiliate: {
    path: '/company/affiliate/', label: pair('التسويق بالعمولة', 'Affiliate marketing'),
    title: pair('اكسب 100 دولار عن كل فريق جديد', 'Get $100 for every team you refer'),
    lead: pair('تعرف فريقاً قد يستفيد من دير؟ راسلنا لنساعدك في تعريفه بدير ونوضّح لك كيف تستلم مكافأتك.', 'Know a team that could use Deer? Email us and we’ll walk you through the introduction and how to get paid.'),
  },
  support: {
    seo: { title: pair('دعم دير: مساعدة في مساحة عملك', 'Deer support: help with your workspace') },
    path: '/company/support/', label: pair('الدعم', 'Support'),
    title: pair('كيف نساعدك؟', 'How can we help?'),
    lead: pair('ابحث في أسئلة الحساب والفوترة أو تواصل مع فريق دير.', 'Find answers about accounts and billing or contact the Deer support team.'),
    related: ['changelog', 'roadmap', 'pricing'],
  },
  join: {
    path: '/company/join-us/', label: pair('انضم إلينا', 'Join us'),
    title: pair('العمل مع فريق دير', 'Work with the Deer team'),
    lead: pair('نبني أدوات عمل تبدأ بالعربية وتتيح للفِرق تفويض العمل لوكلائها مع بقاء القرار بيدها.', 'We build Arabic-first tools that let teams delegate work to agents while keeping decisions in their hands.'),
    related: ['about', 'roadmap'],
  },
  blog: {
    seo: { title: pair('مدوّنة دير: تنظيم عمل الفرق وتفويضه', 'Deer blog: organizing and delegating team work') },
    path: '/blog/', label: pair('المدوّنة', 'Blog'),
    title: pair('مدوّنة دير', 'Blog'),
    lead: pair('أفكار عن تنظيم عمل الفرق وتفويضه، من واقع ما نبنيه في دير.', 'Notes on organizing and delegating team work, drawn from what we’re building in Deer.'),
    soon: true,
  },
  // The docs live on their own address and open in a new tab.
  docs: { path: '/docs/', url: pair('https://docs.deerapp.co/', 'https://docs.deerapp.co/en/'), label: pair('الدليل', 'Docs') },
};

// The blog opens soon. These drafts are kept here, unpublished, until the first posts are ready:
// add a post's id to blogPosts and its entry back to infoPages to publish it.
export const draftPosts = {
  conversations_post: {
    path: '/blog/from-conversation-to-task/', label: pair('من النقاش إلى مهمة واضحة للفريق', 'From a team discussion to a clear task'),
    topic: pair('تنظيم العمل', 'Ways of working'),
    lead: pair('حين يتفق الفريق على خطوة تالية، سجّلها حيث يمكن لأصحابها متابعتها.', 'When the team agrees on a next step, record it where its owners can follow through.'),
    image: image('mod_chat', 1200, 750, 'نقاش في قناة المنتج في دير', 'A discussion in the Deer product channel'),
    related: ['chat', 'tasks'],
  },
  approvals_post: {
    path: '/blog/when-agents-need-approval/', label: pair('متى يحتاج الوكيل إلى موافقتك؟', 'When does an agent need approval?'),
    topic: pair('الوكلاء والموافقات', 'Agents and approvals'),
    lead: pair('تفويض إجراء يوفّر وقتاً للفريق. وتساعد الموافقة على إبقاء القرارات الحساسة بيد أصحابها.', 'Delegation saves time. Approvals keep sensitive decisions with the people responsible for them.'),
    image: image('audit', 1520, 960, 'سجل التدقيق في مساحة عمل تجريبية', 'Audit log in a demo workspace'),
    related: ['architecture', 'ai_moeen'],
  },
  meetings_post: {
    path: '/blog/follow-up-after-a-meeting/', label: pair('كيف تتابع قرارات الاجتماعات؟', 'How to follow up after a meeting'),
    topic: pair('الاجتماعات', 'Meetings'),
    lead: pair('اتفق مع الفريق على المطلوب قبل المغادرة، ثم تابع كل قرار مع من يتولّاه.', 'Agree on what needs doing before you leave, then follow each decision with its owner.'),
    image: image('mod_meetings', 1200, 750, 'اجتماع تجريبي مع مهام متابعة', 'A demo meeting with follow-up tasks'),
    related: ['meetings', 'tasks'],
  },
};
export const blogPosts = [];
const primaryPages = {
  changelog: { path: '/changelog/', label: pair('سجل التحديثات', 'Changelog'), navLabel: pair('التحديثات', 'Changelog') },
  roadmap: {
    path: '/roadmap/', label: pair('خريطة الطريق', 'Roadmap'), navLabel: pair('البوصلة', 'Roadmap'),
    seo: { title: pair('خريطة طريق دير: ما نبنيه الآن وما سيأتي', 'Deer roadmap: what we are building and what comes next'), description: pair('تابع ما نعمل عليه في دير: الميزات قيد التطوير، وما خططنا له، وما سيأتي لاحقاً، وما أطلقناه.', 'Follow what we are building in Deer: features in progress, what is planned next, what comes later and what has shipped.') },
  },
  pricing: {
    contentUpdated: '2026-12-18',
    path: '/pricing/', label: pair('الأسعار', 'Pricing'), title: pair('أسعار واضحة', 'Simple pricing'),
    seo: { title: pair('أسعار دير: الخطة المجانية وبلس وبرو', 'Deer pricing: Free, Plus and Pro plans'), description: pair('قارن أسعار خطط دير المجانية وبلس وبرو وما تشمله كل خطة. ويمكنك طلب عرض سعر لنسخة مخصّصة تحمل هوية شركتك.', 'Compare Deer’s Free, Plus and Pro plans, or request a quote for your own branded version of Deer.') },
  },
  privacy: {
    path: '/privacy/', label: pair('سياسة الخصوصية', 'Privacy policy'), title: pair('سياسة الخصوصية', 'Privacy policy'),
    lead: pair('كيف يجمع دير بياناتك ويستخدمها ويحميها، ومزوّدو الخدمات الذين نعتمد عليهم، وحقوقك وخياراتك.', 'How Deer collects, uses and protects your data, the service providers we rely on, and your rights and choices.'),
    seo: { title: pair('سياسة الخصوصية في دير', 'Deer privacy policy') },
  },
  terms: {
    path: '/terms/', label: pair('الشروط والأحكام', 'Terms and conditions'), title: pair('الشروط والأحكام', 'Terms and conditions'),
    lead: pair('الشروط التي تنظّم استخدام دير: الحساب ومساحات العمل والمحتوى والذكاء الاصطناعي والاستخدام المقبول والخطط والقانون الحاكم.', 'The terms for using Deer: your account, workspaces, content, AI, acceptable use, plans and governing law.'),
    seo: { title: pair('الشروط والأحكام لاستخدام دير', 'Deer terms and conditions') },
  },
  refund: {
    path: '/refund/', label: pair('سياسة الاسترداد', 'Refund policy'), title: pair('سياسة الاسترداد', 'Refund policy'),
    lead: pair('متى تستطيع استرداد رسوم التفعيل أو اشتراكك في دير، وكيف تطلب ذلك.', 'When you can request a refund for Deer activation or a paid plan.'),
    seo: { title: pair('سياسة الاسترداد في دير', 'Deer refund policy') },
  },
  status: {
    path: '/status/', label: pair('حالة النظام', 'System status'), title: pair('حالة النظام', 'System status'),
    lead: pair('تابع حالة تطبيقات دير ووحداته وخدماته، وراجع سجل التشغيل لكل منها.', 'Check Deer’s apps, workspace modules and services, and see the uptime history of each.'),
  },
};

export const sitePages = { ...primaryPages, ...infoPages, ...comparisonPages, ...teamPages };

// Modules that are not in the App yet. CRM shipped in 0.47.0-beta.1, and Docs, Engineering and
// People in 0.54.0-beta.1.
export const plannedModules = [
  pair('الجداول', 'Spreadsheets'),
  pair('العروض', 'Presentations'),
  pair('الأتمتة', 'Automations'),
];

export const upcomingModules = plannedModules;

export const navigation = [
  { id: 'product', label: pair('المنتج', 'Product'),
    sections: [
      { label: pair('مساحة العمل', 'Workspace'),
        tiles: [
          ['tasks', 'tasks'], ['chat', 'chat'], ['teams', 'workspace'], ['documents', 'docs'], ['data', 'notes'],
          ['meetings', 'meetings'], ['mail', 'mail'], ['crm', 'records'], ['people', 'people'], ['engineering', 'connections'],
        ] },
      { label: pair('الذكاء الاصطناعي', 'AI'),
        tiles: [['ai_moeen', 'ask'], ['mac_agent', 'download'], ['mcp', 'workflow'], ['knowledge_base', 'search'], ['skills', 'skills']] },
    ],
    featured: 'architecture', bottom: [['integrations', 'workflow'], ['mobile', 'download']] },
  { id: 'use_cases', label: pair('حالات الاستخدام', 'Use cases'),
    tiles: Object.entries(teamPages).map(([id, entry]) => [id, entry.drawing]) },
  { id: 'resources', label: pair('الموارد', 'Resources'),
    tiles: [['docs', 'notes'], ['changelog', 'audit'], ['blog', 'mail']] },
  'roadmap', 'pricing', 'own',
  { id: 'company', label: pair('الشركة', 'Company'),
    tiles: [['about', 'teams'], ['affiliate', 'workflow'], ['support', 'chat'], ['join', 'people']] },
];
