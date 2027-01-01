// Own Deer: the one-time, self-hosted offer. The hero follows the mobile page's black photograph, and
// one grid shows twelve reasons to own Deer, each with a small drawing of its own.
// The pricing page's Own your Deer card keeps its own shorter list in `ownFeatures`.
import { infoPages } from './site_content.js';

const arrow = '<svg class="i i--sm flip" aria-hidden="true"><use href="#i-arrow"/></svg>';
const icon = name => `<svg class="i" aria-hidden="true"><use href="#i-${name}"/></svg>`;
const glyph = name => `<svg class="i" aria-hidden="true"><use href="#d-${name}"/></svg>`;
const deer = '<img src="/assets/brand/app_icon_white.svg" alt="" width="64" height="64">';
const pair = (ar, en) => ({ ar, en });

export const ownFeatures = [
  { icon: 'spark', title: pair('شعارك وهويتك البصرية', 'Your logo and branding') },
  { icon: 'layers', title: pair('استضافة ذاتية أو سحابية', 'Self-hosted or cloud-hosted') },
  { icon: 'terminal', title: pair('الدخول عبر <bdi dir="ltr">SSH</bdi>', 'SSH access') },
  { icon: 'plus', title: pair('نضيف لك أي ميزة تحتاجها', 'Add any feature you need') },
  { icon: 'clock', title: pair('تحديثات مدى الحياة', 'Lifetime updates') },
  { icon: 'users', title: pair('دعم لمدة سنة', 'One year of support') },
];

const people = [['خ', 'K', 'green'], ['س', 'S', 'orange'], ['ع', 'O', 'purple'], ['ن', 'N', 'teal'], ['ف', 'F', 'pink'], ['ر', 'R', 'red'], ['ه', 'H', 'green']];

/** The twelve cells: a drawing, a title and one line. The drawings are decorative. */
function reasons(t) {
  const unit = live => `<div class="own-unit${live ? ' is-live' : ''}">${live ? deer : ''}<i></i><i></i><i></i><b></b></div>`;
  const avatar = n => { const [ar, en, tone] = people[n % people.length]; return `<span class="own-face own-face--${tone}">${t(ar, en)}</span>`; };
  const row = (label, end) => `<div class="own-row"><span>${label}</span>${end}</div>`;
  const tick = `<span class="own-tick">${icon('check')}</span>`;
  return [
    ['rack', t('خوادمك أنت', 'Your own servers'), t('شغّل دير على أجهزتك أو في سحابتك.', 'Run Deer on your hardware or in your own cloud.'),
      unit() + unit(true) + unit()],
    ['deed', t('ملكك إلى الأبد', 'Own it forever'), t('تدفع مرة واحدة، بلا اشتراك يتجدد.', 'Pay once, with no subscription to renew.'),
      `<div class="own-sheet"></div><div class="own-sheet own-deed">${deer}<strong>${t('نسخة شركتك من دير', 'Your company’s Deer')}</strong>${row(t('الدفع', 'Payment'), `<span>${t('مرة واحدة', 'Once')}</span>`)}${row(t('تنتهي في', 'Expires'), `<span>${t('لا تنتهي', 'Never')}</span>`)}</div>`],
    ['store', t('تخزين بلا حدود', 'Unlimited storage'), t('احفظ كل ما تتسع له خوادمك.', 'Keep as much as your servers can hold.'),
      `<div class="own-files"><span>${glyph('docs')}</span><span>${glyph('folder')}</span><span>${glyph('meetings')}</span></div><div class="own-meter"><div>${'<i></i>'.repeat(30)}</div></div><em>∞</em>`],
    ['crowd', t('أعضاء بلا حدود', 'Unlimited team members'), t('أضف فريقك كله، بلا رسوم على كل عضو.', 'Add the whole company, with no per‑seat fee.'),
      `<div class="own-faces">${Array.from({ length: 45 }, (_, n) => avatar(n * 2 + Math.floor(n / 9) * 2)).join('')}</div><span class="own-pill">${icon('plus')}${t('دعوة عضو', 'Invite member')}</span>`],
    ['engine', t('<bdi>Deer AI</bdi> أو <bdi>AI</bdi> الذي تختاره', 'Deer AI or your own AI'), t('استخدم ما نوفّره لك، أو اربط حسابك لدى مزوّد آخر.', 'Use ours, or connect your own provider account.'),
      `<div class="own-choice is-on"><img src="/assets/brand/ai_bot.svg" alt="" width="28" height="28"><span><bdi>Deer AI</bdi></span><u></u></div><div class="own-or">${t('أو', 'or')}</div><div class="own-choice"><span class="own-key">${glyph('key')}</span><span>${t('<bdi>AI</bdi> الخاص بك', 'Your own AI')}</span><u></u></div>`],
    ['brand', t('خصّصه كما تريد', 'Customize it as you want'), t('شعارك وألوانك، وأي ميزة تطلب منا إضافتها.', 'Your logo, your colors and the features you ask us to add.'),
      `<div class="own-panel">${row(t('الشعار', 'Logo'), `<span class="own-drop">${icon('plus')}</span>`)}${row(t('اللون', 'Color'), '<span class="own-swatches"><i></i><i></i><i></i><i></i></span>')}${row(t('ميزة خاصة بك', 'Your custom feature'), '<u class="is-on"></u>')}</div>`],
    ['domain', t('على نطاقك', 'On your own domain'), t('يفتح فريقك دير من عنوان شركتك.', 'Your team opens Deer at your company’s address.'),
      `<div class="own-browser" dir="ltr"><div><i></i><i></i><i></i></div><p>${icon('globe')}<span>deer.<b>yourcompany</b>.com</span></p><div class="own-login">${deer}</div></div>`],
    ['vault', t('بياناتك تبقى عندك', 'Your data stays with you'), t('قاعدة البيانات والملفات والنسخ الاحتياطية في يدك.', 'The database, files and backups are in your hands.'),
      `<div class="own-stack">${row(t('قاعدة البيانات', 'Database'), tick)}${row(t('الملفات', 'Files'), tick)}${row(t('النسخ الاحتياطية', 'Backups'), tick)}</div><span class="own-shield">${icon('shield')}</span>`],
    ['all', t('دير بكل وحداته', 'Every module included'), t('من المهام والمحادثات إلى العملاء والموارد البشرية.', 'From tasks and chat to CRM and people.'),
      `<div class="own-apps">${['tasks', 'chat', 'calendar', 'mail', '', 'docs', 'meetings', 'folder', 'hr'].map(name => `<span>${name ? glyph(name) : deer}</span>`).join('')}</div>`],
    ['help', t('دعم لمدة سنة', 'One year of support'), t('فريق دير معك في التثبيت وما بعده.', 'The Deer team helps you install it and keep it running.'),
      `<div class="own-talk"><p>${t('كيف ننقل بياناتنا إلى الخادم الجديد؟', 'How do we move our data to the new server?')}</p><p class="is-deer">${deer}<span>${t('نرتّبها معك خطوة بخطوة.', 'We’ll walk you through it, step by step.')}</span></p></div>`],
    ['fresh', t('تحديثات مدى الحياة', 'Updates forever'), t('كل إصدار جديد من دير يصل إلى نسختك.', 'Every new Deer release reaches your copy.'),
      `<div class="own-sheet"></div><div class="own-sheet"></div><div class="own-sheet own-update">${deer}<div><strong>${t('إصدار جديد من دير', 'New release')}</strong><span>${t('بلا تكلفة إضافية', 'No extra cost')}</span></div><span class="own-pill">${t('حدّث', 'Update')}</span></div>`],
    ['shell', t('دخول كامل عبر <bdi dir="ltr">SSH</bdi>', 'Full SSH access'), t('ادخل إلى الخادم وأدره كما يناسبك.', 'Log in to the server and manage it your way.'),
      `<div class="own-term" dir="ltr"><div><i></i><i></i><i></i></div><p><b>$</b> ssh admin@deer.yourcompany.com</p><p><span>Connected to your server</span></p><p><b>$</b> <u></u></p></div>`],
  ];
}

export function ownPage(locale, contactEmail = 'team@deerapp.co') {
  const ar = locale === 'ar';
  const t = (a, e) => (ar ? a : e);
  const entry = infoPages.own;
  const subject = t('عرض سعر لامتلاك نسخة من دير', 'Own Deer quote request');
  const body = t(
    'الشركة:\nعدد أعضاء الفريق:\nأين تريد تشغيل دير (خادمك أو السحابة):\nالميزات التي تحتاجها:\n',
    'Company:\nTeam size:\nWhere you want to run Deer (your server or the cloud):\nFeatures you need:\n');
  const quote = `<a class="own-quote" href="mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&amp;body=${encodeURIComponent(body)}">${t('اطلب عرض سعر', 'Request a quote')}${arrow}</a>`;
  return `<article class="own">
    <header class="own-hero">
      <div class="own-panorama">
        <img fetchpriority="high" src="/assets/own/hero-${locale}.webp" width="3420" height="1200" alt="${t('حاسوب محمول يعرض لوحة المهام في دير أمام أضواء المدينة ليلاً', 'A laptop showing the Deer task board in front of city lights at night')}">
      </div>
      <div class="own-intro">
        <div>
          <div class="own-label">${entry.label[locale]}<span>${entry.badge[locale]}</span></div>
          <h1 data-plain>${t('دير ملكك،', 'Your Deer,')} <span class="dim">${t('على خوادمك.', 'on your servers.')}</span></h1>
          <p>${entry.lead[locale]}</p>
        </div>
        <div class="own-actions">
          <p><strong>${t('دفعة واحدة', 'One payment')}</strong>${t('بلا اشتراك شهري', 'No monthly subscription')}</p>
          ${quote}
        </div>
      </div>
    </header>
    <section class="own-nine" aria-labelledby="own-nine-title">
      <h2 id="own-nine-title" data-plain>${t('كل ما يعنيه', 'Everything that comes')} <span class="dim">${t('أن تملك دير.', 'with owning it.')}</span></h2>
      <ul role="list">${reasons(t).map(([id, title, line, art]) => `<li><div class="own-art own-art--${id}" aria-hidden="true">${art}</div><h3>${title}</h3><p>${line}</p></li>`).join('')}</ul>
    </section>
    <section class="own-end">
      <div>
        <h2 data-plain>${t('ادفع مرة،', 'Pay once.')} <span class="dim">${t('وابدأ العمل.', 'Make it yours.')}</span></h2>
        <p>${t('أخبرنا عن فريقك وأين تريد تشغيل دير، ونرسل لك عرض السعر.', 'Tell us about your team and where you want to run Deer, and we’ll send you a quote.')}</p>
      </div>
      ${quote}
      <small>${t('تدفع تكلفة الاستضافة والخدمات الخارجية التي تربطها، مثل الذكاء الاصطناعي والمكالمات، لمزوّديها. وتطبيقات الجوال وسطح المكتب المنشورة تتصل بسحابة دير.', 'Hosting and the outside services you connect, such as AI and calls, are billed by their providers. The published phone and desktop apps connect to Deer’s cloud.')}</small>
    </section>
  </article>`;
}
