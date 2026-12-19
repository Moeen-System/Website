const pair = (ar, en) => ({ ar, en });
const point = (ar, en, bodyAr, bodyEn) => ({ title: pair(ar, en), body: pair(bodyAr, bodyEn) });
const shot = (name, width, height, ar, en) => ({ shot: name, width, height, alt: pair(ar, en) });
const block = (kind, title, items) => ({ kind, title, items });
const scene = (item, image) => ({ kind: 'scene', ...item, image });
const example = (title, ar, en, note) => ({ kind: 'example', title, quote: pair(ar, en), note });

const images = {
  task: shot('mod_tasks', 1200, 750, 'مهمة تظهر في مراحل مختلفة على لوحة دير', 'A task shown at different stages of the Deer board'),
  chat: shot('mod_chat', 1200, 750, 'نقاش في قناة المنتج يتضمّن رداً من الذكاء الاصطناعي', 'The product channel with a team discussion and an AI reply'),
  team: shot('setup_teams', 1424, 720, 'صفحة مشروع تجريبي في دير', 'A demo project page in Deer'),
  data: shot('workspace_data', 930, 670, 'مجلد الملفات الخاصة ومجلد ملفات مساحة العمل في دير', 'The private and workspace file folders in Deer'),
  meeting: shot('workspace_meetings', 1338, 968, 'قائمة الاجتماعات المقبلة في مساحة عمل تجريبية', 'Upcoming meetings in a demo workspace'),
  mail: shot('mod_mail', 1200, 750, 'رسالة بريدية وبجانبها مهمة لمتابعتها', 'An email alongside its follow-up task'),
  audit: shot('audit', 1520, 960, 'سجل التدقيق في مساحة عمل تجريبية', 'The audit log in a demo workspace'),
  skills: shot('workspace_skills', 1788, 878, 'قائمة المهارات المفعّلة وغير المفعّلة في مساحة تجريبية', 'Enabled and disabled skills in a demo workspace'),
  workspace: shot('setup_company', 1000, 716, 'إعداد مساحة عمل تجريبية في دير', 'A demo workspace setup in Deer'),
};

export const pageStories = {
  tasks: {
    blocks: [
      block('grid', pair('لوحة يرى منها الفريق كل شيء، وقائمة للتفاصيل', 'A board for the team, a list for the details'), [
        point('اللوحة', 'Board', 'المهام موزعة حسب حالتها. انقل المهمة حين يبدأ العمل أو ينتهي، فتبقى اللوحة صورة صادقة لما يحدث.', 'See work grouped by status. Move a task as work starts or finishes so the board reflects where the team stands.'),
        point('القائمة', 'List', 'المواعيد والأولويات سطراً سطراً. صفِّها لترى مهامك أنت، أو شغل فريق معيّن.', 'Scan dates and priorities across rows. Filter the list to focus on your tasks or a specific team.'),
        point('تفاصيل المهمة', 'Task details', 'افتح المهمة لترى وصفها ومرفقاتها وتعليقاتها. ومن يستلمها بعدك يجد القصة كاملة في المكان نفسه.', 'Open a task to see its description, attachments, and comments. Whoever picks it up can get the context in one place.'),
      ]),
      scene(point('راجع كل بند قبل الإطلاق', 'Work through a launch review', 'أنشئ مهمة لمراجعة شاشة الترحيب، وأرفق رابط التصميم، وحدّد المسؤول والموعد. ناقش التعديلات مع فريقك داخل المهمة، ثم غيّر حالتها بعد المراجعة.', 'Create a task to review the welcome screen, link the design, and set an owner and date. Discuss changes on the task and update its status after review.'), images.task),
      block('faq', pair('من يتابع ماذا؟', 'Who follows up?'), [
        point('كيف أعرف ما المطلوب مني؟', 'How do I find work assigned to me?', 'افتح «مهامي» لترى ما أُسند إليك، أو صفِّ القائمة حسب المسؤول لترى كيف توزّع الشغل.', 'Open My tasks to review your assignments, or filter by assignee to see how work is distributed.'),
        point('هل أقدر أن أتابع شغل فريق معيّن؟', 'Can I review work by team?', 'نعم. اختر الفريق من التصفية، أو افتح تبويب المهام في صفحته.', 'Yes. Filter by team or open the Tasks tab on that team’s page.'),
      ]),
    ],
  },
  chat: {
    blocks: [
      scene(point('من رسالة إلى مهمة يتابعها الجميع', 'From a channel message to a task', 'اتفق الفريق على مراجعة صفحة قبل نشرها؟ سجّل الاتفاق في مهمة، أو اذكر الذكاء الاصطناعي في القناة واطلب منه ذلك. وبعدها تأكد من المسؤول والموعد.', 'When the team agrees to review a page before publication, record what you agreed on as a task, or mention AI in the channel with the details. Check the owner and due date once the task is created.'), images.chat),
      block('rows', pair('لكل نقاش مكانه', 'Choose where to talk'), [
        point('القناة', 'Channel', 'للتحديثات التي يحتاج الفريق كله أن يقرأها. ثبّت فيها القرار أو الرابط الذي سيرجع إليه الجميع.', 'Share updates the team needs to see. Pin a decision or link that members will need again.'),
        point('الرسائل المباشرة', 'Direct messages', 'لسؤال سريع لزميل، أو لمراجعة شيء معه قبل أن تعرضه على الفريق.', 'Ask a teammate about a detail or review something together before sharing it with the team.'),
        point('المكالمات', 'Calls', 'حين يحتاج النقاش إلى كلام مباشر، افتح مكالمة من القناة. وبعدها اكتب فيها ما اتفق عليه الفريق.', 'Start a call from the channel when a discussion needs a conversation. Post what you agreed on in the channel afterward.'),
      ]),
    ],
  },
  teams: {
    blocks: [
      block('steps', pair('جهّز المشروع في ثلاث خطوات', 'Set up a project in three steps'), [
        point('اكتب ملخصاً', 'Write a brief', 'ما الذي يغطيه المشروع، وما الذي يحتاج أن يعرفه أي عضو جديد.', 'Describe what the project covers and what a new member should know.'),
        point('أضف الأعضاء واربط القناة', 'Add members and link the channel', 'أنشئ قناة من صفحة المشروع فتضم أعضاءه تلقائياً، أو اربط قناة موجودة وراجع أعضاءها من إعداداتها.', 'Create a channel from the project page to include its members, or link an existing channel and review its membership in channel settings.'),
        point('اجمع المهام والمستندات والملفات', 'Bring in tasks, docs and files', 'من تبويبات المشروع، ترى الشغل الجاري والمستندات والملفات التي يرجع إليها الكل.', 'Use the project tabs to review work in progress and find the docs and files people keep coming back to.'),
      ]),
      scene(point('نقطة بداية واضحة لكل عضو جديد', 'Give new members a starting point', 'يقرأ العضو الجديد الملخص، ثم يفتح المهام والقناة من الصفحة نفسها. وإذا تغيّر أعضاء المشروع، تتغير معهم قناته.', 'A new member can read the brief, then open tasks and chat from the same project page. Membership changes also carry over to a channel created for that project.'), images.team),
    ],
  },
  data: {
    image: images.data,
    blocks: [
      scene(point('ملفاتك وملفات مساحة العمل', 'Private and workspace files', 'ابدأ من المجلد الصحيح، وانظر من يراه قبل أن تنقل ملفاً أو تشاركه. وتقدر أن تعاين الملف أو تنزّله، وتغيّر اسمه أو مكانه إذا سمحت صلاحياتك.', 'Start in the right folder and review its access before moving or sharing anything. Preview or download files, and rename or move them when your permissions allow it.'), shot('ai_scene_library', 1324, 900, 'ملفات في مجلد عمل داخل دير', 'Files in a work folder in Deer')),
      block('rows', pair('كيف تجد الملف مرة ثانية؟', 'How do you find a file again?'), [
        point('من المجلد', 'From a folder', 'تنقّل بين المجلدات في «المستكشف»، أو اعرضها قائمةً لتقرأ الأسماء، أو شبكةً لتعرف الملف من شكله.', 'Browse folders in Explorer, scan filenames in List view, or use Grid view to recognize what you’re looking for.'),
        point('من القناة أو الفريق', 'From a channel or team', 'مرفقات القناة تجدها في مجلد باسمها داخل «الملفات»، وفي تبويب «الملفات» عند الفريق المرتبط بها. ومن يفتحها يحدده من يرى القناة.', 'Channel attachments appear in a folder named for the channel in Files and in the linked team’s Files tab. Channel permissions still determine who can open the attachments.'),
        point('من سؤال إلى الذكاء الاصطناعي', 'From a question to AI', 'في خطة برو، مع قاعدة المعرفة، اسأل الذكاء الاصطناعي عن أي تفصيل في ملف مفهرس يحق لك قراءته.', 'With the Pro knowledge base enabled, you can ask about details in an indexed file you’re allowed to read.'),
      ]),
    ],
  },
  meetings: {
    image: images.meeting,
    blocks: [
      block('timeline', pair('قبل الاجتماع، وأثناءه، وبعده', 'Before, during, and after the meeting'), [
        point('قبل الموعد', 'Before the meeting', 'حدّد المشاركين والوقت. وإذا أردت الجدولة عبر تقويمك، اختر تقويماً متصلاً تقدر أن تكتب فيه.', 'Pick the participants and time. Choose a connected calendar you can write to if you want to schedule through it.'),
        point('أثناء الاجتماع', 'During the meeting', 'ادخل من رابط الانضمام في تفاصيل الموعد. سجّل القرارات التي تحتاج متابعة، وحدّد مع الفريق من سيتابع كل واحد منها.', 'Open the join link from the event details. Note the decisions that need follow-up and agree who will own them.'),
        point('بعد الاجتماع', 'After the meeting', 'حوّل كل بند يحتاج تنفيذاً إلى مهمة، لها مسؤول وموعد، فيتابعها الفريق على اللوحة.', 'Create a task for each item that needs work and include an owner and due date so the team can track it on the board.'),
      ]),
      scene(point('تابع ما بعد اجتماع الإطلاق', 'Follow up on a launch meeting', 'قرر الفريق أن يختبر نموذج التسجيل ويراجع صفحة الأسعار؟ سجّل كل بند في مهمة مستقلة، وتابع الاثنين حتى يوم الإطلاق.', 'If the team decides to test signup and review pricing, track them as separate tasks. The team can see how both are progressing before launch.'), shot('mod_meetings', 1200, 750, 'اجتماع تجريبي تتفرّع منه مهام متابعة', 'A demo meeting with linked follow-up tasks')),
      block('faq', pair('اربط تقويمك أولاً', 'Connect a calendar before scheduling'), [
        point('أي حساب أربط؟', 'Which account do I connect?', 'Google Calendar أو تقويم Outlook للمواعيد. وروابط Google Meet وMicrosoft Teams تتوفر حسب التقويم وأذوناته. أما Zoom فيحتاج حساب Zoom متصلاً.', 'Use Google Calendar or Outlook Calendar for events. Google Meet and Microsoft Teams links depend on the calendar and its permissions. Zoom requires a connected Zoom account.'),
      ]),
    ],
  },
  mail: {
    image: shot('mail', 1200, 800, 'رسالة مفتوحة في بريد دير', 'An open message in Deer Mail'),
    blocks: [
      block('grid', pair('من البريد الوارد إلى مهام الفريق', 'From inbox to follow-up'), [
        point('اعثر على الرسالة', 'Find the message', 'ابحث في بريدك المتصل أو تنقّل بين مجلدات حسابك. وافتح المحادثة كاملة قبل أن ترد.', 'Search connected mail or browse the account folders. Open the thread to review previous replies before you respond.'),
        point('راجع قبل الإرسال', 'Review before sending', 'اكتب ردك أو احفظه مسودة. وقبل الإرسال، راجع المستلمين والمرفقات والحساب الذي ترسل منه.', 'Write a reply or save a draft. Check the recipients and attachments on the account you’re sending from.'),
        point('لا تضيّع ما يحتاج متابعة', 'Keep track of follow-ups', 'إذا كانت الرسالة تطلب شغلاً من الفريق، حوّلها إلى مهمة وأسندها لمن سيتابعها.', 'If the email calls for work from the team, record the request as a task and assign someone to follow up.'),
      ]),
      scene(point('تابع ملاحظات العميل مع فريقك', 'Track customer feedback on the board', 'وصلت ملاحظات العميل على العرض؟ أنشئ مهمة لمراجعتها، ولخّص فيها المطلوب، وحدّد موعداً للرد. وشارك المرفقات مع من يحتاجها حسب صلاحياته.', 'When feedback arrives on a proposal, create a review task. Summarize what the team needs to do and agree on a reply date. Share attachments with the people who need them, subject to access.'), images.mail),
    ],
  },
  architecture: {
    image: null,
    blocks: [
      block('pipeline', pair('ماذا يحدث بين طلبك والنتيجة؟', 'What happens between the request and the result?'), [
        point('طلب منك أو من الوكيل', 'Request from a person or agent', 'مثل إنشاء مهمة من اللوحة، أو طلبها من الذكاء الاصطناعي.', 'For example, create a task from the board or delegate it to AI.'),
        point('إجراء مشترك', 'Shared action', 'يحدد دير الإجراء، ويتأكد أن صاحب الطلب يحق له الوصول إلى السجل.', 'Deer resolves the action and checks the requester’s access to the record.'),
        point('موافقة عند الحاجة', 'Approval where required', 'إذا احتاج الإجراء قرار شخص، يعرض دير تفاصيله ولا ينفّذه قبل الموافقة.', 'Deer shows the details of actions that need a person’s decision before they run.'),
        point('نتيجة وسجل تدقيق', 'Result and audit record', 'تظهر النتيجة على السجل، ومعها من طلب ومن نفّذ.', 'The result appears on the record, with attribution for who requested and performed it.'),
      ]),
      scene(point('من أين يعرف الوكيل السياق؟', 'Where does the agent get its context?', 'حين تطلب مهمة من نقاش، يستفيد الوكيل من سياق المحادثة المتاح له. وفي خطة برو، تضيف قاعدة المعرفة البحث في المستندات التي يحق لك قراءتها.', 'When you ask for a task from a discussion, the agent can use the conversation context available to it. The Pro knowledge base adds search across documents you’re allowed to read.'), shot('app', 2080, 1300, 'قائمة مهام بجانب طلب أنشأ منه الذكاء الاصطناعي مهمة في مساحة تجريبية', 'A task list next to a task created by AI in a demo workspace')),
      scene(point('كل ما حدث تقدر أن تراجعه', 'Review what happened', 'سجل التدقيق يبيّن للمسؤول من نفّذ كل إجراء. والموافقات تبقى سارية مهما كانت الواجهة، حتى عبر اتصال MCP ضمن نطاقه.', 'An administrator can check who performed an action in the audit log. Approval requirements continue to apply across surfaces, including scoped MCP connections.'), images.audit),
    ],
  },
  mcp: {
    blocks: [
      {
        kind: 'matrix', title: pair('لكل اتصال صلاحياته', 'Every connection has its scopes'),
        headings: [pair('الصلاحية', 'Scope'), pair('ماذا تسمح به؟', 'What it allows')],
        rows: [
          [{ code: 'tasks:read' }, pair('قراءة المهام التي يسمح بها الاتصال.', 'List tasks the connection is permitted to read.')],
          [{ code: 'tasks:write' }, pair('إنشاء المهام وتعديلها ضمن نطاق الاتصال. والحذف يحتاج موافقة داخل دير.', 'Create or update tasks within the connection’s scope. Deletion requires approval in Deer.')],
          [{ code: 'docs:read · docs:write', verb: 'both' }, pair('قراءة المستندات التي تقدر أن تفتحها، أو كتابتها أيضاً.', 'Read the docs you can open, or write them too.')],
          [{ code: 'full', verb: 'full' }, pair('وصول كامل: كل ما تقدر عليه في دير، بحدود الذكاء الاصطناعي نفسها، وينتظر موافقتك قبل الإرسال أو الحذف أو تغيير الإعدادات. وهذا ما يستخدمه «ربط وكيل برمجة» مع Claude Code وCodex.', 'Full access: anything you can do in Deer, within the same limits as AI, waiting for your approval before sending, deleting or changing settings. Connect a coding agent uses this for Claude Code and Codex.')],
        ],
      },
      block('steps', pair('جهّز الاتصال من مساحة عملك', 'Set up a workspace connection'), [
        point('أنشئ اتصالاً من الإعدادات', 'Create a connection in Settings', 'يفتح المالك أو المشرف المخوّل صفحة MCP، ويختار الصلاحيات التي يحتاجها العميل.', 'An owner or authorized admin opens MCP settings and chooses the scopes the client needs.'),
        point('أضف الإعداد إلى العميل', 'Add the configuration to the client', 'احفظ الإعداد الذي يعرضه دير، فهو يظهر مرة واحدة فقط. واستخدم رابط مساحة العمل وترويسة المصادقة في عميل يدعم Streamable HTTP.', 'Save the one-time configuration shown in Deer. Use the workspace URL and authorization header in a client that supports Streamable HTTP.'),
        point('راجع الاتصال من وقت لآخر', 'Review the connection over time', 'راجع في سجل التدقيق ما نفّذه الاتصال، وألغِ بيانات اعتماده من قائمة الاتصالات حين لا تحتاجه.', 'Check what the connection performed in the audit log and revoke its credential when you no longer need it.'),
      ]),
      block('faq', pair('الموافقة على طلبات الحذف', 'Approving task deletion'), [
        point('ماذا يحدث إذا طلب العميل حذف مهمة؟', 'What happens when the client requests a task deletion?', 'تراجع الطلب في دير. وبعد موافقتك، يعيد العميل الطلب نفسه ومعه رقم الموافقة.', 'Review the request in Deer. After approval, the client retries the same request with its approval ID.'),
      ]),
    ],
  },
  skills: {
    blocks: [
      example(pair('مثال على مهارة لتلخيص اجتماع', 'Example skill for a meeting recap'), 'ابدأ بالقرارات. ثم بنود العمل، ومسؤول كل بند، وموعده إن اتفقنا عليه. واختم بالأسئلة التي بقيت مفتوحة.', 'Start with the decisions. Then list the action items, each owner, and the due date if one was agreed. End with the questions still open.', pair('احفظ تعليمات الشغل المتكرر باسم سهل، مثل «ملخص الاجتماع».', 'Save recurring instructions under a recognizable name, such as “Meeting recap.”')),
      scene(point('اختر التعليمات مع كل طلب', 'Choose instructions for each request', 'ابدأ الطلب من قائمة المهارات، أو اختر أكثر من مهارة في محرر الذكاء الاصطناعي، ثم اكتب ما تريده هذه المرة.', 'Start a request from the skills list or select multiple skills in the AI composer. Then describe what you want to get done this time.'), images.skills),
      block('rows', pair('متى تفيدك المهارة؟', 'When is a skill useful?'), [
        point('حين تتكرر الصيغة', 'For a recurring format', 'حين تريد الشكل نفسه كل مرة، مثل ملخص الاجتماع أو مراجعة المهام الأسبوعية.', 'Use a skill when a meeting recap or weekly task review needs the same format each time.'),
        point('حين تتغير طريقة الشغل', 'When the workflow changes', 'حدّث التعليمات أو عطّل المهارة إذا لم تعد تناسبك. والإجراءات تبقى خاضعة للصلاحيات والموافقات المعتادة.', 'Update the instructions or disable the skill if it’s no longer useful. Actions still follow the usual permissions and approvals.'),
      ]),
    ],
  },
  integrations: {
    blocks: [
      block('providers', pair('اختر التطبيق حسب ما تحتاجه', 'Choose the app for the work you need'), [
        { logo: 'gmail', ...point('Gmail', 'Gmail', 'بعد ربط حسابك، اقرأ رسائلك واكتب ردودك من بريد دير.', 'Read threads and write replies in Deer Mail after connecting your account.') },
        { logo: 'outlook', ...point('Outlook', 'Outlook', 'اربط بريد Outlook، واعرض مواعيدك، وجدول اجتماعات في التقاويم التي تقدر أن تعدّلها.', 'Connect Outlook Mail, or view calendar events and schedule on calendars you can edit.') },
        { logo: 'google_calendar', ...point('Google Calendar', 'Google Calendar', 'اعرض مواعيدك واختر تقويماً للجدولة. ورابط Google Meet يظهر إذا كان التقويم يسمح به.', 'View events and choose a scheduling calendar. Google Meet links are available when the calendar allows them.') },
        { logo: 'zoom', ...point('Zoom', 'Zoom', 'أنشئ رابط Zoom لأي اجتماع، بعد ربط حساب يسمح بإنشاء الاجتماعات.', 'Create a Zoom meeting link after connecting an account with meeting creation access.') },
      ]),
      block('steps', pair('من الدليل إلى حساب مربوط', 'From the directory to a connected account'), [
        point('افتح تفاصيل التطبيق', 'Open the app details', 'اطّلع على ما يتيحه التطبيق وحالة ربطه قبل أن تبدأ.', 'Check the listed use cases and the current connection status before you start.'),
        point('راجع ما يطلبه مزوّد الخدمة', 'Review the provider’s permissions', 'اختر الحساب، وراجع الأذونات التي يحتاجها ما تريد فعله.', 'Choose the account and review the permissions needed for the workflow you want.'),
        point('ارجع إلى شغلك', 'Return to the workspace', 'افتح البريد أو الاجتماعات واستخدم الحساب المربوط. وبعض الخيارات تعتمد على الأذونات التي منحها المزوّد.', 'Open Mail or Meetings to use the connected account. Some options depend on permissions the provider granted.'),
      ]),
    ],
  },
  about: {
    blocks: [
      block('prose', pair('ما الذي نحاول تغييره في يوم عملك؟', 'What are we trying to change about the workday?'), [
        point('من النقاش إلى التنفيذ', 'From discussion to follow-through', 'كثير من العمل يبدأ برسالة أو اجتماع وينتهي عند شخص يحتاج إلى معرفة ما عليه. نبني دير ليبقى القرار قريباً من المهمة والملفات التي يحتاجها من سينفّذها.', 'A lot of work starts in a message or meeting and ends up with someone who needs to know what to do. We build Deer so the decision stays close to the task and the files the owner will need.'),
        point('العربية في تفاصيل العمل', 'Arabic in everyday work', 'تبدأ واجهة دير بالعربية، وتدعم الإنجليزية أيضاً. يمكن لأعضاء الفريق استخدام اللغة المناسبة لهم وهم يعملون على المهام والمحادثات نفسها.', 'Deer starts with Arabic and also supports English. Teammates can use the language that works for them while sharing the same tasks and conversations.'),
      ]),
      scene(point('فريق بشري ووكيل يتشاركان السجلات', 'People and agents work on the same records', 'تجمع البنية الهجينة بين العمل من الواجهة وتفويضه إلى الوكيل. تبقى الصلاحيات والموافقات جزءاً من الإجراء، ويمكن للمسؤول مراجعة التنفيذ.', 'The hybrid architecture supports work from the interface and delegation to an agent. Permissions and approvals stay with the action, and administrators can review its execution.'), images.workspace),
    ],
  },
  support: {
    blocks: [
      {
        kind: 'resources', title: pair('بمَ نساعدك؟', 'What do you need help with?'),
        items: [
          { href: 'https://app.deerapp.co/', ...point('الدخول إلى مساحة العمل', 'Access your workspace', 'سجّل الدخول بالبريد الذي استقبل دعوة فريقك. اطلب من مسؤول المساحة مراجعة الدعوة إذا تعذّر فتحها.', 'Sign in with the email that received your team’s invitation. If the invite won’t open, ask the workspace admin to check it.') },
          { href: '/#download', ...point('تنزيل التطبيق', 'Download the app', 'اختر نسخة سطح المكتب المناسبة لجهازك من صفحة التنزيل.', 'Choose the desktop build for your device from the downloads section.') },
          { href: '/ai/integrations/', ...point('ربط البريد أو التقويم', 'Connect mail or a calendar', 'تحقّق من الحساب والأذونات المطلوبة للتكامل الذي تريد ربطه.', 'Check the account and provider permissions required for the integration you want.') },
          { href: '/#faq', ...point('أسئلة عن النسخة التجريبية', 'Questions about the beta', 'راجع تفاصيل البدء والحساب واستضافة البيانات.', 'Look up how to get started, account details, and where data is hosted.') },
        ],
      },
      block('faq', pair('الوصول والصلاحيات', 'Access and permissions'), [
        point('لماذا لا يظهر لي ملف شاركه زميلي؟', 'Why can’t I open a file a teammate shared?', 'تحقّق من مساحة العمل التي فتحتها، واطلب من صاحب الملف مراجعة صلاحيات المجلد أو القناة التي أُرفق بها.', 'Check which workspace you’re in and ask the owner to review access to the folder or the channel where it was attached.'),
        { href: '/changelog/', ...point('أين أراجع ما تغيّر في الإصدار؟', 'Where do I see what changed in a release?', 'يعرض سجل التحديثات الميزات والتحسينات والإصلاحات لكل إصدار منشور.', 'The changelog lists new features, improvements, and fixes for each published release.') },
      ]),
    ],
  },
  join: {
    blocks: [
      block('prose', pair('ما الذي نبنيه الآن؟', 'What are we building now?'), [
        point('مساحة عمل تبدأ بالعربية', 'An Arabic-first workspace', 'نهتم بوضوح الواجهة والكتابة في المحادثات والمهام، ونعمل على أن يبقى الاستخدام طبيعياً عند تبديل اللغة واتجاهها.', 'We care about clear interfaces and writing in chat and tasks, and about making the workspace feel natural when the language and direction change.'),
        point('وكلاء يمكن متابعة عملهم', 'Agents whose work you can follow', 'نبني طرقاً لتفويض العمل ومراجعة الإجراءات ونتائجها من السجلات التي يستخدمها الفريق كل يوم.', 'We’re building ways to delegate work and review actions and their results on the records teams already use.'),
      ]),
      block('notice', pair('فرص التوظيف', 'Open roles'), [
        point('سنعلن الفرص هنا', 'We’ll announce openings here', 'عند نشر فرصة، ستجد تفاصيل الدور وطريقة التقديم في هذه الصفحة.', 'When a role opens, this page will include the role details and how to apply.'),
      ]),
    ],
  },
  conversations_post: {
    blocks: [
      block('prose', pair('قبل أن تغلق النقاش', 'Before the discussion ends'), [
        point('اتفق مع الفريق على معنى الإنجاز', 'Agree on what done means', 'إذا وصلتك ملاحظات على صفحة الأسعار، حدّد ما الذي يحتاج إلى مراجعة. قد يكون المطلوب تدقيق الأرقام أو تعديل شرح الخطة أو مراجعة النسخة العربية. اذكر المطلوب في عنوان المهمة.', 'If feedback arrives on a pricing page, agree on what needs checking. It might be the numbers, the plan description, or the Arabic copy. Put that outcome in the task title.'),
        point('اجمع ما يحتاج إليه من سيتابع', 'Give the owner what they need', 'أضف رابط الصفحة وملف الملاحظات وحدّد المسؤول وموعد المراجعة. إذا كان القرار موزّعاً على رسائل عدة، لخّصه في وصف المهمة.', 'Add the page link and the notes, then set an owner and a review date. If the decision spans several messages, summarize it in the task description.'),
        point('أعد النتيجة إلى النقاش', 'Bring the result back to the discussion', 'بعد المراجعة، حدّث حالة المهمة وشارك النتيجة في القناة. سيجد من يعود إلى النقاش القرار والمتابعة في مكانهما.', 'After review, update the task status and share the result in the channel. Anyone returning to the discussion can see what was decided and how it turned out.'),
      ]),
      example(pair('صيغة تستخدمها مع الفريق', 'A format you can use'), 'راجعي أرقام صفحة الأسعار قبل النشر. قارنيها بالملف المرفق وضعي ملاحظاتك على المهمة قبل الخميس.', 'Review the pricing figures before publication. Compare them with the attached file and leave your notes on the task by Thursday.'),
    ],
  },
  approvals_post: {
    image: null,
    blocks: [
      block('prose', pair('قرار صغير قد يغيّر ما يراه الفريق', 'A small decision can change what a team sees'), [
        point('اقرأ الطلب من جهة من سيتأثر به', 'Read the request from the affected person’s perspective', 'إذا اقترح الوكيل نقل مجلد، راجع المجلد المقصود ومن يستطيع فتحه في وجهته الجديدة. وإذا طلب حذف مهمة، راجع المهمة نفسها قبل الموافقة.', 'If an agent proposes moving a folder, check which folder it means and who can access it at the destination. If it requests a deletion, review the task before approving.'),
        point('عدّل الطلب إن تغيّر القرار', 'Update the request when the decision changes', 'قد تكتشف أن العمل المطلوب يخصّ ملفاً واحداً. ارفض الطلب الأول واطلب من الوكيل التعامل مع الملف المقصود فقط.', 'You may find the work only concerns one file. Reject the first request and ask the agent to act on the specific file.'),
        point('تحقّق من النتيجة', 'Check the result', 'بعد الموافقة والتنفيذ، افتح السجل الذي تغيّر أو ارجع إلى سجل التدقيق إذا كانت لديك صلاحية مراجعته.', 'After approval and execution, open the record that changed or check the audit log if you have access.'),
      ]),
      scene(point('سجل تعود إليه متى احتجت', 'A record you can return to', 'يبيّن السجل من طلب الإجراء ومن نفّذه. يساعد ذلك عند مراجعة قرار بعد انتهاء المحادثة.', 'The log records who requested and performed the action. That helps when reviewing a decision after the conversation is over.'), images.audit),
    ],
  },
  meetings_post: {
    blocks: [
      block('timeline', pair('تبدأ المتابعة حين ينتهي النقاش', 'The end of the meeting starts the follow-up'), [
        point('سمِّ القرار', 'Name the decision', 'قبل المغادرة، اتفق مع الفريق على ما تقرّر فعله. في اجتماع إطلاق مثلاً، قد يقرّر الفريق اختبار التسجيل قبل دعوة المستخدمين.', 'Before leaving, agree on what you’re doing. In a launch meeting, the team might decide to test signup before inviting users.'),
        point('اكتب كل متابعة في مهمة', 'Give each follow-up a task', 'اجعل لكل مهمة مسؤولاً وموعداً. افصل مراجعة نص رسالة الدعوة عن اختبار التسجيل حتى يمكن متابعة تقدم كل بند.', 'Give each task an owner and date. Track invitation copy review separately from the signup test so each item can progress on its own.'),
        point('راجع البنود قبل الموعد التالي', 'Review the work before the next meeting', 'افتح اللوحة قبل الاجتماع التالي واسأل عما لا يزال عالقاً. خصّص وقت النقاش للقرارات التي تحتاج إلى الفريق الآن.', 'Open the board before the next meeting and check what’s still blocked. Save discussion time for the decisions that need the team now.'),
      ]),
      scene(point('ما الذي ينتظر متابعتك؟', 'What needs follow-up?', 'تساعدك مهمة مكتوبة بوضوح على استئناف العمل بعد الاجتماع ومعرفة من يتولّاه.', 'A clear task helps you pick up the work after the meeting and see who owns it.'), images.task),
    ],
  },
};
