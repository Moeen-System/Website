// deerapp.co/checkout/: the payment page. Paddle opens checkout only on a domain it approved, and
// deerapp.co is approved, so the App sends people here with the transaction it created
// (?_ptxn=txn_...). The page reads the public Paddle client token from the App, opens Paddle's
// inline checkout and sends the person back to the App afterwards. The plan changes when Paddle's
// signed notification reaches the App, not from anything this page does.
// A one-time offer agreed with a client opens with ?offer=<name> instead and creates its own
// transaction. Deer does not grant a plan from it: the team sets the workspace's access after payment.
const APP = 'https://app.deerapp.co';
const DESKTOP = 'moeen://open';

const root = document.documentElement;
const query = new URLSearchParams(location.search);
const locale = query.get('lang') === 'en' || (query.get('lang') !== 'ar' && root.lang === 'en') ? 'en' : 'ar';
root.lang = locale;
root.dir = locale === 'ar' ? 'rtl' : 'ltr';
root.classList.remove('i18n-pending');
const t = (ar, en) => (locale === 'ar' ? ar : en);

const transactionId = query.get('_ptxn') ?? '';
const offers = {
  pro_30: {
    price: 'pri_01mbb4hxh3vx9fm5x2a43hcbrk',
    note: ['خطة Pro لما يصل إلى 30 شخصاً. تدفع مرة واحدة وتستخدم دير مدى الحياة، مع دعم لمدة 6 أشهر.',
      'Deer Pro plan for up to 30 people. One-time payment for lifetime access, with 6 months of support.'],
  },
};
const offerName = query.get('offer') ?? '';
const offer = !query.has('_ptxn') && Object.hasOwn(offers, offerName) ? offers[offerName] : null;
const valid = Boolean(offer) || (/^txn_[a-z0-9]{26}$/.test(transactionId) && query.getAll('_ptxn').length === 1);
const fromDesktop = !offer && query.get('from') === 'desktop';
const cardUpdate = !offer && query.get('purpose') === 'payment_method';
const creditPack = !offer && query.get('purpose') === 'ai_credits';
const cardCheck = !offer && query.get('purpose') === 'card_check';
const activation = !offer && query.get('purpose') === 'free_activation';
const setupCheckout = cardCheck || activation;
const onboardingPlan = !offer && query.get('purpose') === 'onboarding_plan';
const returnToSetup = setupCheckout || onboardingPlan;
const setup = APP + '/onboarding?card=return';
const billing = APP + '/settings/billing';
const usage = APP + '/settings/usage';
const back = fromDesktop ? DESKTOP : returnToSetup ? setup : creditPack ? usage : billing;

const $ = selector => document.querySelector(selector);
const title = $('[data-title]'), note = $('[data-note]'), status = $('[data-status]'), summary = $('[data-summary]');
const frame = $('[data-frame]'), done = $('[data-done]'), backLink = $('[data-back]');

const words = {
  brand: ['دير', 'Deer'],
  paddle: ['تُعالَج مدفوعاتك بأمان.', 'Payments are processed securely.'],
  pricing: ['الأسعار', 'Pricing'],
  terms: ['الشروط والأحكام', 'Terms and conditions'],
  refund: ['سياسة الاسترداد', 'Refund policy'],
  privacy: ['سياسة الخصوصية', 'Privacy policy'],
};
for (const node of document.querySelectorAll('[data-t]')) node.textContent = t(...words[node.dataset.t]);
if (locale === 'en') for (const link of document.querySelectorAll('.checkout__foot a, [data-home]')) link.href = '/en' + new URL(link.href).pathname;
const checkoutTitle = activation ? t('تفعيل الخطة المجانية', 'Activate Free') : cardCheck ? t('أضف بطاقة للتحقق', 'Add a card to verify')
  : cardUpdate ? t('تغيير طريقة الدفع', 'Change payment method') : t('الدفع', 'Checkout');
document.title = checkoutTitle + t(' · دير', ' · Deer');
title.textContent = checkoutTitle;
backLink.href = back;
backLink.hidden = Boolean(offer);
backLink.textContent = fromDesktop ? t('العودة إلى تطبيق دير', 'Back to the Deer app') : returnToSetup ? t('العودة إلى الإعداد', 'Back to setup') : creditPack ? t('عرض استخدام الذكاء الاصطناعي', 'View AI usage') : t('العودة إلى الفوترة', 'Back to billing');

const fail = () => {
  status.hidden = false;
  status.textContent = offer
    ? t('تعذّر فتح صفحة الدفع. حدّث الصفحة، وإن تكررت المشكلة فتواصل مع من أرسل إليك الرابط.', 'Could not open checkout. Refresh the page, and if it still fails, contact the person who sent you this link.')
    : setupCheckout
    ? t('تعذّر فتح صفحة التحقق. ارجع إلى إعداد مساحة العمل في دير وحاول مرة أخرى.', 'Could not open the card check. Return to workspace setup in Deer and try again.')
    : t('تعذّر فتح صفحة الدفع. افتح رابط الدفع مجدداً من إعدادات الفوترة في دير.', 'Could not open checkout. Open the payment link again from Billing settings in Deer.');
  status.dataset.tone = 'warning';
  frame.hidden = true;
  if (setupCheckout) note.hidden = true;
};

const money = (amount, currency) => new Intl.NumberFormat(locale === 'ar' ? 'ar' : 'en', { style: 'currency', currency }).format(amount);
const row = (label, value) => {
  const wrap = document.createElement('div');
  const dt = document.createElement('dt'), dd = document.createElement('dd'), bdi = document.createElement('bdi');
  dt.textContent = label; bdi.textContent = value; dd.append(bdi); wrap.append(dt, dd);
  return wrap;
};

function showSummary(data) {
  if (cardUpdate || cardCheck || !data?.totals) return;
  const { totals, currency_code: currency, items = [], recurring_totals: recurring } = data;
  const seats = items.reduce((total, item) => total + item.quantity, 0);
  const cycle = items[0]?.billing_cycle;
  const oneTime = creditPack || activation || Boolean(offer);
  const rows = [
    ...(items[0] ? [row(oneTime ? t('الشراء', 'Purchase') : t('الخطة', 'Plan'), oneTime ? (items[0].price_name || items[0].product.name) : items[0].product.name)] : []),
    ...(!oneTime ? [row(t('المقاعد', 'Seats'), new Intl.NumberFormat(locale).format(seats))] : []),
    row(t('المجموع الفرعي', 'Subtotal'), money(totals.subtotal, currency)),
    ...(totals.discount > 0 ? [row(t('الخصم', 'Discount'), money(totals.discount, currency))] : []),
    row(t('الضريبة', 'Tax'), money(totals.tax, currency)),
    ...(totals.credit > 0 ? [row(t('الرصيد المستخدم', 'Applied credit'), money(totals.credit, currency))] : []),
    row(t('المبلغ المستحق الآن', 'Due now'), money(totals.balance, currency)),
    ...(recurring && cycle ? [row(cycle.interval === 'year' ? t('عند التجديد السنوي', 'Annual renewal') : t('عند التجديد الشهري', 'Monthly renewal'), money(recurring.total, currency))] : []),
  ];
  summary.replaceChildren(...rows);
  summary.hidden = false;
}

function finish(data) {
  frame.hidden = true;
  summary.hidden = true;
  backLink.hidden = true;
  status.hidden = true;
  if (offer) {
    title.textContent = t('اكتمل الدفع', 'Payment complete');
    const text = document.createElement('p');
    text.textContent = t('وصلتنا دفعتك، وسنرسل الإيصال إلى بريدك. سيفعّل فريق دير الخطة في مساحة عملك.', 'We received your payment, and your receipt is on its way to your email. The Deer team will turn on the plan in your workspace.');
    done.replaceChildren(text);
    done.hidden = false;
    showSummary(data);
    return;
  }
  title.textContent = activation ? t('اكتمل الدفع', 'Payment complete') : cardCheck ? t('أضفت بطاقتك', 'Card submitted')
    : cardUpdate ? t('حُدّثت طريقة الدفع', 'Payment method updated') : creditPack ? t('تم الدفع', 'Payment complete') : t('شكراً لاشتراكك', 'Thank you for subscribing');
  const destination = returnToSetup || creditPack || cardUpdate || fromDesktop ? back : billing + '?checkout=complete';
  const text = document.createElement('p');
  text.textContent = activation ? t('وصلتنا دفعتك. ارجع إلى دير لمتابعة الإعداد بعد تأكيد الدفعة.', 'We received your payment. Return to Deer to continue setup after payment confirmation.') : cardCheck
    ? t('لم نخصم أي مبلغ. ارجع إلى دير لمتابعة إعداد مساحة العمل بعد تأكيد البطاقة.', 'Nothing was charged. Return to Deer to continue setup after card confirmation.')
    : cardUpdate
    ? t('حفظنا بطاقتك الجديدة، وتُستخدم في الدفعات القادمة.', 'Your new card is saved and will be used for future payments.')
    : creditPack ? t('يظهر رصيد الذكاء الاصطناعي في مساحة العمل بعد تأكيد الدفعة.', 'AI credits appear in your workspace once the payment is confirmed.')
    : t('وصلتنا دفعتك. سنرسل الإيصال إلى بريدك، وتُفعَّل الخطة في مساحة العمل خلال لحظات.', 'We received your payment. Your receipt is on its way to your email, and the plan turns on in your workspace in a few moments.');
  const button = document.createElement('a');
  button.className = 'checkout__button';
  button.href = destination;
  button.textContent = fromDesktop ? t('العودة إلى تطبيق دير', 'Return to the Deer app') : returnToSetup ? t('العودة إلى الإعداد', 'Back to setup') : creditPack ? t('عرض استخدام الذكاء الاصطناعي', 'View AI usage') : cardUpdate ? t('العودة إلى الفوترة', 'Back to billing') : t('فتح مساحة العمل', 'Open your workspace');
  const hint = document.createElement('small');
  hint.textContent = fromDesktop
    ? t('يمكنك إغلاق هذه النافذة بعد العودة إلى التطبيق.', 'You can close this window once you are back in the app.')
    : t('سننقلك إلى دير تلقائياً بعد لحظات.', 'Taking you back to Deer in a few seconds.');
  done.replaceChildren(text, button, hint);
  done.hidden = false;
  showSummary(data);
  // Browsers block a custom scheme without a click, so the desktop return is never automatic.
  if (!fromDesktop) setTimeout(() => location.assign(destination), 8000);
}

function loadPaddle() {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = 'https://cdn.paddle.com/paddle/v2/paddle.js';
    script.async = true;
    script.onload = () => (window.Paddle ? resolve(window.Paddle) : reject(new Error('Paddle did not initialize')));
    script.onerror = () => reject(new Error('Paddle did not load'));
    document.head.append(script);
  });
}

function matchesSetup(data) {
  if (!data || data.transaction_id !== transactionId || data.items?.length !== 1 || data.items[0].quantity !== 1) return false;
  if (cardCheck) return data.totals?.subtotal === 0 && data.totals.total === 0 && data.recurring_totals?.total === 0;
  return data.currency_code === 'USD' && data.items[0].billing_cycle === null &&
    data.totals?.subtotal === 0.99 && data.totals.discount === 0 && data.totals.credit === 0 &&
    data.totals.total >= 0.99 && !data.recurring_totals;
}

async function start() {
  if (!valid) return fail();
  if (cardUpdate) {
    note.textContent = t('أدخل البطاقة الجديدة. لن نخصم أي مبلغ الآن، وتُستخدم البطاقة في الدفعات القادمة.', 'Enter your new card. Nothing is charged now; future payments use this card.');
    note.hidden = false;
  }
  if (offer) {
    note.textContent = t(...offer.note);
    note.hidden = false;
  }
  let completed = false;
  if (setupCheckout) frame.style.visibility = 'hidden';
  const timeout = setTimeout(() => { if (!frame.dataset.loaded) fail(); }, 20000);
  try {
    const response = await fetch(APP + '/api/paddle/checkout', { credentials: 'omit', cache: 'no-store' });
    if (!response.ok) throw new Error('Checkout settings unavailable');
    const config = await response.json();
    if (!['sandbox', 'production'].includes(config.environment) || typeof config.token !== 'string') throw new Error('Invalid settings');
    const Paddle = await loadPaddle();
    if (config.environment === 'sandbox') Paddle.Environment.set('sandbox');
    frame.hidden = false;
    // Initialize opens the transaction named by ?_ptxn= in this page's address.
    Paddle.Initialize({
      token: config.token,
      checkout: { settings: {
        displayMode: 'inline', frameTarget: 'paddle_checkout_frame', frameInitialHeight: '450', framePadding: false,
        frameStyle: 'width: 100%; min-width: 286px; border: none; background-color: transparent;',
        locale, theme: root.dataset.theme === 'dark' ? 'dark' : 'light', showAddDiscounts: false,
      } },
      eventCallback(event) {
        if (completed) return;
        if (['checkout.loaded', 'checkout.updated', 'checkout.items.updated', 'checkout.discount.applied', 'checkout.discount.removed'].includes(event.name)) {
          if (setupCheckout) {
            // Require a checkout matching the requested transaction and the activation or legacy zero-price terms.
            if (!matchesSetup(event.data)) {
              completed = true;
              clearTimeout(timeout);
              Paddle.Checkout.close();
              fail();
              return;
            }
            note.textContent = activation ? t('رسوم تفعيل لمرة واحدة قدرها 0.99 دولار أمريكي، قبل الضريبة. لا توجد رسوم شهرية.', 'One-time $0.99 USD activation fee before tax. No monthly charge.') : t('أضف بطاقتك لإكمال إعداد مساحة العمل. لن نخصم أي مبلغ.', 'Add a card to continue setting up your workspace. Nothing will be charged.');
            note.hidden = false;
            frame.style.visibility = '';
          }
          frame.dataset.loaded = 'true';
          clearTimeout(timeout);
          status.hidden = true;
          showSummary(event.data);
        } else if (event.name === 'checkout.completed') {
          completed = true;
          if (setupCheckout && (!frame.dataset.loaded || !matchesSetup(event.data))) {
            fail();
            return;
          }
          note.hidden = true;
          finish(event.data);
        } else if (event.name === 'checkout.error' && !frame.dataset.loaded) fail();
      },
    });
    if (offer) Paddle.Checkout.open({ items: [{ priceId: offer.price, quantity: 1 }] });
  } catch {
    clearTimeout(timeout);
    fail();
  }
}

start();
