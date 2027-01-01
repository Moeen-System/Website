// Own Deer: the one-time, self-hosted offer. The pricing page's Own your Deer card lists the same
// features from `ownFeatures`. What runs on the server and what connects to it mirrors the App's
// apps/api/src/config.ts. Questions live in site_content.js, where they also feed the FAQPage data.
import { ic } from './feature_pages.js';
import { docsUrl } from './locale_paths.js';
import { infoPages, sitePages } from './site_content.js';
import { capture, layout } from './workspace_pages.js';

const arrow = '<svg class="i i--sm flip" aria-hidden="true"><use href="#i-arrow"/></svg>';
const pair = (ar, en) => ({ ar, en });

export const ownFeatures = [
  { icon: 'spark', title: pair('شعارك وهويتك البصرية', 'Your logo and branding'), body: pair('يفتح فريقك دير فيرى هوية شركتك.', 'Your team opens Deer and sees your company.') },
  { icon: 'layers', title: pair('استضافة ذاتية أو سحابية', 'Self-hosted or cloud-hosted'), body: pair('شغّله على خادمك، أو استضفه في السحابة.', 'Run it on your own server or host it in the cloud.') },
  { icon: 'terminal', title: pair('الدخول عبر <bdi dir="ltr">SSH</bdi>', 'SSH access'), body: pair('يدخل فريقك التقني إلى الخادم مباشرة.', 'Your technical team can sign in to the server directly.') },
  { icon: 'plus', title: pair('نضيف لك أي ميزة تحتاجها', 'Add any feature you need'), body: pair('أخبرنا بما ينقصك لنضيفه إلى نسختك.', 'Tell us what’s missing and we’ll add it to your version.') },
  { icon: 'clock', title: pair('تحديثات مدى الحياة', 'Lifetime updates'), body: pair('تصلك إصدارات دير الجديدة بلا رسوم تجديد.', 'Keep getting new Deer releases with no renewal fee.') },
  { icon: 'users', title: pair('دعم لمدة سنة', 'One year of support'), body: pair('فريق دير معك طوال السنة الأولى.', 'The Deer team is there to help for the first year.') },
];

const modules = [
  ['tasks', 'tasks'], ['chat', 'chat'], ['teams', 'workspace'], ['documents', 'docs'],
  ['data', 'notes'], ['meetings', 'meetings'], ['mail', 'mail'], ['crm', 'records'],
  ['people', 'people'], ['engineering', 'connections'], ['ai_moeen', 'ask'], ['mcp', 'workflow'],
];

function quoteLink(locale, address) {
  const ar = locale === 'ar';
  const subject = ar ? 'عرض سعر لامتلاك نسخة من دير' : 'Own Deer quote request';
  const body = ar
    ? 'اسم الشركة:\nعدد أعضاء الفريق:\nأين تريد تشغيل دير (خادمك أو السحابة):\nالميزات التي تحتاجها:\n'
    : 'Company:\nTeam size:\nWhere you want to run Deer (your server or the cloud):\nFeatures you need:\n';
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&amp;body=${encodeURIComponent(body)}`;
}

export function ownPage(locale, contactEmail = 'team@deerapp.co') {
  const { t, L, shot, faq } = layout(locale);
  const entry = infoPages.own;
  const quote = `<a class="btn btn--solid btn--lg" href="${quoteLink(locale, contactEmail)}">${t('اطلب عرض سعر', 'Request a quote')}${arrow}</a>`;
  const server = [
    ['layers', t('تطبيق دير', 'The Deer app'), t('الواجهة والخادم الذي يشغّلها', 'The web app and the API behind it')],
    ['folder', t('قاعدة بياناتك', 'Your database'), t('سجلات مساحة العمل في <bdi dir="ltr">PostgreSQL</bdi>', 'Workspace records in PostgreSQL')],
    ['file', t('ملفاتك', 'Your files'), t('في قاعدة البيانات، أو في مساحة تخزين متوافقة مع <bdi dir="ltr">S3</bdi>', 'In the database or in S3-compatible storage')],
  ];
  const services = [
    ['spark', t('الذكاء الاصطناعي', 'AI'), t('OpenAI أو DeepInfra', 'OpenAI or DeepInfra')],
    ['phone', t('المكالمات', 'Calls'), 'LiveKit'],
    ['mail', t('رسائل البريد من دير', 'Emails from Deer'), 'Resend'],
    ['key', t('التطبيقات المتصلة', 'Connected apps'), 'Nango'],
  ];
  const rows = list => `<ul role="list">${list.map(([glyph, name, detail]) => `<li>${ic(glyph)}<div><h4>${name}</h4><p>${detail}</p></div></li>`).join('')}</ul>`;
  const cloud = t('اشتراك دير', 'Deer subscription');
  const own = L(entry.label);
  const compare = [
    [t('لمن؟', 'Best for'), t('فريق يريد أن يبدأ اليوم', 'Teams that want to start today'), t('شركة ناشئة أو مؤسسة تريد دير على خادمها', 'Startups and organizations that want Deer on their own server')],
    [t('الدفع', 'Payment'), t('شهري أو سنوي لكل مقعد', 'Monthly or yearly, per seat'), t('مرة واحدة', 'Once')],
    [t('الاستضافة', 'Hosting'), t('سحابة دير', 'Deer’s cloud'), t('خادمك أو السحابة', 'Your server or the cloud')],
    [t('الهوية', 'Branding'), t('هوية دير، مع شعار مساحة العمل', 'Deer’s, with your workspace logo'), t('شعارك وهويتك البصرية', 'Your logo and branding')],
    [t('الذكاء الاصطناعي', 'AI'), t('رصيد شهري في بلس وبرو', 'Monthly credits on Plus and Pro'), t('بمفتاحك لدى مزوّد الخدمة', 'Your own provider key')],
    [t('الدعم', 'Support'), t('طوال الاشتراك في بلس وبرو', 'While you’re on Plus or Pro'), t('سنة كاملة', 'One year')],
  ];
  const pairSection = (title, body, image, alt, href, label) => `<section><h2>${title}</h2><p>${body}</p>${shot(image, alt)}<a href="${href}">${label}${arrow}</a></section>`;

  return `<article class="module-page own">
    <header class="module-hero">
      <div class="module-hero__copy">
        <div class="module-label">${own}<span class="nav-badge">${L(entry.badge)}</span></div>
        <h1>${L(entry.title)}</h1>
        <p>${L(entry.lead)}</p>
        <div class="module-actions">${quote}<a href="#included">${t('ماذا يشمل؟', 'See what’s included')}</a></div>
      </div>
      <figure class="module-hero__visual" style="--shot-crop:0;--shot-crop-top:0">
        <div class="module-hero__window">${capture('home/workspace_board', t('مساحة عمل دير وأقسامها، ولوحة المهام مفتوحة', 'A Deer workspace with its modules and an open task board'), locale, 'light', true, 'module-hero__image')}</div>
      </figure>
    </header>

    <section class="own-offer" id="included">
      <h2>${t('ماذا تشمل الدفعة الواحدة؟', 'What does one payment cover?')}</h2>
      <ul role="list">${ownFeatures.map(item => `<li>${ic(item.icon)}<h3>${item.title[locale]}</h3><p>${item.body[locale]}</p></li>`).join('')}</ul>
    </section>

    <section class="own-server">
      <div class="own-head"><h2>${t('ما الذي يعمل على خادمك؟', 'What runs on your server?')}</h2>
        <p>${t('التطبيق وبياناتك معاً على الخادم الذي تختاره. أما الخدمات الخارجية فتربط منها ما تحتاجه، بحساباتك أنت.', 'The app and your data sit together on the server you choose. Connect the outside services you need, under your own accounts.')}</p></div>
      <div class="own-map">
        <div class="own-map__server"><h3>${t('خادمك', 'Your server')}</h3>${rows(server)}</div>
        <span class="own-map__link" aria-hidden="true"></span>
        <div class="own-map__services"><h3>${t('خدمات تربطها بحسابك', 'Services you connect')}</h3>${rows(services)}</div>
      </div>
      <p class="own-note">${t('تدفع لكل خدمة مباشرة. وإذا لم تربط إحداها، تتوقف الميزات التي تعتمد عليها فقط.', 'Each service bills you directly. If you leave one out, only the features that rely on it stay off.')}</p>
    </section>

    <section class="own-modules">
      <div class="own-head"><h2>${t('عمل الشركة كله في نسختك', 'Your whole company, in one place')}</h2>
        <p>${t('بالعربية والإنجليزية، ومن اليمين إلى اليسار كما ينبغي.', 'In Arabic and English, with a full right-to-left interface.')}</p></div>
      <ul role="list">${modules.map(([id, drawing]) => `<li><a href="${sitePages[id].path}"><img loading="lazy" decoding="async" src="/assets/iso/light/${drawing}.svg" data-light="/assets/iso/light/${drawing}.svg" data-dark="/assets/iso/dark/${drawing}.svg" width="40" height="40" alt=""><span><strong>${L(sitePages[id].label)}</strong><small>${L(sitePages[id].teaser)}</small></span></a></li>`).join('')}</ul>
    </section>

    <div class="module-pair">
      ${pairSection(t('من يستطيع ماذا؟', 'Who can do what?'), t('يحدد المالك لكل دور ما يفتحه وما يغيّره، مثل من ينشر ومن يكتفي بالمتابعة.', 'The owner decides what each role can open and change, such as who may deploy and who may not.'), 'blocks/owner_rules', t('قواعد المالك لقسم الهندسة', 'Owner rules for Engineering'), docsUrl('/docs/admin/roles_and_permissions/', locale), t('الأدوار والصلاحيات', 'Roles and permissions'))}
      ${pairSection(t('الذكاء الاصطناعي يستأذنك', 'AI asks before it acts'), t('قبل أن يحذف مهمة أو يرسل بريداً، ينتظر موافقتك. ويُسجَّل ما ينفّذه في سجل التدقيق.', 'It waits for your approval before deleting a task or sending an email. What it does is recorded in the audit log.'), 'high_class/approval', t('طلب موافقة على حذف مهمة', 'An approval request to delete a task'), docsUrl('/docs/ai/approvals/', locale), t('طريقة عمل الموافقات', 'How approvals work'))}
    </div>

    <section class="own-compare">
      <h2>${t('اشتراك أم نسخة تملكها؟', 'Subscribe or own it?')}</h2>
      <table><thead><tr><td></td><th scope="col">${cloud}</th><th scope="col">${own}</th></tr></thead>
        <tbody>${compare.map(([name, a, b]) => `<tr><th scope="row">${name}</th><td data-label="${cloud}">${a}</td><td data-label="${own}">${b}</td></tr>`).join('')}</tbody></table>
      <a href="/pricing/">${t('قارن خطط الاشتراك', 'Compare subscription plans')}${arrow}</a>
    </section>

    ${faq('own')}
    <section class="module-end">
      <h2>${t('أخبرنا بما يحتاجه فريقك.', 'Tell us what your team needs.')}</h2>
      <p>${t('اكتب لنا عدد أعضاء الفريق، وأين تريد تشغيل دير، والميزات التي تحتاجها.', 'Send us your team size, where you want to run Deer and the features you need.')}</p>
      ${quote}
    </section>
  </article>`;
}
