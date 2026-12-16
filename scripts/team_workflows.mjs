// The build includes only the current team's examples in the page.
const text = (ar, en) => ({ ar, en });
const step = (module, ar, en) => ({ module, body: text(ar, en) });
const example = (id, label, title, visual, steps) => ({ id, label, title, visual, steps });

export const teamWorkflows = {
  engineering_team: {
    examples: [
      example('bugs', text('بلاغات الأعطال', 'Bug reports'), text('من بلاغ العميل إلى إصلاح يجرّبه بنفسه', 'Get a fix back to the person who reported it'), 'high_class/reviews', [
        step('chat', 'اطلب من الدعم نشر خطوات تكرار المشكلة في قناة المشروع. حوّل الرسالة إلى مهمة ليجد المطوّر التفاصيل الأصلية.', 'Ask Support for the reproduction steps in the project channel. Turn that message into a task so the engineer can find the original report.'),
        step('engineering', 'اربط طلب الدمج من GitHub أو GitLab بالمهمة. يستطيع المراجع الآن الرجوع إلى البلاغ وهو يراجع التعديل ونتائج الفحوص.', 'Link the GitHub or GitLab pull request to the task. The reviewer can check the original report alongside the code and test results.'),
        step('tasks', 'أضف اختبار تسجيل الدخول على الجوّال كمهمة فرعية. بعد النشر، اطلب من الدعم تجربة الخطوات نفسها مع العميل.', 'Add a mobile sign-in retest as a subtask. Once the fix is live, ask Support to repeat the steps with the customer.'),
      ]),
      example('release', text('إطلاق إصدار', 'Release day'), text('ما الذي يؤخّر الإصدار؟', 'Decide whether to ship today'), 'high_class/environments', [
        step('teams', 'اجمع مهام الإصدار في مشروع واحد، واكتب في ملخّصه الشروط التي يجب استيفاؤها قبل النشر.', 'Group the release tasks in a project. Write the conditions for shipping in the brief.'),
        step('engineering', 'راجع الفحوص التي أخفقت والإصدار الذي يعمل حاليًا في كل بيئة قبل اختيار النسخة التي ستنشرها.', 'Check failing pipelines and the version running in each environment before choosing a build.'),
        step('chat', 'ثبّت قرار النشر أو التأجيل في القناة مع رقم الإصدار واسم من سيتابع الأداء.', 'Pin the go or hold decision in the channel with the version and the person watching the rollout.'),
      ]),
      example('incident', text('أعطال الخدمة', 'Incident response'), text('سلّم المناوبة من آخر خطوة وصلتم إليها', 'Hand off an incident without starting over'), {
        title: text('تسليم متابعة العطل', 'Incident handover'),
        items: [
          text('سجّل وقت أول بلاغ والخدمة المتأثّرة', 'Record the first report and affected service'),
          text('أضف رابط آخر نشر ورابط قناة الأعطال', 'Link the last deployment and the incident channel'),
          text('اذكر كل محاولة إصلاح ونتيجتها', 'List attempted fixes and their results'),
          text('حدّد من سيتابع العطل وموعد التحديث التالي', 'Name the next responder and update time'),
        ],
      }, [
        step('chat', 'ابدأ مكالمة في قناة الأعطال. اكتب وقت أول بلاغ وما يراه العملاء في رسالة مثبّتة.', 'Start a huddle in the incident channel. Pin the first report time and what customers are seeing.'),
        step('documents', 'دوّن ما جرّبتموه ونتيجة كل محاولة ليرى المهندس التالي أي الاحتمالات استبعدتم.', 'Keep a timeline of each attempted fix and its result so the next engineer knows what you ruled out.'),
        step('tasks', 'بعد استقرار الخدمة، أسند كتابة اختبار يمنع تكرار العطل وحدّد موعدًا لمراجعته.', 'Once service recovers, assign a regression test and set a date to review it.'),
      ]),
    ],
    prompt: text('راجع مهام الإصدار وطلبات الدمج المرتبطة بها. ما الذي يمنع النشر؟ اذكر المسؤول عن كل مهمة وأي اختبار ما زال ناقصًا.', 'Review the release tasks and linked pull requests. What still blocks deployment? List the owner and any missing test for each item.'),
  },
  marketing: {
    examples: [
      example('launch', text('تغيير موعد الإطلاق', 'A launch date moves'), text('غيّر الموعد في كل ما سيقرأه العميل', 'Catch the old date before your audience does'), 'high_class/board', [
        step('documents', 'عدّل الموعد في موجز الحملة. علّق على كل فقرة تذكر العرض القديم ليعرف الكاتب ما يحتاج إلى تعديل.', 'Update the campaign brief. Comment on every passage that mentions the old offer so the writer knows which lines to change.'),
        step('tasks', 'خصّص مهمة لكل من صفحة التسجيل ورسالة الإطلاق والإعلان. حدّد مسؤولًا وموعد مراجعة لكل منها.', 'Give the signup page, announcement email, and ad their own tasks, each with an owner and a review deadline.'),
        step('chat', 'ثبّت الموجز في قناة الحملة واطلب من كل مسؤول مشاركة رابط النسخة النهائية قبل النشر.', 'Pin the brief in the campaign channel and ask each owner to share a link to the final version before publishing.'),
      ]),
      example('creative', text('مراجعة المحتوى', 'Creative review'), text('أيّ نسخة وافق عليها الفريق؟', 'Give the designer one clear answer'), {
        title: text('المراجعة النهائية للإعلان', 'Creative sign-off'),
        items: [
          text('طابق العرض والتاريخ مع موجز الحملة', 'Match the offer and date to the brief'),
          text('دقّق النصّين العربي والإنجليزي', 'Proofread the Arabic and English versions'),
          text('جرّب رابط التسجيل على الجوّال', 'Test the signup link on a phone'),
          text('شارك النص المعتمد وملفات التصميم النهائية', 'Share the approved copy and export files'),
        ],
      }, [
        step('data', 'ضع صور الحملة في مجلد المشروع وسمّ الملفات بحسب القناة والمقاس لتسهيل المقارنة.', 'Put the artwork in a project folder. Name each file by channel and size so reviewers can compare the right versions.'),
        step('documents', 'اجمع الملاحظات على نص الإعلان في مستند واحد. حدّد العبارة التي تحتاج إلى تعديل وعلّق عليها مباشرة.', 'Keep copy feedback in one doc. Select the exact line that needs work and leave a comment there.'),
        step('chat', 'شارك التصميم المختار في القناة مع النص المعتمد، ليرجع إليهما من يتولّى النشر.', 'Post the chosen design with the approved copy in the channel so the publisher can find the pair.'),
      ]),
      example('event', text('متابعة الحضور', 'Event follow-up'), text('من طلب عرضًا بعد الندوة؟', 'Follow up while the demo is fresh'), 'high_class/followups', [
        step('meetings', 'شارك رابط حجز مع الحضور الراغبين في تجربة المنتج ليختاروا موعدًا مع الفريق.', 'Share a booking link with attendees who want a closer look so they can pick a time with your team.'),
        step('crm', 'سجّل ما سأل عنه كل شخص في ملاحظات سجله، وأنشئ مهمة متابعة لمندوب المبيعات.', 'Record each attendee’s question on their CRM record and create a follow-up task for the sales rep.'),
        step('mail', 'أرسل لكل شخص المثال الذي طلبه في الندوة، ثم راجع الردود في المحادثة نفسها.', 'Send each person the example they asked for and follow the replies in the same email thread.'),
      ]),
    ],
    prompt: text('راجع موجز الحملة بعد تغيير موعد الإطلاق. استخرج كل تاريخ ورد فيه، ثم اكتب قائمة بالمواد التي تحتاج إلى مراجعة قبل النشر.', 'Read the campaign brief and list every date it mentions. Which assets should we check again before the new launch day?'),
  },
  hr: {
    examples: [
      example('onboarding', text('الأسبوع الأول', 'The first week'), text('ماذا ستجد لينا صباح الاثنين؟', 'Have everything ready for Lina on Monday'), {
        title: text('قبل وصول الموظف الجديد', 'Before a new hire arrives'),
        items: [
          text('أكّد ساعة الحضور ومكان اللقاء', 'Confirm the start time and meeting point'),
          text('جرّب الجهاز وحسابات العمل', 'Test the laptop and work accounts'),
          text('شارك دليل الموظف وأول مهمة', 'Share the handbook and first assignment'),
          text('حدّد موعدًا للقاء المدير المباشر', 'Book a check-in with the manager'),
        ],
      }, [
        step('people', 'بعد تعيين لينا، أرسل لها دعوة من سجل المرشّحة لإنشاء حسابها وسجلّها الوظيفي.', 'Once Lina is hired, invite her from the candidate record to create her workspace membership and employee record.'),
        step('tasks', 'أسند تجهيز الحاسوب إلى فريق التقنية قبل الأحد، واطلب من مديرها تحديد أول مهمة تعمل عليها معه.', 'Give IT a Sunday deadline for the laptop. Ask her manager to pick a first assignment they can work through together.'),
        step('documents', 'شارك مع لينا خطة الأسبوع بأسماء من ستقابلهم وروابط الأدوات التي ستحتاج إليها في يومها الأول.', 'Share a first-week guide with the people she’ll meet and links to the tools she’ll need on day one.'),
      ]),
      example('hiring', text('مقابلات التوظيف', 'Interviews'), text('اعرف ما خرج به كل محاوِر', 'Bring every interviewer’s notes to the decision'), 'high_class/hiring', [
        step('people', 'انقل المرشّح إلى مرحلة المقابلة وحدّد موعدها. يملأ كل محاوِر بطاقة تقييمه في سجل المرشّح.', 'Move the candidate to Interview and schedule the conversation. Each interviewer submits a scorecard on the candidate record.'),
        step('meetings', 'حدّد موعدًا للجنة التوظيف لمناقشة النقاط التي اختلفت فيها التقييمات.', 'Book a debrief with the hiring panel to discuss where the assessments differ.'),
        step('mail', 'بعد اتفاق اللجنة، أرسل الخطوة التالية إلى المرشّح في سلسلة الرسائل التي بدأتم بها.', 'Once the panel agrees, send the candidate the next step in the original email thread.'),
      ]),
      example('leave', text('تغطية الإجازات', 'Leave coverage'), text('رتّب البديل قبل بدء الإجازة', 'Cover a week away'), 'products/people_leave', [
        step('people', 'راجع طلب الإجازة مع رصيد الموظف وإجازات زملائه في القسم للفترة نفسها.', 'Review the request alongside the employee’s balance and overlapping time off in the department.'),
        step('tasks', 'بعد الموافقة، راجع المهام المستحقّة خلال الإجازة واتفق مع كل بديل على ما سيتولّاه.', 'After approval, review tasks due during the absence and agree on who will cover each one.'),
        step('chat', 'ثبّت أسماء البدلاء ومواعيد التغطية في قناة القسم، واحتفظ بتفاصيل الطلب في سجل الإجازة.', 'Pin the coverage dates and contacts in the department channel. Keep the personal details in the leave record.'),
      ]),
    ],
    prompt: text('حوّل دليل الموظف الجديد إلى خطة للأسبوع الأول. رتّبها حسب اليوم، واذكر من يحتاج الموظف إلى مقابلته وما ينبغي تجهيزه مسبقًا.', 'Turn the onboarding guide into a first-week plan. For each day, list who the new hire should meet and what needs to be ready in advance.'),
  },
  founders: {
    examples: [
      example('pilot', text('أول عميل', 'First pilot'), text('ما الذي وعدنا به العميل يوم الجمعة؟', 'Make good on Friday’s promise'), 'high_class/launch_project', [
        step('crm', 'دوّن ما سيعدّه العميل تجربة ناجحة في سجل الصفقة، مثل استيراد ملفه من المحاولة الأولى.', 'Write the customer’s definition of a successful pilot on the deal. For this customer, it’s importing a sample file on the first try.'),
        step('teams', 'أنشئ مشروعًا للتجربة واكتب في ملخّصه النتيجة المطلوبة وموعد العرض. اربط به قناة الفريق.', 'Create a pilot project with the outcome and demo date in its brief. Link the team’s channel.'),
        step('tasks', 'عيّن من يختبر الملف ومن يقدّم العرض. احجز وقتًا لتجربة العرض معًا يوم الخميس.', 'Assign the file test and the demo to specific people. Give them a Thursday deadline for a dry run together.'),
      ]),
      example('decisions', text('قرارات المؤسسين', 'Founder decisions'), text('احتفظ بسبب القرار مع القرار نفسه', 'Remember why you said no'), {
        title: text('توثيق القرار', 'Decision record'),
        items: [
          text('دوّن طلب العميل', 'Write down the customer request'),
          text('حدّد العمل الذي ستضطر إلى تأجيله', 'Name the work this would displace'),
          text('سجّل القرار وسببه', 'Record the decision and the reason'),
          text('حدّد متى تعيد النظر في القرار ولماذا', 'Set a date or a trigger to revisit it'),
        ],
      }, [
        step('chat', 'حين يطلب عميل ميزة خاصة، ناقش مع شريكك ما ستؤجّلانه إن وافقتما عليها.', 'When a customer asks for a custom feature, discuss with your cofounder what you would have to postpone.'),
        step('documents', 'دوّن البدائل وسبب التأجيل وما قد يدفعكما لإعادة النظر، مثل طلب الميزة من عميل ثانٍ.', 'Record the options, why you deferred the work, and what would reopen the decision, such as a second customer asking.'),
        step('mail', 'ارجع إلى رسالة العميل وأرسل الحل المتاح اليوم وموعدًا واضحًا للمتابعة.', 'Return to the customer’s email with the workaround they can use today and a date for a follow-up.'),
      ]),
      example('weekly', text('المراجعة الأسبوعية', 'Weekly review'), text('اكتب تحديث الأسبوع من واقع العمل', 'Write the weekly update from work that shipped'), 'high_class/progress', [
        step('tasks', 'راجع ما أُنجز في كل مشروع، ثم ابحث عن المهام المتأخرة التي تنتظر قرارًا منك.', 'Check what each project finished. Look for overdue tasks waiting on a decision only you can make.'),
        step('ai_moeen', 'اطلب من AI مسودة تميّز ما أُنجز عمّا لا يزال قيد التجربة، ثم تحقّق من كل بند.', 'Ask AI for a draft that separates shipped work from experiments. Check each item against the task.'),
        step('chat', 'انشر التحديث في قناة الشركة واختمه بالسؤال الذي تحتاج إلى إجابته قبل الأسبوع المقبل.', 'Post the update in the company channel and end with the question you need answered before next week.'),
      ]),
    ],
    prompt: text('راجع مهام تجربة العميل. لخّص ما أصبح جاهزًا للعرض، وما قد يؤخّره، والقرارات التي تنتظرني قبل الجمعة.', 'Review the pilot tasks. What can we demo, what could delay us, and which decisions do you need from me before Friday?'),
  },
  legal: {
    examples: [
      example('contracts', text('مراجعة العقود', 'Contract review'), text('أجب عن سؤال المبيعات من نص العقد', 'Answer Sales with the exact clause'), 'home/email', [
        step('mail', 'حوّل رسالة المبيعات إلى مهمة وحدّد من يراجع بند التجديد ومتى يحتاج الفريق إلى الرد.', 'Turn the email from Sales into a task with a reviewer and the time Sales needs an answer.'),
        step('documents', 'حدّد الفقرة في المسودة وعلّق على الصياغة المقترحة. راجع سجل النسخ لمعرفة ما تغيّر في آخر جولة.', 'Select the renewal paragraph in the draft and comment on the proposed wording. Use version history to see what changed in the last round.'),
        step('chat', 'بعد مراجعة المحامي، شارك الإجابة المتفق عليها في قناة المشروع مع رابط المسودة المعنية.', 'Once counsel has reviewed the wording, post the agreed answer and a link to the relevant draft in the project channel.'),
      ]),
      example('matters', text('ملفات القضايا', 'Matter files'), text('اجمع ملف القضية قبل الاجتماع', 'Prepare a matter for the next meeting'), 'products/storage_explorer', [
        step('teams', 'أنشئ مشروعًا للقضية واختر «أعضاء المشروع فقط». راجع الأعضاء وصلاحيات المالك والمشرفين قبل إضافة المستندات.', 'Create a members-only project for the matter. Review the membership and owner and admin access before adding materials.'),
        step('data', 'احفظ المراسلات والمرفقات في مجلدات المشروع، وضع النسخ الموقّعة في مجلد مستقل.', 'Organize correspondence and exhibits in project folders. Give signed copies a folder of their own.'),
        step('documents', 'اكتب تسلسلًا زمنيًا يربط كل واقعة بمصدرها، وامنح المراجعين صلاحية التعليق على المستند.', 'Build a chronology with a source for each event. Give reviewers permission to comment on the doc.'),
      ]),
      example('renewals', text('مواعيد التجديد', 'Renewal dates'), text('اترك وقتًا للمراجعة قبل التجديد', 'Leave room for review before renewal'), {
        title: text('مراجعة التجديد', 'Renewal review'),
        items: [
          text('اجمع النسخة الموقّعة وأي تعديلات عليها', 'Locate the signed version and any amendments'),
          text('حدّد بندَي التجديد والإشعار', 'Mark the renewal and notice clauses'),
          text('طابق كل تاريخ مع النص الموقّع', 'Check each date against the signed wording'),
          text('سجّل اسم المراجع وموعد المراجعة', 'Record who will review it and when'),
        ],
      }, [
        step('ai_moeen', 'افتح مستند العقد واسأل AI عن التواريخ الواردة فيه والعبارة التي ورد فيها كل تاريخ.', 'Open the contract doc and ask AI to extract dates with the exact passage where each appears.'),
        step('documents', 'طابق كل اقتباس مع النسخة الموقّعة. يسجّل المحامي الموعد الذي تحقّق منه وأي سؤال ما زال مفتوحًا.', 'Check each quote against the signed copy. Have the lawyer record the verified date and any open questions.'),
        step('tasks', 'حدّد موعدًا داخليًا لمراجعة العقد مع المسؤول التجاري قبل الموعد الذي تحقّقتم منه.', 'Assign an internal review with the business owner ahead of the verified date.'),
      ]),
    ],
    prompt: text('استخرج من هذا المستند كل إشارة إلى التجديد أو الإشعار. انقل العبارة كما وردت مع عنوان البند، وضع أي تاريخ غير واضح ضمن أسئلة المراجعة.', 'Find each reference to renewal or notice in this doc. Quote the wording under its section heading and flag unclear dates for review.'),
  },
  sales: {
    examples: [
      example('quotes', text('تعديل العرض', 'Revised quotes'), text('أرسل العرض قبل اجتماع الميزانية', 'Get the quote there before the budget meeting'), 'products/mail_totask', [
        step('mail', 'حوّل طلب العميل لأربعين مستخدمًا إلى مهمة. افتح الرسالة الأصلية منها للتحقّق من التفاصيل.', 'Turn the buyer’s request for 40 seats into a task. Open the original message from the task to check the details.'),
        step('crm', 'اربط المهمة بالصفقة وسجّل تاريخ اجتماع الميزانية في الملاحظات.', 'Link the task to the deal and note when the budget meeting takes place.'),
        step('tasks', 'بعد إرسال العرض، حدّد من يتصل بالعميل صباح اليوم التالي للاجتماع.', 'Once the quote goes out, assign someone to call the buyer the morning after the meeting.'),
      ]),
      example('pipeline', text('مراجعة الصفقات', 'Pipeline review'), text('أيّ صفقة تنتظر خطوة منّا؟', 'Spot deals waiting on your team'), 'high_class/pipeline', [
        step('crm', 'افتح الصفقات في مرحلة التفاوض وراجع آخر ملاحظة والمهام المرتبطة بكل صفقة.', 'Open deals in negotiation and check the last note and linked tasks on each one.'),
        step('meetings', 'إذا كان العميل ينتظر عرضًا توضيحيًا، شاركه رابط حجز يختار منه الموعد المناسب.', 'If the buyer is waiting on a demo, send a booking link so they can pick a time.'),
        step('chat', 'اطلب مساعدة زميلك في قناة المبيعات وحدّد السؤال الذي يحتاج العميل إلى إجابته.', 'Ask a teammate in the sales channel for help with the specific question holding up the deal.'),
      ]),
      example('handoff', text('بدء التنفيذ', 'Customer handoff'), text('ابدأ التنفيذ بما اتفقت عليه مع العميل', 'Hand over the promises behind the deal'), {
        title: text('تسليم الصفقة لفريق التنفيذ', 'Sales to delivery'),
        items: [
          text('حدّد جهة الاتصال وصاحب القرار لدى العميل', 'Confirm the customer’s contact and decision maker'),
          text('اذكر ما يشمله الاتفاق وما يستثنيه', 'List deliverables and exclusions'),
          text('أرفق رابط العرض المقبول ومحضر الاجتماع الأول', 'Link the accepted quote and the kickoff notes'),
          text('حدّد مسؤول المرحلة الأولى وموعد التسليم', 'Assign the first milestone and due date'),
        ],
      }, [
        step('crm', 'سجّل نطاق العمل وأسماء أصحاب القرار والموعد المتفق عليه قبل إغلاق الصفقة.', 'Record the scope, decision makers, and promised date before you close the deal.'),
        step('teams', 'أنشئ مشروعًا للتنفيذ وأضف مدير الحساب وفريق التسليم. لخّص أول نتيجة ينتظرها العميل.', 'Start a delivery project with the account owner and implementation team. Describe the first result the customer expects.'),
        step('documents', 'ضع أسئلة الاجتماع الأول في مستند المشروع وأضف ما اتفقتم عليه بعد المكالمة.', 'Put kickoff questions in a project doc and record the answers after the call.'),
      ]),
    ],
    prompt: text('راجع ملاحظات الصفقات في مرحلة التفاوض والمهام المرتبطة بها. ما الصفقات التي لا موعد لمتابعتها؟ اقترح سؤالًا محددًا لكل عميل.', 'Check notes and linked tasks for deals in negotiation. Which ones lack a follow-up date? Suggest one specific question for each buyer.'),
  },
  product: {
    examples: [
      example('feedback', text('ملاحظات العملاء', 'Customer feedback'), text('هل تصف البلاغات الثلاثة المشكلة نفسها؟', 'Find the pattern in three lost drafts'), {
        title: text('اختبار فقدان المسودة', 'Reproduce a lost draft'),
        items: [
          text('ابدأ مسودة على الجهاز الأول', 'Start a draft on the first device'),
          text('سجّل وقت آخر حفظ ظاهر', 'Record the last visible save time'),
          text('افتح الحساب نفسه على جهاز آخر', 'Open the same account on another device'),
          text('قارن النصّين وسجّل أي اختلاف', 'Compare the saved text and record any difference'),
        ],
      }, [
        step('chat', 'اطلب من الدعم وصف آخر خطوة سبقت اختفاء المسودة في كل بلاغ، مع نوع الجهاز.', 'Ask Support to share the device and last action before each draft disappeared.'),
        step('documents', 'ضع الحالات في جدول يبيّن أين بدأ كل عميل الكتابة وأين حاول فتح المسودة.', 'Make a table showing where each customer started writing and where they tried to reopen the draft.'),
        step('tasks', 'كلّف أحد المطوّرين بإعادة التجربة بين جهازين وسجّل النتيجة قبل تحديد نطاق التعديل.', 'Assign a two-device reproduction test and record the result before deciding what to build.'),
      ]),
      example('spec', text('مواصفات الميزة', 'Feature specs'), text('اكتب اختبار القبول قبل بدء التطوير', 'Agree on a test before development starts'), 'home/writing', [
        step('documents', 'صف ما ينبغي أن يحدث حين يبدأ شخص مسودة على الجوّال ويفتحها على الحاسوب.', 'Write down what should happen when someone starts a draft on a phone and opens it on a laptop.'),
        step('chat', 'اطلب من التصميم والهندسة مناقشة حالة انقطاع الاتصال والتعليق على الفقرة نفسها.', 'Ask design and engineering to discuss the offline case and comment on that passage in the spec.'),
        step('tasks', 'حوّل الحالات المتفق عليها إلى مهام فرعية يستطيع فريق الاختبار إكمالها واحدة تلو الأخرى.', 'Turn the agreed cases into subtasks that QA can check off individually.'),
      ]),
      example('rollout', text('تجربة الإصدار', 'Pilot rollout'), text('ارجع إلى العملاء الذين أبلغوا عن المشكلة', 'Go back to the people who found it'), 'high_class/progress', [
        step('engineering', 'افتح طلب الدمج المرتبط بالمهمة وتحقّق من النسخة المنشورة قبل دعوة العملاء للتجربة.', 'Open the linked pull request and verify the deployed version before inviting customers to test.'),
        step('meetings', 'حدّد جلسة قصيرة يشاهد فيها الفريق عميلًا يعيد التجربة على جهازيه.', 'Schedule a short session to watch a customer repeat the original steps on both devices.'),
        step('teams', 'سجّل النتيجة في ملخّص المشروع وحدّد ما يلزم قبل إتاحة الميزة لبقية العملاء.', 'Record the result in the project brief and name what still needs to happen before a wider rollout.'),
      ]),
    ],
    prompt: text('اقرأ ملاحظات العملاء في هذا المستند. اجمع الحالات المتشابهة، واربط كل حالة بالملاحظة الأصلية. ما الذي نحتاج إلى اختباره على جهازين؟', 'Group similar reports in this feedback doc and cite the original note for each one. What should we test across two devices?'),
  },
  support_team: {
    examples: [
      example('escalation', text('إحالة مشكلة', 'Escalations'), text('أعطِ المطوّر ما يحتاج إليه لتكرار المشكلة', 'Give engineering a report they can reproduce'), 'blocks/chat_to_task', [
        step('mail', 'افتح رسالة العميل وحوّلها إلى مهمة. اكتب صيغة التقرير والوقت الذي توقّف فيه التصدير.', 'Turn the customer’s email into a task. Record the report format and the point where the export stopped.'),
        step('chat', 'شارك مفتاح المهمة وخطوات التكرار في قناة الدعم مع المطوّرين بعد حذف بيانات العميل من المثال.', 'Share the task key and reproduction steps in the support channel with engineering. Remove customer details from the example.'),
        step('engineering', 'اطلب من المطوّر ربط طلب الدمج بالمهمة لتتابع الإصلاح من البلاغ نفسه.', 'Ask the engineer to link the pull request to the task so you can follow the fix from the report.'),
      ]),
      example('shift', text('تسليم المناوبة', 'Shift handover'), text('من ينتظر ردًا قبل الظهر؟', 'Know who’s expecting a reply by noon'), {
        title: text('تسليم حالة مفتوحة', 'Open case handover'),
        items: [
          text('أضف رابط الرسالة الأصلية ورابط المهمة', 'Link the original message and the task'),
          text('اذكر آخر خطوة جرّبها العميل', 'Note the last step the customer tried'),
          text('سجّل موعد الرد المتفق عليه', 'Record the promised reply time'),
          text('أكّد من سيرسل التحديث التالي', 'Confirm who will send the next update'),
        ],
      }, [
        step('tasks', 'راجع مواعيد الردود الموعودة ورتّب المهام حسب الأولوية. عيّن مسؤولًا لكل متابعة قبل انتهاء مناوبتك.', 'Check promised reply times, prioritize the tasks, and assign each follow-up before your shift ends.'),
        step('documents', 'دوّن في مستند المناوبة آخر خطوة جُرّبت وما تطلبه من الزميل التالي.', 'Record the last attempted fix and the next question in the shift notes.'),
        step('chat', 'ثبّت رابط المستند في القناة وأشر إلى الزميل الذي سيتولّى الحالة العاجلة.', 'Pin the notes in the channel and mention the teammate taking the urgent case.'),
      ]),
      example('answers', text('الأسئلة المتكرّرة', 'Repeat questions'), text('حوّل الحل الذي نجح إلى جواب للفريق', 'Turn a successful fix into a reusable answer'), 'products/docs_recent', [
        step('documents', 'اكتب خطوات الحل تحت عنوان يطابق الكلمات التي يستخدمها العميل في سؤاله.', 'Write the successful steps under a title that uses the words customers actually search for.'),
        step('ai_moeen', 'اطلب من AI صياغة رد قصير من الخطوات، ثم جرّبه بنفسك على حساب تجريبي.', 'Ask AI for a short reply based on the steps, then test them yourself in a demo account.'),
        step('mail', 'عدّل الرد ليناسب حالة العميل وأرسله في المحادثة الأصلية، ثم أضف أي تصحيح إلى المستند.', 'Tailor the reply to the customer, send it in the original thread, and add any corrections to the doc.'),
      ]),
    ],
    prompt: text('اكتب من ملاحظات المناوبة قائمة بالحالات التي تنتظر ردًا اليوم. اذكر المسؤول وآخر خطوة وموعد الرد المتفق عليه، وأشر إلى أي معلومة ناقصة.', 'Read the handover notes. List cases due a reply today with the owner, last action, and promised reply time. Flag any missing details.'),
  },
  operations: {
    examples: [
      example('handover', text('تسليم المناوبة', 'Shift changes'), text('سيتقدّم التسليم ساعتين. من سيفتح المستودع؟', 'Put someone at the gate two hours earlier'), 'high_class/properties', [
        step('chat', 'انشر الموعد الجديد في قناة المستودع واطلب من مسؤول المناوبة الصباحية تأكيد حضوره.', 'Post the revised time in the warehouse channel and ask the morning lead to confirm coverage.'),
        step('tasks', 'عدّل موعد مهمة الاستلام وأسندها إلى من أكّد حضوره. أضف فحص الكمية والحالة كمهمتين فرعيتين.', 'Move the receiving task to the new time and assign it to the person who confirmed. Add quantity and condition checks as subtasks.'),
        step('data', 'ارفع إيصال التسليم وصور أي تلف إلى مجلد الشحنة ليجدها فريق المشتريات.', 'Put the delivery receipt and photos of any damage in the shipment folder for Procurement.'),
      ]),
      example('routines', text('الفحوص الدورية', 'Routine checks'), text('ابدأ كل أسبوع بقائمة فحص جاهزة', 'Start each week with a fresh inspection list'), 'high_class/progress', [
        step('documents', 'اكتب طريقة الفحص وما يستدعي إبلاغ المشرف. أضف مثالًا من آخر جولة.', 'Document how to inspect the site and when to call a supervisor. Include an example from the last round.'),
        step('tasks', 'أنشئ مهمة أسبوعية لها مهام فرعية لكل منطقة. عند إكمالها ينشئ دير الموعد التالي بقائمة جاهزة للفحص من جديد.', 'Set a weekly task with one subtask per area. Completing it creates the next occurrence with the checklist reset.'),
        step('chat', 'أرسل الحالات التي تحتاج إلى متابعة في القناة وأشر إلى المسؤول عن كل منها.', 'Share exceptions in the channel and mention the person following up on each one.'),
      ]),
      example('opening', text('افتتاح فرع', 'Opening a site'), text('اعرف ما ينقص الفرع قبل الافتتاح', 'Check whether the new site can open'), {
        title: text('قبل افتتاح الفرع', 'Before opening the doors'),
        items: [
          text('اختبر الشبكة وأجهزة الدفع', 'Test the network and payment terminals'),
          text('أكّد أسماء موظفي المناوبة ومن يحمل المفاتيح', 'Confirm the opening shift and key holders'),
          text('طابق الشحنات مع قائمة الطلبات', 'Check deliveries against the order list'),
          text('عيّن مسؤولًا لكل مشكلة ما زالت مفتوحة', 'Assign every outstanding issue to a lead'),
        ],
      }, [
        step('teams', 'اجمع مسؤولي التجهيز والتقنية والتوظيف في مشروع للفرع وحدّد تاريخ الافتتاح في الملخّص.', 'Bring facilities, IT, and hiring leads into a site project. Put the opening date in the brief.'),
        step('tasks', 'قسّم التجهيز إلى مهام لها مواعيد، من توصيل الإنترنت إلى اختبار أجهزة الدفع.', 'Set deadlines for each job, from installing internet service to testing payment terminals.'),
        step('meetings', 'ادعُ المسؤولين إلى جولة أخيرة وراجعوا معًا ما قد يؤخّر الافتتاح.', 'Invite the leads to a final walkthrough and review anything that could delay opening.'),
      ]),
    ],
    prompt: text('راجع ملاحظات المناوبة الماضية ومهام المستودع المفتوحة. اكتب ملخّصًا للمناوبة الصباحية يبدأ بما يحتاج إلى تدخل قبل أول تسليم.', 'Read the last handover and open warehouse tasks. Draft a morning brief starting with anything that needs attention before the first delivery.'),
  },
  finance: {
    examples: [
      example('billing', text('ساعات الفوترة', 'Billable hours'), text('فسّر الفرق في فاتورة العميل', 'Trace the extra hours on an invoice'), 'high_class/billable', [
        step('tasks', 'مع تفعيل تتبّع الوقت، افتح عرض الوقت واجمع الساعات بحسب المشروع. راجع الملاحظات وما حُدّد للفوترة.', 'With time tracking enabled, group the week’s entries by project. Check the notes and which hours were marked billable.'),
        step('data', 'صدّر الساعات بصيغة CSV وضع الكشف في مجلد المشروع المالي بعد مراجعة أذونات الوصول.', 'Export the entries as a CSV and check access before saving it in the finance project folder.'),
        step('mail', 'راجع الكشف مع مدير الحساب، ثم أرسل للعميل تفصيل الساعات التي سأل عنها فقط.', 'Review the breakdown with the account manager, then send the client the relevant entries for the hours in question.'),
      ]),
      example('payroll', text('مراجعة الرواتب', 'Payroll review'), text('راجع التغييرات قبل اعتماد الرواتب', 'Check what changed before payroll approval'), 'products/people_payroll', [
        step('people', 'أنشئ دورة الشهر وراجع المبالغ المميّزة التي اختلفت عن الشهر الماضي. أضف ملاحظة تشرح كل تعديل يدوي.', 'Create the monthly run. Review amounts highlighted as different from last month and add a note for each manual adjustment.'),
        step('tasks', 'حدّد موعدًا لمراجعة الدورة مع شخص مخوّل، واحتفظ بتفاصيل المبالغ في قسائم الرواتب.', 'Assign a review deadline to an authorized colleague. Keep individual amounts inside the payslips.'),
        step('people', 'أرسل الدورة للمراجعة. بعد الاعتماد وإجراء التحويل في البنك، سجّل الدورة مدفوعة في دير.', 'Send the run for review. After approval and the bank transfer, mark it as paid in Deer.'),
      ]),
      example('month-end', text('إقفال الشهر', 'Month-end close'), text('اعرف أيّ مستند يؤخّر الإقفال', 'Find the receipt holding up month-end'), {
        title: text('مستندات إقفال الشهر', 'Month-end file check'),
        items: [
          text('اجمع الإيصالات والكشوف الخاصة بالشهر', 'Collect the month’s receipts and statements'),
          text('طابق الإيصالات مع القيود قيد المراجعة', 'Match receipts to the entries under review'),
          text('وزّع مهام متابعة المستندات الناقصة', 'Assign follow-ups for missing documents'),
          text('شارك المجلد مع المراجع بعد التحقّق منه', 'Share the checked folder with the reviewer'),
        ],
      }, [
        step('teams', 'خصّص مشروعًا لفريق المالية واكتب فيه موعد الإقفال ومن يراجع كل بند.', 'Create a finance project with the closing date and the reviewer for each area in the brief.'),
        step('tasks', 'أنشئ مهمة شهرية تتكرّر بعد إكمالها. أضف فحص الإيصالات ومطابقة الكشوف إلى المهام الفرعية.', 'Set a monthly recurring task with subtasks for checking receipts and reconciling statements.'),
        step('data', 'رتّب المستندات حسب الشهر، ثم أرسل للمراجع رابط المجلد الذي اكتمل تدقيقه.', 'Organize the supporting files by month and send the reviewer a link to the folder you checked.'),
      ]),
    ],
    prompt: text('راجع مهام الإقفال الشهري المفتوحة. ما المستندات التي ما زلنا ننتظرها؟ اذكر المسؤول والموعد من كل مهمة واترك المبالغ خارج الملخّص.', 'Review open month-end tasks. Which supporting documents are still missing? Include owners and due dates from the tasks and omit amounts.'),
  },
  procurement: {
    examples: [
      example('quotes', text('مقارنة العروض', 'Quote comparison'), text('هل يشمل السعر التوصيل والتركيب؟', 'Compare quotes on the same terms'), {
        title: text('مقارنة المورّدين', 'Supplier comparison'),
        items: [
          text('طابق الكميات والمواصفات', 'Match quantities and specifications'),
          text('تحقّق من تكلفة النقل والتركيب', 'Confirm freight and installation costs'),
          text('راجع مواعيد التسليم وصلاحية العروض', 'Check delivery dates and quote expiry'),
          text('وثّق التكلفة الكاملة والمورّد المختار', 'Document the full cost and selected supplier'),
        ],
      }, [
        step('crm', 'أنشئ جدولًا لعروض المورّدين وأضف أعمدة للسعر والتوصيل والتركيب ومدة صلاحية العرض.', 'Create a supplier quotes table with columns for price, delivery, installation, and expiry.'),
        step('mail', 'ارجع إلى رسالة كل مورّد واطلب منه توضيح البنود الناقصة قبل المقارنة.', 'Reply in each supplier’s email thread to confirm any missing charges before comparing totals.'),
        step('documents', 'دوّن التكلفة الكاملة وسبب الاختيار واطلب من المالية التعليق على أي فرق في الشروط.', 'Record the full cost and your reasoning in a doc. Ask Finance to comment on differences in the terms.'),
      ]),
      example('renewal', text('تجديد التوريد', 'Supplier renewal'), text('ابدأ التفاوض قبل انتهاء العرض', 'Start negotiations while the offer is valid'), 'high_class/followups', [
        step('crm', 'اربط العرض بسجل شركة المورّد وأضف مهمة متابعة بتاريخ يسبق انتهاء العرض.', 'Link the quote to the supplier’s company record. Create a follow-up task ahead of the expiry date.'),
        step('data', 'ضع العرض السابق والجديد في مجلد المشروع وأضف تاريخ كل نسخة إلى اسمها.', 'Save both quotes in the project folder and include the date in each file name.'),
        step('meetings', 'حدّد موعدًا مع المورّد لمناقشة الفروقات وأرسل الشروط المتفق عليها إلى المراجع.', 'Schedule a call to discuss the differences and send the agreed terms to the reviewer.'),
      ]),
      example('delivery', text('استلام الشحنة', 'Receiving goods'), text('تابع الفرق بين الطلب والشحنة', 'Resolve a short delivery'), 'high_class/board', [
        step('teams', 'اجمع المشتريات والمستودع في مشروع واحد، وضع الكمية المتفق عليها في ملخّصه.', 'Bring Purchasing and the warehouse into a project and record the agreed quantity in the brief.'),
        step('chat', 'اطلب من المستلم مشاركة صورة الإيصال والعدد الفعلي في قناة المشروع.', 'Ask the receiver to post the receipt and the actual count in the project channel.'),
        step('tasks', 'حوّل بلاغ النقص إلى مهمة. عيّن من يتابع مع المورّد وسجّل فيها موعد وصول الكمية المتبقية.', 'Turn the discrepancy into a task. Assign a supplier contact on your team and record the promised delivery date for the balance.'),
      ]),
    ],
    prompt: text('اقرأ عروض المورّدين في مجلد المشروع. قارن السعر والتوصيل والتركيب وتاريخ انتهاء كل عرض. اكتب «غير مذكور» لأي بند لم يحدّده المورّد.', 'Compare the supplier quotes in the project folder by price, delivery, installation, and expiry. Write “unspecified” for any item a supplier left out.'),
  },
};
