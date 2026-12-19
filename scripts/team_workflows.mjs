// The build includes only the current team's examples in the page.
const text = (ar, en) => ({ ar, en });
const step = (module, ar, en) => ({ module, body: text(ar, en) });
const example = (id, label, title, visual, steps) => ({ id, label, title, visual, steps });

export const teamWorkflows = {
  engineering_team: {
    examples: [
      example('bugs', text('بلاغات العملاء', 'Bug reports'), text('ماذا حدث على هاتف العميل؟', 'What happened on the customer’s phone?'), 'high_class/reviews', [
        step('chat', 'حوّل رسالة الدعم إلى مهمة، ويبقى رابط البلاغ معها. ترجع إليه لتعرف نوع الجهاز وما فعله العميل قبل أن يتعذر الدخول.', 'Turn the support message into a task. Its link takes you back to the device details and the steps that led to the failed sign-in.'),
        step('engineering', 'اربط طلب الدمج بالمهمة، ليراجع زميلك الكود ونتائج الفحوص والبلاغ الأصلي أمامه.', 'Link the pull request to the task. The reviewer can check the code and test results against the original report.'),
        step('tasks', 'أضف مهمة فرعية: بعد النشر، جرّب الدخول على الهاتف نفسه، ثم أخبر الدعم بالنتيجة.', 'Add a subtask to repeat the sign-in on the same phone after deployment. Let Support know the result.'),
      ]),
      example('release', text('قرار النشر', 'Release decision'), text('هل ننشر اليوم؟', 'Can we ship today?'), 'high_class/environments', [
        step('teams', 'اكتب في صفحة المشروع الاختبارات التي يجب أن تنجح قبل النشر، ومنها تسجيل الدخول على الجوال.', 'List the tests that must pass before release in the project brief, including mobile sign-in.'),
        step('engineering', 'تأكد أن الإصدار الذي اختبرته هو نفسه الذي ستنشره، وافتح أي فحص فشل لتعرف السبب.', 'Match the version in staging to the build you plan to ship and inspect any failed checks.'),
        step('chat', 'ثبّت في قناة الفريق رقم الإصدار، والقرار: ننشر أو نؤجل، واسم من سيراقب الخدمة بعد النشر.', 'Pin the version, the release decision and the name of the engineer monitoring the service.'),
      ]),
      example('incident', text('مناوبة الأعطال', 'Incident handover'), text('من أين يبدأ زميل المناوبة التالية؟', 'What should the next engineer try?'), {
        title: text('ملخص العطل للمناوبة التالية', 'Incident handover notes'),
        items: [
          text('الخدمة المتأثرة ووقت أول بلاغ', 'Affected service and time of first report'),
          text('رابط آخر نشر وقناة متابعة العطل', 'Latest deployment and incident channel links'),
          text('ما جرّبناه ونتيجة كل محاولة', 'Attempted fixes and their results'),
          text('من يتابع بعدنا وموعد التحديث التالي', 'Next responder and update time'),
        ],
      }, [
        step('chat', 'ابدأ مكالمة من قناة الأعطال، وثبّت رسالة تصف ما يراه العملاء الآن.', 'Start a call in the incident channel and pin a description of what customers are seeing.'),
        step('documents', 'اكتب بالترتيب ما جرّبته وما استبعدته، حتى لا يعيد زميلك الاختبارات نفسها.', 'Keep a timeline of what you tried and ruled out so the next engineer can pick up where you left off.'),
        step('tasks', 'حين ترجع الخدمة، أسند لأحد المطورين كتابة اختبار يكشف العطل إذا تكرر.', 'Once the service recovers, assign a regression test that would catch the same failure.'),
      ]),
    ],
    prompt: text('راجع مهام هذا الإصدار وطلبات الدمج المرتبطة بها. افصل ما يمنع النشر عمّا يمكن تأجيله. اذكر كل فحص ناقص ومن المسؤول عنه، وبيّن ما يحتاج إلى تأكيد من الفريق.', 'Check the release tasks and linked pull requests. Separate release blockers from work that can wait. Name any outstanding checks and their owners, and flag anything the team needs to confirm.'),
  },
  marketing: {
    examples: [
      example('launch', text('موعد الإطلاق', 'Launch date'), text('أين بقي الموعد القديم؟', 'Where does the old date still appear?'), 'high_class/board', [
        step('documents', 'غيّر التاريخ في موجز الحملة، وعلّق على كل عبارة تتأثر به، مثل «غداً» و«هذا الأسبوع».', 'Change the date in the brief. Flag phrases like “tomorrow” and “this week” that need a second look.'),
        step('tasks', 'أسند مراجعة صفحة التسجيل والإعلان ورسالة الإطلاق، كل واحدة لصاحبها ولها موعد.', 'Assign a review of the signup page, ad and launch email to their respective owners, each with a deadline.'),
        step('chat', 'ثبّت رابط الموجز في قناة الحملة، واطلب من كل زميل أن يضع رابط نسخته بعد التعديل.', 'Pin the brief in the campaign channel and ask everyone to post links to the revised versions.'),
      ]),
      example('creative', text('اعتماد الإعلان', 'Ad review'), text('أي نص يستخدمه المصمم؟', 'Which copy goes to design?'), {
        title: text('قبل نشر الإعلان', 'Before the ad goes live'),
        items: [
          text('طابق العرض والتاريخ مع موجز الحملة', 'Check the offer and date against the brief'),
          text('راجع النصين العربي والإنجليزي في التصميم', 'Proofread both languages in the artwork'),
          text('جرّب رابط التسجيل على الجوال', 'Test the signup link on a phone'),
          text('أرسل الملفات النهائية لمسؤول كل قناة', 'Send the final files to each channel owner'),
        ],
      }, [
        step('data', 'اجمع التصاميم في مجلد الحملة، واكتب في اسم كل ملف المنصة ومقاس الصورة.', 'Keep artwork in the campaign folder. Include the platform and image size in each filename.'),
        step('documents', 'حدّد الجملة التي تريد تغييرها في مستند الإعلان، واكتب البديل في تعليق عليها.', 'Select the line you want to change in the copy doc and suggest a replacement in a comment.'),
        step('chat', 'بعد اعتماد النص، ضع رابطه في قناة الحملة، فيعرف المصمم أي نسخة يستخدم.', 'Once the copy is approved, share its link in the campaign channel so the designer knows which version to use.'),
      ]),
      example('event', text('بعد الندوة', 'After the webinar'), text('من طلب أن يرى المنتج؟', 'Who asked for a demo?'), 'high_class/followups', [
        step('meetings', 'راجع ملاحظات الندوة: من طلب جلسة خاصة؟ وماذا أراد أن يرى؟', 'Check the webinar notes for people who asked for a private demo and what they wanted to see.'),
        step('crm', 'اكتب سؤال كل مهتم في سجله، وأسند المتابعة لزميل من المبيعات.', 'Add each question to the contact record and assign a follow-up to a sales rep.'),
        step('mail', 'ابدأ رسالتك بالسؤال الذي طرحه، واقترح وقت مكالمة تعرض فيها ما يهمه من المنتج.', 'Open your email with the attendee’s question and suggest a time to walk through the relevant feature.'),
      ]),
    ],
    prompt: text('ابحث في موجز الحملة عن الموعد القديم وعن كل عبارة مرتبطة به، مثل «غداً». انقل كل جملة كما هي، واقترح صياغة تناسب الموعد الجديد. وإذا لم تجد التاريخ المؤكد، أخبرني.', 'Read the campaign brief for the old launch date and relative dates like “tomorrow”. Quote each line and suggest an edit for the new date. Tell me if you can’t find a confirmed date.'),
  },
  hr: {
    examples: [
      example('onboarding', text('أول يوم عمل', 'First day'), text('قبل أن تصل لينا صباح الاثنين', 'Before Lina arrives on Monday'), {
        title: text('استقبال موظف جديد', 'New hire checklist'),
        items: [
          text('أرسل وقت الحضور والمكان واسم من سيستقبله', 'Send the arrival time, meeting place and host’s name'),
          text('جرّب الجهاز وحسابات العمل', 'Test the laptop and work accounts'),
          text('شارك دليل الموظف وأول مهمة', 'Share the handbook and first assignment'),
          text('احجز له لقاء مع مديره', 'Schedule time with the new hire’s manager'),
        ],
      }, [
        step('people', 'بعد أن توظّف لينا، أرسل لها دعوة إلى مساحة العمل من سجلها في المرشحين.', 'Once you hire Lina, invite her to the workspace from her candidate record.'),
        step('tasks', 'أسند تجهيز الجهاز والحسابات لفريق التقنية، واطلب من مديرها أن يختار أول مهمة لها.', 'Assign the laptop and accounts to IT. Ask her manager to choose a first assignment.'),
        step('documents', 'جهّز لها صفحة ترحيب فيها الدليل وخطة الأسبوع وأسماء من ستلتقيهم.', 'Give Lina a welcome page with the handbook, her schedule and the names of the people she’ll meet.'),
      ]),
      example('hiring', text('مقابلات التوظيف', 'Interviews'), text('ماذا نسأل المرشح في المقابلة القادمة؟', 'What should we ask in the next interview?'), 'high_class/hiring', [
        step('people', 'كل من قابل المرشح يكتب تقييمه في سجله، ومعه مثال من إجاباته.', 'Each interviewer can add a scorecard to the candidate record and cite an example from the conversation.'),
        step('meetings', 'قارن مواعيد من سيحضرون المقابلة القادمة، واختر الوقت الذي يناسبهم.', 'Check the next interview panel’s calendars and find a time that works for everyone.'),
        step('mail', 'أرسل للمرشح الموعد وأسماء من سيقابلهم وما عليه أن يحضّره.', 'Email the candidate the time, who they’ll meet and what to prepare.'),
      ]),
      example('leave', text('تغطية الإجازات', 'Leave coverage'), text('من يغطي مكان زميلك في إجازته؟', 'Who’s covering the work?'), 'products/people_leave', [
        step('people', 'قبل أن توافق، انظر إلى رصيد الموظف ومن سيغيب من القسم في الأيام نفسها.', 'Check the employee’s balance and see who else in the department will be away on those dates.'),
        step('tasks', 'اتفق مع المدير على من يستلم المهام التي موعدها أثناء الإجازة، ثم غيّر المسؤول عنها.', 'Agree on coverage with the manager and reassign the tasks due during the absence.'),
        step('chat', 'اكتب للفريق إلى من يرجعون في كل موضوع، ومتى يعود زميلهم.', 'Let the team know who to contact for each responsibility and when their colleague returns.'),
      ]),
    ],
    prompt: text('استخدم دليل الموظف الجديد وجهّز خطة لأسبوعه الأول. افصل ما نجهّزه قبل وصوله عن برنامجه اليومي. اذكر من سيلتقيهم، واترك المواعيد غير المؤكدة مفتوحة.', 'Use the onboarding guide to plan a new hire’s first week. Separate what needs to happen before arrival from the daily schedule. Include who they’ll meet and leave unconfirmed times open.'),
  },
  founders: {
    examples: [
      example('pilot', text('تجربة العميل', 'Customer pilot'), text('ماذا نقدر أن نعرض يوم الجمعة؟', 'What can we show on Friday?'), 'high_class/launch_project', [
        step('crm', 'النجاح عند هذا العميل أن يستورد ملفه من أول محاولة. اكتب ذلك في ملاحظات الصفقة.', 'For this customer, success means importing their file on the first try. Put that in the deal notes.'),
        step('teams', 'أضف إلى المشروع عيّنة من الملف بالصيغة نفسها، واكتب ما يجب أن يراه العميل بعد الاستيراد.', 'Add a sample file in the same format to the project brief. Describe what the customer should see after import.'),
        step('tasks', 'اطلب من زميل أن يجرّب الاستيراد قبل المكالمة بيوم، فيبقى وقت لإصلاح أي خطأ.', 'Have a teammate test the import a day before the call so there’s time for a fix.'),
      ]),
      example('decisions', text('طلبات العملاء', 'Customer requests'), text('هل يستحق طلب جديد أن نؤجل الإطلاق؟', 'Is a new request worth delaying launch?'), {
        title: text('قبل أن تعد بموعد', 'Before promising a date'),
        items: [
          text('ماذا طلب العميل بالضبط؟', 'What exactly did the customer ask for?'),
          text('ما الذي سيتأخر إذا بدأنا به الآن؟', 'What would have to wait?'),
          text('ماذا قررنا ولماذا؟', 'What did we decide and why?'),
          text('متى نراجع القرار؟', 'When will we revisit it?'),
        ],
      }, [
        step('chat', 'ضع طلب العميل في قناة المنتج، واسأل الفريق: ماذا سيتأخر لو بدأنا به هذا الأسبوع؟', 'Post the request in the product channel and ask what would slip if you took it on this week.'),
        step('documents', 'اكتب قرارك في خطة الإطلاق. وإذا أجّلت الطلب، حدّد متى ترجع إليه.', 'Add your decision to the launch plan. If you defer the request, set a date to reconsider it.'),
        step('mail', 'أخبر العميل بما سيجده في الإصدار الأول، ومتى سترد عليه بشأن طلبه.', 'Tell the customer what’s in the first release and when you’ll follow up on their request.'),
      ]),
      example('weekly', text('حصيلة الأسبوع', 'Weekly update'), text('ماذا تغيّر منذ آخر اجتماع؟', 'What changed since we last met?'), 'high_class/progress', [
        step('tasks', 'راجع ما انتهى هذا الأسبوع. ماذا يقدر العميل أن يجرّب منه اليوم؟', 'Look over this week’s completed tasks. Which changes can a customer try today?'),
        step('ai_moeen', 'اطلب من الذكاء الاصطناعي مسودة تفصل ما وصل إلى العملاء عمّا لا يزال قيد الاختبار.', 'Ask AI to draft an update that separates changes customers can use from work still in testing.'),
        step('chat', 'انشر الملخص في قناة الشركة، واختمه بالقرار الذي تريد رأي الفريق فيه.', 'Post the update in the company channel. End with the decision you’d like the team to weigh in on.'),
      ]),
    ],
    prompt: text('عندنا عرض للعميل يوم الجمعة. راجع مهام التجربة وأخبرني: ماذا نقدر أن نعرض الآن؟ وما الذي لا يزال قيد الاختبار؟ وأي قرارات تنتظرني؟ ضع رابط كل مهمة.', 'Our customer demo is on Friday. Check the pilot tasks and list what we can show now, what’s still in testing and which decisions need my input. Link each task.'),
  },
  legal: {
    examples: [
      example('contracts', text('أسئلة العقود', 'Contract questions'), text('أي صيغة وقّع عليها الطرفان؟', 'Which wording did both parties sign?'), 'home/email', [
        step('mail', 'افتح رسالة المبيعات، وتأكد من اسم العقد وتاريخ النسخة المرفقة.', 'Check the message from Sales for the contract name and the date of the attached version.'),
        step('documents', 'قارن بند التجديد في المسودة بالنص الموقّع، واكتب في ملاحظات المراجعة أي تعديل جاء بعده.', 'Compare the draft renewal clause with the signed text. Record any later amendments in your review notes.'),
        step('chat', 'أجب في قناة خاصة تجمع الزملاء المعنيين، واذكر رقم البند ليرجعوا إلى نصه.', 'Reply in a private channel with the colleagues involved. Include the clause number so they can check the wording.'),
      ]),
      example('matters', text('ملف القضية', 'Case file'), text('ماذا نحتاج للاجتماع؟', 'What do we need for the meeting?'), 'products/storage_explorer', [
        step('teams', 'اجمع فريق القضية في مشروع خاص، واكتب موعد الاجتماع في صفحته.', 'Create a private project for the case team and put the meeting date in the brief.'),
        step('data', 'افصل النسخ الموقّعة عن المسودات، وسمِّ كل ملف باسم المستند وتاريخه.', 'Keep signed copies separate from drafts. Name each file by document and date.'),
        step('documents', 'رتّب الوقائع حسب تاريخها، وضع مع كل واقعة رابط المستند الذي يثبتها. واترك الأسئلة المفتوحة لآخر الصفحة.', 'Build a timeline with a link to the supporting document for each event. Leave open questions at the end.'),
      ]),
      example('renewals', text('التجديد والإشعار', 'Renewal and notice'), text('متى آخر يوم للإشعار؟', 'When is notice due?'), {
        title: text('مراجعة التجديد', 'Renewal review'),
        items: [
          text('اجمع العقد الموقّع وملاحقه', 'Collect the signed agreement and amendments'),
          text('ابحث عن بندي التجديد والإشعار', 'Locate the renewal and notice clauses'),
          text('تأكد من التواريخ وطريقة الإشعار في النص الموقّع', 'Verify dates and notice method against the signed text'),
          text('حدّد من يراجع، وموعد المراجعة قبل انتهاء المهلة', 'Assign a reviewer and set a date ahead of the deadline'),
        ],
      }, [
        step('ai_moeen', 'اطلب من الذكاء الاصطناعي أن يستخرج الجمل التي تذكر مهلة الإشعار، مع أرقام بنودها.', 'Ask AI to extract the passages about notice periods along with their clause numbers.'),
        step('documents', 'قبل أن تعتمد أي تاريخ، طابق كل جملة مع العقد الموقّع وملاحقه.', 'Check each passage against the signed agreement and amendments before relying on a date.'),
        step('tasks', 'أسند المراجعة لزميل في موعد مبكر، ليبقى عنده وقت يرجع فيه إلى صاحب القرار قبل انتهاء المهلة.', 'Set a review task early enough for your colleague to consult the decision maker before the deadline.'),
      ]),
    ],
    prompt: text('انقل من هذا المستند نصوص التجديد والإشعار كما هي. اذكر رقم كل بند وأي تاريخ أو مهلة وردت فيه. وما يحتاج إلى تفسير، ضعه في قائمة أسئلة للمراجعة القانونية.', 'Quote the renewal and notice provisions in this document. Include clause numbers and any dates or periods stated in the text. List points that need interpretation as questions for legal review.'),
  },
  sales: {
    examples: [
      example('quotes', text('تعديل العرض', 'Revised quote'), text('هل يصل العرض قبل الاجتماع؟', 'Will the quote arrive in time?'), 'products/mail_totask', [
        step('mail', 'حوّل رسالة العميل إلى مهمة، فيرجع من يعدّل العرض إلى الرسالة الأصلية ويتأكد من عدد المستخدمين.', 'Create a task from the buyer’s email so the person revising the quote can check the seat count at the source.'),
        step('crm', 'اربط المهمة بالصفقة، واكتب موعد الاجتماع ومن سيعرض السعر على الإدارة.', 'Link the task to the deal. Note the meeting date and who will present the quote to management.'),
        step('tasks', 'اجعل موعد إرسال العرض قبل الاجتماع، وأسند المتابعة بعده للمسؤول عن الصفقة.', 'Set a deadline for sending the quote before the meeting and assign the follow-up to the deal owner.'),
      ]),
      example('pipeline', text('مراجعة الصفقات', 'Pipeline review'), text('أي عميل ينتظر ردنا؟', 'Which buyers are waiting on us?'), 'high_class/pipeline', [
        step('crm', 'افتح الصفقات في مرحلة التفاوض، وقارن آخر ملاحظة في كل صفقة بمهامها المفتوحة.', 'Open the deals in negotiation. Compare the latest note on each one with its open tasks.'),
        step('meetings', 'إذا كان العميل ينتظر أن يرى المنتج، اختر الوقت الذي يناسب زميلك الذي سيعرضه.', 'If the buyer is waiting for a demo, check when the teammate giving it is free.'),
        step('chat', 'اكتب في قناة المبيعات الصفقات التي تحتاج إلى قرار، وما الذي يؤخر كل واحدة.', 'Post the deals that need a decision in the sales channel and explain what’s holding up each one.'),
      ]),
      example('handoff', text('تسليم المشروع', 'Sales handoff'), text('بماذا وعدنا العميل؟', 'What did we promise the customer?'), {
        title: text('ما يحتاجه فريق التنفيذ', 'Delivery team checklist'),
        items: [
          text('من نتواصل معه عند العميل ومن يقرر', 'Main contact and decision maker'),
          text('ما يشمله العرض وما لا يشمله', 'What the quote includes and excludes'),
          text('رابط العرض المقبول وملاحظات الاجتماع', 'Accepted quote and meeting notes'),
          text('أول تسليم وموعده ومن المسؤول عنه', 'First deliverable, owner and due date'),
        ],
      }, [
        step('crm', 'قبل أن تغلق الصفقة، اكتب ما وافق عليه العميل وأي استثناء اتفقت عليه معه.', 'Before closing the deal, record the scope the customer accepted and any exceptions.'),
        step('teams', 'ابدأ المشروع بملخص قصير: ما الاتفاق، ومتى أول تسليم، ومن المسؤول عنه.', 'Open the project with a short brief covering the agreement, first delivery date and owner.'),
        step('documents', 'ضع رابط العرض المقبول في ملاحظات الاجتماع، ومعه الأسئلة التي تنتظر رد العميل.', 'Link the accepted quote in the meeting notes and list questions the customer still needs to answer.'),
      ]),
    ],
    prompt: text('راجع الصفقات في مرحلة التفاوض. أي صفقة ليس لها موعد متابعة؟ اذكر آخر ما طلبه كل عميل ومن المسؤول عن صفقته، واقترح جملة أبدأ بها رسالتي إليه.', 'Find deals in negotiation that have no follow-up date. For each one, give me the buyer’s last request, the deal owner and an opening line for my next email.'),
  },
  product: {
    examples: [
      example('feedback', text('ملاحظات العملاء', 'Customer feedback'), text('متى اختفت المسودة؟', 'When did the draft disappear?'), {
        title: text('تجربة الحفظ على جهازين', 'Cross-device save test'),
        items: [
          text('اكتب مسودة على الجهاز الأول', 'Start a draft on the first device'),
          text('سجّل آخر وقت حفظ يظهر لك', 'Note the last save time shown'),
          text('افتح المسودة بالحساب نفسه على جهاز ثانٍ', 'Open the draft on a second device with the same account'),
          text('قارن النصين وحدّد ما ضاع', 'Compare both versions and note any missing text'),
        ],
      }, [
        step('chat', 'اطلب من الدعم أن يكتب في قناة المنتج ماذا فعل كل عميل قبل أن تختفي مسودته.', 'Ask Support to post what each customer did just before their draft disappeared.'),
        step('documents', 'قارن البلاغات في مستند واحد. من بدّل جهازه؟ ومن أغلق التطبيق ثم فتحه؟', 'Compare the reports in a doc. Who switched devices? Who closed and reopened the app?'),
        step('tasks', 'أنشئ مهمة لكل حالة نجحت في تكرارها، واربطها بالبلاغ الأصلي.', 'Create a task for each case you can reproduce and link it to the original report.'),
      ]),
      example('spec', text('شروط القبول', 'Acceptance criteria'), text('كيف نعرف أن الحفظ يعمل؟', 'What should a successful save look like?'), 'home/writing', [
        step('documents', 'أضف حالة إلى المواصفات: حفظت سارة فقرة على هاتفها، فماذا ترى حين تفتح المسودة على حاسوبها؟', 'Add an example to the spec. Sara saves a paragraph on her phone. What should she see when she opens the draft on her laptop?'),
        step('chat', 'اسأل المطورين: ماذا يجب أن يحدث إذا انقطع الاتصال أثناء الحفظ؟', 'Ask engineering what should happen if the connection drops during a save.'),
        step('tasks', 'اكتب النتيجة المتوقعة في مهمة الاختبار، ليعرف من يجرّبها متى تُعد ناجحة.', 'Put the expected result in the test task so the person running it knows what counts as a pass.'),
      ]),
      example('rollout', text('بعد الإصدار', 'After release'), text('هل تظهر المسودة على الجهازين؟', 'Can customers see the draft on both devices?'), 'high_class/progress', [
        step('engineering', 'تأكد أن الإصدار الذي وصل إلى العملاء فيه الإصلاح المرتبط بالمهمة.', 'Check that the version customers can use includes the fix linked to the task.'),
        step('meetings', 'احجز مكالمة قصيرة مع عميل أبلغ عن المشكلة، وكرّر معه الخطوات نفسها على جهازيه.', 'Book a short call with someone who reported the issue and repeat the steps on their devices.'),
        step('teams', 'سجّل النتيجة في المشروع، واكتب أي الحالات لا تزال تحتاج إلى متابعة.', 'Record the result in the project and note which cases still need attention.'),
      ]),
    ],
    prompt: text('قارن بلاغات ضياع المسودات في هذا المستند. اجمع البلاغات التي تتشابه خطواتها، وانقل من كل بلاغ الجملة التي تربطه بمجموعته. ماذا يجب أن نجرّب على جهازين؟', 'Compare the reports of missing drafts in this doc. Group the ones that share the same steps and quote the detail that connects each report to its group. What should we test on two devices?'),
  },
  support_team: {
    examples: [
      example('escalation', text('تحويل البلاغ', 'Escalation'), text('هل يقدر المطور أن يكرر المشكلة؟', 'Can engineering reproduce the issue?'), 'blocks/chat_to_task', [
        step('mail', 'افتح رسالة العميل: أي تقرير اختار؟ وبأي صيغة حاول أن يصدّره؟', 'Check the customer’s email for the report they selected and the file format they tried to export.'),
        step('chat', 'اكتب في قناة الفريق الخطوات ونص الخطأ كما ظهر، ثم حوّل رسالتك إلى مهمة للمطور.', 'Post the steps and exact error message in the team channel. Turn that message into a task for engineering.'),
        step('engineering', 'اطلب من المطور أن يربط طلب الدمج بالمهمة، فتتابع الإصلاح حتى يصل إلى مرحلة التجربة.', 'Have the engineer link the pull request to the task so you can follow the fix through to testing.'),
      ]),
      example('shift', text('تسليم المناوبة', 'Shift handover'), text('من ينتظر ردنا قبل الظهر؟', 'Who needs a reply by noon?'), {
        title: text('عملاء ينتظرون الرد', 'Outstanding replies'),
        items: [
          text('رابط رسالة العميل ومهمة المتابعة', 'Customer email and follow-up task links'),
          text('آخر ما جرّبناه ونتيجته', 'Last step tried and its result'),
          text('متى وعدنا العميل بالرد', 'Time promised to the customer'),
          text('من سيرسل الرد', 'Teammate responsible for the reply'),
        ],
      }, [
        step('tasks', 'اجعل موعد المهمة هو الوقت الذي وعدت العميل بالرد فيه، حتى لو لم يُعرف موعد الإصلاح بعد.', 'Set the task deadline to the promised reply time, even if engineering has no fix date yet.'),
        step('documents', 'افصل في ملاحظات المناوبة بين ما تقدر أن تقوله للعميل الآن وما يحتاج إلى تأكيد.', 'In the shift notes, separate what you can tell the customer now from what still needs confirmation.'),
        step('chat', 'اذكر زميل المناوبة التالية في القناة، واطلب منه أن يؤكد أنه سيرد.', 'Mention the next teammate on duty in the channel and ask them to confirm they’ll reply.'),
      ]),
      example('answers', text('إجابات الفريق', 'Shared answers'), text('ماذا نقول لعميل عنده المشكلة نفسها؟', 'What worked for this customer?'), 'products/docs_recent', [
        step('documents', 'حين يؤكد العميل أن التصدير نجح، احفظ الخطوات وصيغة الملف في مستند للفريق.', 'Once the customer confirms the export worked, save the steps and file format in a team doc.'),
        step('ai_moeen', 'اطلب من الذكاء الاصطناعي صياغة رد قصير من هذه الخطوات، وجرّبه على حساب تجريبي.', 'Ask AI for a short reply based on the steps. Try following the draft in a test account.'),
        step('mail', 'قبل الإرسال، تأكد أن الخطوات تناسب التقرير الذي يسأل عنه العميل الجديد.', 'Before sending, check that the instructions match the new customer’s report.'),
      ]),
    ],
    prompt: text('اقرأ ملاحظات المناوبة ورتّب ردود اليوم حسب الموعد الذي وعدنا به. اذكر آخر ما جرّبناه ونتيجته ومن سيتواصل مع العميل. وضع الحالات التي ليس لها موعد أو مسؤول في قائمة وحدها.', 'Read the shift notes and sort today’s replies by the time promised. Include the last attempt, its result and who will contact the customer. List cases missing a time or owner separately.'),
  },
  operations: {
    examples: [
      example('handover', text('تسليم المناوبة', 'Shift change'), text('تقدّم الموعد. من يستلم الشحنة؟', 'Who can meet the earlier delivery?'), 'high_class/properties', [
        step('chat', 'اكتب الموعد الجديد في قناة المستودع، واطلب من مسؤول المناوبة أن يؤكد من سيكون هناك.', 'Post the new time in the warehouse channel. Ask the shift lead to confirm who’ll be on site.'),
        step('tasks', 'غيّر موعد مهمة الاستلام وأسندها للزميل المناوب، وأضف مهمتين فرعيتين: عدّ الطرود وفحصها.', 'Move the receiving task to the new time and assign it to the person on duty. Add subtasks to count and inspect the packages.'),
        step('data', 'احفظ إيصال التسليم وصور أي تلف في مجلد الشحنة، ليراجعها فريق المشتريات.', 'Save the receipt and photos of any damage in the shipment folder for Purchasing.'),
      ]),
      example('routines', text('جولات الفحص', 'Site inspections'), text('ماذا يحتاج إلى متابعة بعد الجولة؟', 'What needs attention after the walkthrough?'), 'high_class/progress', [
        step('documents', 'اكتب ما يجب فحصه ومتى نتصل بالمشرف، وأضف صورة من الجولة السابقة توضّح المطلوب.', 'Describe what to inspect and when to call a supervisor. Include a photo from the last round as an example.'),
        step('tasks', 'أنشئ مهمة أسبوعية فيها مهمة فرعية لكل منطقة. حين تنهي الجولة، ينشئ دير مهمة الجولة التالية بقائمة جديدة.', 'Set a weekly task with a subtask for each area. Complete the round and Deer creates the next one with a fresh list.'),
        step('chat', 'اكتب في القناة ما يحتاج إلى إصلاح، واذكر المسؤول عن كل منطقة.', 'Post the issues that need repairs in the channel and mention the person responsible for each area.'),
      ]),
      example('opening', text('افتتاح فرع', 'Branch opening'), text('هل نقدر أن نفتح غداً؟', 'Can we open the doors tomorrow?'), {
        title: text('الجولة الأخيرة قبل الافتتاح', 'Final walkthrough'),
        items: [
          text('جرّب الشبكة وأجهزة الدفع', 'Test the network and payment terminals'),
          text('تأكد من فريق يوم الافتتاح ومن معه المفاتيح', 'Confirm the opening shift and keyholder'),
          text('طابق ما وصل مع قائمة الطلبات', 'Check deliveries against the order list'),
          text('حدّد من يحل كل مشكلة ومتى', 'Assign each outstanding issue and set a deadline'),
        ],
      }, [
        step('teams', 'أضف مسؤولي التجهيز والتقنية والتوظيف إلى مشروع الفرع، واكتب تاريخ الافتتاح في صفحته.', 'Invite facilities, IT and hiring leads to the branch project. Add the opening date to the brief.'),
        step('tasks', 'رتّب المواعيد حسب تسلسل الشغل. متى تجهز الشبكة ليجرّب الفريق أجهزة الدفع؟', 'Schedule the work in order. When will the network be ready for the team to test the payment terminals?'),
        step('meetings', 'حدّد جولة في الفرع مع المسؤولين، واتفق معهم على ما يجب أن يجهز قبل أول عميل.', 'Schedule a walkthrough with team leads to agree on what has to be ready for the first customer.'),
      ]),
    ],
    prompt: text('اقرأ ملاحظات المناوبة السابقة ومهام المستودع المفتوحة، ولخّصها لفريق الصباح. ابدأ بما يجب أن ينتهي قبل أول شحنة، ثم الباقي حسب الوقت. وبيّن كل شحنة لم يتأكد من سيستلمها.', 'Use the last shift’s notes and open warehouse tasks to brief the morning crew. Start with what must happen before the first delivery, then list the rest by time. Flag deliveries with no confirmed receiver.'),
  },
  finance: {
    examples: [
      example('billing', text('ساعات الفوترة', 'Billable hours'), text('من أين جاءت الساعات الزائدة؟', 'Where did the extra hours come from?'), 'high_class/billable', [
        step('tasks', 'بعد تفعيل تتبع الوقت، اجمع الساعات حسب المشروع، وقارن ملاحظات كل مهمة بالساعات المحسوبة على العميل.', 'With time tracking on, group entries by project and compare task notes with the hours marked billable.'),
        step('data', 'صدّر الساعات في ملف CSV. وقبل أن تحفظه في مجلد المالية، راجع من يقدر أن يفتح المجلد.', 'Export a CSV and check who can access the finance folder before saving it there.'),
        step('mail', 'راجع الساعات مع مدير الحساب، ثم أرسل للعميل تفاصيل البنود التي سأل عنها فقط.', 'Review the hours with the account manager. Send the client a breakdown of just the entries in question.'),
      ]),
      example('payroll', text('دورة الرواتب', 'Payroll review'), text('ماذا تغيّر عن رواتب الشهر الماضي؟', 'Which amounts changed since last month?'), 'products/people_payroll', [
        step('people', 'افتح دورة هذا الشهر وراجع التغييرات التي يميّزها دير، واكتب سبب كل تعديل يدوي.', 'Open this month’s payroll run and review the changes Deer highlights. Add a note for each manual adjustment.'),
        step('tasks', 'أسند المراجعة لشخص مخوّل وحدّد موعدها. ولا تكتب المبالغ في المهمة، فمكانها قسائم الرواتب.', 'Assign a deadline to an authorized reviewer. Keep individual amounts on the payslips.'),
        step('people', 'أرسل الدورة للمراجعة. وبعد اعتمادها وتحويل الرواتب من البنك، سجّلها في دير مدفوعة.', 'Submit the run for review. Once it’s approved and the bank transfer is complete, mark it as paid in Deer.'),
      ]),
      example('month-end', text('إقفال الشهر', 'Month-end close'), text('أي مستند يؤخر الإقفال؟', 'Which records are holding up the close?'), {
        title: text('مستندات إقفال الشهر', 'Month-end records'),
        items: [
          text('اجمع إيصالات الشهر وكشوف الحساب', 'Collect the month’s receipts and statements'),
          text('طابق كل إيصال مع القيد المقابل له', 'Match receipts to the corresponding entries'),
          text('حدّد من يتابع كل مستند ناقص', 'Assign someone to chase each missing document'),
          text('راجع صلاحيات المجلد وشاركه مع المراجع', 'Check folder access and share it with the reviewer'),
        ],
      }, [
        step('teams', 'اكتب في مشروع المالية موعد الإقفال ومن يراجع كل حساب.', 'Add the closing date and the reviewer for each account to the finance project.'),
        step('tasks', 'اجعل الإقفال مهمة تتكرر كل شهر، وفيها مهام فرعية لمطابقة الكشوف وجمع الإيصالات الناقصة.', 'Set a recurring monthly task with subtasks for reconciling statements and collecting missing receipts.'),
        step('data', 'ضع مستندات كل شهر في مجلد وحده، وأرسل رابطه للمراجع حين تكتمل.', 'Give each month its own folder and send the reviewer a link when the records are complete.'),
      ]),
    ],
    prompt: text('راجع مهام الإقفال المفتوحة هذا الشهر. اذكر كل مستند ناقص ومن يتابعه وموعده. ابدأ بالمتأخر، ولا تكتب أي مبالغ في الملخص.', 'Check this month’s open closing tasks. List missing documents, who’s following up and the deadline for each. Put overdue items first and leave all amounts out of the summary.'),
  },
  procurement: {
    examples: [
      example('quotes', text('مقارنة العروض', 'Quote comparison'), text('كم سندفع مع التوصيل والتركيب؟', 'What’s the total with delivery and installation?'), {
        title: text('قبل أن تختار المورّد', 'Before choosing a supplier'),
        items: [
          text('طابق الكميات والمواصفات في كل العروض', 'Check quantities and specifications across quotes'),
          text('تأكد هل يشمل السعر التوصيل والتركيب', 'Confirm which delivery and installation fees are included'),
          text('راجع موعد التوريد وتاريخ انتهاء العرض', 'Verify the delivery date and quote expiry'),
          text('اكتب التكلفة الكاملة وسبب الاختيار', 'Record the full cost and reason for the choice'),
        ],
      }, [
        step('crm', 'اجمع العروض في جدول، فيه أعمدة لسعر الوحدة والتوصيل والتركيب وتاريخ انتهاء العرض.', 'Create a quotes table with columns for unit price, delivery, installation and expiry date.'),
        step('mail', 'إذا وصلك بند بلا سعر، رد على المورّد واسأله: هل يشمله الإجمالي؟', 'If the supplier left a line blank, reply to ask whether the total includes it.'),
        step('documents', 'حين تكتمل الأسعار الناقصة، اكتب الإجمالي واطلب من المالية مراجعة شروط الدفع قبل أن تختار.', 'Record the total once the missing costs are confirmed. Ask Finance to review payment terms before you choose.'),
      ]),
      example('renewal', text('تجديد الاتفاق', 'Renewal terms'), text('ماذا تغيّر في عرض المورّد؟', 'What changed in the new quote?'), 'high_class/followups', [
        step('crm', 'اربط العرض بسجل المورّد، واجعل موعد المتابعة قبل انتهاء العرض، ليبقى وقت للتفاوض.', 'Link the quote to the supplier’s record and set a follow-up while there’s still time to negotiate.'),
        step('data', 'احفظ العرضين القديم والجديد في مجلد واحد، واكتب تاريخ كل عرض في اسم الملف.', 'Save both quotes in the same folder and include the date of each offer in its filename.'),
        step('meetings', 'اجتمع مع المورّد وناقش فرق السعر وشروط الدفع، ثم أرسل للمراجع ما اتفقت عليه معه.', 'Meet with the supplier to discuss price changes and payment terms. Send the agreed terms to the reviewer.'),
      ]),
      example('delivery', text('استلام الشحنة', 'Delivery checks'), text('وصل جزء من الطلب. متى يصل الباقي؟', 'When will the rest of the order arrive?'), 'high_class/board', [
        step('teams', 'اكتب الكمية المطلوبة وموعد التسليم في المشروع المشترك بين المشتريات والمستودع.', 'Put the expected quantity and delivery date in the project shared by Purchasing and the warehouse.'),
        step('chat', 'اطلب ممن يستلم الشحنة أن يضع في قناة المشروع إيصال التسليم والكمية التي وصلت بالفعل.', 'Ask the person receiving the shipment to post the delivery receipt and actual count in the project channel.'),
        step('tasks', 'حوّل رسالة النقص إلى مهمة لمن يتابع المورّد، واكتب فيها الموعد الجديد للباقي.', 'Turn the shortage report into a task for the buyer. Add the date the supplier confirms for the remaining items.'),
      ]),
    ],
    prompt: text('قارن عروض المورّدين في هذا المستند: الكمية والسعر والتوصيل والتركيب وتاريخ انتهاء العرض. اكتب «غير مذكور» مكان أي معلومة ناقصة، واقترح صيغة سؤال للمورّد عنها.', 'Compare these supplier quotes by quantity, price, delivery, installation and expiry. Mark missing details as “not stated” and suggest a question to clarify each one.'),
  },
};
