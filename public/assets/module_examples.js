// Product walkthroughs use localized captures from the Madar workspace.
const step = (icon, title, body, image, alt) => ({ icon, title, body, image, alt });
const feature = (title, body, image, alt, href, link) => ({ title, body, image, alt, href, link });

export const moduleExamples = {
  tasks(t) {
    const sources = [
      {
        icon: 'chat', title: t('من محادثة', 'From chat'),
        body: t('سألت سارة في قناة المنتج من سيعدّ خطة الإطلاق. حوّل رسالتها إلى مهمة وأسندها إلى خالد. تستطيع سارة متابعة الحالة من رسالتها، ويستطيع خالد الرجوع إلى النقاش من المهمة.', 'Sara asks who can prepare the launch plan. Turn her message into a task for Khalid. Sara can check the status in chat, and Khalid can open the discussion from the task.'),
        image: 'blocks/chat_to_task',
        alt: t('رسالة سارة في قناة المنتج مرتبطة بمهمة خالد لإعداد خطة الإطلاق التجريبي', 'Sara’s message in the product channel linked to Khalid’s launch plan task, APP-144'),
      },
      {
        icon: 'mail', title: t('من البريد', 'From email'),
        body: t('طلب عميل تعديلات على عرض السعر. اختر «إلى مهمة» من رسالته وحدّد موعد الرد. يعود زميلك إلى البريد الأصلي ليقرأ الملاحظات قبل تعديل العرض.', 'A customer asks for changes to a proposal. Choose To task in Mail and set a deadline for the reply. Your teammate can open the original email to check each request.'),
        image: 'products/mail_totask',
        alt: t('إنشاء مهمة من ملاحظات العميل على عرض الاشتراك السنوي', 'A task draft beside the customer’s email about an annual plan proposal'),
      },
      {
        icon: 'code', title: t('من GitHub أو GitLab', 'From GitHub or GitLab'),
        body: t('وصل بلاغ عن صعوبة قراءة رمز التحقّق في الوضع الداكن. حوّله إلى مهمة في مشروع التطبيق وحدّد موعد الإصلاح. عندما تنجز المهمة، يُغلق البلاغ المرتبط بها أيضًا.', 'Someone reports that verification codes are hard to read in dark mode. Plan the issue as a project task and set a deadline. Completing the task closes the linked issue too.'),
        image: 'product_views/layer_issue',
        alt: t('بلاغ عن شاشة رمز التحقّق مع خيار تحويله إلى مهمة', 'A dark mode issue with the option to plan it as a task'),
      },
    ];
    return {
      symbol: 'tasks', heading: t('ارجع إلى أصل الطلب من المهمة', 'Keep the original request close.'),
      sources,
      features: [
        feature(t('سجّل وقتك على كل مهمة', 'Track time on each task.'),
          t('شغّل المؤقّت من المهمة أو سجّل الوقت لاحقًا. راجع ساعات الأسبوع حسب المشروع وصدّرها لإعداد الفاتورة.', 'Start a timer on the task or log your hours later. Review the week by project and export the entries for invoicing.'),
          'products/tasks_detail', t('سجّل خالد ثلاث ساعات ونصف على خطة الإطلاق في جلستين', 'Two time entries totaling three and a half hours on the beta launch plan'),
          '#track-time', t('دليل تسجيل الوقت', 'How time tracking works')),
        feature(t('راجع خطة الإطلاق مع AI', 'Review the launch with AI.'),
          t('اطلب من AI في قناة المشروع مراجعة ما تبقّى وإنشاء المهام الناقصة. يرى الفريق ردّه في القناة، ويمكنك إسناد المهام الجديدة إلى زملائك.', 'Ask AI in the project channel what’s left before launch. It can create missing tasks and post a recap for the team.'),
          'products/chat_ai', t('يذكر AI ما تبقّى وينشئ مهمة لكتابة نصوص شاشات الترحيب', 'AI flags the remaining launch work and creates a task to write onboarding copy'),
          '/ai/assistant/', t('تعرّف على AI في دير', 'Explore Deer AI')),
      ],
      end: t('أنشئ أول مهمة لفريقك', 'Create your team’s first task.'),
    };
  },
  chat(t) {
    return {
      symbol: 'chat', heading: t('كيف يراجع الفريق شاشة الدخول؟', 'Review a new sign-in screen.'),
      sources: [
        step('hash', t('اجمع الملاحظات في القناة', 'Collect feedback in a channel'),
          t('تنشر سارة التصميم في قناة المنتج. يردّ عمر على الرسالة نفسها، فيقرأ المصمّم اقتراحاته مع التصميم الذي يقصده.', 'Sara posts the design in the product channel. Omar replies directly to that message. The designer can jump from his suggestions to the screen he reviewed.'),
          'products/chat_channel', t('سارة وعمر يناقشان تسجيل الدخول في قناة المنتج', 'Sara and Omar discussing sign-in in the product channel')),
        step('chat', t('راجع التفاصيل مع زميل', 'Check a detail in private'),
          t('قبل إعلان الموعد، أرسل خطة النسخة التجريبية إلى سارة في رسالة مباشرة واسألها إن كان هناك متّسع لتعديل الشاشة.', 'Before announcing a date, send Sara the beta plan in a direct message and check if there’s time to revise the screen.'),
          'products/chat_dm', t('خطة الإطلاق في محادثة مباشرة مع سارة', 'A direct conversation with Sara about the beta plan')),
        step('meetings', t('اعرض الشاشة في مكالمة', 'Walk through the design live'),
          t('ابدأ مكالمة من القناة وشارك شاشتك. جرّب تسجيل الدخول أمام زملائك ليروا أين يتوقّف المستخدم.', 'Start a huddle in the channel. Share your screen and try signing in so everyone can see exactly where a user gets stuck.'),
          'high_class/huddle', t('مكالمة الفريق في دير', 'A team huddle in Deer')),
      ],
      features: [
        feature(t('أسند التعديل من الرسالة', 'Give the request an owner.'),
          t('حوّل طلب سارة إلى مهمة لها موعد ومسؤول. تبقى الرسالة مرتبطة بالمهمة فيستطيع خالد مراجعة ما طلبته.', 'Turn Sara’s request into a task with a due date. Khalid can follow the link back to her message for the original details.'),
          'blocks/chat_to_task', t('مهمة إعداد الخطة مرتبطة برسالة في القناة', 'Launch plan task linked to a channel message'), '/product/tasks/', t('استكشف المهام', 'Explore Tasks')),
        feature(t('لخّص النقاش لمن فاته', 'Catch up after a day away.'),
          t('اذكر AI في القناة واسأله عمّا تبقّى للإطلاق. إذا غابت مهمة كتابة نصوص الترحيب، اطلب منه إنشاءها.', 'Mention AI in the channel and ask what’s left before launch. If nobody has picked up the welcome copy, ask it to create the task.'),
          'products/chat_ai', t('ملخّص الإطلاق ومهمة جديدة لنصوص الترحيب', 'AI recap with a new onboarding copy task'), '/ai/assistant/', t('تعرّف على AI في دير', 'Explore Deer AI')),
      ],
      end: t('افتح قناة لمشروعك القادم', 'Start a channel for your next project.'),
    };
  },
  teams(t) {
    return {
      symbol: 'board', heading: t('أطلع زميلًا جديدًا على خطة الإطلاق', 'Bring a new teammate up to speed.'),
      sources: [
        step('book', t('ابدأ بملخّص المشروع', 'Start with the brief'),
          t('يقرأ عمر هدف النسخة التجريبية، ثم يراجع آخر نشاط ليعرف ما تغيّر منذ انضمامه إلى الفريق.', 'Omar reads the goal of the beta, checks the project status and scans recent activity for changes since he joined.'),
          'products/team_summary', t('ملخّص مشروع التطبيق وحالته وآخر نشاط', 'App project brief, status and recent activity')),
        step('tasks', t('حدّد ما يحتاج إلى مراجعة', 'Find the next review'),
          t('افتح مهام المشروع مع عمر. راجعا من يتولّى شاشة الدخول وما تبقّى قبل أن يبدأ اختبار التطبيق.', 'Open the project tasks together. Check who owns the sign-in review and what needs to happen before Omar can test the app.'),
          'products/team_tasks', t('مهام مشروع إطلاق التطبيق', 'Tasks for the app launch')),
        step('grid', t('قارن تقدّم المشاريع', 'Compare projects'),
          t('ارجع إلى قائمة المشاريع وقارن تقدّم التطبيق ببوابة المورّدين قبل أن توزّع وقت الفريق بينهما.', 'Compare progress on the app and the supplier portal before splitting the team’s time between them.'),
          'products/teams_list', t('مشاريع مساحة العمل ونسب الإنجاز', 'Workspace projects and their progress')),
      ],
      features: [
        feature(t('احفظ المواصفات مع المشروع', 'Keep the spec with the project.'),
          t('اكتب خطوات تسجيل الدخول في مستند المشروع. يجدها من يختبر الشاشة في المكان الذي يتابع فيه مهامه.', 'Write the sign-in flow in a project doc. The person testing it can find the steps in the same project as their tasks.'),
          'home/writing', t('مواصفات تسجيل الدخول من الجوال', 'Mobile sign-in specification'), '/product/docs/', t('استكشف المستندات', 'Explore Docs')),
        feature(t('ناقش العمل من صفحة المشروع', 'Open the channel beside your work.'),
          t('اربط قناة المنتج بالمشروع وافتحها بجانب المهام. اسأل عن موعد المراجعة من دون أن تغادر الصفحة.', 'Link the product channel and open it beside the project. Ask when the design will be ready while the task list is still in view.'),
          'products/chat_channel', t('نقاش في قناة المنتج', 'A conversation in the product channel'), '/product/chat/', t('استكشف المحادثات', 'Explore Chat')),
      ],
      end: t('اجمع فريقك في أول مشروع', 'Bring your team into one project.'),
    };
  },
  data(t) {
    return {
      symbol: 'folder', heading: t('جهّز ملفات الإطلاق للفريق', 'Share a launch folder with the right people.'),
      sources: [
        step('folder', t('ارفع المجلد بترتيبه', 'Keep your folder structure'),
          t('ارفع مجلد الإطلاق بما فيه من صور وملفات نصية دفعة واحدة. افتح المجلدات الفرعية في المستكشف كما رتّبتها على جهازك.', 'Upload the launch folder with its copy and artwork. Browse the same subfolders your designer arranged on their computer.'),
          'products/storage_explorer', t('المجلدات والملفات في المستكشف', 'Folders and their contents in Explorer')),
        step('list', t('راجع المالك والمشاركة', 'Check ownership and access'),
          t('قبل إرسال رابط الملف، راجع اسم مالكه ومن يستطيع فتحه. عاين المحتوى لتتأكّد من اختيار النسخة المطلوبة.', 'Before sending a link, check who owns the file and who can open it. Preview the contents to make sure it’s the right export.'),
          'products/storage_list', t('قائمة الملفات مع المالك ومستوى المشاركة', 'File list showing owners and sharing levels')),
        step('users', t('شارك مع أعضاء المشروع', 'Share with the launch team'),
          t('اختر مشروع التطبيق عند مشاركة الصور. يستطيع أعضاؤه فتحها من المشروع، وتبقى مسودّاتك الخاصة لك.', 'Share the artwork with the app project. Members can find it in the project while your private drafts stay yours.'),
          'home/project', t('أعضاء مشروع التطبيق ومحتوياته', 'The app project and its members')),
      ],
      features: [
        feature(t('أرفق الملف بالنقاش', 'Share a file in context.'),
          t('أرفق الصورة برسالتك ليعرف المصمّم أيّ شاشة تقصد. يتبع المرفق صلاحيات المحادثة.', 'Attach a screen to your message so the designer knows which one you mean. The attachment follows the conversation’s access rules.'),
          'home/conversation', t('محادثة الفريق حول العمل', 'A team conversation in Deer'), '/product/chat/', t('استكشف المحادثات', 'Explore Chat')),
        feature(t('اعثر على الإجابة داخل الملف', 'Look up a detail inside a file.'),
          t('أضف دليل المنتج إلى قاعدة المعرفة. اسأل AI عن خطوات التفعيل، ثم افتح المصدر لمراجعة الإجابة.', 'Add the product handbook to the knowledge base. Ask AI how to activate an account, then open the source to check the answer.'),
          'home/ai_library', t('مكتبة المصادر في دير', 'Source library for Deer AI'), '/ai/knowledge-base/', t('استكشف قاعدة المعرفة', 'Explore the knowledge base')),
      ],
      end: t('ارفع أول مجلد لمشروعك', 'Upload your first project folder.'),
    };
  },
  meetings(t) {
    return {
      symbol: 'meetings', heading: t('رتّب عرضًا للعميل', 'Plan a customer demo.'),
      sources: [
        step('calendar', t('راجع جدولك', 'Check the week'),
          t('راجع المواعيد القادمة واعثر على وقت يتّسع لتجربة العرض مع فريقك قبل لقاء العميل.', 'Scan upcoming events and find room for a dry run with the team before the customer call.'),
          'products/meetings_upcoming', t('مكالمة جارية واجتماعات قادمة', 'An active call and upcoming meetings')),
        step('users', t('ادعُ زملاءك للتجربة', 'Invite the team to rehearse'),
          t('أضف من سيشرح المنتج ومن سيجيب عن الأسئلة، واكتب في وصف الاجتماع ما تريدون تجربته.', 'Invite the presenter and the teammate who’ll take questions. Put the screens you want to test in the meeting description.'),
          'products/meetings_new', t('اختيار وقت الاجتماع والمشاركين', 'Meeting time and participants in the scheduling form')),
        step('link', t('دع العميل يختار الموعد', 'Let the customer choose'),
          t('أرسل رابطًا لمكالمة تعريفية مدّتها نصف ساعة. يرى العميل المواعيد المتاحة بتوقيته ويختار ما يناسبه.', 'Send a link for a 30-minute intro. Your customer sees open times in their own time zone and picks one that works.'),
          'blocks/booking', t('رابط حجز مكالمة تعريفية', 'A booking page for a 30-minute introduction')),
      ],
      features: [
        feature(t('احجز الأوقات المتاحة فقط', 'Keep busy times off your link.'),
          t('اربط تقويم Google أو Outlook ليأخذ دير مواعيدك الحالية في الحسبان عند عرض الأوقات المتاحة.', 'Connect Google Calendar or Outlook so existing appointments block out times on your booking link.'),
          'high_class/calendar', t('تقويم متصل بدير', 'Calendar connection in Deer'), '/ai/integrations/', t('استكشف التكاملات', 'Explore integrations')),
        feature(t('سجّل ما وعدت به العميل', 'Make a task for the next call.'),
          t('بعد اللقاء، اكتب ما اتفقتما عليه واطلب من AI إنشاء مهمة لمراجعة الملاحظات قبل العرض التالي.', 'After the call, tell AI what you agreed and ask it to create a task to review the notes before your next demo.'),
          'products/plan', t('طلب إنشاء مهمة والنتيجة', 'A request and the task AI created'), '/ai/assistant/', t('تعرّف على AI في دير', 'Explore Deer AI')),
      ],
      end: t('شارك أول رابط حجز', 'Share your first booking link.'),
    };
  },
  mail(t) {
    return {
      symbol: 'mail', heading: t('من طلب تعديل إلى عرض جديد', 'Follow a proposal through revisions.'),
      sources: [
        step('inbox', t('اقرأ الطلب مع ما سبقه', 'Read the full thread'),
          t('افتح محادثة الاشتراك السنوي. راجع عدد المقاعد الذي طلبه العميل وقارنه بما أرسلته في العرض الأول.', 'Open the annual plan conversation. Compare the customer’s new seat count with the figure you quoted in your first reply.'),
          'products/mail_read', t('رسالة العميل عن العرض السنوي', 'A customer email about an annual proposal')),
        step('tasks', t('حدّد من سيعدّل العرض', 'Assign the revision'),
          t('اختر «إلى مهمة» وأضف مسؤولًا وموعدًا. يظهر عنوان الرسالة في المسودة، وتبقى الرسالة مصدرًا للمهمة.', 'Choose To task. The subject becomes the suggested title. Set an owner and due date, and the email stays linked as the source.'),
          'products/mail_totask', t('مسودة مهمة من البريد', 'Task draft created from the email')),
        step('calendar', t('اتفقا على موعد للمراجعة', 'Schedule the review'),
          t('إذا احتاج بند في العقد إلى شرح، افتح نموذج الاجتماع من البريد وراجع التفاصيل قبل إرسال الدعوة.', 'If a contract change needs a conversation, open a meeting draft from the email and check the details before inviting the customer.'),
          'home/email', t('مراسلة حول تعديل العقد وموعد اللقاء', 'Email about a revised contract and meeting')),
      ],
      features: [
        feature(t('ادعُ من شارك في المراسلة', 'Bring the right people to the call.'),
          t('ابدأ من رسالة العميل لتجد عنوان اللقاء والمشاركين في المسودة. أضف زميلك من المبيعات واختر الموعد.', 'Start from the email with a suggested meeting title and guests. Add your sales teammate and pick a time.'),
          'products/meetings_new', t('تفاصيل اجتماع جديد', 'New meeting details'), '/product/meetings/', t('استكشف الاجتماعات', 'Explore Meetings')),
        feature(t('استشر الفريق قبل الرد', 'Ask the team before replying.'),
          t('اختر قناة المنتج واكتب سؤالك في مسودة المشاركة. راجع ما ستنشره قبل أن ترسله إلى القناة.', 'Choose the product channel, add your question to the draft and review what you’ll share before you post it.'),
          'products/chat_channel', t('نقاش الفريق في قناة المنتج', 'The team discussing work in a channel'), '/product/chat/', t('استكشف المحادثات', 'Explore Chat')),
      ],
      end: t('اربط بريدك بدير', 'Connect your inbox to Deer.'),
    };
  },
  crm(t) {
    return {
      symbol: 'database', heading: t('تابع عرض بوابة المورّدين', 'Take a pilot from proposal to decision.'),
      sources: [
        step('board', t('راجع الصفقات المفتوحة', 'Review open deals'),
          t('اعثر على تجربة بوابة المورّدين في مرحلة العرض. عندما تبدأ المفاوضات اسحب البطاقة إلى المرحلة التالية.', 'Find the supplier portal pilot in Proposal. When negotiations start, drag its card to the next stage.'),
          'products/crm_board', t('بطاقات الصفقات موزّعة حسب المرحلة', 'Deal cards organized by stage')),
        step('edit', t('سجّل ما طلبه العميل', 'Record the customer’s terms'),
          t('افتح الصفقة وأضف ملاحظة بما يريد العميل تجربته قبل توقيع العقد. حدّث القيمة واحتمال الإتمام بعد المكالمة.', 'Note what the customer wants to test before signing. Update the amount and probability after the call.'),
          'products/crm_record', t('تفاصيل صفقة وملاحظاتها', 'Deal details and notes')),
        step('users', t('راجع سجلّ الشركة', 'Check the company record'),
          t('اربط الصفقة بالشركة وجهة الاتصال. يعرف زميلك من يتابع التجربة عندما يتولّى الحساب بعدك.', 'Link the deal to its company and contact. A colleague taking over the account can see who’s running the pilot.'),
          'products/crm_companies', t('سجلّات الشركات في دير', 'Company records in Deer CRM')),
      ],
      features: [
        feature(t('احسب القيمة المرجّحة', 'See the weighted forecast.'),
          t('إذا بلغت قيمة العرض 95 ألف ريال واحتمال إتمامه 50٪، يضيف دير 47,500 ريال إلى الإجمالي المرجّح.', 'A SAR 95,000 pilot with a 50% chance of closing adds SAR 47,500 to the weighted total for the deals in view.'),
          'blocks/crm', t('عرض بوابة المورّدين بقيمة 95 ألف ريال', 'SAR 95,000 supplier portal proposal'), '#views', t('دليل إدارة العملاء', 'Read the CRM guide')),
        feature(t('أسند مكالمة المتابعة', 'Put the next call on someone’s list.'),
          t('أنشئ مهمة لفيصل من سجلّ الصفقة وحدّد موعد الاتصال. تظهر في مهامه بجانب أعماله الأخرى.', 'Create a follow-up for Faisal from the deal and set a deadline. It appears alongside his other work in Tasks.'),
          'products/tasks_list', t('المهام والمسؤولون عنها', 'The team’s tasks and owners'), '/product/tasks/', t('استكشف المهام', 'Explore Tasks')),
      ],
      end: t('أضف أول صفقة لفريقك', 'Add your first deal.'),
    };
  },
  people(t) {
    return {
      symbol: 'hr', heading: t('راجع طلبات الفريق قبل نهاية الشهر', 'Review the month’s requests.'),
      sources: [
        step('inbox', t('اعرف ما ينتظر قرارك', 'See what needs a decision'),
          t('ابدأ بنظرة عامة على من يغيب اليوم وطلبات الإجازة التي تنتظر قرارك والمقابلات المقرّرة هذا الأسبوع.', 'Check who’s out today, which requests need your decision and how many interviews are scheduled this week.'),
          'products/people_overview', t('طلبات الموظفين والأقسام والتوظيف', 'Pending requests, departments and hiring')),
        step('calendar', t('راجع تداخل الإجازات', 'Check for overlapping leave'),
          t('طلبت هند خمسة أيام. راجع رصيدها ومن سيغيب في الفترة نفسها قبل أن توافق وتوزّع العمل.', 'Hind asks for five days off. Check her balance and who else will be away before you approve and arrange cover.'),
          'products/people_leave', t('طلب إجازة هند ورصيدها', 'Hind’s leave request and balance')),
        step('list', t('دقّق قسائم الرواتب', 'Review payslips'),
          t('ابدأ دورة الشهر من الرواتب الثابتة. راجع البدلات والخصومات قبل إرسال الدورة للاعتماد، وسجّل الدفع بعد التحويل البنكي.', 'Start the month’s run from base salaries. Check allowances and deductions before submitting it for approval. Record payment once the bank transfer is complete.'),
          'products/people_payroll', t('دورة رواتب الموظفين', 'A monthly payroll run')),
      ],
      features: [
        feature(t('تابع المرشّحين لكل وظيفة', 'Plan the next interview.'),
          t('افتح الوظيفة لتعرف من اجتاز الفرز. سجّل موعد المقابلة وأضف ملاحظاتك إلى ملف المرشّح.', 'Open the role to see who made the shortlist. Record the interview date and keep feedback with the candidate.'),
          'high_class/hiring', t('مراحل التوظيف والمرشّحون', 'Hiring stages and candidates'), '#recruitment', t('دليل التوظيف', 'Read the hiring guide')),
        feature(t('أضف زميلك الجديد', 'Start with a workspace invite.'),
          t('عندما ينضم زميلك إلى مساحة العمل، يظهر في دليل الموظفين. أضف قسمه ومديره المباشر إلى سجلّه.', 'Once a teammate joins the workspace, they appear in the employee directory. Add their department and manager there.'),
          'high_class/invitation', t('دعوة زميل إلى مساحة العمل', 'Invitation to join a workspace'), '#employee-directory', t('دليل سجلات الموظفين', 'Explore employee records')),
      ],
      end: t('جهّز سجلّات فريقك', 'Set up your team directory.'),
    };
  },
  engineering(t) {
    return {
      symbol: 'code', heading: t('لماذا تتأخّر قائمة الشحنات؟', 'Follow a slow query to production.'),
      sources: [
        step('code', t('افتح طلب الدمج', 'Find the pull request'),
          t('تتأخر قائمة الشحنات عند فتحها. راجع طلب عمر لتقسيم النتائج إلى صفحات وتحقّق من نتائج الفحوصات.', 'The shipment list takes too long to load. Find Omar’s change to paginate the query and check the build results.'),
          'products/eng_overview', t('طلبات الدمج وعمليات النشر الأخيرة', 'Open pull requests and recent deployments')),
        step('tasks', t('راجع البلاغ مع التعديل', 'Trace the change to the issue'),
          t('افتح المهمة المرتبطة واقرأ خطوات تكرار المشكلة. قارنها بالتعديل قبل أن ترسل ملاحظاتك إلى عمر.', 'Read the reproduction steps in the linked task. Check them against the change before leaving feedback for Omar.'),
          'blocks/issue_to_review', t('البلاغ والمهمة وطلب الدمج المرتبط بها', 'An issue, its task and pull request')),
        step('rocket', t('تحقّق من بيئة النشر', 'Check the target environment'),
          t('راجع آخر نشر على بيئة الاختبار وجرّب القائمة. بعد نجاح التجربة، تأكّد من الإصدار الذي وصل إلى بيئة الإنتاج.', 'Check the latest staging deployment and test the list there. Once it passes, verify which revision reached production.'),
          'high_class/environments', t('بيئات النشر وحالة كل منها', 'Deployment environments and their status')),
      ],
      features: [
        feature(t('اختر المستودعات', 'Connect the repos you need.'),
          t('اربط حسابك في GitHub أو GitLab واختر مستودعات المشروع. تبقى صلاحيات الدمج وقواعد حماية الفروع سارية.', 'Connect GitHub or GitLab and select the project repositories. Merge permissions and branch protection rules still apply.'),
          'high_class/repositories', t('اختيار المستودعات المتصلة', 'Repository connections'), '/ai/integrations/', t('استكشف التكاملات', 'Explore integrations')),
        feature(t('حدّد موعدًا لإصلاح البلاغ', 'Give a bug a deadline.'),
          t('حوّل بلاغًا عن رمز التحقّق إلى مهمة في مشروع التطبيق. أسندها إلى زميل وحدّد موعدًا ليعرف فريق المنتج متى يختبرها.', 'Turn a verification code issue into a project task. Assign it and set a due date so Product knows when to test it.'),
          'product_views/layer_issue', t('بلاغ رمز التحقّق وخيار إنشاء مهمة', 'Verification code issue with the option to plan a task'), '/product/tasks/', t('استكشف المهام', 'Explore Tasks')),
      ],
      end: t('اربط أول مستودع بفريقك', 'Connect your first repository.'),
    };
  },
  documents(t) {
    return {
      symbol: 'docs', heading: t('اكتب مواصفات شاشة الدخول مع الفريق', 'Write the sign-in spec together.'),
      sources: [
        step('history', t('ارجع إلى آخر مسودة', 'Reopen the draft'),
          t('افتح مستند تسجيل الدخول من المستندات الأخيرة، وراجع آخر ما كتبه زملاؤك قبل اجتماع التصميم.', 'Open the sign-in draft from recent documents. Check the team’s latest edits before the design review.'),
          'products/docs_recent', t('آخر مستندات الفريق', 'Recent team documents')),
        step('folder', t('رتّب صفحات المواصفات', 'Group related pages'),
          t('ضع المواصفات في مجلد المنتج. خصّص صفحة لرمز التحقّق وأخرى لاستعادة الحساب كي يسهل الرجوع إلى كل حالة.', 'File the spec with the product docs. Give verification codes and account recovery their own pages so reviewers can find each case.'),
          'blocks/doc_folders', t('مجلدات المستندات وصفحات المنتج', 'Document folders and product pages')),
        step('edit', t('ناقش فقرة محدّدة', 'Comment on a passage'),
          t('حدّد عبارة «إعادة إرسال الرمز» واسأل عن مدة الانتظار. بعد أن يتّفق الفريق، عدّل النص وأغلق التعليق.', 'Select “Resend code” and ask how long a user should wait. Once the team agrees, update the text and resolve the comment.'),
          'home/writing', t('تحرير مواصفات الدخول من الجوال', 'Editing the mobile sign-in spec')),
      ],
      features: [
        feature(t('انشر النسخة التي اتفقتم عليها', 'Keep the spec in the project.'),
          t('احفظ المواصفات في المشروع ليجدها المطوّر والمصمّم بجانب المهام التي يعملان عليها.', 'Keep the agreed spec in the project. Engineers and designers can find it next to the tasks they’re working on.'),
          'home/project', t('مشروع إطلاق التطبيق', 'Customer app launch project'), '/product/projects/', t('استكشف المشاريع', 'Explore Projects')),
        feature(t('اطلب مراجعة أخيرة', 'Ask for a final read.'),
          t('امنح سارة صلاحية التعليق وأرسل لها الرابط في محادثة مباشرة. تستطيع الإشارة إلى جملة بعينها من دون تغيير النص.', 'Give Sara comment access and send her the link in a direct message. She can flag a sentence without changing the draft.'),
          'products/chat_dm', t('رسالة مباشرة إلى سارة', 'A direct conversation with Sara'), '/product/chat/', t('استكشف المحادثات', 'Explore Chat')),
      ],
      end: t('ابدأ أول مسودة مع فريقك', 'Start a draft with your team.'),
    };
  },
};
