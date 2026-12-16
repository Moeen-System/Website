const pair = (ar, en) => ({ ar, en });

// Selected paid plans, USD cents per seat per month with annual billing.
// Each row links to the Deer guide that documents the claimed workflow.
const strengths = {
  slack: pair('كل وعد في قناة المبيعات يحتاج إلى مسؤول وموعد وسجلّ صفقة. في دير يستطيع مسؤول الحساب متابعة الثلاثة دون انتظار تحديث من زميله.', 'Your account managers need to trace sales promises from a channel message to an owner, a due date and a deal record.'),
  pumble: pair('فريقك يقضي وقتًا في نقل القرارات بين المحادثات وأداة المشاريع. جرّب نقل قناة عامة واحدة وتحويل آخر قرار فيها إلى مهمة.', 'Your team copies decisions from chat into a project tool. Try importing one public channel and assigning its most recent decision.'),
  linear: pair('يحتاج الدعم والمطوّرون إلى متابعة البلاغ نفسه. يستطيع الدعم الرجوع إلى المهمة، ويصل المطوّر منها إلى طلب الدمج والفحوص.', 'Support and Engineering need a shared record of the bug. Support can track the task while a developer follows the linked pull request and checks.'),
  notion: pair('تحتاج إلى الرجوع إلى نصّ القرار وتنفيذه. جرّب في برو البحث عن شرط في عرض مورّد ومراجعة المصدر قبل توزيع العمل في القناة.', 'Your team needs to act on the original wording. On Pro, look up a supplier condition, check its citation and assign the work from chat.'),
  asana: pair('يتابع فريق المبيعات والتنفيذ التسليم نفسه. اربط المهمة بالصفقة ليعرف مسؤول الحساب موعد التسليم قبل مكالمة العميل.', 'Sales and delivery share a deadline. Link the task to its deal so the account owner can check the date before calling the customer.'),
  trello: pair('تحتاج إلى رؤية كل المتابعات عند فتح سجل العميل. اربط مهمة عرض السعر بالصفقة حتى يجدها أي زميل يتولّى الحساب.', 'A new account owner needs to find every open follow-up for a buyer. Link the quote task to the deal and check it from the customer record.'),
  clickup: pair('تحتاج إلى ربط إدارة الموظفين بالعمل اليومي. راجع طلب الإجازة من سجلّ الموظف، ثم أعد توزيع العمل مع زملائه.', 'You want employee records and project delivery together. Review a leave request against the employee balance, then redistribute work with the team.'),
  google_workspace: pair('لديك بريد مهني وتحتاج إلى متابعة ما يحدث بعد وصول الرسالة. جرّب ربط طلب العميل بمهمة وصفقة مع إبقاء Gmail لاستضافة البريد.', 'Your email is already hosted. You need to track the work that follows each request. Keep Gmail and connect the incoming quote to a task and deal.'),
};

const topics = {
  chat: ['workspace/chat', pair('القرار في القناة', 'Channel decisions'), pair('حوّل رسالة إلى مهمة وارجع إلى النقاش الأصلي منها.', 'Turn a message into an assigned task with a link back to the discussion.')],
  storage: ['admin/billing', pair('مساحة الملفات', 'File storage'), pair('تشمل بلس 5 غيغابايت لكل مقعد وبرو 10 غيغابايت، يتشاركها الفريق.', 'Plus pools 5 GB per seat and Pro pools 10 GB per seat across the workspace.')],
  tasks: ['workspace/tasks', pair('تنفيذ العمل', 'Delivery'), pair('وزّع المهام الفرعية على الفريق وتابع الحالة والموعد على اللوحة.', 'Split the work into subtasks, assign owners and track deadlines on a board.')],
  mail: ['workspace/mail', pair('طلبات العملاء', 'Customer requests'), pair('اربط Gmail أو Outlook وحوّل طلب العميل إلى مهمة من الرسالة نفسها.', 'Connect Gmail or Outlook and make a task directly from the customer’s email.')],
  crm: ['workspace/crm', pair('متابعة المبيعات', 'Sales follow-up'), pair('افتح الصفقة وأنشئ مهمة متابعة مرتبطة بها أو اربط مهمة موجودة.', 'Open the deal and assign a follow-up task or link an existing one to the record.')],
  code: ['workspace/engineering', pair('تسليم الإصدار', 'Shipping software'), pair('اربط طلب الدمج بمهمة الفريق وراجع نتائج الفحوص من دير.', 'Link a GitHub or GitLab pull request to a team task and review the checks in Deer.')],
  people: ['workspace/people', pair('إدارة الموظفين', 'People operations'), pair('راجع طلب الإجازة ورصيد الموظف ثم وافق أو ارفض من سجل الطلب.', 'Review a leave request against the employee’s balance and record your decision.')],
  ai: ['ai/approvals', pair('إجراءات AI', 'AI actions'), pair('عند إرسال بريد خارجي، يعرض AI الرسالة عليك للموافقة ويسجّل القرار.', 'Review an outgoing email before AI sends it. Deer records the approval decision.')],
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
    differences: rows.map(([key, ar, en]) => {
      const [guide, topic, deer] = topics[key];
      return { guide, topic, deer, other: pair(ar, en) };
    }),
  };
}

export const comparisonPages = {
  slack: compare('slack', 'Slack', 'Pro', 725, 'https://slack.com/pricing', 'blocks/chat_to_task',
    pair('حوّل ما اتفقتم عليه في القناة إلى مهمة. حين تسأل المبيعات عن موعد التسليم، تجد المتابعة على الصفقة نفسها.', 'Turn a promise in chat into a task. When Sales asks about delivery, they can check the follow-up on the deal itself.'),
    pair('يعتمد فريقك على قنوات مشتركة مع شركاء خارجيين ولديه أدوات منفصلة لإدارة المشاريع والمبيعات.', 'You work in shared channels with outside partners and already have dedicated project and sales tools.'), [
      ['chat', 'تجمع قوائم Slack المهام داخل مساحة المحادثات.', 'Slack Lists organizes tasks inside the chat workspace.'],
      ['crm', 'تستقبل تحديثات أدوات مثل Salesforce عبر التكاملات.', 'App integrations bring updates from tools such as Salesforce into Slack.'],
      ['ai', 'تتضمّن Pro ملخّصات للمحادثات والاجتماعات.', 'Pro includes AI summaries for conversations and meetings.'],
    ]),
  pumble: compare('pumble', 'Pumble', 'Pro', 249, 'https://pumble.com/pricing', 'high_class/launch_project',
    pair('انقل قنواتك العامة من Pumble، ثم وزّع العمل الذي اتفقتم عليه وتابع تقدّم المشروع مع الفريق.', 'Bring your public channels from Pumble, assign the work you discussed and follow the project through delivery.'),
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
    pair('اكتبوا مواصفات المنتج معًا. حوّلوا ملاحظات القناة إلى مهام، ثم ارجعوا إلى الملف الذي استند إليه القرار.', 'Write the brief together, turn channel feedback into tasks and trace a decision back to the original file.'),
    pair('تريد إنشاء مواقع ونماذج عامة وبناء قواعد بيانات بطرق عرض مخصّصة.', 'Your priority is publishing sites and forms or building custom database views.'), [
      ['docs', 'يمكن نشر الصفحات كمواقع وتخصيص النماذج ضمن Plus.', 'Plus includes custom forms and sites built from pages.'],
      ['tasks', 'تنظّم قواعد البيانات المهام والمهام الفرعية والعلاقات بينها.', 'Databases support tasks, subtasks and dependencies.'],
      ['kb', 'تعرض Plus تجربة لميزات الذكاء الاصطناعي مثل تعبئة قواعد البيانات.', 'Plus lists a trial of AI capabilities such as database autofill.'],
    ]),
  asana: compare('asana', 'Asana', 'Starter', 1099, 'https://asana.com/pricing', 'high_class/board',
    pair('حوّل طلبًا من قناة الفريق إلى مهمة على اللوحة، واربطها بصفقة العميل ليتابعها فريق المبيعات.', 'Take a request from the team channel to the project board, then link it to a deal so Sales can follow along.'),
    pair('تحتاج إلى مخططات غانت ونماذج لاستقبال الطلبات ولوحات تقارير للمشاريع.', 'You rely on Gantt charts, intake forms and project reporting dashboards.'), [
      ['chat', 'تجمع Starter الطلبات عبر نماذج وتتيح أتمتة العمل.', 'Starter provides forms for intake and automations to route work.'],
      ['tasks', 'تتوفّر طرق عرض الجدول الزمني وغانت وتقارير المشاريع.', 'Starter includes Timeline, Gantt views and reporting dashboards.'],
      ['crm', 'يمكن تخصيص بيانات المشروع باستخدام الحقول والقوالب.', 'Custom fields and templates adapt projects to your process.'],
    ]),
  trello: compare('trello', 'Trello', 'Standard', 500, 'https://trello.com/pricing', 'high_class/followups',
    pair('أضف إلى لوحة المهام سجلًا لكل صفقة. يعرف زميلك من تواصل مع العميل ومتى يحين الرد التالي.', 'Give each deal its own record alongside your task board. Your team can see who followed up and when the next reply is due.'),
    pair('تفضّل إدارة العمل بالبطاقات والقوائم وتحتاج إلى نسخ متزامنة من البطاقة بين اللوحات.', 'You prefer a card-based workflow and want to mirror the same card across boards.'), [
      ['mail', 'تتيح Standard التقاط المهام من البريد وSlack.', 'Standard captures to-dos from email and Slack.'],
      ['tasks', 'توفّر لوحات بلا حد وقوائم تحقّق متقدّمة ومزامنة البطاقات.', 'Standard includes unlimited boards, advanced checklists and card mirroring.'],
      ['crm', 'تضيف حقولًا مخصّصة إلى البطاقات وتحفظ عمليات البحث.', 'Cards support custom fields and saved searches.'],
    ]),
  clickup: compare('clickup', 'ClickUp', 'Core', 900, 'https://clickup.com/pricing', 'high_class/approval',
    pair('اجمع العمل اليومي مع طلبات الموظفين. راجع إجازة زميلك ووزّع مهامه واطلب من AI تحضير رسالة للعميل قبل إرسالها.', 'Plan coverage when a colleague takes leave. Check their balance, reassign tasks and review the customer email AI prepares.'),
    pair('يعتمد فريقك على نماذج ومخططات غانت وأنواع مهام مخصّصة وأتمتة متكرّرة.', 'Your team relies on forms, Gantt charts, custom task types and recurring automations.'), [
      ['people', 'يمكن إعداد مسار للطلبات باستخدام النماذج والحقول المخصّصة.', 'Forms and custom fields let you configure a request workflow.'],
      ['tasks', 'تتضمّن Core مخططات غانت ومحادثات وتتبع الوقت.', 'Core includes Gantt charts, Chat and time tracking.'],
      ['ai', 'تعرض Core تجربة ClickUp Brain وأرصدة مشتركة للفريق.', 'Core lists a ClickUp Brain trial and pooled credits.'],
    ], pair('نعتمد سعر Core السنوي المعروض وهو 9 دولارات، وتعرض الصفحة 12 دولارًا كسعر اعتيادي.', 'We use the displayed Core annual rate of $9. ClickUp also lists a regular price of $12.')),
  google_workspace: compare('google_workspace', 'Google Workspace', 'Starter', 700, 'https://workspace.google.com/pricing', 'home/email',
    pair('احتفظ ببريد Gmail واربطه بدير. حوّل طلب عرض السعر إلى مهمة، ثم اربطها بصفقة العميل.', 'Keep Gmail and connect it to Deer. Turn a quote request into a task, then link the task to the customer’s deal.'),
    pair('تحتاج إلى استضافة بريد الشركة على نطاقك واجتماعات فيديو لما يصل إلى مئة مشارك.', 'You need hosted business email on your domain and video calls with up to 100 participants.'), [
      ['mail', 'تشمل Starter استضافة البريد المهني على نطاق الشركة.', 'Starter hosts business email on your company domain.'],
      ['storage', 'تشمل Starter مساحة تخزين مشتركة قدرها 30 غيغابايت لكل مستخدم.', 'Starter includes 30 GB of pooled storage per user.'],
      ['ai', 'تتضمّن Starter مساعد Gemini في Gmail.', 'Starter includes the Gemini assistant in Gmail.'],
    ], pair('يتطلب ربط Gmail حسابًا قائمًا. أضف تكلفة استضافة بريدك عند تقدير المجموع.', 'Deer connects to an existing mailbox. Include your email hosting cost if you keep both services.')),
};
