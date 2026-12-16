// Small hands-on examples from Madar. No account data or workspace actions.
export const icon = name => `<svg class="i" aria-hidden="true"><use href="#d-${name}"/></svg>`;
const label = (symbol, title) => `${icon(symbol)}<span>${title}</span>`;
const badge = (text, tone = 'blue') => `<span class="mp-badge mp-${tone}">${text}</span>`;
const heading = (title, meta = '') => `<div class="mp-heading"><strong>${title}</strong>${meta}</div>`;
const person = (name, color = 'blue') => `<span class="mp-face mp-${color}" aria-hidden="true">${name[0]}</span>${name}`;
const row = (title, value) => `<div class="mp-row"><span>${title}</span><span>${value}</span></div>`;
const select = (name, options) => `<select aria-label="${name}">${options.map(x => `<option>${x}</option>`).join('')}</select>`;
const toggle = (before, after) => `<button type="button" data-sample-toggle aria-pressed="false">
  <span>${before}</span><span hidden>${after}</span></button>`;

function inbox(t, mail) {
  const title = mail ? t('البريد الوارد', 'Inbox') : t('قنوات مدار', 'Madar channels');
  const threads = mail ? [
    [t('العرض السنوي', 'Annual plan'), t('نورة الحربي', 'Noura Al-Harbi'), t('عرض الاشتراك السنوي', 'Annual plan proposal'),
      t('شكرًا على العرض يا فيصل. هل يمكنك إرسال نسخة محدّثة تشمل 200 مقعد قبل اجتماع الخميس؟', 'Thanks for the proposal, Faisal. Could you send a revised quote for 200 seats before our Thursday meeting?'), t('تحديث العرض ليشمل 200 مقعد', 'Revise quote for 200 seats')],
    [t('العقد', 'Contract'), t('سالم العلي', 'Salem Al-Ali'), t('مراجعة العقد', 'Contract review'),
      t('عدّلنا تاريخ بدء العقد. هل يمكن أن نراجع البند الأخير معًا غدًا؟', 'We updated the start date. Could we review the last clause together tomorrow?'), t('تحديد موعد لمراجعة العقد', 'Schedule a contract review')],
    [t('التجربة', 'Pilot'), t('ريم حمد', 'Reem Hamad'), t('تجربة بوابة المورّدين', 'Supplier portal pilot'),
      t('جرّبنا رفع الفواتير بنجاح. هل ترسل لنا خطوات إضافة مستخدم جديد؟', 'The invoice upload worked. Could you send instructions for adding a new user?'), t('إرسال دليل المستخدمين', 'Send the user guide')],
  ] : [
    [t('المنتج', 'product'), t('سارة العتيبي', 'Sara Al-Otaibi'), t('من يتولّى إعداد خطة الإطلاق التجريبي؟ نحتاجها قبل الخميس.', 'Who can prepare the beta launch plan? We need it before Thursday.'),
      t('خالد المنصور', 'Khalid Al-Mansour'), t('سأتولّاها. أشارككم المسودة غدًا.', 'I’ll take it. I can share a draft tomorrow.'), 'APP-144', t('إعداد خطة الإطلاق التجريبي', 'Prepare beta launch plan')],
    [t('الهندسة', 'engineering'), t('عمر الزهراني', 'Omar Al-Zahrani'), t('قائمة الشحنات بطيئة. هل نحمّل النتائج على دفعات؟', 'The shipment list is slow. Can we load results one page at a time?'),
      t('هند السالم', 'Hind Al-Salem'), t('نعم، سأراجع التعديل معك.', 'Yes, I can review the change with you.'), 'APP-145', t('تسريع تحميل قائمة الشحنات', 'Fix slow loading of shipments list')],
    [t('التصميم', 'design'), t('سارة العتيبي', 'Sara Al-Otaibi'), t('هل يظهر رمز التحقّق بوضوح على الجوال في الوضع الداكن؟', 'Is the verification code easy to read on mobile in dark mode?'),
      t('يوسف الحداد', 'Yousef Haddad'), t('سأجرّب تسجيل الدخول الآن.', 'I’ll test the sign-in flow now.'), 'APP-142', t('مراجعة تسجيل الدخول على الجوال', 'Review mobile sign-in flow')],
  ];
  const message = (name, line, color, time) => `<div class="mp-message"><div>${person(name, color)}<small>${time}</small></div><p>${line}</p></div>`;
  return {
    title, hint: t('اختر رسالة وجرّب تحويلها إلى مهمة.', 'Pick a message and turn it into a task.'),
    items: threads.map(([name, sender, ...details], i) => ({
      label: label(mail ? 'mail' : 'hash', name),
      sub: mail ? sender : [t('إطلاق التطبيق', 'App launch'), t('أداء التطبيق', 'App performance'), t('تسجيل الدخول', 'Sign-in')][i],
      panel: mail
        ? heading(details[0], badge('Gmail')) + message(sender, details[1], 'violet', '09:42')
        : message(sender, details[0], 'violet', '09:42') + message(details[1], details[2], 'green', '09:46'),
      action: toggle(label('tasks', t('إلى مهمة', 'To task')), label('check', (mail ? '' : `<bdi>${details[3]}</bdi> · `) + details.at(-1))),
    })),
  };
}

function project(t) {
  const tasks = [
    [t('اختبار إشعارات أندرويد', 'Test Android notifications'), t('عمر', 'Omar')],
    [t('إعداد خطة الإطلاق التجريبي', 'Prepare beta launch plan'), t('خالد', 'Khalid')],
    [t('كتابة نصوص الترحيب', 'Write onboarding copy'), t('سارة', 'Sara')],
  ];
  const members = [
    [t('خالد المنصور', 'Khalid Al-Mansour'), t('المالك', 'Owner')],
    [t('سارة العتيبي', 'Sara Al-Otaibi'), t('المنتج', 'Product')],
    [t('عمر الزهراني', 'Omar Al-Zahrani'), t('الهندسة', 'Engineering')],
  ];
  return {
    title: t('إطلاق تطبيق العملاء', 'Customer App Launch'),
    hint: t('افتح المهام وجرّب إنجاز إحداها.', 'Open Tasks and check off a launch item.'),
    items: [
      { label: label('grid', t('الملخّص', 'Summary')), sub: t('النسخة التجريبية', 'Beta release'),
        panel: heading(t('خطة الإطلاق', 'Launch brief'), badge(t('قيد التنفيذ', 'In progress'))) +
          `<p>${t('نختبر تتبّع الشحنات مع أول مجموعة من العملاء قبل إتاحة التطبيق للجميع.', 'Test shipment tracking with our first group of customers before opening the app to everyone.')}</p>` +
          row(t('القناة', 'Channel'), label('hash', t('المنتج', 'product'))) + row(t('المهام المنجزة', 'Completed tasks'), '<progress max="3" value="1"></progress><bdi data-total>1 / 3</bdi>') },
      { label: label('tasks', t('المهام', 'Tasks')), sub: t('قائمة الإطلاق', 'Launch checklist'),
        panel: heading(t('قبل الإطلاق', 'Before launch'), '<bdi data-total>1 / 3</bdi>') +
          tasks.map(([task, owner], i) => row(`<label><input type="checkbox" data-project-task ${i ? '' : 'checked'}><span>${task}</span></label>`, owner)).join('') },
      { label: label('users', t('الأعضاء', 'Members')), sub: t('فريق المشروع', 'Project team'),
        panel: heading(t('أعضاء المشروع', 'Project members')) + members.map(([name, role], i) => row(person(name, ['blue','violet','green'][i]), role)).join('') },
    ],
  };
}

function files(t) {
  const access = [t('المشروع', 'Project'), t('خاص', 'Private'), t('مساحة العمل', 'Workspace')];
  const data = [
    ['launch.csv', [t('المهمة', 'Task'), t('المسؤول', 'Owner'), t('الموعد', 'Due')],
      [[t('مراجعة الدخول', 'Sign-in review'), t('يوسف', 'Yousef'), t('24 نوفمبر', '24 Nov')], [t('اختبار الدفع', 'Payment test'), t('هند', 'Hind'), t('25 نوفمبر', '25 Nov')]]],
    ['budget.csv', [t('البند', 'Item'), t('العدد', 'Units'), t('ريال', 'SAR')],
      [[t('أجهزة الاختبار', 'Test devices'), '3', '6,000'], [t('التصميم', 'Design'), '1', '2,400']]],
    ['team.csv', [t('الاسم', 'Name'), t('القسم', 'Team'), t('المدينة', 'City')],
      [[t('سارة', 'Sara'), t('المنتج', 'Product'), t('الرياض', 'Riyadh')], [t('عمر', 'Omar'), t('الهندسة', 'Engineering'), t('عمّان', 'Amman')]]],
  ];
  return {
    title: t('ملفات الإطلاق', 'Launch files'), hint: t('عاين ملفًا وغيّر مستوى المشاركة.', 'Preview a file and change its sharing level.'),
    items: data.map(([name, fields, rows], i) => ({
      label: label('grid', name), sub: [t('خطة الإطلاق', 'Launch plan'), t('الميزانية', 'Budget'), t('دليل الفريق', 'Team directory')][i],
      panel: heading(name, badge('CSV', 'green')) +
        `<table><thead><tr>${fields.map(x => `<th>${x}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</tbody></table>`,
      action: row(label('users', t('المشاركة', 'Access')), select(t('المشاركة', 'Access'), [access[i], ...access.filter(x => x !== access[i])])),
    })),
  };
}

function meetings(t) {
  const days = [t('الأحد', 'Sunday'), t('الاثنين', 'Monday'), t('الثلاثاء', 'Tuesday')];
  return {
    title: t('مكالمة تعريفية', 'Intro call'), hint: t('جرّب اختيار موعد كما يراه ضيفك.', 'Pick a time as a guest would.'),
    items: days.map((day, i) => ({
      label: label('calendar', day), sub: t(`${22+i} نوفمبر`, `November ${22+i}`),
      panel: heading(t(`${day}، ${22+i} نوفمبر`, `${day}, November ${22+i}`), badge(t('30 دقيقة', '30 min'))) +
        `<p>${t('مع فيصل الدوسري · توقيت الرياض', 'With Faisal Al-Dosari · Riyadh time')}</p>
        <div class="mp-times">${[['09:00','10:30','11:30','13:00','14:00','16:30'],['09:30','11:00','12:30','14:00','15:00','16:00'],['10:00','10:30','12:00','13:30','14:30','16:30']][i].map(time =>
          `<label><input type="radio" name="intro-time" value="${time}"><span>${time}</span></label>`).join('')}</div>`,
    })),
  };
}

function pipeline(t) {
  const deals = [
    [t('بوابة المورّدين', 'Supplier portal'), t('تجربة بوابة المورّدين', 'Supplier portal pilot'), t('عرض', 'Proposal'), 95000, 50],
    [t('الإمارات', 'UAE expansion'), t('التوسّع في الإمارات', 'UAE expansion'), t('عميل محتمل', 'Lead'), 310000, 10],
    [t('الخطة السنوية', 'Annual plan'), t('الاشتراك السنوي لـ 200 مقعد', 'Annual plan · 200 seats'), t('تفاوض', 'Negotiation'), 480000, 70],
  ];
  const price = value => `<bdi>${value.toLocaleString('en-US')}</bdi> ${t('ريال', 'SAR')}`;
  return {
    title: t('الصفقات', 'Deals'), hint: t('غيّر احتمال الإتمام لتعرف أثره على القيمة المرجّحة.', 'Adjust the probability to see the weighted value change.'),
    items: deals.map(([name, title, stage, amount, odds]) => ({
      label: label('database', name), sub: price(amount),
      panel: heading(title, badge(stage, 'violet')) + row(t('قيمة الصفقة', 'Deal value'), price(amount)) +
        `<label class="mp-range">${t('احتمال الإتمام', 'Probability')}<input type="range" min="0" max="100" step="5" value="${odds}" data-amount="${amount}"><output>${odds}%</output></label>` +
        row(t('القيمة المرجّحة', 'Weighted value'), `<strong data-weighted>${price(amount * odds / 100)}</strong>`),
    })),
  };
}

function people(t) {
  const requests = [
    [t('هند', 'Hind'), t('هند السالم', 'Hind Al-Salem'), t('27 نوفمبر - 1 ديسمبر', 'Nov 27 - Dec 1'), 5, 21, t('عمر', 'Omar')],
    [t('عمر', 'Omar'), t('عمر الزهراني', 'Omar Al-Zahrani'), t('26 - 27 نوفمبر', 'Nov 26 - 27'), 2, 12, t('هند', 'Hind')],
    [t('سارة', 'Sara'), t('سارة العتيبي', 'Sara Al-Otaibi'), t('3 - 5 ديسمبر', 'Dec 3 - 5'), 3, 16, t('لا أحد', 'None')],
  ];
  return {
    title: t('طلبات الإجازة', 'Leave requests'), hint: t('راجع التواريخ وجرّب الموافقة على طلب.', 'Check the dates and try approving a request.'),
    items: requests.map(([short, full, dates, count, balance, overlap], i) => ({
      label: person(short, ['violet', 'blue', 'green'][i]), sub: dates,
      panel: heading(full, badge(t('إجازة سنوية', 'Annual leave'))) +
        row(dates, t(count === 2 ? 'يومان' : `${count} أيام`, `${count} days`)) +
        row(t('الرصيد الحالي', 'Current balance'), t(`${balance} يومًا`, `${balance} days`)) +
        row(t('إجازات متداخلة', 'Overlapping requests'), overlap),
      action: toggle(label('check', t('موافقة', 'Approve')), label('check', t('تمّت الموافقة', 'Approved'))),
    })),
  };
}

function reviews(t) {
  const pulls = [
    ['madar-api', 217, t('تقسيم نتائج الشحنات إلى صفحات', 'Paginate shipments list query'), 96, 51, 'APP-145', t('تسريع تحميل قائمة الشحنات', 'Fix slow loading of shipments list')],
    ['madar-api', 218, t('إضافة إشعارات الاسترداد عبر مدى', 'Add Mada refund webhooks'), 412, 38, 'APP-143', t('ربط بوابة الدفع مدى', 'Integrate Mada payment gateway')],
    ['supplier-portal', 41, t('رفع فواتير المورّدين', 'Supplier invoice upload endpoint'), 587, 74, 'SUP-32', t('استقبال فواتير المورّدين', 'Accept supplier invoices')],
  ];
  return {
    title: t('طلبات الدمج', 'Pull requests'), hint: t('اختر طلب دمج وافتح المهمة المرتبطة به.', 'Choose a pull request and reveal the linked task.'),
    items: pulls.map(([repo, id, title, added, removed, task, description], i) => ({
      label: label('code', `<bdi dir="ltr">#${id}</bdi>`), sub: repo,
      panel: heading(title) +
        row(t('التغييرات', 'Changes'), `<bdi dir="ltr">${badge('+' + added, 'green')} ${badge('−' + removed, 'red')}</bdi>`) +
        row(t('الفحوصات', 'Checks'), i === 1 ? badge(t('فشل الفحص', 'Failing'), 'red') : badge(t('نجحت', 'Passing'), 'green')),
      action: toggle(label('link', task), label('tasks', `<bdi>${task}</bdi> · ${description}`)),
    })),
  };
}

function docs(t) {
  const pages = [
    [t('رمز التحقّق', 'Verification'), t('إعادة إرسال الرمز', 'Resending a code'), t('إذا لم يصل الرمز، يستطيع المستخدم طلب رمز جديد', 'If the code hasn’t arrived, users can request a new one'), t('بعد 30 ثانية', 'after 30 seconds'), t('اتفقنا على 30 ثانية. هل نعرض عدّادًا؟', 'We agreed on 30 seconds. Should we show a countdown?')],
    [t('رقم الهاتف', 'Phone number'), t('إدخال رقم الهاتف', 'Entering a phone number'), t('تبدأ شاشة الدخول بحقل رقم الهاتف مع', 'The first screen shows a phone field with'), t('رمز الدولة', 'a country code'), t('هل يستطيع المستخدم تغيير رمز الدولة؟', 'Can the user change the country code?')],
    [t('استعادة الحساب', 'Recovery'), t('استعادة الحساب', 'Account recovery'), t('إذا فقد المستخدم هاتفه، نرسل رابط استعادة إلى', 'If the phone is lost, send a recovery link to'), t('البريد المسجّل', 'the verified email address'), t('لنُظهر آخر حرفين فقط من العنوان.', 'Let’s only show the last two letters of the address.')],
  ];
  return {
    title: t('تسجيل الدخول على الجوال', 'Mobile sign-in'), hint: t('اختر صفحة وجرّب إغلاق التعليق أو إعادة فتحه.', 'Pick a page and resolve or reopen a comment.'),
    items: pages.map(([name, title, line, quote, comment]) => ({
      label: label('docs', name),
      panel: heading(title) + `<p>${line} <mark>${quote}</mark>.</p>
        <div class="mp-comment"><strong>${person(t('سارة العتيبي', 'Sara Al-Otaibi'), 'violet')}</strong>
          <p>${comment}</p></div>`,
      action: toggle(label('check', t('إغلاق التعليق', 'Resolve')), label('history', t('إعادة فتح التعليق', 'Reopen'))),
    })),
  };
}

const previews = {
  chat: t => inbox(t, false), teams: project, data: files, meetings,
  mail: t => inbox(t, true), crm: pipeline, people, engineering: reviews, documents: docs,
};

export function modulePreview(page, t, symbol) {
  const { title, items, hint } = previews[page](t);
  return `<section class="module-preview mp--${page}" data-nosnippet data-demo aria-label="${title}">
    <div class="module-toolbar"><strong>${icon(symbol)}${title}</strong><span>${t('مثال تفاعلي', 'Interactive example')}</span></div>
    <div class="mp-layout">
      <div class="mp-nav" role="group" aria-label="${title}">
        ${items.map((item, i) => `<button type="button" data-pick="${i}" aria-pressed="${!i}">
          <span>${item.label}</span>${item.sub ? `<small>${item.sub}</small>` : ''}
        </button>`).join('')}
      </div>
      <div class="mp-body" aria-live="polite">
        ${items.map((item, i) => `<div class="mp-panel" data-example="${i}"${i ? ' hidden' : ''}>
          ${item.panel}${item.action ? `<div class="mp-action">${item.action}</div>` : ''}
        </div>`).join('')}
      </div>
    </div>
    <div class="mp-hint">${hint}</div>
  </section>`;
}
