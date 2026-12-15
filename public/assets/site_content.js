import { comparisonPages } from './comparison_content.js';

const pair = (ar, en) => ({ ar, en });
const image = (shot, width, height, ar, en) => ({ shot, width, height, alt: pair(ar, en) });

const productImage = (name, ar, en, block = false) => ({
  path: block ? `app_shots/blocks/${name}` : `app_shots/products/${name}`,
  extension: block ? 'png' : 'webp',
  alt: pair(ar, en),
});

export const infoPages = {
  tasks: {
    path: '/product/tasks/', label: pair('المهام', 'Tasks'), teaser: pair('حالة ومسؤول وموعد لكل مهمة', 'Status, owner, and due date'),
    title: pair('لكل مهمة مسؤول يعرفه الفريق.', 'Every task has an owner the team can see.'),
    lead: pair('خطّط على اللوحة، وسجّل وقتك، وتابع مشكلات GitHub وGitLab في القائمة نفسها مع مهام الفريق.', 'Plan on the board, track your time, and follow GitHub and GitLab issues in the same list as your team’s tasks.'),
    image: productImage('tasks_list', 'قائمة المهام وتفاصيل خطة الإطلاق', 'Task list and launch plan details'),
    related: ['engineering', 'teams'],
  },
  chat: {
    path: '/product/chat/', label: pair('المحادثات', 'Chat'), teaser: pair('قنوات ورسائل مباشرة ومكالمات', 'Channels, direct messages and calls'),
    title: pair('ناقش العمل حيث يعمل الفريق.', 'Talk where the work happens.'),
    lead: pair('اجمع الفريق في قناة، وتابع التفاصيل في الرسائل المباشرة، وابدأ مكالمة صوت أو صورة من المحادثة نفسها.', 'Give the team a channel, use direct messages for one-to-one talk, and start a voice or video call from the same conversation.'),
    image: productImage('chat_channel', 'محادثة قناة المنتج ومكالمة جارية', 'Product channel with a live huddle'),
    related: ['tasks', 'ai_moeen'],
  },
  teams: {
    path: '/product/projects/', label: pair('المشاريع', 'Projects'), teaser: pair('أعضاء المشروع ومهامه ومستنداته وقناته', 'Members, tasks, docs, and a channel'),
    title: pair('مكان واحد لكل مشروع.', 'Give each project a place to work.'),
    lead: pair('اجمع أعضاء المشروع وملخصه ومهامه ومستنداته وملفاته وقناته، ليعرف الجميع أين يجدون ما يحتاجون إليه.', 'Keep a project’s members, brief, tasks, docs, files, and channel together so everyone knows where to look.'),
    image: productImage('team_summary', 'ملخص المشروع وآخر نشاط للفريق', 'Project summary and recent activity'),
    related: ['tasks', 'documents'],
  },
  data: {
    path: '/product/files/', label: pair('الملفات', 'Files'), teaser: pair('ملفات ومجلدات بصلاحيات واضحة', 'Files, folders, and access controls'),
    title: pair('احتفظ بملفات العمل بجانب الفريق.', 'Keep work files with the team.'),
    lead: pair('ارفع ملفًا أو مجلدًا كاملًا، واعرضه من مساحة العمل، وحدّد من يستطيع فتحه.', 'Upload a file or a whole folder, preview it in the workspace, and control who can open it.'),
    image: productImage('storage_explorer', 'مجلدات وملفات في المستكشف', 'Folders and files in Explorer'),
    related: ['teams', 'knowledge_base'],
  },
  meetings: {
    path: '/product/meetings/', label: pair('الاجتماعات', 'Meetings'), teaser: pair('التقويم وروابط الحجز والمتابعة', 'Calendar, booking links and follow-ups'),
    title: pair('لكل اجتماع ما يتبعه من خطوات.', 'Every meeting leads to a next step.'),
    lead: pair('حدّد الموعد والمشاركين، أو شارك رابط حجز يختار منه الآخرون وقتًا يناسبهم، ثم سجّل ما اتفقتم عليه في مهام واضحة المسؤولية.', 'Set a time and guests, or share a booking link where others pick a time that suits them, then record decisions as tasks with clear owners.'),
    image: productImage('meetings_upcoming', 'مكالمة جارية ومواعيد الفريق', 'Live huddle and upcoming meetings'),
    related: ['tasks', 'integrations'],
  },
  mail: {
    path: '/product/mail/', label: pair('البريد', 'Mail'), teaser: pair('بريدك على شكل محادثات بجانب عملك', 'Your email as conversations, beside your work'),
    title: pair('تابع بريدك من دير.', 'Follow up on email in Deer.'),
    lead: pair('اربط Gmail أو Outlook، واقرأ رسائلك محادثاتٍ مرتبة بين «المهم» و«أخرى»، وجدول الإرسال أو تراجع عنه.', 'Connect Gmail or Outlook, read your mail as conversations sorted into Focus and Other, and schedule or undo a send.'),
    image: productImage('mail_read', 'رسالة مفتوحة في بريد دير', 'An open message in Deer Mail'),
    related: ['tasks', 'integrations'],
  },
  crm: {
    seo: { title: pair('العملاء في دير: الأشخاص والشركات والصفقات', 'Deer CRM: people, companies and deals') },
    image: productImage('crm_board', 'الصفقات في مراحل البيع', 'Deals grouped by stage'),
    path: '/product/crm/', label: pair('العملاء', 'CRM'), teaser: pair('الأشخاص والشركات والصفقات', 'People, companies and deals'),
    title: pair('عملاؤك بجانب عمل فريقك.', 'Your customers, beside the work.'),
    lead: pair('تابع الأشخاص والشركات والصفقات في لوحة أو جدول. مهام المتابعة مهام عادية في دير، وتبقى كل صفقة مع ملاحظاتها ونشاطها.', 'Track people, companies and deals on a board or a table. Follow-ups are ordinary Deer tasks, and every deal keeps its notes and activity.'),
    related: ['mail', 'tasks'],
    faq: [
      [pair('ما الذي يحفظه قسم العملاء؟', 'What does CRM hold?'), pair('الأشخاص والشركات والصفقات، ولكل منها أعمدة يمكنك إضافتها، ومراحل للصفقات، وطرق عرض محفوظة.', 'People, companies and deals, each with columns you can add, deal stages and saved views.')],
      [pair('هل أستطيع استيراد عملائي من أداة أخرى؟', 'Can I import my customers from another tool?'), pair('نعم. استورد ملف CSV أو Excel، وراجع الأعمدة، واختر ما يحدث للسجلات المكررة.', 'Yes. Import a CSV or Excel file, review the columns and choose what happens to duplicates.')],
      [pair('هل يضيف دير جهات الاتصال من بريدي؟', 'Does Deer add contacts from my email?'), pair('يقترحها فقط إن فعّل المالك هذه الميزة، فهي متوقفة افتراضيًا.', 'It suggests them only if the owner turns this on. It is off by default.')],
      [pair('هل يعمل AI على سجلات العملاء؟', 'Can AI work on CRM records?'), pair('نعم، ضمن صلاحياتك. ويظهر ما ينشئه أو يغيّره بعلامته في نشاط السجل.', 'Yes, within your permissions. What it creates or changes carries its mark in the record’s activity.')],
    ],
  },
  people: {
    seo: { title: pair('الموارد البشرية في دير: الموظفون والإجازات والرواتب والتوظيف', 'Deer People: employees, time off, payroll and hiring') },
    image: productImage('people_overview', 'طلبات الموظفين والأقسام والتوظيف', 'People requests, departments and hiring'),
    path: '/product/people/', label: pair('الموارد البشرية', 'People'), teaser: pair('الإجازات والرواتب والتوظيف', 'Time off, payroll and hiring'),
    title: pair('فريقك في مكان واحد، من التوظيف إلى الراتب.', 'Your team in one place, from hiring to payroll.'),
    lead: pair('سجلات الموظفين والإجازات ودورات الرواتب والتوظيف في وحدة واحدة، وأعضاء مساحة العمل هم الموظفون أنفسهم.', 'Employee records, time off, payroll runs and recruitment in one module, where workspace members are the employees.'),
    related: ['teams', 'meetings'],
    faq: [
      [pair('من يستطيع فتح الموارد البشرية؟', 'Who can open People?'), pair('يحدد المالك ذلك من الأدوار والصلاحيات. ويرى كل عضو سجله وطلبات إجازته.', 'The owner decides in Roles and permissions. Every member sees their own record and leave requests.')],
      [pair('كيف تعمل الإجازات؟', 'How does time off work?'), pair('يطلب الموظف الإجازة، فتصل إلى من يقررها مع رصيده ومن سيغيب من القسم في الفترة نفسها.', 'An employee requests leave, and it reaches the person who decides with their balance and who else in the department is away.')],
      [pair('هل يحسب دير الرواتب؟', 'Does Deer run payroll?'), pair('أنشئ دورة رواتب من الرواتب الثابتة، وعدّل القسائم، وأرسلها للمراجعة ثم اعتمدها وسجّلها مدفوعة. لا يحوّل دير الأموال بنفسه.', 'Create a run from standing pay, adjust payslips, send it for review, then approve it and mark it paid. Deer does not move money itself.')],
    ],
  },
  engineering: {
    seo: { title: pair('الهندسة في دير: طلبات الدمج والمشكلات وعمليات النشر', 'Deer Engineering: pull requests, issues and deployments') },
    image: productImage('eng_overview', 'عمليات النشر وطلبات الدمج', 'Deployments and pull requests'),
    path: '/product/engineering/', label: pair('الهندسة', 'Engineering'), teaser: pair('طلبات الدمج والمشكلات وعمليات النشر', 'Pull requests, issues and deployments'),
    title: pair('الشيفرة والنشر بجانب المهام.', 'Code and deployments, beside the tasks.'),
    lead: pair('اربط GitHub أو GitLab، وتابع طلبات الدمج والمشكلات وعمليات النشر في دير. ترتبط المهمة بطلب الدمج، وتُغلق المشكلة حين تنتهي مهمتها.', 'Connect GitHub or GitLab and follow pull requests, issues and deployments in Deer. Tasks link to pull requests, and an issue closes when its task is done.'),
    related: ['tasks', 'integrations'],
    faq: [
      [pair('ما المنصات المدعومة؟', 'Which providers are supported?'), pair('GitHub وGitLab. اختر حسابك أو منظمة، ثم المستودعات التي يقرأها دير.', 'GitHub and GitLab. Choose your account or an organization, then the repositories Deer reads.')],
      [pair('هل أستطيع الدمج والنشر من دير؟', 'Can I merge and deploy from Deer?'), pair('نعم، بصلاحياتك على المنصة. وتبقى قواعد المراجعة والفحوص وحماية الفروع لدى GitHub أو GitLab كما هي.', 'Yes, with your access on the provider. GitHub or GitLab still enforces its own reviews, checks and branch protection.')],
      [pair('كيف تظهر المشكلات في المهام؟', 'How do issues show up in Tasks?'), pair('تظهر مشكلات المستودعات في قائمة المهام. أغلقها أو أعد فتحها أو حوّلها إلى مهمة، وتُغلق المشكلة حين تنتهي المهمة المرتبطة بها.', 'Repository issues appear in the task list. Close, reopen or plan them as tasks, and an issue closes when its linked task is done.')],
    ],
  },
  documents: {
    seo: { title: pair('المستندات في دير: صفحات ومجلدات ومشاركة', 'Deer Docs: pages, folders and sharing') },
    image: productImage('docs_recent', 'مستندات الفريق الأخيرة', 'Recent team documents'),
    path: '/product/docs/', label: pair('المستندات', 'Docs'), teaser: pair('صفحات ومجلدات ومشاركة', 'Pages, folders and sharing'),
    title: pair('اكتب مع فريقك، ورتّب ما كتبتموه.', 'Write with your team, and keep it in order.'),
    lead: pair('لكل مستند مكان: مستنداتك، أو مستندات المشروع، أو صفحات مساحة العمل. أضف صفحات داخل المستند، وشاركه مع من تريد، وارجع إلى أي نسخة سابقة.', 'Every doc has a place: your docs, a project’s docs or workspace pages. Add pages inside a doc, share it with the people you choose, and go back to any earlier version.'),
    related: ['teams', 'knowledge_base'],
    faq: [
      [pair('هل أستطيع نقل مستنداتي من Notion أو Google Docs؟', 'Can I bring my docs from Notion or Google Docs?'), pair('نعم. استورد ملفات Markdown أو HTML أو DOCX أو النص حتى 10 ميغابايت.', 'Yes. Import Markdown, HTML, DOCX or text files up to 10 MB.')],
      [pair('من يرى المستند؟', 'Who can see a doc?'), pair('يحدده مكان المستند ومشاركته: مستنداتك لك وحدك حتى تشاركها، ومستندات المشروع لأعضائه.', 'Its place and its sharing: your docs are yours until you share them, and project docs are for the project’s members.')],
      [pair('هل يحتفظ دير بالنسخ السابقة؟', 'Does Deer keep earlier versions?'), pair('نعم، حتى 500 نسخة لكل مستند، ويمكنك استعادة أي نسخة منها.', 'Yes, up to 500 versions of each doc, and you can restore any of them.')],
    ],
  },
  mobile: {
    path: '/product/mobile/', label: pair('تطبيق الجوال', 'Mobile app'),
    teaser: pair('مهامك وبريدك وعملاؤك على جوّالك', 'Tasks, email and CRM on your phone'),
    seo: { title: pair('تطبيق دير للجوال، المهام والبريد وإدارة العملاء', 'Deer mobile app – Tasks, email and CRM') },
    title: pair('مساحة عملك في جيبك.', 'Your workspace, in your pocket.'),
    lead: pair('اقرأ ملخّص يومك، وتابع مهامك، وردّ على فريقك وعملائك من جوّالك.', 'Catch up on your day, check what’s due and reply to your team and clients from your phone.'),
  },
  architecture: {
    seo: { title: pair('كيف تجمع بنية دير الهجينة بين البشر ووكلاء الذكاء الاصطناعي؟', 'Hybrid software architecture for people and AI agents') },
    path: '/product/architecture/', label: pair('بنية دير الهجينة', 'Hybrid architecture'), teaser: pair('إجراءات وصلاحيات مشتركة للفريق ووكلاء الذكاء الاصطناعي', 'Shared actions and permissions'),
    title: pair('في دير، الإجراءات نفسها للفريق ووكلاء الذكاء الاصطناعي.', 'People and agents work through the same actions.'),
    lead: pair('يعمل الفريق والوكلاء على السجلات نفسها. ويمر كل إجراء بالصلاحيات والموافقات نفسها بحسب من ينفّذه وما يطلبه.', 'People and agents work on the same records. Each action follows the applicable permissions and approvals for the requester and the operation.'),
    image: productImage('arch_approval', 'رسالة تنتظر الموافقة قبل إرسالها', 'Email waiting for approval'),
    related: ['ai_moeen', 'mcp', 'knowledge_base'],
  },
  ai_moeen: {
    path: '/ai/assistant/', label: pair('AI', 'AI'), teaser: pair('وكيل ينفّذ أي إجراء يحق لك', 'An agent that runs any action you can'),
    title: pair('اكتب طلبك كما تكتبه لزميلك.', 'Ask the way you’d ask a colleague.'),
    lead: pair('AI وكيل ينفّذ أي إجراء يحق لك تنفيذه في دير، بالصلاحيات نفسها. ويختار المهارة المناسبة لطلبك، ويتوقف لموافقتك قبل أن يحذف شيئًا أو يرسله خارج مساحة العمل.', 'AI is an agent that can run any action you may run in Deer, with the same permissions. It picks the right skill for your request and stops for your approval before it deletes anything or sends it outside the workspace.'),
    image: productImage('plan', 'طلب إنشاء مهمة والنتيجة', 'A task request and the task AI created'),
    related: ['mac_agent', 'mcp', 'skills'],
  },
  mac_agent: {
    seo: { title: pair('Claude Code أو Codex على جهاز Mac في دير', 'Claude Code or Codex on your Mac, in Deer') },
    image: productImage('mac_agents', 'وكلاء البرمجة على جهاز Mac', 'Coding agents on Mac', true),
    path: '/ai/mac/', label: pair('على جهاز Mac', 'On your Mac'), teaser: pair('Claude Code أو Codex يجيبان في دير', 'Claude Code or Codex answering in Deer'),
    title: pair('اجعل Claude Code أو Codex يعمل في دير.', 'Let Claude Code or Codex work in Deer.'),
    lead: pair('في تطبيق دير على Mac، اختر Claude Code أو Codex المثبت على جهازك ليجيب في محادثتك الخاصة مع AI. يعمل على جهازك بحسابك، ولا يستهلك أرصدة AI في دير.', 'In the Deer app for Mac, choose the Claude Code or Codex installed on your computer to answer your private AI conversation. It runs on your Mac with your own account and uses no Deer AI credits.'),
    related: ['ai_moeen', 'mcp'],
    faq: [
      [pair('هل أحتاج إلى تطبيق سطح المكتب؟', 'Do I need the desktop app?'), pair('نعم، تطبيق دير على Mac مفتوحًا، وClaude Code أو Codex مثبتًا ومسجّلًا الدخول على الجهاز نفسه.', 'Yes. The Deer app for Mac must be open, with Claude Code or Codex installed and signed in on the same computer.')],
      [pair('ماذا يستطيع الوكيل أن يفعل في دير؟', 'What can the agent do in Deer?'), pair('يصل إلى إجراءات دير نفسها بصلاحياتك، ويُسجَّل كل ما يفعله في سجل التدقيق باسم AI عبر MCP.', 'It reaches the same Deer actions with your permissions, and everything it does is recorded in the audit log as AI through MCP.')],
      [pair('من يقرر من يستخدمه؟', 'Who decides who can use it?'), pair('المالك، من قاعدة في الأدوار والصلاحيات. وهي متاحة للأعضاء افتراضيًا.', 'The owner, with a rule in Roles and permissions. Members can use it by default.')],
    ],
  },
  mcp: {
    image: productImage('arch_mcp', 'إعداد عميل MCP', 'MCP client configuration'),
    path: '/ai/mcp/', label: pair('MCP', 'MCP'), teaser: pair('اربط Claude Code أو Codex أو أي عميل MCP', 'Connect Claude Code, Codex or any MCP client'),
    title: pair('اعمل في دير من وكيلك الخارجي.', 'Work in Deer from your own agent.'),
    lead: pair('اربط Claude Code أو Codex أو أي عميل MCP بمساحة عملك، فيصل إلى إجراءات دير نفسها باسمك، وينتظر موافقتك قبل ما يحتاج إليها، ويظهر عمله في سجل التدقيق.', 'Connect Claude Code, Codex or any MCP client to your workspace. It reaches the same Deer actions as you, waits for your approval where one is needed, and its work appears in the audit log.'),
    related: ['architecture', 'integrations'],
  },
  knowledge_base: {
    path: '/ai/knowledge-base/', label: pair('قاعدة المعرفة', 'Knowledge base'), teaser: pair('سياق العمل من مستنداتك', 'Work context from your documents'),
    title: pair('أجب عن الأسئلة من مستندات الفريق.', 'Answer team questions from the source.'),
    lead: pair('تتيح قاعدة المعرفة في خطة برو لـ AI البحث في المستندات التي يحق لك الوصول إليها.', 'The Pro knowledge base lets AI search documents you’re allowed to access.'),
    image: productImage('library', 'مكتبة المستندات في دير', 'Document library in Deer'),
    related: ['data', 'ai_moeen'],
  },
  skills: {
    image: productImage('skills', 'مهارات محفوظة في دير', 'Saved skills in Deer'),
    path: '/ai/skills/', label: pair('المهارات', 'Skills'), teaser: pair('تعليمات تستخدمها في أكثر من طلب', 'Instructions you can reuse'),
    title: pair('اكتب طريقة العمل مرة، واخترها متى احتجت.', 'Write the steps once.'),
    lead: pair('احفظ خطوات العمل المتكرر في مهارة. يختار AI المهارة المناسبة لطلبك، ويمكنك أن تختارها بنفسك.', 'Save the steps for recurring work as a skill. AI picks the right skill for your request, and you can still choose one yourself.'),
    related: ['ai_moeen', 'knowledge_base'],
  },
  integrations: {
    path: '/ai/integrations/', label: pair('التكاملات', 'Integrations'), teaser: pair('البريد والتقويم وZoom وGitHub وGitLab', 'Mail, calendars, Zoom, GitHub and GitLab'),
    title: pair('أبقِ أدواتك مرتبطة بدير.', 'Keep your tools connected to Deer.'),
    lead: pair('اربط بريدك وتقويمك وأدواتك بدير.', 'Connect your mail, calendar and tools.'),
    image: productImage('integrations', 'تطبيقات متصلة بدير', 'Apps connected to Deer', true),
    related: ['mail', 'engineering', 'mcp'],
  },
  about: {
    path: '/company/about/', label: pair('من نحن', 'About us'),
    title: pair('لماذا بنينا دير؟', 'Why we built Deer'),
    lead: pair('رسالة دير في بناء برمجيات عمل متقنة تبدأ بالعربية، ورؤيتنا لنظام يعمل فيه الناس ووكلاء الذكاء الإصطناعي معًا.', 'Deer’s mission to build well-made software starting with Arabic, and our vision for people and AI agents working together.'),
    related: ['architecture', 'roadmap', 'blog'],
  },
  affiliate: {
    path: '/company/affiliate/', label: pair('التسويق بالعمولة', 'Affiliate marketing'),
    title: pair('التسويق بالعمولة مع دير', 'Affiliate marketing with Deer'),
    lead: pair('ستجد هنا شروط التسويق بالعمولة وطريقة التقديم عند فتح الباب.', 'Program terms and application details will appear here when enrollment opens.'),
    related: ['about', 'pricing'],
  },
  support: {
    seo: { title: pair('دعم دير: مساعدة في مساحة عملك', 'Deer support: help with your workspace') },
    path: '/company/support/', label: pair('الدعم', 'Support'),
    title: pair('الدعم في دير', 'Support'),
    lead: pair('اعثر على المساعدة التي تحتاج إليها للبدء أو العودة إلى مساحة عملك.', 'Find help getting started or getting back to your workspace.'),
    related: ['changelog', 'data'],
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
    lead: pair('تفويض إجراء يوفّر وقتًا للفريق. وتساعد الموافقة على إبقاء القرارات الحساسة بيد أصحابها.', 'Delegation saves time. Approvals keep sensitive decisions with the people responsible for them.'),
    image: image('audit', 1520, 960, 'سجل التدقيق في مساحة عمل تجريبية', 'Audit log in a demo workspace'),
    related: ['architecture', 'ai_moeen'],
  },
  meetings_post: {
    path: '/blog/follow-up-after-a-meeting/', label: pair('كيف تتابع قرارات الاجتماعات؟', 'How to follow up after a meeting'),
    topic: pair('الاجتماعات', 'Meetings'),
    lead: pair('اتفقوا على المطلوب قبل المغادرة، ثم تابعوا كل قرار مع من يتولّاه.', 'Agree on what needs doing before you leave, then follow each decision with its owner.'),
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
    path: '/pricing/', label: pair('الأسعار', 'Pricing'), title: pair('الأسعار والاشتراكات', 'Pricing'),
    seo: { title: pair('أسعار دير: الخطة المجانية وبلس وبرو', 'Deer pricing: Free, Plus and Pro plans'), description: pair('قارن خطط دير المجانية وبلس وبرو، وسعر المقعد في كل خطة وما تتضمنه، وعرض الاشتراك مدى الحياة.', 'Compare Deer’s Free, Plus and Pro plans, the seat price and what each plan includes, and the one-time Lifetime offer.') },
  },
  privacy: {
    path: '/privacy/', label: pair('سياسة الخصوصية', 'Privacy policy'), title: pair('سياسة الخصوصية', 'Privacy policy'),
    lead: pair('كيف يجمع دير بياناتك ويستخدمها ويحميها، ومزوّدو الخدمات الذين نعتمد عليهم، وحقوقك وخياراتك.', 'How Deer collects, uses and protects your data, the service providers we rely on, and your rights and choices.'),
    seo: { title: pair('سياسة الخصوصية في دير', 'Deer privacy policy') },
  },
  terms: {
    path: '/terms/', label: pair('الشروط والأحكام', 'Terms and conditions'), title: pair('الشروط والأحكام', 'Terms and conditions'),
    lead: pair('الشروط التي تنظّم استخدام دير: الحساب ومساحات العمل والمحتوى وAI والاستخدام المقبول والخطط والقانون الحاكم.', 'The terms for using Deer: your account, workspaces, content, AI, acceptable use, plans and governing law.'),
    seo: { title: pair('الشروط والأحكام لاستخدام دير', 'Deer terms and conditions') },
  },
  refund: {
    path: '/refund/', label: pair('سياسة الاسترداد', 'Refund policy'), title: pair('سياسة الاسترداد', 'Refund policy'),
    lead: pair('متى تستطيع استرداد ما دفعته لدير في خطتي بلس وبرو والاشتراك مدى الحياة، وكيف تطلبه.', 'When you can get a refund for Deer’s Plus, Pro and Lifetime plans, and how to ask for one.'),
    seo: { title: pair('سياسة الاسترداد في دير', 'Deer refund policy') },
  },
  status: {
    path: '/status/', label: pair('حالة النظام', 'System status'), title: pair('حالة أنظمة دير', 'Deer system status'),
    lead: pair('حالة كل خدمة في دير الآن، وسجلها خلال آخر 24 ساعة و7 أيام و30 يوماً و90 يوماً.', 'The state of every Deer service right now, and its record over the last 24 hours, 7, 30 and 90 days.'),
  },
};

export const sitePages = { ...primaryPages, ...infoPages, ...comparisonPages };

// Use cases. One that links to a page is available today; the rest are coming soon.
const useCases = [
  [pair('الموارد البشرية', 'Human resources'), 'people', 'people'],
  [pair('المبيعات', 'Sales'), 'records', 'crm'],
  [pair('تطوير المنتجات', 'Product development'), 'connections', 'engineering'],
  [pair('المالية', 'Finance'), 'audit'],
  [pair('العمليات', 'Operations'), 'workflow'],
  [pair('التسويق', 'Marketing'), 'mail'],
  [pair('خدمة العملاء', 'Customer support'), 'chat'],
  [pair('المشتريات', 'Procurement'), 'approvals'],
];

// Modules that are not in the App yet. CRM shipped in 0.47.0-beta.1, and Docs, Engineering and
// People in 0.54.0-beta.1.
export const plannedModules = [
  pair('الجداول', 'Spreadsheets'),
  pair('العروض', 'Presentations'),
  pair('الأتمتة', 'Automations'),
];

export const upcomingModules = [
  ...useCases.filter(([, , page]) => !page).map(([name]) => name),
  ...plannedModules,
];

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
    upcoming: useCases },
  { id: 'resources', label: pair('الموارد', 'Resources'),
    tiles: [['docs', 'notes'], ['changelog', 'audit'], ['blog', 'mail']] },
  'roadmap', 'pricing',
  { id: 'company', label: pair('الشركة', 'Company'),
    tiles: [['about', 'teams'], ['affiliate', 'workflow'], ['support', 'chat'], ['join', 'people']] },
];
