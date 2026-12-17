import { seam } from './frame.js';
import { sitePages } from './site_content.js';

export function mobilePage(locale) {
  const t = (ar, en) => locale === 'ar' ? ar : en;
  const media = name => `/assets/mobile/${name}-${locale}`;
  const shot = (name, alt, width = 2560, height = 1440) =>
    `<img loading="lazy" decoding="async" src="${media(name)}.webp" width="${width}" height="${height}" alt="${alt}">`;
  const arrow = '<svg class="i flip" aria-hidden="true"><use href="#i-arrow"/></svg>';
  const play = (name, title, label, time) => `
    <a class="mob-play" href="${media(name)}.mp4" data-film="${title}" data-cover="${name === 'atlas' ? media('project') + '.webp' : media('brief') + '.jpg'}" aria-haspopup="dialog">
      <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true"><path fill="currentColor" d="M3 2.8c0-1 .9-1.5 1.7-1l9 5.2q1.2 1 0 2l-9 5.2c-.8.5-1.7 0-1.7-1Z"/></svg>
      ${label}<span dir="ltr">${time}</span>
    </a>`;
  const web = `<a class="mob-web" href="https://app.deerapp.co/">
    <span>${t('افتح دير على الويب', 'Open web app')} ${arrow}</span>
    <small>${t('امسح الرمز بجوّالك', 'Scan with your phone')}</small>
    <img width="130" height="130" src="/assets/mobile/web.svg" alt="">
  </a>`;
  const moduleLink = id => `<a class="mob-more" href="${sitePages[id].path}">${id === 'crm' ? t('إدارة العملاء (CRM)', 'CRM') : sitePages[id].label[locale]} ${arrow}</a>`;
  const devices = (entries, inHand = false) => `<div class="mob-grid${entries.length === 3 ? ' mob-grid--three' : ''}">
    ${entries.map(([name, title, body, alt, id]) => `<article>
      <div>${id ? moduleLink(id) : ''}<h3>${title}</h3><p>${body}</p></div>
      ${inHand ? shot(name, alt, 1600, 1600) : `<div class="mob-device">${shot(name, alt, 1242, 2408)}</div>`}
    </article>`).join('')}
  </div>`;
  const meeting = [
    ['meetings', t('حدّد موعد اللقاء', 'Find a time to meet'),
      t('راجع مواعيدك، ثم أرسل للعميل رابط الحجز ليختار الوقت الذي يناسبه.', 'Check your calendar and send a booking link so your client can pick a time.'),
      t('جدول الاجتماعات القادمة وروابط الحجز', 'Upcoming meetings and booking links in Deer'), 'meetings'],
    ['docs', t('راجع المسوّدة', 'Read the latest draft'),
      t('افتح المستند قبل الاجتماع وأضف تعليقًا على الفقرة التي تريد مناقشتها.', 'Open the draft before the meeting and leave a comment on the section you want to discuss.'),
      t('مسوّدة دليل جولات المدينة في المستندات', 'The city walks field guide open in Docs'), 'documents'],
    ['files', t('افتح العرض', 'Pull up the quote'),
      t('ابحث عن عرض السعر في ملفات الفريق وافتحه وأنت تتحدّث مع العميل.', 'Search your team’s files and open the quote while you’re on the call.'),
      t('مجلدات الفريق وملفات العرض والميزانية', 'Team folders, a PDF quote and a print budget'), 'data'],
  ];
  const features = [
    ['inbox', t('ما الذي ينتظرك؟', 'What needs a reply?'),
      t('يجمع الوارد محادثاتك وبريدك وطلبات الموافقة. اختر «البريد» مثلاً لتقرأ الرسائل الجديدة وحدها.', 'Chat, email and approvals share one inbox. Filter by email when you just want to catch up on mail.'),
      t('الوارد في دير مع خيارات التصفية', 'Deer inbox with filters for chat, mail and approvals')],
    ['approvals', t('راجع الرسالة قبل إرسالها', 'Read it before it goes out'),
      t('حين يجهّز الذكاء الاصطناعي رسالة بريد، راجع المستلم ونص الرسالة ثم وافق على الإرسال أو ارفضه.', 'When AI drafts an email, check the recipient and the message. Approve it to send, or reject it.'),
      t('طلب موافقة على رسالة إلى المطبعة', 'An email to the print studio awaiting approval')],
    ['chat', t('من المحادثة إلى المهمة', 'Turn a message into a task'),
      t('طلب منك زميلك مراجعة ملف؟ حوّل رسالته إلى مهمة وارجع إلى النقاش متى احتجت إلى التفاصيل.', 'When a teammate asks for a review, turn their message into a task. The conversation stays linked for context.'),
      t('نقاش الفريق حول الخريطة', 'The team discussing the map in chat')],
    ['tasks', t('مهامك عبر المشاريع', 'See what’s due next'),
      t('راجع مهامك في كل المشاريع، وحدّد ما تريد إنجازه اليوم، وغيّر حالة المهمة حين تنتهي منها.', 'See your tasks across projects, check due dates and mark work done while you’re away from your desk.'),
      t('قائمة المهام ومواعيدها في دير', 'Tasks grouped by status with their due dates')],
  ];

  const reviews = [
    ['decision', t('من سيغيب الأسبوع المقبل؟', 'Who’s away next week?'),
      t('راجع تواريخ إجازات الفريق وبتّ في الطلبات التي تنتظر موافقتك.', 'Check the dates on your team’s leave requests and approve or decline them from your phone.'),
      t('رصيد الإجازات وطلب إجازة سنوية بانتظار الموافقة', 'Leave balance and annual leave requests awaiting a decision'), 'people'],
    ['review', t('هل نجحت الاختبارات؟', 'Did the checks pass?'),
      t('افتح طلبات الدمج التي تنتظر مراجعتك وتحقّق من نتائج الاختبارات قبل الدمج.', 'See which pull requests need your review and check the test results before merging.'),
      t('طلبات دمج في انتظار المراجعة وحالة الاختبارات لكل طلب', 'Pull requests with review requests and check results'), 'engineering'],
  ];

  return `<div class="mob">
    <header class="mob-hero">
      <div class="mob-panorama">
        <img fetchpriority="high" src="${media('crossing')}.webp" width="3420" height="1200"
          alt="${t('شخص يتصفّح الوارد في دير ليلاً', 'A hand holding a phone with Deer’s inbox open at night')}">
      </div>
      <div class="mob-intro">
        <div>
          <div class="mob-label">${t('تطبيق دير للجوال', 'Deer mobile app')}</div>
          <h1>${t('مساحة عملك', 'Your workspace,')} <span class="dim">${t('في جيبك.', 'in your pocket.')}</span></h1>
          <p>${sitePages.mobile.lead[locale]}</p>
          <p class="mob-soon">${t('تطبيقا iPhone وAndroid قادمان إلى المتاجر قريبًا. حتى ذلك الحين، افتح دير في متصفّح جوّالك.', 'iPhone and Android apps are coming to the stores soon. Until then, open Deer in your phone’s browser.')}</p>
        </div>
        <div class="mob-actions">
          ${web}
          ${play('atlas', t('من المحادثة إلى إنجاز المهمة', 'From chat to a completed task'), t('شاهد الفيلم', 'Watch the film'), '0:20')}
        </div>
      </div>
    </header>

    <section class="mob-studio">
      <div class="mob-brief">
        <img src="${media('brief')}.jpg" width="1800" height="900" loading="lazy" alt="${t('ملخّص الصباح لسارة قبل اجتماع مراجعة الخريطة', 'Sara’s morning brief before the map review')}">
        <div>
          ${play('brief', t('ملخّص الصباح', 'Morning brief'), t('شاهد ملخّص الصباح', 'Watch the morning brief'), '0:26')}
          <h2>${t('قبل أول اجتماع', 'Before your first meeting')}</h2>
          <p>${t('يلخّص لك دير ما استجدّ منذ أمس. تعرف متى يبدأ اجتماعك، ومَن ينتظر ردّك، وما يحتاج إلى موافقتك.', 'Your morning brief brings together the next meeting, messages you missed and decisions waiting for you.')}</p>
        </div>
      </div>
      <div class="mob-pair">
        <article>
          ${shot('ask', t('حقل سؤال الذكاء الاصطناعي في دير', 'The AI prompt in Deer'))}
          <h3>${t('«ما الذي تغيّر في المشروع؟»', '“What changed on the project?”')}</h3>
          <p>${t('اسأل الذكاء الاصطناعي عن آخر المستجدات في مساحة عملك قبل أن تنضم إلى النقاش.', 'Ask AI for an update from your workspace before joining the conversation.')}</p>
        </article>
        <article>
          <img loading="lazy" src="${media('atlas')}.jpg" width="1800" height="900" alt="${t('نسبة إنجاز المشروع', 'Project progress')}">
          <h3>${t('ما الذي بقي؟', 'Three down. Five to go.')}</h3>
          <p>${t('افتح المشروع لترى ما أنجزه الفريق والمهام المتبقية ومن يتولّاها.', 'Open a project to see how far the team has come, what’s left and who’s working on it.')}</p>
        </article>
      </div>
    </section>

    ${seam('hatch')}
    <section class="mob-clients" id="clients">
      <div class="mob-mail">
        <div>
          ${moduleLink('mail')}
          <h2>${t('من أول رسالة', 'From email')} <span class="dim">${t('إلى إتمام الصفقة.', 'to a signed deal.')}</span></h2>
          <p>${t('ابحث عن آخر رسالة من العميل، وراجع ما طلبه، ثم اكتب ردّك وجدول إرساله لصباح الغد.', 'Find the last email from your client, check what they asked for and schedule your reply for tomorrow morning.')}</p>
        </div>
        ${shot('mail', t('صندوق البريد في تطبيق دير', 'The email inbox in Deer'))}
      </div>
      <div class="mob-crm" id="deals">
        <div>
          ${moduleLink('crm')}
          <h2>${t('أين وصلت', 'See where')} <span class="dim">${t('كل صفقة؟', 'deals stand.')}</span></h2>
          <p>${t('افتح الصفقة لترى قيمتها ومن يتولّاها. إذا وافق العميل على السعر، حدّث المرحلة وأنت معه.', 'Open a deal to see its value and who owns it. When the client agrees on a price, update the stage while you’re still on the call.')}</p>
        </div>
        <div class="mob-deal-preview">
          <div class="mob-deal-picker" role="group" aria-label="${t('عرض الصفقات', 'CRM view')}">
            <label><input type="radio" name="deal-view" value="list" checked>${t('كل الصفقات', 'All deals')}</label>
            <label><input type="radio" name="deal-view" value="detail">${t('تفاصيل الصفقة', 'Deal details')}</label>
          </div>
          <div class="mob-deals">
            ${shot('crm', t('قائمة الصفقات وقيمة كل صفقة ومرحلتها', 'Deals with their values and stages in CRM'), 1242, 2408)}
            ${shot('deal', t('تفاصيل صفقة دليل جولات المدينة في مرحلة التفاوض', 'City walks field guide deal in negotiation'), 1242, 2408)}
          </div>
        </div>
      </div>
      ${devices(meeting)}
    </section>
    <section class="mob-work">
      <div class="mob-heading">
        <h2>${t('وصلتك رسالة.', 'A message comes in.')} <span class="dim">${t('ماذا ستفعل بها؟', 'What happens next?')}</span></h2>
        <p>${t('ردّ على زميلك، أو حوّل طلبه إلى مهمة. وحين ترجع إلى مكتبك، ستجد كل شيء في مكانه.', 'Reply in the moment or make a task for later. When you’re back at your desk, pick up where you left off.')}</p>
      </div>
      <figure class="mob-diagram">
        ${shot('reply', t('محادثة عن موقع اللقاء مع اقتراحات للرد وتلخيص النقاش', 'A conversation with shortcuts to suggest replies and summarize the thread'))}
        <figcaption>
          <span>${t('لخّص المحادثة', 'Suggest replies')}</span>
          <svg viewBox="0 0 1600 900" aria-hidden="true">
            <path d="${t('M378 709H898L985 661 M1312 600H1185','M378 709H824 M1312 600H1188L1106 639')}"/>
            <circle cx="${t(985,824)}" cy="${t(661,709)}" r="4"/>
            <circle cx="${t(1185,1106)}" cy="${t(600,639)}" r="4"/>
          </svg>
          <span>${t('اقترح ردودًا', 'Summarize thread')}</span>
        </figcaption>
      </figure>
      ${devices(features)}
    </section>
    <section class="mob-reviews" id="reviews">
      <div class="mob-heading">
        <h2>${t('بانتظار قرارك.', 'Ready for your review.')}</h2>
        <p>${t('من طلب إجازة إلى طلب دمج، راجع التفاصيل قبل أن تقرّر.', 'A teammate needs time off. A code change needs a second look. See the details behind each request.')}</p>
      </div>
      ${devices(reviews, true)}
    </section>
    <section class="mob-notify">
      ${shot('notifications', t('خيارات الإشعارات لكل نوع من الرسائل والمكالمات', 'Individual notification switches for messages, email and calls'), 1600, 1280)}
      <div>
        <h2>${t('ما الذي يستحق', 'Which updates')} <span class="dim">${t('تنبيهك؟', 'can wait?')}</span></h2>
        <div class="mob-choices">
          <div><svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9a6 6 0 0 1 12 0c0 6 3 6 3 8a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1c0-2 3-2 3-8ZM10 21q2 2 4 0"/></svg>
          <h3>${t('اختر ما يصلك', 'Choose what comes through')}</h3>
          <p>${t('فعّل إشعارات الرسائل المباشرة والمكالمات، واترك البريد لوقت لاحق.', 'Keep direct messages and calls on. Mute email until you’re ready to check it.')}</p></div>
          <div><svg class="i" aria-hidden="true"><use href="#i-shield"/></svg>
          <h3>${t('تحكّم في المعاينة', 'Keep the details private')}</h3>
          <p>${t('حدّد إن كان الإشعار يعرض اسم المرسل وصورته أو جزءًا من الرسالة.', 'Decide whether notifications show the sender’s name and photo, and whether to preview the message.')}</p></div>
        </div>
      </div>
    </section>
    ${seam('dots')}
    <section class="mob-end">
      <div><h2>${t('أكمل عملك على الويب.', 'Continue on the web.')}</h2>
        <p>${t('افتح مساحة عملك في المتصفّح وتابع المحادثة من حيث توقّفت على جوّالك.', 'Open your workspace in a browser and pick up the conversation where you left off on your phone.')}</p>
      </div>
      ${web}
    </section>
    <dialog class="mob-film" aria-labelledby="film-name">
      <div><strong id="film-name"></strong><button type="button" aria-label="${t('إغلاق الفيلم','Close film')}">×</button></div>
      <video controls playsinline muted preload="none" aria-labelledby="film-name"></video>
    </dialog>
  </div>`;
}
