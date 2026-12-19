const pair = (ar, en) => ({ ar, en });

// Selected paid plans, USD cents per seat per month with annual billing.
// Each row links to the Deer guide that documents the claimed workflow.
const strengths = {
  slack: pair('إذا كان فريقك يعمل بالعربية ويحتاج إلى متابعة ما اتّفق عليه في المحادثات، فابدأ بمشروع واحد. أسند كل مهمة إلى زميل وحدّد موعدها، واربط المتابعة بسجل العميل عند الحاجة.', 'If your team works in Arabic and needs to follow through on decisions from chat, start with one project. Give each task an owner and deadline, and link follow-ups to customer records when needed.'),
  whatsapp: pair('إذا كنت تدير عمل فريقك في مجموعات واتساب وتضيع بين الرسائل مهام لها مواعيد ومسؤولون، فدير يجمع المحادثات والمهام والمشاريع في مساحة عمل عربية أو إنجليزية.', 'If deadlines and ownership get lost in WhatsApp groups, Deer brings your internal chat, tasks and projects into one Arabic or English workspace.'),
  pumble: pair('فريقك يقضي وقتاً في نقل القرارات بين المحادثات وأداة المشاريع. جرّب نقل قناة عامة واحدة وتحويل آخر قرار فيها إلى مهمة.', 'Your team copies decisions from chat into a project tool. Try importing one public channel and assigning its most recent decision.'),
  linear: pair('يحتاج الدعم والمطوّرون إلى متابعة البلاغ نفسه. يستطيع الدعم الرجوع إلى المهمة، ويصل المطوّر منها إلى طلب الدمج والفحوص.', 'Support and Engineering need a shared record of the bug. Support can track the task while a developer follows the linked pull request and checks.'),
  notion: pair('تحتاج إلى الرجوع إلى نصّ القرار وتنفيذه. جرّب في برو البحث عن شرط في عرض مورّد ومراجعة المصدر قبل توزيع العمل في القناة.', 'Your team needs to act on the original wording. On Pro, look up a supplier condition, check its citation and assign the work from chat.'),
  asana: pair('يتابع فريق المبيعات والتنفيذ التسليم نفسه. اربط المهمة بالصفقة ليعرف مسؤول الحساب موعد التسليم قبل مكالمة العميل.', 'Sales and delivery share a deadline. Link the task to its deal so the account owner can check the date before calling the customer.'),
  trello: pair('تحتاج إلى رؤية كل المتابعات عند فتح سجل العميل. اربط مهمة عرض السعر بالصفقة حتى يجدها أي زميل يتولّى الحساب.', 'A new account owner needs to find every open follow-up for a buyer. Link the quote task to the deal and check it from the customer record.'),
  clickup: pair('تحتاج إلى ربط إدارة الموظفين بالعمل اليومي. راجع طلب الإجازة من سجلّ الموظف، ثم أعد توزيع العمل مع زملائه.', 'You want employee records and project delivery together. Review a leave request against the employee balance, then redistribute work with the team.'),
  google_workspace: pair('لديك بريد مهني وتحتاج إلى متابعة ما يحدث بعد وصول الرسالة. جرّب ربط طلب العميل بمهمة وصفقة مع إبقاء Gmail لاستضافة البريد.', 'Your email is already hosted. You need to track the work that follows each request. Keep Gmail and connect the incoming quote to a task and deal.'),
};

const topics = {
  language: ['get_started/navigation', pair('لغة الواجهة', 'Interface language'), pair('يختار كل عضو العربية بواجهة كاملة من اليمين إلى اليسار، أو الإنجليزية، مع بقاء العمل مشتركاً بينهما.', 'Each teammate chooses a full right-to-left Arabic interface or English while sharing the same work.')],
  customer_channel: ['connect/integrations', pair('التواصل مع العملاء', 'Customer messaging'), pair('احتفظ برقم واتساب الذي يعرفه عملاؤك. سجّل طلباتهم يدوياً في دير وتابع تنفيذها؛ لا يستورد دير محادثات واتساب أو يرسل إليها الرسائل مباشرة.', 'Keep the WhatsApp number your customers know. Record their requests manually in Deer and track delivery; Deer does not import WhatsApp chats or send WhatsApp messages directly.')],
  chat: ['workspace/chat', pair('القرار في القناة', 'Channel decisions'), pair('حوّل رسالة إلى مهمة وارجع إلى النقاش الأصلي منها.', 'Turn a message into an assigned task with a link back to the discussion.')],
  storage: ['admin/billing', pair('مساحة الملفات', 'File storage'), pair('تشمل بلس 250 غيغابايت وبرو 1 تيرابايت لمساحة العمل كلها.', 'Plus includes 250 GB and Pro 1 TB for the whole workspace.')],
  tasks: ['workspace/tasks', pair('تنفيذ العمل', 'Delivery'), pair('وزّع المهام الفرعية على الفريق وتابع الحالة والموعد على اللوحة.', 'Split the work into subtasks, assign owners and track deadlines on a board.')],
  mail: ['workspace/mail', pair('طلبات العملاء', 'Customer requests'), pair('اربط Gmail أو Outlook وحوّل طلب العميل إلى مهمة من الرسالة نفسها.', 'Connect Gmail or Outlook and make a task directly from the customer’s email.')],
  crm: ['workspace/crm', pair('متابعة المبيعات', 'Sales follow-up'), pair('افتح الصفقة وأنشئ مهمة متابعة مرتبطة بها أو اربط مهمة موجودة.', 'Open the deal and assign a follow-up task or link an existing one to the record.')],
  code: ['workspace/engineering', pair('تسليم الإصدار', 'Shipping software'), pair('اربط طلب الدمج بمهمة الفريق وراجع نتائج الفحوص من دير.', 'Link a GitHub or GitLab pull request to a team task and review the checks in Deer.')],
  people: ['workspace/people', pair('إدارة الموظفين', 'People operations'), pair('راجع طلب الإجازة ورصيد الموظف ثم وافق أو ارفض من سجل الطلب.', 'Review a leave request against the employee’s balance and record your decision.')],
  ai: ['ai/approvals', pair('إجراءات الذكاء الاصطناعي', 'AI actions'), pair('عند إرسال بريد خارجي، يعرض الذكاء الاصطناعي الرسالة عليك للموافقة ويسجّل القرار.', 'Review an outgoing email before AI sends it. Deer records the approval decision.')],
  docs: ['workspace/docs', pair('تحرير المستندات', 'Shared documents'), pair('اكتب المواصفات مع الفريق وناقش التعديلات في التعليقات على المستند.', 'Co-edit a brief and discuss the wording in comments on the document.')],
  kb: ['ai/knowledge_base', pair('إجابات من الملفات', 'File search'), pair('في برو، اسأل عن بند في ملف PDF وافتح الصفحة المشار إليها وفق صلاحياتك.', 'On Pro, ask about a clause in a PDF and check the cited page in the original file.')],
  import: ['admin/move_from_pumble', pair('نقل المحادثات', 'Moving chat history'), pair('انقل القنوات العامة وردودها وملفاتها من Pumble. تبقى الرسائل الخاصة هناك.', 'Import public Pumble channels, replies and files. Private messages stay in Pumble.')],
};

function compare(id, name, plan, cents, source, image, lead, fit, rows, note) {
  return {
    seo: { title: pair(`دير مقابل ${name} | مقارنة المزايا والأسعار`, `Deer vs. ${name} | Features and pricing compared`) },
    path: '/compare/' + id.replaceAll('_', '-') + '/', name, plan, cents, source, lead, fit, note, strength: strengths[id],
    label: pair(`دير مقابل ${name}`, `Deer vs. ${name}`),
    image: { path: 'app_shots/' + image, extension: 'webp', alt: lead },
    differences: rows.map(([key, ar, en, source]) => {
      const [guide, topic, deer] = topics[key];
      return { guide, topic, deer, other: pair(ar, en), source };
    }),
  };
}

export const comparisonPages = {
  slack: {
    ...compare('slack', 'Slack', 'Pro', 725, 'https://slack.com/pricing', 'blocks/chat_to_task',
      pair('دير بديل لسلاك للفرق التي تحتاج إلى واجهة عربية ومحادثات ومهام ومشاريع في تطبيق واحد. حوّل رسالة من قناة الفريق إلى مهمة، وحدّد المسؤول والموعد، ثم تابع العمل من المشروع أو سجل العميل.', 'Deer is an Arabic-first Slack alternative for teams that need chat, tasks and projects in one app. Turn a channel message into a task with an owner and due date, then follow the work from the project or customer record.'),
      pair('إذا كنت تستخدم قنوات مشتركة مع شركاء خارجيين أو تعتمد على تكاملات سلاك الحالية، فقد يناسبك الاستمرار مع سلاك وقوائمه أو أدوات إدارة المشاريع المتصلة به.', 'Slack may suit teams that use shared channels with outside organizations or depend on its established integrations, Lists and connected project tools.'), [
        ['language', 'يمكن كتابة الرسائل بالعربية. لا تتضمن قائمة اللغات الرسمية واجهة عربية، ولا يدعم سلاك اتجاه الكتابة من اليمين إلى اليسار وفق دليل اللغات.', 'Arabic messages can be typed in Slack. Arabic is absent from its supported app languages, and its language guide says right-to-left languages are unsupported.', 'https://slack.com/help/articles/215058658-Manage-your-language-preferences'],
        ['chat', 'تتيح قوائم سلاك في الخطط المدفوعة تنظيم المهام وإسنادها ومتابعتها من مساحة المحادثات.', 'Slack Lists, available on paid plans, organize, assign and track work within Slack.', 'https://slack.com/help/articles/27452748828179-Use-lists-in-Slack'],
        ['tasks', 'يمكن استخدام القوائم لإدارة المهام أو ربط أداة مشاريع عبر دليل التطبيقات.', 'Use Lists to track tasks or connect a project management tool via the app directory.'],
        ['crm', 'تتوفر تكاملات مع Salesforce، وتشمل Business+ أداة Slack CRM المبنية على Salesforce.', 'Slack integrates with Salesforce, and Business+ includes Slack CRM built on Salesforce.'],
        ['ai', 'تشمل Pro ملخّصات للمحادثات والاجتماعات، فيما تضيف Business+ إمكانات البحث المتقدم وSlackbot.', 'Pro includes conversation and meeting summaries; Business+ adds advanced search and Slackbot.'],
      ]),
    heading: pair('بديل سلاك للفرق العربية', 'An Arabic-first Slack alternative'),
    seo: {
      title: pair('دير مقابل سلاك: بديل Slack بالعربية للفرق والمهام', 'Deer vs. Slack: an Arabic-first alternative with chat and tasks'),
      description: pair('قارن دير وسلاك في لغة الواجهة وإدارة المهام والمشاريع والعملاء وميزات الذكاء الاصطناعي والأسعار. دير يجمع محادثات الفريق والمهام المرتبطة بها.', 'Compare Deer and Slack for Arabic and RTL, chat-to-task workflows, CRM, AI and per-seat pricing. See which fits your team.'),
    },
    visualAlt: pair('رسالة عربية في قناة دير مرتبطة بمهمة إعداد خطة الإطلاق التجريبي', 'A Deer conversation linked to the task of preparing a beta launch plan'),
    reviewed: '2026-12-18',
    contentUpdated: '2026-12-18',
    workflow: {
      title: pair('جرّبوا نقل عمل مشروع واحد', 'Try one project with your team'),
      steps: [
        [pair('ابدأ بمحادثة', 'Start with a channel'), pair('أنشئ مشروعاً وقناة لفريقه، ثم اكتب فيها قراراً يحتاج إلى متابعة.', 'Create a project and a channel for its team, then post a decision that needs follow-up.')],
        [pair('حوّل القرار إلى مهمة', 'Turn the decision into a task'), pair('اختر «تحويل إلى مهمة» من الرسالة، وحدّد المشروع والمسؤول وموعد التسليم.', 'Choose Turn into task from the message, then set the project, assignee and due date.')],
        [pair('تابع التنفيذ', 'Follow through'), pair('راجع حالة المهمة على لوحة المشروع، وارجع منها إلى المحادثة الأصلية.', 'Check the task status on the project board and reopen the original conversation from the task.')],
      ],
    },
    faq: [
      [pair('هل سلاك يدعم العربية؟', 'Does Slack support Arabic?'), pair('يمكن لفرق سلاك كتابة الرسائل بالعربية. لا يذكر دليل سلاك الرسمي العربية ضمن لغات الواجهة المدعومة، ويذكر أن اتجاه الكتابة من اليمين إلى اليسار غير مدعوم. في دير يختار كل عضو واجهة عربية أو إنجليزية.', 'Slack supports typing messages in Arabic. Its official language guide does not list Arabic as an app language and says right-to-left languages are unsupported. Deer lets each teammate choose a full Arabic or English interface.')],
      [pair('هل يمكن تجربة دير مجاناً؟', 'Can I try Deer for free?'), pair('نعم. تشمل الخطة المجانية ثلاثة مقاعد ويمكن للفريق استخدام المحادثات والمهام والمشاريع والمستندات. يحتاج الذكاء الاصطناعي المدمج إلى خطة بلس أو برو.', 'Yes. The free plan includes three seats, chat, tasks, projects and docs. Built-in Deer AI requires Plus or Pro.')],
      [pair('أين يحفظ دير بياناته؟', 'Where does Deer host workspace data?'), pair('تُحفظ بيانات النسخة السحابية التجريبية في فرانكفورت بألمانيا. ونخطط لإتاحة حفظ البيانات في السعودية والإمارات مستقبلاً.', 'Deer’s public cloud beta stores workspace data in Frankfurt, Germany. Saudi and UAE storage regions are planned.')],
    ],
  },
  whatsapp: {
    ...compare('whatsapp', 'WhatsApp', null, null, 'https://whatsappbusiness.com/resources/faq/', 'high_class/board',
      pair('إذا كنت تستخدم مجموعات واتساب لإدارة عمل فريقك، يجمع دير المحادثات الداخلية والمهام والمشاريع في مساحة واحدة. أبقِ تواصلك مع العملاء عبر واتساب، وسجّل الطلبات التي تحتاج إلى تنفيذ في دير مع مسؤول وموعد تسليم وحالة.', 'Deer is an alternative to WhatsApp groups for internal team chat, tasks and projects. Keep communicating with customers on WhatsApp, then record requests that need work in Deer with an assignee, deadline and status.'),
      pair('استمر في استخدام واتساب للتواصل مع العملاء على أرقامهم المعتادة. وإذا كنت تحتاج إلى صندوق وارد مشترك يستقبل الرسائل ويرد عليها عبر رقم الشركة، فابحث عن حل يدعم WhatsApp Business Platform.', 'Keep WhatsApp for customer messaging on the numbers they already use. If you need a shared inbox that receives and replies from the business number, choose a solution for the WhatsApp Business Platform.'), [
        ['chat', 'تتيح مجموعات واتساب لأعضاء الفريق تبادل الرسائل والمعلومات والملفات.', 'WhatsApp groups let team members exchange messages, information and files.'],
        ['tasks', 'يمكن الاتفاق على مسؤول وموعد في المحادثة، ثم يحتاج الفريق إلى متابعة تنفيذ الطلب.', 'A group can agree on an owner and date in chat, then needs a way to track completion.'],
        ['crm', 'يركّز WhatsApp Business على التواصل مع العملاء، مع إمكانات تختلف بين التطبيق ومنصة الأعمال.', 'WhatsApp Business focuses on customer messaging, with tools that differ between the app and Business Platform.', 'https://whatsappbusiness.com/resources/faq/'],
        ['customer_channel', 'يتيح تطبيق WhatsApp Business إدارة محادثات العملاء، وتتيح منصة الأعمال التكامل مع أدوات أخرى عبر واجهة برمجية.', 'The WhatsApp Business app manages customer conversations; the Business Platform supports programmatic integrations with other tools.', 'https://whatsappbusiness.com/resources/faq/'],
      ]),
    label: pair('دير مقابل واتساب', 'Deer vs. WhatsApp'),
    heading: pair('بديل واتساب للعمل الداخلي', 'A WhatsApp alternative for internal team work'),
    seo: {
      title: pair('بديل واتساب للعمل: محادثات الفريق والمهام بالعربية | دير', 'WhatsApp alternative for work: team chat and tasks | Deer'),
      description: pair('نظّم محادثات الفريق والمهام في دير بالعربية والإنجليزية، مع مسؤول وموعد لكل طلب. أبقِ رقم واتساب للتواصل مع العملاء.', 'Use Deer for internal team chat and tasks in Arabic and English while keeping WhatsApp for customer messaging. Compare workflows and plans.'),
    },
    visualAlt: pair('لوحة المهام في دير، تظهر فيها حالات التنفيذ والمشاريع والمسؤولون والمواعيد', 'Deer task board showing work in progress, projects, assignees and dates'),
    reviewed: '2026-12-18',
    contentUpdated: '2026-12-18',
    sourceLabel: pair('دليل واتساب للأعمال', 'WhatsApp Business FAQ'),
    costContext: pair('تتسع خطة دير المجانية لمالك المساحة وزميلين. تختلف تكلفة خدمات واتساب للأعمال بحسب طريقة التواصل ومزوّد الخدمة. احسب تكلفة ما ستستمر في استخدامه للتواصل مع العملاء بجانب اشتراك دير.', 'Deer Free accommodates the owner and two teammates. WhatsApp Business costs depend on the messaging product and provider. Include the cost of any customer messaging service you will keep alongside Deer.'),
    workflow: {
      title: pair('انقل العمل الداخلي خلال أسبوعين', 'Move internal work in two weeks'),
      steps: [
        [pair('ابدأ بفريق صغير', 'Start with a small group'), pair('ادعُ زميلين إلى مساحتكم المجانية، وأنشئ مشروعاً للطلبات الجارية وقناة للنقاش الداخلي.', 'Invite two teammates to your free workspace, then create a project for open requests and a channel for internal discussion.')],
        [pair('سجّل الطلبات التي تحتاج إلى عمل', 'Capture requests that need action'), pair('مثلاً، أرسل عميل طلب عرض سعر عبر واتساب. سجّل طلبه في قناة دير، ثم حوّل الرسالة إلى مهمة بعنوان «إرسال عرض السعر»، وأسندها إلى المسؤول وحدّد موعدها.', 'For example, a client asks for a quote over WhatsApp. Record the request in a Deer channel, turn it into a task called Send quote, and give it an owner and due date.')],
        [pair('راجع المهام قبل موعد التسليم', 'Review tasks before they are due'), pair('راجع المهام المتأخرة يومياً، واطلب من المسؤول تحديث الحالة. وإذا كان عندك سجل للعميل أو الصفقة، اربط مهمة المتابعة به.', 'Review overdue tasks daily and have the owner update its status. If you have a customer or deal record, link the follow-up task to it.')],
      ],
    },
    faq: [
      [pair('هل يربط دير رقم واتساب الخاص بالشركة؟', 'Does Deer connect to our company WhatsApp number?'), pair('لا يتضمن دير حالياً ربطاً مباشراً مع واتساب أو استيراداً لمحادثاته. يتيح لك إدارة العمل الداخلي ومتابعة طلبات العملاء التي تسجّلها يدوياً. يستمر الفريق في الرد على العميل عبر واتساب.', 'Deer currently offers no direct WhatsApp connection or chat import. It helps your team manage internal work and manually recorded customer requests. Your team continues replying to customers through WhatsApp.')],
      [pair('هل يستطيع فريق صغير تجربة دير دون اشتراك؟', 'Can a small team try Deer without a paid plan?'), pair('نعم. تشمل الخطة المجانية مساحة عمل بثلاثة مقاعد فيها المحادثات والمهام والمشاريع والمستندات. يحتاج فريق من عشرة أشخاص إلى خطة مدفوعة إذا أراد إضافة الجميع.', 'Yes. Free includes a three-seat workspace with chat, tasks, projects and docs. A 10-person team needs a paid plan to add everyone.')],
      [pair('هل دير متاح بالعربية؟', 'Is Deer available in Arabic?'), pair('نعم. يختار كل عضو العربية بواجهة من اليمين إلى اليسار، أو الإنجليزية. ويمكن لأعضاء الفريق استخدام اللغتين في مساحة العمل نفسها.', 'Yes. Each teammate chooses a right-to-left Arabic or English interface. People can work in either language in the same workspace.')],
      [pair('أين تُحفظ بيانات الفريق؟', 'Where is team data stored?'), pair('تُحفظ بيانات دير السحابية التجريبية في فرانكفورت بألمانيا. ونخطط لإتاحة حفظ البيانات في السعودية والإمارات مستقبلاً.', 'Deer’s cloud beta stores workspace data in Frankfurt, Germany. Saudi and UAE storage regions are planned.')],
    ],
  },
  pumble: compare('pumble', 'Pumble', 'Pro', 249, 'https://pumble.com/pricing', 'high_class/launch_project',
    pair('انقل قنواتك العامة من Pumble، ثم وزّع العمل الذي اتفق عليه الفريق وتابع تقدّم المشروع مع الفريق.', 'Bring your public channels from Pumble, assign the work you discussed and follow the project through delivery.'),
    pair('تحتاج إلى محادثات ومكالمات جماعية بأقل تكلفة للمقعد بين هاتين الخطتين.', 'Group calls and chat cover your needs and you want the lower seat price of these two plans.'), [
      ['import', 'تشمل الخطة المجانية سجل رسائل بلا حد.', 'Pumble includes unlimited message history even on Free.'],
      ['tasks', 'يتكامل Pumble مع Plaky لإدارة المشاريع.', 'Pumble connects to Plaky for project management.'],
      ['chat', 'تضيف Pro اجتماعات جماعية ومشاركة الشاشة والتعليق عليها.', 'Pro adds group meetings, screen sharing and on-screen annotations.'],
    ]),
  linear: compare('linear', 'Linear', 'Basic', 1000, 'https://linear.app/pricing', 'blocks/issue_to_review',
    pair('يصل بلاغ العميل بالبريد. اربطه بمهمة الإصلاح وطلب الدمج ليعرف فريق الدعم متى يعيد الاختبار.', 'A bug arrives by email. Connect the report to a task and a pull request so Support knows what to retest.'),
    pair('تخطّط فرق الهندسة عملها على دورات وتحتاج إلى فرز البلاغات وتحديد أولويّاتها.', 'Your engineering team plans around cycles and needs a dedicated issue triage workflow.'), [
      ['mail', 'ينظّم Linear الطلبات الواردة عبر قائمة الفرز.', 'Linear organizes incoming issues through Triage.'],
      ['code', 'يتكامل Linear مع GitHub لتتبّع التطوير.', 'Linear offers a GitHub integration for development work.'],
      ['tasks', 'تشمل Basic خمسة فرق ومسائل بلا حد، مع مشاريع ودورات عمل.', 'Basic includes five teams and unlimited issues, with projects and cycles.'],
    ]),
  notion: compare('notion', 'Notion', 'Plus', 1000, 'https://www.notion.com/pricing', 'home/writing',
    pair('اكتب مواصفات المنتج مع فريقك. حوّل ملاحظات القناة إلى مهام، ثم ارجع إلى الملف الذي استند إليه القرار.', 'Write the brief together, turn channel feedback into tasks and trace a decision back to the original file.'),
    pair('تريد إنشاء مواقع ونماذج عامة وبناء قواعد بيانات بطرق عرض مخصّصة.', 'Your priority is publishing sites and forms or building custom database views.'), [
      ['docs', 'يمكن نشر الصفحات كمواقع وتخصيص النماذج ضمن Plus.', 'Plus includes custom forms and sites built from pages.'],
      ['tasks', 'تنظّم قواعد البيانات المهام والمهام الفرعية والعلاقات بينها.', 'Databases support tasks, subtasks and dependencies.'],
      ['kb', 'تعرض Plus تجربة لميزات الذكاء الاصطناعي مثل تعبئة قواعد البيانات.', 'Plus lists a trial of AI capabilities such as database autofill.'],
    ]),
  asana: compare('asana', 'Asana', 'Starter', 1099, 'https://asana.com/pricing', 'high_class/board',
    pair('حوّل طلباً من قناة الفريق إلى مهمة على اللوحة، واربطها بصفقة العميل ليتابعها فريق المبيعات.', 'Take a request from the team channel to the project board, then link it to a deal so Sales can follow along.'),
    pair('تحتاج إلى مخططات غانت ونماذج لاستقبال الطلبات ولوحات تقارير للمشاريع.', 'You rely on Gantt charts, intake forms and project reporting dashboards.'), [
      ['chat', 'تجمع Starter الطلبات عبر نماذج وتتيح أتمتة العمل.', 'Starter provides forms for intake and automations to route work.'],
      ['tasks', 'تتوفّر طرق عرض الجدول الزمني وغانت وتقارير المشاريع.', 'Starter includes Timeline, Gantt views and reporting dashboards.'],
      ['crm', 'يمكن تخصيص بيانات المشروع باستخدام الحقول والقوالب.', 'Custom fields and templates adapt projects to your process.'],
    ]),
  trello: compare('trello', 'Trello', 'Standard', 500, 'https://trello.com/pricing', 'high_class/followups',
    pair('أضف إلى لوحة المهام سجلاً لكل صفقة. يعرف زميلك من تواصل مع العميل ومتى يحين الرد التالي.', 'Give each deal its own record alongside your task board. Your team can see who followed up and when the next reply is due.'),
    pair('تفضّل إدارة العمل بالبطاقات والقوائم وتحتاج إلى نسخ متزامنة من البطاقة بين اللوحات.', 'You prefer a card-based workflow and want to mirror the same card across boards.'), [
      ['mail', 'تتيح Standard التقاط المهام من البريد وSlack.', 'Standard captures to-dos from email and Slack.'],
      ['tasks', 'توفّر لوحات بلا حد وقوائم تحقّق متقدّمة ومزامنة البطاقات.', 'Standard includes unlimited boards, advanced checklists and card mirroring.'],
      ['crm', 'تضيف حقولاً مخصّصة إلى البطاقات وتحفظ عمليات البحث.', 'Cards support custom fields and saved searches.'],
    ]),
  clickup: compare('clickup', 'ClickUp', 'Core', 900, 'https://clickup.com/pricing', 'high_class/approval',
    pair('اجمع العمل اليومي مع طلبات الموظفين. راجع إجازة زميلك ووزّع مهامه واطلب من الذكاء الاصطناعي تحضير رسالة للعميل قبل إرسالها.', 'Plan coverage when a colleague takes leave. Check their balance, reassign tasks and review the customer email AI prepares.'),
    pair('يعتمد فريقك على نماذج ومخططات غانت وأنواع مهام مخصّصة وأتمتة متكرّرة.', 'Your team relies on forms, Gantt charts, custom task types and recurring automations.'), [
      ['people', 'يمكن إعداد مسار للطلبات باستخدام النماذج والحقول المخصّصة.', 'Forms and custom fields let you configure a request workflow.'],
      ['tasks', 'تتضمّن Core مخططات غانت ومحادثات وتتبع الوقت.', 'Core includes Gantt charts, Chat and time tracking.'],
      ['ai', 'تعرض Core تجربة ClickUp Brain وأرصدة مشتركة للفريق.', 'Core lists a ClickUp Brain trial and pooled credits.'],
    ], pair('نعتمد سعر Core السنوي المعروض وهو 9 دولارات، وتعرض الصفحة 12 دولاراً كسعر اعتيادي.', 'We use the displayed Core annual rate of $9. ClickUp also lists a regular price of $12.')),
  google_workspace: compare('google_workspace', 'Google Workspace', 'Starter', 700, 'https://workspace.google.com/pricing', 'home/email',
    pair('احتفظ ببريد Gmail واربطه بدير. حوّل طلب عرض السعر إلى مهمة، ثم اربطها بصفقة العميل.', 'Keep Gmail and connect it to Deer. Turn a quote request into a task, then link the task to the customer’s deal.'),
    pair('تحتاج إلى استضافة بريد الشركة على نطاقك واجتماعات فيديو لما يصل إلى مئة مشارك.', 'You need hosted business email on your domain and video calls with up to 100 participants.'), [
      ['mail', 'تشمل Starter استضافة البريد المهني على نطاق الشركة.', 'Starter hosts business email on your company domain.'],
      ['storage', 'تشمل Starter مساحة تخزين مشتركة قدرها 30 غيغابايت لكل مستخدم.', 'Starter includes 30 GB of pooled storage per user.'],
      ['ai', 'تتضمّن Starter مساعد Gemini في Gmail.', 'Starter includes the Gemini assistant in Gmail.'],
    ], pair('يتطلب ربط Gmail حساباً قائماً. أضف تكلفة استضافة بريدك عند تقدير المجموع.', 'Deer connects to an existing mailbox. Include your email hosting cost if you keep both services.')),
};
