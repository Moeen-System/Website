// The build includes only the current team's examples in the page.
const text = (ar, en) => ({ ar, en });
const step = (module, ar, en) => ({ module, body: text(ar, en) });
const example = (id, label, title, visual, steps) => ({ id, label, title, visual, steps });

export const teamWorkflows = {
  engineering_team: {
    examples: [
      example('bugs', text('بلاغات العملاء', 'Bug reports'), text('ما الذي حدث على هاتف العميل؟', 'What happened on the customer’s phone?'), 'high_class/reviews', [
        step('chat', 'حوّل رسالة الدعم إلى مهمة تحتفظ برابط البلاغ، بما فيه نوع الجهاز والخطوات التي سبقت تعذّر الدخول.', 'Turn the support message into a task. Its link takes you back to the device details and the steps that led to the failed sign-in.'),
        step('engineering', 'اربط طلب الدمج بالمهمة ليراجع زميلك التعديل ونتائج الفحوص على ضوء البلاغ الأصلي.', 'Link the pull request to the task. The reviewer can check the code and test results against the original report.'),
        step('tasks', 'أضف مهمة فرعية لاختبار تسجيل الدخول على الهاتف نفسه بعد النشر، وأبلغ الدعم بالنتيجة.', 'Add a subtask to repeat the sign-in on the same phone after deployment. Let Support know the result.'),
      ]),
      example('release', text('قرار النشر', 'Release decision'), text('هل ننشر هذا الإصدار اليوم؟', 'Can we ship today?'), 'high_class/environments', [
        step('teams', 'اكتب في صفحة المشروع الاختبارات التي يتوقّف عليها النشر، ومنها تسجيل الدخول على الجوّال.', 'List the tests that must pass before release in the project brief, including mobile sign-in.'),
        step('engineering', 'قارن رقم الإصدار في بيئة الاختبار بالنسخة التي ستنشرها، وراجع أيّ فحص أخفق.', 'Match the version in staging to the build you plan to ship and inspect any failed checks.'),
        step('chat', 'ثبّت في قناة الفريق رقم الإصدار وقرار النشر أو التأجيل واسم من سيتابع أداء الخدمة.', 'Pin the version, the release decision and the name of the engineer monitoring the service.'),
      ]),
      example('incident', text('مناوبة الأعطال', 'Incident handover'), text('ماذا نجرّب في المناوبة التالية؟', 'What should the next engineer try?'), {
        title: text('ملخّص العطل للمناوبة التالية', 'Incident handover notes'),
        items: [
          text('الخدمة المتأثّرة ووقت أول بلاغ', 'Affected service and time of first report'),
          text('رابط آخر نشر وقناة متابعة العطل', 'Latest deployment and incident channel links'),
          text('ما جرّبناه ونتيجة كل محاولة', 'Attempted fixes and their results'),
          text('المسؤول عن المتابعة وموعد التحديث التالي', 'Next responder and update time'),
        ],
      }, [
        step('chat', 'ابدأ مكالمة في قناة الأعطال وثبّت رسالة تصف ما يراه العملاء الآن.', 'Start a call in the incident channel and pin a description of what customers are seeing.'),
        step('documents', 'دوّن المحاولات بالترتيب واذكر ما استبعدتموه حتى لا يعيد زميلك الاختبارات نفسها.', 'Keep a timeline of what you tried and ruled out so the next engineer can pick up where you left off.'),
        step('tasks', 'بعد عودة الخدمة، أسند إلى أحد المطوّرين كتابة اختبار يكشف تكرار الخلل.', 'Once the service recovers, assign a regression test that would catch the same failure.'),
      ]),
    ],
    prompt: text('راجع مهام الإصدار وطلبات الدمج المرتبطة بها. افصل ما يمنع النشر عن العمل الذي يمكن تأجيله. اذكر الفحص الناقص والمسؤول عنه، ووضّح ما يحتاج إلى تأكيد من الفريق.', 'Check the release tasks and linked pull requests. Separate release blockers from work that can wait. Name any outstanding checks and their owners, and flag anything the team needs to confirm.'),
  },
  marketing: {
    examples: [
      example('launch', text('موعد الإطلاق', 'Launch date'), text('أين ما زال الموعد القديم ظاهرًا؟', 'Where does the old date still appear?'), 'high_class/board', [
        step('documents', 'حدّث التاريخ في موجز الحملة وعلّق على العبارات التي تتأثّر به، مثل «غدًا» و«هذا الأسبوع».', 'Change the date in the brief. Flag phrases like “tomorrow” and “this week” that need a second look.'),
        step('tasks', 'وزّع مراجعة صفحة التسجيل والإعلان ورسالة الإطلاق على أصحابها، وحدّد موعدًا لكل مراجعة.', 'Assign a review of the signup page, ad and launch email to their respective owners, each with a deadline.'),
        step('chat', 'ثبّت رابط الموجز في قناة الحملة واطلب من الفريق مشاركة روابط النسخ المحدّثة.', 'Pin the brief in the campaign channel and ask everyone to post links to the revised versions.'),
      ]),
      example('creative', text('اعتماد الإعلان', 'Ad review'), text('أيّ نسخة نرسل إلى المصمّم؟', 'Which copy goes to design?'), {
        title: text('قبل نشر الإعلان', 'Before the ad goes live'),
        items: [
          text('طابق العرض والتاريخ مع موجز الحملة', 'Check the offer and date against the brief'),
          text('راجع النصّين العربي والإنجليزي في التصميم', 'Proofread both languages in the artwork'),
          text('جرّب رابط التسجيل على الجوّال', 'Test the signup link on a phone'),
          text('شارك ملفات النشر مع مسؤول كل قناة', 'Send the final files to each channel owner'),
        ],
      }, [
        step('data', 'اجمع التصاميم في مجلد الحملة واذكر في اسم كل ملف المنصّة ومقاس الصورة.', 'Keep artwork in the campaign folder. Include the platform and image size in each filename.'),
        step('documents', 'حدّد العبارة التي تقترح تعديلها في مستند الإعلان واكتب البديل في تعليق عليها.', 'Select the line you want to change in the copy doc and suggest a replacement in a comment.'),
        step('chat', 'بعد اعتماد النص، شارك رابطه مع المصمّم في قناة الحملة ليعرف أيّ نسخة يستخدم.', 'Once the copy is approved, share its link in the campaign channel so the designer knows which version to use.'),
      ]),
      example('event', text('بعد الندوة', 'After the webinar'), text('من طلب عرضًا للمنتج؟', 'Who asked for a demo?'), 'high_class/followups', [
        step('meetings', 'راجع ملاحظات الندوة وحدّد من طلب جلسة خاصة وما الذي أراد أن يراه.', 'Check the webinar notes for people who asked for a private demo and what they wanted to see.'),
        step('crm', 'أضف سؤال كل مهتم إلى سجلّه وأسند المتابعة إلى زميل من المبيعات.', 'Add each question to the contact record and assign a follow-up to a sales rep.'),
        step('mail', 'ابدأ رسالتك بسؤال الحاضر واقترح موعدًا لعرض ما يهمّه من المنتج.', 'Open your email with the attendee’s question and suggest a time to walk through the relevant feature.'),
      ]),
    ],
    prompt: text('راجع موجز الحملة بحثًا عن الموعد القديم وأي عبارة تتعلّق به مثل «غدًا». اذكر موضع كل عبارة، واقترح صياغة تناسب الموعد الجديد. نبّهني إذا لم تجد الموعد المؤكّد.', 'Read the campaign brief for the old launch date and relative dates like “tomorrow”. Quote each line and suggest an edit for the new date. Tell me if you can’t find a confirmed date.'),
  },
  hr: {
    examples: [
      example('onboarding', text('أول يوم عمل', 'First day'), text('قبل أن تصل لينا صباح الاثنين', 'Before Lina arrives on Monday'), {
        title: text('استقبال موظف جديد', 'New hire checklist'),
        items: [
          text('أرسل وقت الحضور ومكان اللقاء واسم من سيستقبله', 'Send the arrival time, meeting place and host’s name'),
          text('اختبر الجهاز وحسابات العمل', 'Test the laptop and work accounts'),
          text('شارك دليل الموظف وتفاصيل المهمة الأولى', 'Share the handbook and first assignment'),
          text('احجز موعدًا مع المدير المباشر', 'Schedule time with the new hire’s manager'),
        ],
      }, [
        step('people', 'بعد تعيين لينا، أرسل لها دعوة من سجلّها في قائمة المرشّحين لتنضمّ إلى مساحة العمل.', 'Once you hire Lina, invite her to the workspace from her candidate record.'),
        step('tasks', 'أسند تجهيز الجهاز والحسابات إلى فريق التقنية، واطلب من مديرها اختيار أول مهمة لها.', 'Assign the laptop and accounts to IT. Ask her manager to choose a first assignment.'),
        step('documents', 'اجمع في صفحة ترحيب روابط الدليل وخطة الأسبوع وأسماء الزملاء الذين ستلتقيهم.', 'Give Lina a welcome page with the handbook, her schedule and the names of the people she’ll meet.'),
      ]),
      example('hiring', text('مقابلات التوظيف', 'Interviews'), text('ما الذي بقي لنسأل عنه المرشّح؟', 'What should we ask in the next interview?'), 'high_class/hiring', [
        step('people', 'يكتب كل من أجرى المقابلة تقييمه في سجلّ المرشّح، مع مثال من إجاباته.', 'Each interviewer can add a scorecard to the candidate record and cite an example from the conversation.'),
        step('meetings', 'قارن مواعيد المشاركين في المقابلة التالية واختر وقتًا يناسبهم.', 'Check the next interview panel’s calendars and find a time that works for everyone.'),
        step('mail', 'أرسل إلى المرشّح موعد المقابلة وأسماء من سيلتقيهم وما يحتاج إلى تحضيره.', 'Email the candidate the time, who they’ll meet and what to prepare.'),
      ]),
      example('leave', text('تغطية الإجازات', 'Leave coverage'), text('من يتولّى العمل أثناء الإجازة؟', 'Who’s covering the work?'), 'products/people_leave', [
        step('people', 'راجع رصيد الموظف ومن سيغيب من القسم في الأيام نفسها قبل البتّ في الطلب.', 'Check the employee’s balance and see who else in the department will be away on those dates.'),
        step('tasks', 'اتّفق مع المدير على من سيتولّى المهام التي يحين موعدها أثناء الإجازة وغيّر المسؤول عنها.', 'Agree on coverage with the manager and reassign the tasks due during the absence.'),
        step('chat', 'أخبر الفريق بمن يرجع إليه في كل موضوع وموعد عودة زميلهم.', 'Let the team know who to contact for each responsibility and when their colleague returns.'),
      ]),
    ],
    prompt: text('اعتمد على دليل الموظف الجديد لإعداد خطة للأسبوع الأول. افصل ما يجب تجهيزه قبل وصول الموظف عن برنامجه اليومي. اذكر من سيلتقيه، واترك المواعيد غير المؤكّدة مفتوحة.', 'Use the onboarding guide to plan a new hire’s first week. Separate what needs to happen before arrival from the daily schedule. Include who they’ll meet and leave unconfirmed times open.'),
  },
  founders: {
    examples: [
      example('pilot', text('تجربة العميل', 'Customer pilot'), text('ما الذي سنعرضه يوم الجمعة؟', 'What can we show on Friday?'), 'high_class/launch_project', [
        step('crm', 'نجاح التجربة عند هذا العميل يعني أن يستورد ملفه من أول محاولة. دوّن ذلك في سجلّ الصفقة.', 'For this customer, success means importing their file on the first try. Put that in the deal notes.'),
        step('teams', 'أضف ملفًا تجريبيًا بالصيغة نفسها إلى المشروع، واكتب النتيجة التي يفترض أن يراها العميل.', 'Add a sample file in the same format to the project brief. Describe what the customer should see after import.'),
        step('tasks', 'أسند تجربة الاستيراد إلى أحد زملائك قبل المكالمة بيوم، ليبقى وقت لإصلاح أي خطأ.', 'Have a teammate test the import a day before the call so there’s time for a fix.'),
      ]),
      example('decisions', text('طلبات العملاء', 'Customer requests'), text('هل نؤجّل الإطلاق من أجل طلب جديد؟', 'Is a new request worth delaying launch?'), {
        title: text('قبل الالتزام بموعد', 'Before promising a date'),
        items: [
          text('ما الذي طلبه العميل بالضبط؟', 'What exactly did the customer ask for?'),
          text('أيّ عمل سيتأخّر إذا بدأنا الآن؟', 'What would have to wait?'),
          text('ما القرار الذي اتخذناه ولماذا؟', 'What did we decide and why?'),
          text('متى سنراجع القرار؟', 'When will we revisit it?'),
        ],
      }, [
        step('chat', 'شارك طلب العميل في قناة المنتج واسأل الفريق عمّا سيتأخّر لو نفّذتموه هذا الأسبوع.', 'Post the request in the product channel and ask what would slip if you took it on this week.'),
        step('documents', 'سجّل قرارك في خطة الإطلاق. إذا أجّلت الطلب، اذكر متى ستعود إليه.', 'Add your decision to the launch plan. If you defer the request, set a date to reconsider it.'),
        step('mail', 'أخبر العميل بما سيجده في الإصدار الأول ومتى ستعود إليه بشأن طلبه.', 'Tell the customer what’s in the first release and when you’ll follow up on their request.'),
      ]),
      example('weekly', text('حصيلة الأسبوع', 'Weekly update'), text('ما الذي تغيّر منذ آخر اجتماع؟', 'What changed since we last met?'), 'high_class/progress', [
        step('tasks', 'راجع ما اكتمل هذا الأسبوع. أيّ هذه المهام يستطيع العميل تجربة نتيجتها اليوم؟', 'Look over this week’s completed tasks. Which changes can a customer try today?'),
        step('ai_moeen', 'اطلب من AI مسوّدة تفرّق بين ما وصل إلى العملاء وما يزال قيد الاختبار.', 'Ask AI to draft an update that separates changes customers can use from work still in testing.'),
        step('chat', 'انشر الملخّص في قناة الشركة واختمه بالقرار الذي تحتاج إلى رأي الفريق فيه.', 'Post the update in the company channel. End with the decision you’d like the team to weigh in on.'),
      ]),
    ],
    prompt: text('لدينا عرض للعميل يوم الجمعة. راجع مهام التجربة واكتب ما يمكننا عرضه الآن. ما الذي ما زال قيد الاختبار؟ وما القرارات التي تنتظرني؟ أضف رابط كل مهمة.', 'Our customer demo is on Friday. Check the pilot tasks and list what we can show now, what’s still in testing and which decisions need my input. Link each task.'),
  },
  legal: {
    examples: [
      example('contracts', text('أسئلة العقود', 'Contract questions'), text('أيّ صيغة اعتمدها الطرفان؟', 'Which wording did both parties sign?'), 'home/email', [
        step('mail', 'افتح رسالة المبيعات وحدّد العقد المقصود وتاريخ النسخة المرفقة بها.', 'Check the message from Sales for the contract name and the date of the attached version.'),
        step('documents', 'قارن صياغة بند التجديد في المسوّدة بالنص الموقّع، وسجّل أيّ تعديل لاحق في ملاحظات المراجعة.', 'Compare the draft renewal clause with the signed text. Record any later amendments in your review notes.'),
        step('chat', 'شارك الإجابة مع الزملاء المعنيّين في قناة خاصة، واذكر رقم البند ليسهل الرجوع إليه.', 'Reply in a private channel with the colleagues involved. Include the clause number so they can check the wording.'),
      ]),
      example('matters', text('ملف القضية', 'Case file'), text('ما الذي سنحتاج إليه في الاجتماع؟', 'What do we need for the meeting?'), 'products/storage_explorer', [
        step('teams', 'خصّص للقضية مشروعًا خاصًا يقتصر على فريقها، وحدّد موعد الاجتماع في صفحة المشروع.', 'Create a private project for the case team and put the meeting date in the brief.'),
        step('data', 'افصل النسخ الموقّعة عن المسوّدات وسمِّ كل ملف باسم المستند وتاريخه.', 'Keep signed copies separate from drafts. Name each file by document and date.'),
        step('documents', 'رتّب الوقائع زمنيًا واربط كل واقعة بالمستند الذي تستند إليه. اجمع الأسئلة المفتوحة في نهاية الصفحة.', 'Build a timeline with a link to the supporting document for each event. Leave open questions at the end.'),
      ]),
      example('renewals', text('التجديد والإشعار', 'Renewal and notice'), text('متى تنتهي مهلة الإشعار؟', 'When is notice due?'), {
        title: text('مراجعة التجديد', 'Renewal review'),
        items: [
          text('اجمع العقد الموقّع وملاحقه', 'Collect the signed agreement and amendments'),
          text('حدّد بندَي التجديد والإشعار', 'Locate the renewal and notice clauses'),
          text('راجع التواريخ وطريقة الإشعار في النص الموقّع', 'Verify dates and notice method against the signed text'),
          text('عيّن المراجع وحدّد موعدًا يسبق انتهاء المهلة', 'Assign a reviewer and set a date ahead of the deadline'),
        ],
      }, [
        step('ai_moeen', 'اطلب من AI استخراج العبارات التي تذكر مهلة الإشعار مع أرقام البنود.', 'Ask AI to extract the passages about notice periods along with their clause numbers.'),
        step('documents', 'طابق كل عبارة مع النسخة الموقّعة وملاحقها قبل اعتماد أيّ تاريخ.', 'Check each passage against the signed agreement and amendments before relying on a date.'),
        step('tasks', 'أسند المراجعة إلى زميل وحدّد موعدًا يتيح له الرجوع إلى صاحب القرار قبل انتهاء المهلة.', 'Set a review task early enough for your colleague to consult the decision maker before the deadline.'),
      ]),
    ],
    prompt: text('استخرج من هذا المستند نصوص التجديد والإشعار كما وردت. اذكر رقم البند وأيّ تاريخ أو مهلة ينصّ عليها. ضع ما يحتاج إلى تفسير في قائمة أسئلة للمراجعة القانونية.', 'Quote the renewal and notice provisions in this document. Include clause numbers and any dates or periods stated in the text. List points that need interpretation as questions for legal review.'),
  },
  sales: {
    examples: [
      example('quotes', text('تعديل العرض', 'Revised quote'), text('هل سيصل العرض قبل الاجتماع؟', 'Will the quote arrive in time?'), 'products/mail_totask', [
        step('mail', 'حوّل رسالة العميل إلى مهمة ليجد زميلك عدد المستخدمين المطلوب في الرسالة الأصلية.', 'Create a task from the buyer’s email so the person revising the quote can check the seat count at the source.'),
        step('crm', 'اربط المهمة بالصفقة ودوّن موعد اجتماع الميزانية واسم من سيعرض السعر على الإدارة.', 'Link the task to the deal. Note the meeting date and who will present the quote to management.'),
        step('tasks', 'حدّد موعد إرسال العرض قبل الاجتماع وأسند متابعة النتيجة بعده إلى صاحب الصفقة.', 'Set a deadline for sending the quote before the meeting and assign the follow-up to the deal owner.'),
      ]),
      example('pipeline', text('مراجعة الصفقات', 'Pipeline review'), text('أيّ عميل ينتظر ردّنا؟', 'Which buyers are waiting on us?'), 'high_class/pipeline', [
        step('crm', 'افتح صفقات التفاوض وقارن آخر ملاحظة في كل صفقة بمهامها المفتوحة.', 'Open the deals in negotiation. Compare the latest note on each one with its open tasks.'),
        step('meetings', 'إذا كان العميل ينتظر عرضًا للمنتج، اختر موعدًا يناسب زميلك الذي سيقدّمه.', 'If the buyer is waiting for a demo, check when the teammate giving it is free.'),
        step('chat', 'شارك في قناة المبيعات الصفقات التي تحتاج إلى قرار، وحدّد ما ينقص كلًّا منها.', 'Post the deals that need a decision in the sales channel and explain what’s holding up each one.'),
      ]),
      example('handoff', text('تسليم المشروع', 'Sales handoff'), text('بماذا التزمنا أمام العميل؟', 'What did we promise the customer?'), {
        title: text('ما يحتاجه فريق التنفيذ', 'Delivery team checklist'),
        items: [
          text('اسم جهة الاتصال وصاحب القرار لدى العميل', 'Main contact and decision maker'),
          text('ما يشمله العرض وما يخرج عن نطاقه', 'What the quote includes and excludes'),
          text('رابط العرض المقبول ومحضر الاجتماع', 'Accepted quote and meeting notes'),
          text('مسؤول التسليم الأول وموعده', 'First deliverable, owner and due date'),
        ],
      }, [
        step('crm', 'قبل إغلاق الصفقة، سجّل ما وافق عليه العميل وأيّ استثناءات اتّفقتم عليها.', 'Before closing the deal, record the scope the customer accepted and any exceptions.'),
        step('teams', 'ابدأ المشروع بملخّص للاتفاق وموعد أول تسليم واسم المسؤول عنه.', 'Open the project with a short brief covering the agreement, first delivery date and owner.'),
        step('documents', 'أضف إلى محضر الاجتماع رابط العرض المقبول والأسئلة التي تنتظر إجابة من العميل.', 'Link the accepted quote in the meeting notes and list questions the customer still needs to answer.'),
      ]),
    ],
    prompt: text('راجع الصفقات في مرحلة التفاوض. أيّها بلا موعد متابعة؟ اذكر آخر ما طلبه كل عميل والمسؤول عن الصفقة، واقترح جملة أبدأ بها رسالتي إليه.', 'Find deals in negotiation that have no follow-up date. For each one, give me the buyer’s last request, the deal owner and an opening line for my next email.'),
  },
  product: {
    examples: [
      example('feedback', text('ملاحظات العملاء', 'Customer feedback'), text('متى اختفت المسوّدة؟', 'When did the draft disappear?'), {
        title: text('تجربة الحفظ على جهازين', 'Cross-device save test'),
        items: [
          text('اكتب مسوّدة على الجهاز الأول', 'Start a draft on the first device'),
          text('دوّن آخر وقت حفظ يظهر لك', 'Note the last save time shown'),
          text('افتح المسوّدة بالحساب نفسه على جهاز آخر', 'Open the draft on a second device with the same account'),
          text('قارن النصّين وحدّد ما فُقد', 'Compare both versions and note any missing text'),
        ],
      }, [
        step('chat', 'اطلب من الدعم مشاركة الخطوات التي سبقت فقدان كل مسوّدة في قناة المنتج.', 'Ask Support to post what each customer did just before their draft disappeared.'),
        step('documents', 'ضع الحالات جنبًا إلى جنب في مستند. من بدّل جهازه؟ ومن أغلق التطبيق ثم فتحه؟', 'Compare the reports in a doc. Who switched devices? Who closed and reopened the app?'),
        step('tasks', 'أنشئ مهمة لكل حالة استطعت تكرارها واربطها بالبلاغ الأصلي.', 'Create a task for each case you can reproduce and link it to the original report.'),
      ]),
      example('spec', text('شروط القبول', 'Acceptance criteria'), text('كيف نعرف أن الحفظ يعمل؟', 'What should a successful save look like?'), 'home/writing', [
        step('documents', 'اكتب مثالًا في مواصفات الميزة. إذا حفظت سارة فقرة على هاتفها، فماذا ترى حين تفتح المسوّدة على حاسوبها؟', 'Add an example to the spec. Sara saves a paragraph on her phone. What should she see when she opens the draft on her laptop?'),
        step('chat', 'ناقش مع المطوّرين ما يفترض أن يحدث إذا انقطع الاتصال أثناء الحفظ.', 'Ask engineering what should happen if the connection drops during a save.'),
        step('tasks', 'أضف النتيجة المتوقّعة إلى مهمة الاختبار ليعرف من يجربها متى يعدّها ناجحة.', 'Put the expected result in the test task so the person running it knows what counts as a pass.'),
      ]),
      example('rollout', text('بعد الإصدار', 'After release'), text('هل عادت المسوّدة على الجهاز الثاني؟', 'Can customers see the draft on both devices?'), 'high_class/progress', [
        step('engineering', 'تحقّق من أن الإصدار المتاح للعملاء يتضمّن التعديل المرتبط بالمهمة.', 'Check that the version customers can use includes the fix linked to the task.'),
        step('meetings', 'رتّب مكالمة قصيرة مع أحد أصحاب البلاغات ليجرّب الخطوات نفسها على جهازيه.', 'Book a short call with someone who reported the issue and repeat the steps on their devices.'),
        step('teams', 'سجّل نتيجة التجربة في المشروع ووضّح أيّ الحالات ما زالت تحتاج إلى متابعة.', 'Record the result in the project and note which cases still need attention.'),
      ]),
    ],
    prompt: text('قارن بلاغات فقدان المسوّدات في هذا المستند. اجمع الحالات التي تكرّرت فيها الخطوات نفسها، واقتبس من كل بلاغ ما يؤيّد تصنيفك. ما الذي نحتاج إلى تجربته على جهازين؟', 'Compare the reports of missing drafts in this doc. Group the ones that share the same steps and quote the detail that connects each report to its group. What should we test on two devices?'),
  },
  support_team: {
    examples: [
      example('escalation', text('إحالة البلاغ', 'Escalation'), text('كيف يكرّر المطوّر المشكلة؟', 'Can engineering reproduce the issue?'), 'blocks/chat_to_task', [
        step('mail', 'راجع رسالة العميل. أيّ تقرير اختار؟ وبأيّ صيغة حاول تصديره؟', 'Check the customer’s email for the report they selected and the file format they tried to export.'),
        step('chat', 'اكتب خطوات التصدير ونصّ الخطأ في قناة الفريق، ثم حوّل الرسالة إلى مهمة للمطوّر.', 'Post the steps and exact error message in the team channel. Turn that message into a task for engineering.'),
        step('engineering', 'اطلب من المطوّر ربط طلب الدمج بالمهمة لتعرف متى يصبح الإصلاح متاحًا للتجربة.', 'Have the engineer link the pull request to the task so you can follow the fix through to testing.'),
      ]),
      example('shift', text('تسليم المناوبة', 'Shift handover'), text('من ينتظر ردًّا قبل الظهر؟', 'Who needs a reply by noon?'), {
        title: text('حالات تنتظر ردًّا', 'Outstanding replies'),
        items: [
          text('رابط رسالة العميل ومهمة المتابعة', 'Customer email and follow-up task links'),
          text('آخر محاولة ونتيجتها', 'Last step tried and its result'),
          text('الموعد الذي وعدنا فيه العميل بالردّ', 'Time promised to the customer'),
          text('اسم من سيرسل الردّ', 'Teammate responsible for the reply'),
        ],
      }, [
        step('tasks', 'اجعل موعد المهمة هو موعد الردّ الذي اتفقت عليه مع العميل، حتى لو لم يتحدّد موعد الإصلاح بعد.', 'Set the task deadline to the promised reply time, even if engineering has no fix date yet.'),
        step('documents', 'اكتب في ملاحظات المناوبة ما يمكن إبلاغ العميل به الآن وما يحتاج إلى تأكيد.', 'In the shift notes, separate what you can tell the customer now from what still needs confirmation.'),
        step('chat', 'اذكر زميل المناوبة التالية في القناة واطلب منه تأكيد تولّيه الردّ.', 'Mention the next teammate on duty in the channel and ask them to confirm they’ll reply.'),
      ]),
      example('answers', text('إجابات الفريق', 'Shared answers'), text('ماذا نقول لمن يواجه المشكلة نفسها؟', 'What worked for this customer?'), 'products/docs_recent', [
        step('documents', 'بعد أن يؤكّد العميل نجاح التصدير، سجّل الخطوات التي اتّبعها وصيغة الملف التي اختارها.', 'Once the customer confirms the export worked, save the steps and file format in a team doc.'),
        step('ai_moeen', 'اطلب من AI صياغة ردّ قصير من هذه الخطوات، وجرّبه على حساب تجريبي.', 'Ask AI for a short reply based on the steps. Try following the draft in a test account.'),
        step('mail', 'قبل الإرسال، طابق التعليمات مع التقرير الذي اختاره العميل الجديد.', 'Before sending, check that the instructions match the new customer’s report.'),
      ]),
    ],
    prompt: text('اقرأ ملاحظات المناوبة ورتّب الحالات حسب موعد الردّ اليوم. اذكر آخر محاولة ونتيجتها ومن سيتواصل مع العميل. ضع الحالات التي ينقصها موعد أو مسؤول في قائمة منفصلة.', 'Read the shift notes and sort today’s replies by the time promised. Include the last attempt, its result and who will contact the customer. List cases missing a time or owner separately.'),
  },
  operations: {
    examples: [
      example('handover', text('تسليم المناوبة', 'Shift change'), text('تغيّر الموعد. من سيستلم الشحنة؟', 'Who can meet the earlier delivery?'), 'high_class/properties', [
        step('chat', 'انشر الموعد الجديد في قناة المستودع واطلب من مسؤول المناوبة تأكيد من سيكون حاضرًا.', 'Post the new time in the warehouse channel. Ask the shift lead to confirm who’ll be on site.'),
        step('tasks', 'عدّل موعد الاستلام وأسند المهمة إلى زميلك المناوب. أضف مهمتين فرعيتين لعدّ الطرود وفحصها.', 'Move the receiving task to the new time and assign it to the person on duty. Add subtasks to count and inspect the packages.'),
        step('data', 'احفظ إيصال التسليم وصور أيّ تلف في مجلد الشحنة ليراجعها فريق المشتريات.', 'Save the receipt and photos of any damage in the shipment folder for Purchasing.'),
      ]),
      example('routines', text('جولات الفحص', 'Site inspections'), text('ما الذي يحتاج إلى متابعة بعد الجولة؟', 'What needs attention after the walkthrough?'), 'high_class/progress', [
        step('documents', 'اشرح طريقة الفحص ومتى ينبغي الرجوع إلى المشرف. أضف صورة من الجولة السابقة توضّح ما تقصده.', 'Describe what to inspect and when to call a supervisor. Include a photo from the last round as an example.'),
        step('tasks', 'أنشئ مهمة أسبوعية تتفرّع منها مهمة لكل منطقة. عند إتمام الجولة، ينشئ دير مهام الجولة التالية.', 'Set a weekly task with a subtask for each area. Complete the round and Deer creates the next one with a fresh list.'),
        step('chat', 'شارك في القناة ما يحتاج إلى إصلاح واذكر اسم المسؤول عن كل موقع.', 'Post the issues that need repairs in the channel and mention the person responsible for each area.'),
      ]),
      example('opening', text('افتتاح فرع', 'Branch opening'), text('هل نستطيع فتح الأبواب غدًا؟', 'Can we open the doors tomorrow?'), {
        title: text('الجولة الأخيرة قبل الافتتاح', 'Final walkthrough'),
        items: [
          text('اختبر الشبكة وأجهزة الدفع', 'Test the network and payment terminals'),
          text('تأكّد من حضور فريق الافتتاح ومن يحمل المفاتيح', 'Confirm the opening shift and keyholder'),
          text('طابق ما وصل إلى الفرع مع قائمة الطلبات', 'Check deliveries against the order list'),
          text('حدّد من سيعالج كل مشكلة وموعد حلّها', 'Assign each outstanding issue and set a deadline'),
        ],
      }, [
        step('teams', 'ادعُ مسؤولي التجهيز والتقنية والتوظيف إلى مشروع الفرع وسجّل تاريخ الافتتاح في صفحته.', 'Invite facilities, IT and hiring leads to the branch project. Add the opening date to the brief.'),
        step('tasks', 'راعِ ترتيب العمل عند تحديد المواعيد. يحتاج الفريق مثلًا إلى تشغيل الشبكة قبل اختبار أجهزة الدفع.', 'Schedule the work in order. When will the network be ready for the team to test the payment terminals?'),
        step('meetings', 'ادعُ المسؤولين إلى جولة في الفرع للاتفاق على ما يجب إنجازه قبل استقبال أول عميل.', 'Schedule a walkthrough with team leads to agree on what has to be ready for the first customer.'),
      ]),
    ],
    prompt: text('اقرأ ملاحظات المناوبة الماضية ومهام المستودع المفتوحة. ابدأ بما يلزم قبل وصول أول شحنة، ثم رتّب بقية المهام حسب الموعد. حدّد الشحنات التي لم يعيَّن مسؤول لاستلامها.', 'Use the last shift’s notes and open warehouse tasks to brief the morning crew. Start with what must happen before the first delivery, then list the rest by time. Flag deliveries with no confirmed receiver.'),
  },
  finance: {
    examples: [
      example('billing', text('ساعات الفوترة', 'Billable hours'), text('من أين جاءت الساعات الإضافية؟', 'Where did the extra hours come from?'), 'high_class/billable', [
        step('tasks', 'إذا كان تتبّع الوقت مفعّلًا، اعرض الساعات حسب المشروع وقارن ملاحظات كل مهمة بالوقت القابل للفوترة.', 'With time tracking on, group entries by project and compare task notes with the hours marked billable.'),
        step('data', 'صدّر الكشف بصيغة CSV وتحقّق ممّن يستطيع فتح مجلد المالية قبل حفظه فيه.', 'Export a CSV and check who can access the finance folder before saving it there.'),
        step('mail', 'راجع الساعات مع مدير الحساب وأرسل للعميل تفاصيل البنود التي سأل عنها فقط.', 'Review the hours with the account manager. Send the client a breakdown of just the entries in question.'),
      ]),
      example('payroll', text('دورة الرواتب', 'Payroll review'), text('ما الذي اختلف عن راتب الشهر الماضي؟', 'Which amounts changed since last month?'), 'products/people_payroll', [
        step('people', 'افتح دورة الشهر وراجع المبالغ التي يميّزها دير لاختلافها عن الدورة السابقة. دوّن سبب كل تعديل يدوي.', 'Open this month’s payroll run and review the changes Deer highlights. Add a note for each manual adjustment.'),
        step('tasks', 'أسند المراجعة إلى شخص مخوّل وحدّد موعدها. اترك تفاصيل المبالغ في قسائم الرواتب.', 'Assign a deadline to an authorized reviewer. Keep individual amounts on the payslips.'),
        step('people', 'أرسل الدورة للمراجعة. بعد اعتمادها وتحويل الرواتب عبر البنك، سجّلها في دير كدورة مدفوعة.', 'Submit the run for review. Once it’s approved and the bank transfer is complete, mark it as paid in Deer.'),
      ]),
      example('month-end', text('إقفال الشهر', 'Month-end close'), text('أيّ مستند يؤخّر الإقفال؟', 'Which records are holding up the close?'), {
        title: text('مستندات الإقفال الشهري', 'Month-end records'),
        items: [
          text('اجمع إيصالات الشهر وكشوف الحساب', 'Collect the month’s receipts and statements'),
          text('طابق كل إيصال مع القيد المقابل', 'Match receipts to the corresponding entries'),
          text('عيّن من سيتابع كل مستند ناقص', 'Assign someone to chase each missing document'),
          text('تحقّق من صلاحيات المجلد وشاركه مع المراجع', 'Check folder access and share it with the reviewer'),
        ],
      }, [
        step('teams', 'حدّد في مشروع المالية موعد الإقفال واسم من يراجع كل حساب.', 'Add the closing date and the reviewer for each account to the finance project.'),
        step('tasks', 'اجعل الإقفال مهمة شهرية متكرّرة، وأضف مهام فرعية لمطابقة الكشوف ومتابعة الإيصالات الناقصة.', 'Set a recurring monthly task with subtasks for reconciling statements and collecting missing receipts.'),
        step('data', 'احفظ مستندات كل شهر في مجلد مستقلّ وشارك رابطه مع المراجع حين يكتمل.', 'Give each month its own folder and send the reviewer a link when the records are complete.'),
      ]),
    ],
    prompt: text('راجع مهام الإقفال المفتوحة لهذا الشهر. اذكر المستندات الناقصة ومن يتابع كلًّا منها والموعد المتّفق عليه. ابدأ بما تأخّر، واحذف المبالغ من الملخّص.', 'Check this month’s open closing tasks. List missing documents, who’s following up and the deadline for each. Put overdue items first and leave all amounts out of the summary.'),
  },
  procurement: {
    examples: [
      example('quotes', text('مقارنة العروض', 'Quote comparison'), text('كم سندفع بعد التوصيل والتركيب؟', 'What’s the total with delivery and installation?'), {
        title: text('قبل اختيار المورّد', 'Before choosing a supplier'),
        items: [
          text('طابق الكميات والمواصفات في كل عرض', 'Check quantities and specifications across quotes'),
          text('تأكّد ممّا يشمله السعر من نقل وتركيب', 'Confirm which delivery and installation fees are included'),
          text('راجع موعد التوريد وصلاحية العرض', 'Verify the delivery date and quote expiry'),
          text('سجّل التكلفة الإجمالية وسبب الاختيار', 'Record the full cost and reason for the choice'),
        ],
      }, [
        step('crm', 'أنشئ جدولًا للعروض وخصّص أعمدة لسعر الوحدة والنقل والتركيب وتاريخ انتهاء العرض.', 'Create a quotes table with columns for unit price, delivery, installation and expiry date.'),
        step('mail', 'إذا ترك المورّد بندًا بلا سعر، اسأله في رسالة الردّ إن كان مشمولًا في الإجمالي.', 'If the supplier left a line blank, reply to ask whether the total includes it.'),
        step('documents', 'دوّن التكلفة بعد استكمال البنود واطلب من المالية مراجعة شروط الدفع قبل الاختيار.', 'Record the total once the missing costs are confirmed. Ask Finance to review payment terms before you choose.'),
      ]),
      example('renewal', text('تجديد الاتفاق', 'Renewal terms'), text('ما الذي تغيّر في عرض المورّد؟', 'What changed in the new quote?'), 'high_class/followups', [
        step('crm', 'اربط العرض بسجلّ المورّد وحدّد موعدًا للتفاوض يسبق انتهاء صلاحيته.', 'Link the quote to the supplier’s record and set a follow-up while there’s still time to negotiate.'),
        step('data', 'احفظ العرضين السابق والجديد في مجلد واحد، وأضف تاريخ كل عرض إلى اسم الملف.', 'Save both quotes in the same folder and include the date of each offer in its filename.'),
        step('meetings', 'حدّد موعدًا مع المورّد لمناقشة فرق السعر وشروط السداد. أرسل ما اتّفقتما عليه إلى المراجع.', 'Meet with the supplier to discuss price changes and payment terms. Send the agreed terms to the reviewer.'),
      ]),
      example('delivery', text('استلام الشحنة', 'Delivery checks'), text('وصل جزء من الطلب. متى يصل الباقي؟', 'When will the rest of the order arrive?'), 'high_class/board', [
        step('teams', 'أضف الكمية المطلوبة وموعد التسليم إلى صفحة المشروع الذي يجمع المشتريات والمستودع.', 'Put the expected quantity and delivery date in the project shared by Purchasing and the warehouse.'),
        step('chat', 'اطلب من مسؤول الاستلام نشر صورة إيصال التسليم والكمية الفعلية في قناة المشروع.', 'Ask the person receiving the shipment to post the delivery receipt and actual count in the project channel.'),
        step('tasks', 'حوّل رسالة النقص إلى مهمة لمن يتابع مع المورّد، وسجّل فيها الموعد الجديد لوصول الباقي.', 'Turn the shortage report into a task for the buyer. Add the date the supplier confirms for the remaining items.'),
      ]),
    ],
    prompt: text('قارن عروض المورّدين في هذا المستند من حيث الكمية والسعر والنقل والتركيب وصلاحية العرض. اكتب «غير مذكور» عند غياب أيّ بند، واقترح سؤالًا للمورّد لتوضيحه.', 'Compare these supplier quotes by quantity, price, delivery, installation and expiry. Mark missing details as “not stated” and suggest a question to clarify each one.'),
  },
};
