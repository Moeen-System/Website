// The privacy policy and the terms and conditions, in Arabic and English. Each statement follows how
// Deer works today (the App's docs/system_architecture.md, docs/backend.md and its in-app privacy
// page). Change a policy here, update `updated`, and keep both languages saying the same thing.
// Text is trusted, authored HTML: links point at site paths, which localizeLinks moves to /en/.
const pair = (ar, en) => ({ ar, en });

export const LEGAL_UPDATED = pair('3 ديسمبر 2026', 'December 3, 2026');

export const PRIVACY = {
  updated: pair('14 ديسمبر 2026', 'December 14, 2026'),
  intro: pair(
    'توضح هذه السياسة البيانات التي يجمعها دير، وكيف نستخدمها ونحميها، والخيارات المتاحة لك. وتشمل موقع deerapp.co والدليل وتطبيق دير على الويب وسطح المكتب.',
    'This policy explains what data Deer collects, how we use and protect it, and the choices you have. It covers deerapp.co, the docs, and the Deer app on the web and desktop.',
  ),
  sections: [
    { id: 'collect', title: pair('البيانات التي نجمعها', 'What we collect'), list: [
      pair('<b>بيانات الحساب:</b> اسمك وبريدك الإلكتروني وكلمة المرور، وتُحفظ كلمة المرور بصيغة مشفّرة لا يمكن استرجاعها. وإذا سجّلت الدخول بحساب Google أو GitHub أو Microsoft، نتلقى معرّف الحساب والاسم والبريد والصورة إن توفرت.',
        '<b>Account data:</b> your name, email address and password, which is stored only as a one-way hash. If you sign in with Google, GitHub or Microsoft, we receive your account ID, name, email address and photo if available.'),
      pair('<b>محتوى مساحة العمل:</b> ما تضيفه أنت وفريقك من مهام ورسائل وملفات واجتماعات وسجلات، ومعها سجل التدقيق الذي يذكر من نفّذ كل إجراء.',
        '<b>Workspace content:</b> the tasks, messages, files, meetings and records you and your team add, with the audit log of who did what.'),
      pair('<b>الحسابات المربوطة:</b> إذا ربطت بريدك أو تقويمك أو تطبيقاً آخر، نعالج البيانات التي تسمح بها الصلاحيات التي وافقت عليها. ولا يمنحنا تسجيل الدخول وحده وصولاً إلى Gmail أو Google Drive أو التقويم.',
        '<b>Connected accounts:</b> if you connect your mail, calendar or another app, we process the data the permissions you approved allow. Signing in alone gives us no access to Gmail, Google Drive or your calendar.'),
      pair('<b>طلبات AI:</b> حين تستخدم AI، يُرسل طلبك والسياق اللازم من مساحة العمل، مما يحق لك الاطلاع عليه فقط، إلى مزوّد النموذج لإعداد الرد.',
        '<b>AI requests:</b> when you use AI, your request and the workspace context it needs, limited to what you may see, are sent to the model provider to prepare the reply.'),
      pair('<b>المكالمات والأجهزة:</b> لا نطلب الوصول إلى الميكروفون أو الكاميرا أو الشاشة إلا حين تستخدمها، ويمكنك سحب الإذن من المتصفح أو إعدادات النظام.',
        '<b>Calls and devices:</b> we ask for your microphone, camera or screen only when you use them, and you can withdraw permission in your browser or system settings.'),
      pair('<b>البيانات التقنية:</b> عنوان IP ونوع المتصفح وسجلات الطلبات والأخطاء، لتشغيل الخدمة وحمايتها.',
        '<b>Technical data:</b> IP address, browser type, and request and error logs, to run and protect the service.'),
      pair('<b>الموقع:</b> بعد تسجيل الدخول، قد يحفظ تطبيق دير ملف تعريف ارتباط لمدة 90 يوماً ليتذكّر الموقع والدليل أنك سجّلت الدخول من هذا المتصفح من قبل. يغيّر ذلك زر «جرّب دير» إلى «تسجيل الدخول». لا يحتوي هذا الملف على معرّف حساب أو بيانات جلسة. ويحفظ التطبيق اسمك الأول في ملف منفصل لمدة تصل إلى 90 يوماً للترحيب بك في الموقع وشاشة الدخول حتى بعد تسجيل الخروج. يمكنك حذف الاسم من شاشة الدخول أو مسح ملفات تعريف الارتباط من إعدادات المتصفح. لا نستخدم أدوات تحليل أو تتبّع على الموقع. يحفظ متصفحك لغة العرض والمظهر محلياً، ويطلب الموقع خطوطه من Google Fonts، وتقرأ <a href="/status/">صفحة حالة النظام</a> حالة الخدمات من دير.',
        '<b>The website:</b> after you sign in, the Deer app may set a 90-day cookie so the website and docs can show “Sign in” instead of “Try Deer” on this browser. It contains no account ID or session data. The app can also remember your first name in a separate cookie for up to 90 days to greet you on the website and sign-in screen, even after sign-out. You can forget the name on the sign-in screen or clear cookies in your browser settings. The site uses no analytics or tracking tools. Your browser keeps your language and theme locally, the site loads its fonts from Google Fonts, and the <a href="/status/">system status page</a> reads service health from Deer.'),
    ] },
    { id: 'use', title: pair('كيف نستخدم البيانات', 'How we use data'), list: [
      pair('لتقديم دير وتشغيل الميزات التي تستخدمها، وتسجيل دخولك والحفاظ على جلساتك.', 'To provide Deer and the features you use, sign you in and keep your sessions.'),
      pair('لمزامنة الحسابات المربوطة وتنفيذ ما تطلبه منها، ضمن الصلاحيات التي وافقت عليها.', 'To sync connected accounts and do what you ask of them, within the permissions you approved.'),
      pair('لإرسال رسائل الخدمة بالبريد، مثل روابط الدخول والدعوات والتنبيهات المهمة.', 'To send service email, such as sign-in links, invitations and important notices.'),
      pair('لحماية الخدمة من إساءة الاستخدام، وللرد على طلبات الدعم.', 'To protect the service from abuse and to answer support requests.'),
    ], after: pair('لا نبيع بياناتك الشخصية، ولا نستخدم بيانات Google للإعلانات.', 'We don’t sell personal data, and we don’t use Google data for advertising.') },
    { id: 'providers', title: pair('مزوّدو الخدمات', 'Service providers'), lead: pair('نعتمد على مزوّدين يعالج كل منهم البيانات بقدر ما تحتاجه خدمته، وتخضع معالجته لسياساته:', 'We rely on providers that each process data only as far as their service needs, under their own policies:'), list: [
      pair('<b>Render:</b> استضافة التطبيق وقاعدة البيانات.', '<b>Render:</b> hosting for the app and its database.'),
      pair('<b>Google وMicrosoft وGitHub:</b> تسجيل الدخول، والبريد والتقويم عند ربطهما.', '<b>Google, Microsoft and GitHub:</b> sign-in, and mail and calendars when you connect them.'),
      pair('<b>Nango:</b> إدارة الحسابات المربوطة بالتطبيقات الخارجية.', '<b>Nango:</b> managing accounts connected to outside apps.'),
      pair('<b>مزوّد نموذج AI (OpenAI أو DeepInfra):</b> إعداد ردود AI.', '<b>The AI model provider (OpenAI or DeepInfra):</b> preparing AI replies.'),
      pair('<b>LiveKit:</b> نقل الصوت والفيديو ومشاركة الشاشة في المكالمات.', '<b>LiveKit:</b> carrying audio, video and screen sharing in calls.'),
      pair('<b>Resend:</b> إرسال رسائل دير بالبريد.', '<b>Resend:</b> sending email from Deer.'),
      pair('<b>KLIPY:</b> البحث عن الصور المتحركة والملصقات، ويتصل به متصفحك مباشرة.', '<b>KLIPY:</b> GIF and sticker search, which your browser reaches directly.'),
      pair('<b>Google Fonts:</b> خطوط الموقع.', '<b>Google Fonts:</b> the website’s fonts.'),
      pair('<b>GitHub:</b> تنزيل تطبيق سطح المكتب وتحديثاته.', '<b>GitHub:</b> desktop app downloads and updates.'),
    ] },
    { id: 'storage', title: pair('أين تُحفظ البيانات', 'Where data is stored'), text: [
      pair('تُحفظ بيانات مساحات العمل حالياً في فرانكفورت بألمانيا، ونعمل على إتاحة التخزين في السعودية والإمارات.', 'Workspace data is currently stored in Frankfurt, Germany. We are preparing storage in Saudi Arabia and the UAE.'),
    ] },
    { id: 'retention', title: pair('مدة الاحتفاظ', 'How long we keep data'), text: [
      pair('نحتفظ بالبيانات ما دام حسابك أو مساحة العمل قائماً. تبقى الملفات المحذوفة في سلة المحذوفات 30 يوماً، ثم تُحذف نهائياً.', 'We keep data while your account or workspace exists. Deleted files stay in the trash for 30 days, then are deleted permanently.'),
      pair('عند حذف حسابك أو مساحة العمل، نحذف البيانات المرتبطة بها ونُبقي سجلاً مختصراً بأن الحذف تم. ولا يحذف حذف حسابك المحتوى المشترك في مساحة عمل يديرها غيرك. وقد تبقى نسخ احتياطية لدى مزوّد الاستضافة حتى تنتهي مدة احتفاظه بها.', 'When you delete your account or a workspace, we delete the data that belongs to it and keep a short record that the deletion happened. Deleting your account doesn’t remove shared content in a workspace someone else runs. Backups may remain with the hosting provider until its retention period ends.'),
    ] },
    { id: 'rights', title: pair('حقوقك وخياراتك', 'Your rights and choices'), list: [
      pair('الاطلاع على بياناتك وتصحيحها من ملفك الشخصي وإعداداتك.', 'See and correct your data in your profile and settings.'),
      pair('تنزيل نسخة من مساحة العمل، إذا كنت مالكها.', 'Download an export of a workspace you own.'),
      pair('حذف حسابك من إعدادات الحساب.', 'Delete your account from your account settings.'),
      pair('إلغاء ربط أي حساب خارجي، وسحب الصلاحيات من إعدادات ذلك الحساب.', 'Disconnect any outside account, and withdraw permissions in that account’s settings.'),
      pair('مراسلتنا لطلب الوصول إلى بياناتك أو تصحيحها أو حذفها.', 'Write to us to ask for access to, correction of or deletion of your data.'),
    ] },
    { id: 'security', title: pair('الأمان', 'Security'), text: [
      pair('يمر كل تغيير في دير بفحص الصلاحيات ويُكتب في سجل التدقيق، وتتوقف الإجراءات الحساسة التي يطلبها AI حتى يوافق عليها شخص. نتصل عبر HTTPS، ونعرض رسائل البريد بصيغة HTML معزولة، ويتحقق تطبيق سطح المكتب من توقيع كل تحديث قبل تثبيته.', 'Every change in Deer goes through a permission check and is written to the audit log, and sensitive actions requested by AI wait for a person’s approval. Connections use HTTPS, HTML mail is shown in isolation, and the desktop app verifies the signature of every update before installing it.'),
    ] },
    { id: 'children', title: pair('الأطفال', 'Children'), text: [
      pair('دير أداة عمل للفرق، وليس موجهاً إلى الأطفال.', 'Deer is a work tool for teams and isn’t intended for children.'),
    ] },
    { id: 'changes', title: pair('تحديث هذه السياسة', 'Changes to this policy'), text: [
      pair('ننشر أي تغيير في هذه الصفحة مع تاريخ التحديث، ونبلغك داخل دير أو بالبريد إذا كان التغيير جوهرياً.', 'We publish any change on this page with its date, and tell you in Deer or by email when a change is significant.'),
    ] },
  ],
};

export const TERMS = {
  intro: pair(
    'تنظّم هذه الشروط استخدامك لدير، بما في ذلك الموقع والتطبيق على الويب وسطح المكتب. باستخدامك دير فأنت توافق عليها، وإذا استخدمته نيابة عن جهة، فأنت تؤكد أن لك صلاحية قبولها عنها.',
    'These terms govern your use of Deer, including the website and the app on the web and desktop. By using Deer you agree to them, and if you use it on behalf of an organization, you confirm you may accept them for it.',
  ),
  sections: [
    { id: 'beta', title: pair('النسخة التجريبية', 'The beta'), text: [
      pair('دير متاح الآن نسخةً تجريبية. قد تتغير الميزات أو تُضاف أو تُزال، وبعضها موسوم بأنه قريب. نعمل على أن تبقى الخدمة متاحة، لكننا لا نضمن عملها دون انقطاع، ويمكنك متابعة حالتها في <a href="/status/">صفحة حالة النظام</a>.', 'Deer is available now as a beta. Features may change, be added or be removed, and some are marked as coming soon. We work to keep the service available, but we don’t guarantee it will run without interruption. You can follow its health on the <a href="/status/">system status page</a>.'),
    ] },
    { id: 'account', title: pair('حسابك', 'Your account'), list: [
      pair('قدّم معلومات صحيحة، وأبقِ وسيلة دخولك آمنة.', 'Give accurate information and keep your sign-in secure.'),
      pair('يجب أن تكون قد بلغت 18 عاماً أو السن القانونية للتعاقد في بلدك.', 'You must be 18 or the legal age to enter a contract where you live.'),
      pair('أنت مسؤول عما يحدث في حسابك، فإن لاحظت استخداماً لم تأذن به، فراسلنا فوراً.', 'You are responsible for activity in your account. If you notice use you didn’t authorize, write to us right away.'),
    ] },
    { id: 'workspaces', title: pair('مساحات العمل والأدوار', 'Workspaces and roles'), text: [
      pair('يدير مالك مساحة العمل ومشرفوها الأعضاء والصلاحيات والبيانات فيها. والجهة التي تملك مساحة العمل مسؤولة عن استخدام أعضائها لها.', 'A workspace’s owner and admins manage its members, permissions and data. The organization that owns a workspace is responsible for how its members use it.'),
    ] },
    { id: 'content', title: pair('محتواك', 'Your content'), text: [
      pair('يبقى محتواك ملكاً لك أو لمساحة العمل. وتمنح دير الإذن باستضافته ومعالجته وعرضه بالقدر اللازم لتقديم الخدمة فقط. وأنت مسؤول عن امتلاك الحق في المحتوى الذي تضيفه.', 'Your content stays yours or your workspace’s. You give Deer permission to host, process and display it only as needed to provide the service. You are responsible for having the right to the content you add.'),
    ] },
    { id: 'ai', title: pair('AI', 'AI'), list: [
      pair('قد تكون ردود AI غير دقيقة، فراجعها قبل الاعتماد عليها.', 'AI replies can be inaccurate, so review them before relying on them.'),
      pair('يعمل AI ضمن صلاحيات من طلب منه، وتنتظر إجراءاته التي تحذف شيئاً أو تخرج من مساحة العمل موافقة شخص.', 'AI works within the permissions of the person who asked, and its actions that delete something or leave the workspace wait for a person’s approval.'),
      pair('أنت مسؤول عما توافق على تنفيذه.', 'You are responsible for what you approve.'),
    ] },
    { id: 'use', title: pair('الاستخدام المقبول', 'Acceptable use'), lead: pair('لا تستخدم دير من أجل:', 'Don’t use Deer to:'), list: [
      pair('نشاط أو محتوى مخالف للقانون، أو يتعدى على حقوق الآخرين.', 'Carry out unlawful activity or content, or infringe others’ rights.'),
      pair('مضايقة الآخرين أو إرسال رسائل جماعية غير مرغوب فيها.', 'Harass others or send unsolicited bulk messages.'),
      pair('نشر برامج ضارة، أو تجاوز الصلاحيات وضوابط الأمان، أو اختبار الخدمة تحت الضغط دون إذن منا.', 'Spread malware, get around permissions or security controls, or load-test the service without our permission.'),
      pair('نسخ الخدمة آلياً أو تفكيك شيفرتها، إلا بالقدر الذي يسمح به القانون.', 'Scrape the service or reverse engineer it, except as the law allows.'),
    ] },
    { id: 'third_party', title: pair('الخدمات الخارجية', 'Outside services'), text: [
      pair('حين تربط دير بتطبيق آخر، تخضع تلك الخدمة لشروطها وسياساتها، ولسنا مسؤولين عنها.', 'When you connect Deer to another app, that service is governed by its own terms and policies, and we aren’t responsible for it.'),
    ] },
    { id: 'plans', title: pair('الخطط والأسعار', 'Plans and prices'), text: [
      pair('الخطة المجانية متاحة دون دفع. تظهر أسعار الخطط المدفوعة في <a href="/pricing/">صفحة الأسعار</a>، ونعرض السعر ومدة الاشتراك وطريقة التجديد قبل أي دفع، ولا نحصّل أي مبلغ دون موافقتك.', 'The Free plan needs no payment. Paid plan prices are on the <a href="/pricing/">pricing page</a>, and we show the price, billing period and renewal before any payment. We never charge you without your approval.'),
    ] },
    { id: 'termination', title: pair('الإيقاف والإنهاء', 'Suspension and termination'), text: [
      pair('يمكنك التوقف عن استخدام دير متى شئت، وحذف حسابك أو مساحة العمل التي تملكها. وقد نوقف حساباً يخالف هذه الشروط أو يعرّض الخدمة أو الآخرين للخطر، ونوضح السبب متى أمكن ذلك.', 'You can stop using Deer at any time and delete your account or a workspace you own. We may suspend an account that breaks these terms or puts the service or others at risk, and we explain why when we can.'),
    ] },
    { id: 'disclaimer', title: pair('إخلاء المسؤولية', 'Disclaimer'), text: [
      pair('نقدّم دير بحالته وبحسب توفره، في الحدود التي يسمح بها القانون.', 'Deer is provided as is and as available, to the extent the law allows.'),
    ] },
    { id: 'liability', title: pair('حدود المسؤولية', 'Limitation of liability'), text: [
      pair('في الحدود التي تسمح بها القوانين الأردنية، لا نتحمل المسؤولية عن الأضرار غير المباشرة أو التبعية أو فوات الأرباح. ولا تتجاوز مسؤوليتنا الإجمالية ما دفعته لدير خلال الاثني عشر شهراً السابقة للمطالبة.', 'To the extent the laws of Jordan allow, we aren’t liable for indirect or consequential damages or lost profits. Our total liability is limited to what you paid Deer in the twelve months before the claim.'),
    ] },
    { id: 'changes', title: pair('تعديل الشروط', 'Changes to these terms'), text: [
      pair('ننشر أي تعديل في هذه الصفحة مع تاريخه، ونبلغك داخل دير أو بالبريد إذا كان التعديل جوهرياً. واستمرارك في استخدام دير بعد سريان التعديل يعني موافقتك عليه.', 'We publish any change on this page with its date, and tell you in Deer or by email when a change is significant. Continuing to use Deer after a change takes effect means you accept it.'),
    ] },
    { id: 'law', title: pair('القانون الحاكم', 'Governing law'), text: [
      pair('تخضع هذه الشروط لقوانين المملكة الأردنية الهاشمية، وتختص محاكم عمّان بالنظر في أي نزاع ينشأ عنها.', 'These terms are governed by the laws of the Hashemite Kingdom of Jordan, and the courts of Amman have jurisdiction over any dispute arising from them.'),
      pair('إذا اختلف النص العربي عن الإنجليزي، فالنص العربي هو المعتمد.', 'If the Arabic and English texts differ, the Arabic text prevails.'),
    ] },
  ],
};

export const REFUND = {
  intro: pair(
    'توضح هذه السياسة متى يمكنك استرداد ما دفعته لدير، وكيف تطلب ذلك. وتسري على خطتي بلس وبرو وعرض الاشتراك مدى الحياة.',
    'This policy explains when you can get back what you paid for Deer and how to ask. It covers the Plus and Pro plans and the Lifetime offer.',
  ),
  sections: [
    { id: 'free', title: pair('الخطة المجانية', 'The Free plan'), text: [
      pair('الخطة المجانية لا تتطلب دفعًا، فلا يوجد ما يُسترد. ننصحك بتجربة دير عليها قبل الاشتراك في خطة مدفوعة.', 'The Free plan needs no payment, so there is nothing to refund. We suggest trying Deer on it before you subscribe to a paid plan.'),
    ] },
    { id: 'first', title: pair('أول 14 يومًا', 'The first 14 days'), text: [
      pair('إذا لم يناسبك دير خلال 14 يومًا من أول دفعة لخطة بلس أو برو، نردّ لك المبلغ كاملًا، شهريًا كان الاشتراك أو سنويًا، دون أن نسألك عن السبب.', 'If Deer isn’t right for you within 14 days of your first Plus or Pro payment, we refund it in full, monthly or annual, with no questions asked.'),
    ] },
    { id: 'monthly', title: pair('الاشتراك الشهري', 'Monthly plans'), text: [
      pair('يمكنك إلغاء الاشتراك الشهري متى شئت، ويبقى فعّالًا حتى نهاية الشهر المدفوع ثم لا يتجدد. ولا نردّ قيمة الجزء المتبقي من الشهر.', 'You can cancel a monthly plan at any time. It stays active until the end of the paid month and then doesn’t renew. We don’t refund the rest of the month.'),
    ] },
    { id: 'annual', title: pair('الاشتراك السنوي', 'Annual plans'), text: [
      pair('بعد أول 14 يومًا من الدفع، لا يُسترد الاشتراك السنوي. ويمكنك إلغاء التجديد متى شئت، فيبقى الاشتراك فعّالًا حتى نهاية السنة المدفوعة ثم لا يتجدد.', 'After the first 14 days from payment, annual plans are not refundable. You can turn off renewal at any time, and the plan stays active until the end of the paid year.'),
      pair('نرسل إليك تذكيرًا قبل التجديد السنوي بسبعة أيام على الأقل.', 'We remind you by email at least seven days before an annual renewal.'),
      pair('إذا خفّضت عدد المقاعد خلال السنة، يسري العدد الجديد من التجديد التالي.', 'If you remove seats during the year, the new seat count applies from the next renewal.'),
    ] },
    { id: 'lifetime', title: pair('الاشتراك مدى الحياة', 'Lifetime'), text: [
      pair('نردّ قيمة الاشتراك مدى الحياة كاملة إذا طلبت ذلك خلال 30 يومًا من الدفع. وبعد ذلك لا يُسترد.', 'We refund the Lifetime offer in full if you ask within 30 days of payment. After that it is not refundable.'),
    ] },
    { id: 'exceptions', title: pair('حالات نردّ فيها المبلغ دائمًا', 'When we always refund'), list: [
      pair('إذا حُصّل منك مبلغ بالخطأ أو تكرر التحصيل.', 'You were charged by mistake or charged twice.'),
      pair('إذا تجدّد اشتراكك بعد أن ألغيته.', 'Your plan renewed after you canceled it.'),
      pair('إذا توقفت الخدمة عن العمل لمدة طويلة بسبب خلل من جهتنا.', 'The service was down for a long period because of a fault on our side.'),
    ] },
    { id: 'not_covered', title: pair('ما لا يُسترد', 'What isn’t refunded'), list: [
      pair('الحسابات التي أوقفناها لمخالفة <a href="/terms/">الشروط والأحكام</a>.', 'Accounts we suspended for breaking the <a href="/terms/">terms and conditions</a>.'),
      pair('الرسوم التي يفرضها مصرفك أو مزوّد الدفع على التحويل أو فرق العملة.', 'Fees your bank or payment provider charges for transfers or currency conversion.'),
    ] },
    { id: 'how', title: pair('كيف تطلب الاسترداد', 'How to ask for a refund'), text: [
      pair('راسلنا من البريد المسجّل في حسابك، واذكر اسم مساحة العمل وتاريخ الدفع. نردّ عليك خلال يومي عمل، ونعيد المبلغ إلى وسيلة الدفع نفسها خلال 10 أيام عمل من الموافقة. وقد يتأخر ظهوره في حسابك بحسب مصرفك.', 'Email us from the address on your account with the workspace name and payment date. We reply within two business days and return the money to the same payment method within 10 business days of approval. Your bank may take longer to show it.'),
    ] },
    { id: 'changes', title: pair('تحديث هذه السياسة', 'Changes to this policy'), text: [
      pair('إذا غيّرنا هذه السياسة نحدّث التاريخ أعلى الصفحة. وتسري على كل دفعة السياسة التي كانت قائمة وقت الدفع.', 'If we change this policy we update the date at the top. Each payment follows the policy in place when it was made.'),
    ] },
  ],
};
