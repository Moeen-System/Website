import { docsUrl } from './locale_paths.js';
import { seam } from './frame.js';
import { ic, kit } from './feature_pages.js';
import { pageStories } from './page_story_content.js';
import { infoPages } from './site_content.js';
import { capture } from './workspace_pages.js';

const arrow = '<svg class="i i--sm flip" aria-hidden="true"><use href="#i-arrow"/></svg>';
const art = (name = 'dither_waves') => `<canvas data-deer-art="${name}" data-manual data-transparent aria-hidden="true"></canvas>`;
const guide = (path, locale) => docsUrl('/docs/' + path + '/', locale);
const email = (address, subject, body) => `mailto:${address}?subject=${encodeURIComponent(subject)}&amp;body=${encodeURIComponent(body)}`;
const choice = (labels, group) => `<div class="g-choices" role="group" aria-label="${group}">${labels.map((label, i) =>
  `<button type="button" data-pick="${i}" aria-pressed="${i === 0}">${label}</button>`).join('')}</div>`;

function support(locale, { contactEmail = 'team@deerapp.co', questions }) {
  const { t, L, items } = kit('support', locale);
  const topics = [
    [t('الحساب والدخول', 'Account access'), 'key', 'resources/support/', [
      [t('نسيت كلمة المرور. كيف أعود إلى حسابي؟', 'How do I reset my password?'),t('اختر «نسيت كلمة المرور؟» في صفحة الدخول. أدخل بريد حسابك، ثم افتح رسالة إعادة التعيين.', 'Choose “Forgot your password?” on the sign-in page. Enter your account email and open the reset message.'), 'https://app.deerapp.co/'],
      [t('انتهت صلاحية دعوتي. ماذا أفعل؟', 'My invitation expired. How do I join?'),t('الدعوة صالحة لخمسة أيام. اطلب من المالك أو المسؤول دعوة جديدة، ثم سجّل الدخول بالبريد الذي تلقّاها.', 'Invitations last five days. Ask an owner or admin for a new invitation, then sign in with the email address that received it.')],
      ...items(1).map(item => [L(item.title), L(item.body), item.href]),
    ]],
    [t('إعداد مساحة العمل', 'Workspace setup'), 'layers', 'get_started/quickstart/', items(0).map(item => [L(item.title), L(item.body), item.href])],
    [t('المهام والاجتماعات', 'Tasks and meetings'), 'task', 'workspace/tasks/',
      ['tasks', 'meetings'].flatMap(key => pageStories[key].blocks[2].items.map(item =>
        [L(item.title), L(item.body), guide('workspace/' + key, locale)]))],
    [t('الاشتراك والفواتير', 'Plans and billing'), 'file', 'admin/billing/', [
      [t('كيف أطلب استرداد المبلغ؟', 'How do I request a refund?'),t('يمكنك طلب استرداد أول دفعة لبلس أو برو خلال 14 يوماً. راجع السياسة لمعرفة التفاصيل وطريقة التواصل.', 'You can request a refund within 14 days of your first Plus or Pro payment. See the refund policy for the steps and exceptions.'), '/refund/'],
      ...questions.map(item => [L(item.title), L(item.body)]),
    ]],
    [t('الذكاء الاصطناعي', 'Deer AI'), 'spark', 'ai/usage/', [
      [t('لماذا توقّف الذكاء الاصطناعي عن الرد؟', 'Why has AI stopped replying?'),t('تأكّد من اشتراك المساحة في بلس أو برو. اطلب من المسؤول مراجعة الرصيد وحدّ الاستخدام وحالة الإيقاف المؤقت في الإعدادات.', 'Check that the workspace is on Plus or Pro. Ask an admin to review available credits, usage limits and whether AI is paused in Settings.')],
      [t('لماذا لا يجد الذكاء الاصطناعي ملفاً رفعته؟', 'Why can’t AI find my file?'),t('تتطلب الفهرسة خطة برو. تحقّق من صلاحيات الملف وأن حجمه لا يتجاوز 10 ميغابايت. يحتاج ملف PDF إلى نص قابل للتحديد.', 'Indexing requires Pro. Check access and file size, up to 10 MB. A PDF needs a searchable text layer.'), '/ai/knowledge-base/'],
    ]],
  ];
  const subjects = [
    [t('مشكلة في الحساب', 'Account help'), t('أحتاج إلى مساعدة في الدخول. الخطوة التي توقفت عندها هي…','I need help signing in. I got stuck when…')],
    [t('بلاغ عن عطل', 'Report a bug'), t('إصدار دير والجهاز واللغة\nوقت المشكلة والمنطقة الزمنية\nخطوات تكرار المشكلة\nما توقّعته\nما حدث ورسالة الخطأ','Deer version, device and language\nTime and time zone\nSteps to reproduce\nExpected result\nActual result and error message')],
    [t('اقتراح ميزة', 'Suggest a feature'), t('أحاول أن…\nما يعيقني الآن هو…','I’m trying to…\nWhat gets in the way today is…')],
  ];
  return `<article class="guide help-center">
    <header class="g-band support-top">${art()}
      <h1>${L(infoPages.support.title)}</h1>
      <label>${ic('search')}<input type="search" data-find-help aria-label="${t('بحث في الدعم', 'Search support')}" placeholder="${t('ابحث عن دعوة أو فاتورة أو كلمة مرور…', 'Search invitation, billing, password…')}"></label>
      <nav><a href="${docsUrl('/docs/', locale)}">${t('دليل الاستخدام','Documentation')}${arrow}</a><a href="/status/">${t('حالة النظام', 'System status')}${arrow}</a><a href="#contact">${t('راسلنا','Contact us')}${arrow}</a></nav>
    </header>
    <section class="g-band help-answers">
      <div><h2>${t('الأسئلة الشائعة','Common questions')}</h2><p class="g-note" role="status" data-count></p>
        <nav>${topics.map(([name,icon], i) => `<a href="#topic-${i}">${ic(icon)}${name}</a>`).join('')}</nav>
      </div>
      <div>${topics.map(([name,, path, list],i) => `<section id="topic-${i}" data-topic><h3>${name}</h3>
        ${list.map(([q,a,url])=>`<details><summary>${q}</summary><p>${a}</p><a href="${url || docsUrl('/docs/' + path, locale)}">${t('افتح الصفحة','Open resource')}${arrow}</a></details>`).join('')}
      </section>`).join('')}
      <div data-no-help hidden><h3>${t('لم نجد إجابة مطابقة','No matching answers')}</h3><p>${t('جرّب كلمة أخرى أو راسلنا وسنساعدك.', 'Try another search or tell us where you got stuck.')}</p>
      <button class="btn btn--ghost" type="button" data-clear-help>${t('عرض كل الأسئلة','Show all questions')}</button></div></div>
    </section>
    ${seam('hatch')}
    <section id="contact" class="g-band g-split support-contact">
      <div><h2>${t('راسل فريق دير','Write to the Deer team')}</h2>
      <a dir="ltr" href="mailto:${contactEmail}">${contactEmail}</a>
      <p>${t('اختر نوع الطلب لفتح مسودة في بريدك. احذف كلمات المرور وروابط الدعوات والبيانات الخاصة قبل الإرسال.', 'Pick a subject to open a draft in your email app. Remove passwords, invitation links and private information before sending.')}</p></div>
      <div>${subjects.map(([name,body])=>`<a href="${email(contactEmail,name,body)}">${name}${arrow}</a>`).join('')}</div>
    </section>
    <section class="g-band g-split help-plans"><h2>${t('الدعم المشمول في خطتك','Support included in your plan')}</h2>
      <div><p>${t('راسلنا بالبريد على أي خطة. في بلس وبرو يمكنك أيضاً فتح قناة «دعم دير» من الشريط الجانبي، أو طلب مجموعة على واتساب أو Slack طوال أيام الأسبوع.', 'Email us on any plan. Plus and Pro include private group support seven days a week. Open Deer Support in the sidebar or request a WhatsApp or Slack group.')}</p>
      <p>${t('مع برو يمكنك طلب ميزة تحتاجها ومناقشتها مع الفريق.', 'Pro also lets you request features directly from the team.')}</p></div>
    </section>
    <nav class="g-band help-guides">${[
      ['workspace/tasks', 'task', t('المهام','Tasks')],['workspace/meetings','video',t('الاجتماعات','Meetings')],['resources/support','book',t('الدعم حسب الخطة','Support by plan')],['admin/roles_and_permissions','shield',t('الصلاحيات','Permissions')],
    ].map(([path,icon,name])=>`<a href="${guide(path,locale)}">${ic(icon)}${name}${arrow}</a>`).join('')}</nav>
    </article>`;
}

function affiliate(locale, { contactEmail = 'team@deerapp.co' }) {
  const { title, lead } = infoPages.affiliate;
  return `<section class="guide g-band affiliate-offer" aria-labelledby="affiliate-title">
    <h1 id="affiliate-title">${title[locale]}</h1>
    <p>${lead[locale]}</p>
    <a class="btn btn--solid btn--lg" href="mailto:${contactEmail}"><bdi dir="ltr">${contactEmail}</bdi>${arrow}</a>
  </section>`;
}

function assistant(locale) {
  const { t, L, cta } = kit('ai_moeen', locale);
  const examples = [
    [t('ملخّص الإطلاق','Launch recap'),t('اذكر الذكاء الاصطناعي في القناة','Mention AI in a channel'),t('لخّص ما تبقّى للإطلاق التجريبي، وأنشئ المهام الناقصة فقط.', 'Summarize what’s left before beta and create only the missing tasks.'),
      t('يظهر الرد في القناة. يراجع الفريق ما بقي ويحدّد من يتولّى أي مهمة بلا مسؤول.', 'The reply lands in the channel. Everyone can see what’s missing and pick up unassigned work.'), 'products/chat_ai'],
    [t('مهمة جديدة','Create a task'),t('افتح «اسأل الذكاء الاصطناعي»','Open Ask AI'),t('أنشئ مهمة بعنوان «مراجعة ملاحظات الإطلاق».','Create a task titled Review launch notes.'),
      t('تظهر بطاقة المهمة في الرد. افتحها لتعيين المسؤول وإضافة الموعد.', 'The reply includes the new task. Open it to choose an owner and add a due date.'),'products/plan'],
    [t('رسالة لعميل','Send an email'),t('راجع الرسالة أولاً','Review before sending'),t('اكتب للعميل أن موعد الإطلاق تغيّر، واعرض عليّ الرسالة قبل الإرسال.', 'Email the customer about the launch date change. Show me the message before you send it.'),
      t('راجع عنوان المستلم ونص الرسالة. يمكنك الموافقة على هذه الرسالة أو رفضها وطلب تعديلها.', 'Read the proposed recipient and message. Approve this specific email or reject it and ask for a revision.'), 'products/arch_approval'],
  ];
  return `<article class="guide agent">
    <header class="g-band agent-hero">
      <canvas data-deer-art="dither_waves" data-art-theme="dark" data-manual data-transparent aria-hidden="true"></canvas>
      <img src="/assets/brand/ai_bot.svg" alt="" width="54" height="54">
      <h1>${L(infoPages.ai_moeen.title)}</h1><p>${L(infoPages.ai_moeen.lead)}</p>
      <div class="btn-row">${cta}<a href="#examples">${t('استكشف الأمثلة','Explore examples')}${arrow}</a></div>
    </header>
    <section class="g-band agent-examples" id="examples" data-demo>
      <div><h2>${t('من الطلب إلى النتيجة','From request to result')}</h2>
      ${choice(examples.map(([title])=>title),t('أمثلة على الطلبات','Example requests'))}</div>
      ${examples.map(([,heading,prompt,body,shot],i)=>`<div class="g-split" data-example="${i}" ${i?'hidden':''}>
        <div><h3>${heading}</h3><blockquote>${prompt}</blockquote><p>${body}</p>
          <button type="button" class="btn btn--ghost" data-copy="${prompt}" data-copied="${t('تم النسخ','Copied')}">${t('انسخ الطلب','Copy prompt')}</button></div>
        ${capture(shot,'',locale,'light',i===0,'g-shot')}
      </div>`).join('')}
    </section>
    ${seam('hatch')}
    <section class="g-band g-split agent-approval"><div>
      <h2>${t('قرار الإرسال والحذف لك','You decide what gets sent or deleted')}</h2>
      <p>${t('يعمل الذكاء الاصطناعي بصلاحياتك. يتوقف قبل الحذف أو الإرسال خارج المساحة أو تغيير صلاحيات الوصول. موافقتك تخصّ الإجراء المعروض وحده.', 'AI works with your permissions. It pauses before deleting, sending outside Deer or changing access. Your approval covers the exact action on screen.')}</p>
      <a href="${guide('ai/approvals',locale)}">${t('كيف تراجع إجراءً؟','How approvals work')}${arrow}</a></div>
      <div>${capture('products/arch_audit',t('سجل إجراءات المساحة','Workspace audit history'),locale,'light',false,'g-shot')}
        <p class="g-note">${t('يرى المسؤول في سجل التدقيق من طلب الإجراء وما حدث.', 'Admins can check who requested an action and what happened in the audit log.')}</p></div>
    </section>
    <section class="g-band agent-options">${[
      ['book',t('ثبّت طريقة العمل','Save your process'),t('احفظ صيغة تقريرك الأسبوعي كمهارة واخترها قبل إرسال الطلب التالي.', 'Save your weekly report format as a skill and select it before sending your next request.'),'/ai/skills/'],
      ['layers',t('أنشئ وكيلاً للفريق','Build a team agent'),t('اختر له اسماً وتعليمات ومهارات وشاركه مع زملائك.', 'Give an agent instructions and skills, then share it with teammates.'), guide('ai/agents',locale)],
      ['file',t('اسأل عن مستند','Ask about a file'),t('تضيف برو إجابات من ملفات الفريق مع روابط للمصادر.', 'Pro adds answers backed by links to your team’s files.'),'/ai/knowledge-base/'],
    ].map(([icon,title,body,url])=>`<a href="${url}">${ic(icon)}<h3>${title}${arrow}</h3><p>${body}</p></a>`).join('')}</section>
    <section class="g-band g-split agent-plans"><h2>${t('كم رصيداً يحتاج الفريق؟','How many credits does your team get?')}</h2>
      <div><p>${t('يحصل كل مقعد شهرياً على 50 رصيداً في بلس و200 في برو. يتشارك الفريق الرصيد، فخمسة مقاعد في برو تمنحكم 1,000 رصيد شهرياً.', 'Plus includes 50 credits per seat each month and Pro includes 200. The team shares the pool, so five Pro seats give you 1,000 credits a month.')}</p>
      <a href="/pricing/">${t('قارن الخطط','Compare plans')}${arrow}</a></div></section>
  </article>`;
}

function knowledge(locale) {
  const { t, L } = kit('knowledge_base', locale);
  const records = [
    [t('دليل الموظف','Handbook'), 'PDF', 'Handbook.pdf', t('صفحة 8','Page 8'),
      t('متى أطلب إجازتي؟','How early should I request leave?'), t('قبل خمسة أيام عمل على الأقل.','At least five working days in advance.'),
      t('الإجازة السنوية','Annual leave'),t('نسّق موعد الإجازة مع مديرك المباشر.', 'Agree on dates with your manager.'),t('قدّم طلبك قبل الإجازة بخمسة أيام عمل على الأقل.', 'Submit your request at least five working days before your leave.')],
    [t('عرض المورّد','Supplier quote'), 'XLSX', 'Quote.xlsx', t('الصف 12','Row 12'),
      t('هل يشمل السعر التركيب؟','Does the quote include installation?'),t('التركيب بند منفصل بقيمة 300 دولار.', 'Installation costs an additional $300.'),
      t('تكلفة التجهيز','Setup costs'),t('التوصيل مشمول في سعر الوحدة.', 'Delivery is included in the unit price.'),t('التركيب · بند إضافي · 300 دولار', 'Installation · Additional charge · $300')],
    [t('خطة الإطلاق','Launch deck'), 'PPTX', 'Launch.pptx', t('الشريحة 6','Slide 6'),
      t('من يعتمد نص الإعلان؟','Who signs off on launch copy?'),t('تراجع سارة النسخة النهائية وتعتمدها.', 'Sara reviews and approves the final copy.'),
      t('قبل النشر','Before publication'), t('جهّز النسختين العربية والإنجليزية.', 'Prepare both the Arabic and English drafts.'),t('المراجعة النهائية واعتماد النص من مسؤولية سارة.', 'Sara owns the final copy review and sign-off.')],
  ];
  return `<article class="guide library">
    <header class="g-band knowledge-top"><span class="g-kicker">${t('قاعدة المعرفة · برو','Knowledge base · Pro')}</span>
      <h1>${L(infoPages.knowledge_base.title)}</h1><p>${L(infoPages.knowledge_base.lead)}</p>
      <a class="btn btn--solid btn--lg" href="/pricing/">${t('استكشف خطة برو','Explore Pro')}${arrow}</a></header>
    <section class="g-band sources" data-demo>
      <div><h2>${t('جرّب سؤالاً من ملفات نموذجية','Explore a sample answer')}</h2>
        ${choice(records.map(([name])=>name),t('ملفات نموذجية','Sample files'))}</div>
      ${records.map(([,type,file,ref,q,a,title,intro,line],i)=>`<div class="g-split" data-example="${i}" ${i?'hidden':''}>
        <div class="answer"><blockquote>${q}</blockquote><img src="/assets/brand/ai_bot.svg" width="32" height="32" alt="AI"><p>${a}</p>
        <a href="#source-${i}">${ic('file')}<bdi>${file}</bdi> · ${ref}${arrow}</a></div>
        <article id="source-${i}" class="source-paper" tabindex="-1"><header><bdi>${type}</bdi><bdi>${file}</bdi><span>${ref}</span></header><h3>${title}</h3><p>${intro}</p><mark>${line}</mark></article>
      </div>`).join('')}
    </section>
    ${seam('dots')}
    <section class="g-band g-split knowledge-access"><div><h2>${t('من يستطيع رؤية الإجابة؟', 'Who can see the answer?')}</h2>
      <p>${t('في محادثتك الخاصة يبحث الذكاء الاصطناعي في ما يمكنك فتحه. في القناة يقتصر على ما يستطيع كل المشاركين فتحه، مع سجل القناة ومرفقاتها.', 'In private, AI can search files you can open. In a channel, it uses sources everyone there can open, along with the channel’s history and attachments.')}</p>
      <p>${t('إذا حُذف المصدر أو ضاق نطاق مشاركته، تُحجب الإجابات المبنية عليه.', 'If a source is deleted or its access narrows, Deer hides answers that relied on it.')}</p>
      <a href="${guide('ai/knowledge_base',locale)}#permissions">${t('تفاصيل الصلاحيات','Read about permissions')}${arrow}</a></div>
      ${capture('products/library',t('ملفات فريق العمل','Team files'),locale,'light',false,'g-shot')}</section>
    <section class="g-band g-split knowledge-setup">
      <div><h2>${t('ابدأ بالملفات التي لديك','Start with the files you have')}</h2>
        <a href="${guide('ai/knowledge_base',locale)}#formats">${t('كل الصيغ المدعومة','All supported formats')}${arrow}</a></div>
      <div>${[
        [t('ارفع الملف أو أرفقه في محادثة','Upload or attach a file'),t('اختر ملفاً حتى 10 ميغابايت. استخدم PDF بنص قابل للتحديد، أو مستنداً أو جدولاً أو عرضاً بصيغة حديثة.', 'Use a file up to 10 MB. Try a PDF with selectable text, a modern Office file or a plain text document.')],
        [t('انتظر الفهرسة','Let Deer index it'),t('يتحقّق دير من الملفات الجديدة والمعدّلة كل 30 ثانية ويفهرسها في الخلفية دون استهلاك رصيد الذكاء الاصطناعي.', 'Deer checks for changes every 30 seconds and indexes files in the background. Indexing uses zero AI credits.')],
        [t('اطرح سؤالك وافتح المصدر','Ask and check the source'),t('اذكر اسم الملف كاملاً لحصر البحث فيه. افتح الرابط في الإجابة لمراجعة الأصل، مع التحقّق من صلاحيتك مجدداً.', 'Use the exact file name to narrow the search. Open the citation to download the original after a fresh access check.')],
      ].map(([heading,body])=>`<div><h3>${heading}</h3><p>${body}</p></div>`).join('')}</div>
    </section>
  </article>`;
}

export const guides = { affiliate, support, ai_moeen: assistant, knowledge_base: knowledge };
