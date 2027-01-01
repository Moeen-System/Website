// Own Deer: the one-time, self-hosted offer on one short black page. Its only illustration is the
// address the customer's team would open, which visitors can change to their own company name.
// The pricing page's Own your Deer card lists the same features from `ownFeatures`.
import { infoPages, sitePages } from './site_content.js';

const arrow = '<svg class="i i--sm flip" aria-hidden="true"><use href="#i-arrow"/></svg>';
const pair = (ar, en) => ({ ar, en });
const SAMPLE = 'yourcompany';

export const ownFeatures = [
  { icon: 'spark', title: pair('شعارك وهويتك البصرية', 'Your logo and branding') },
  { icon: 'layers', title: pair('استضافة ذاتية أو سحابية', 'Self-hosted or cloud-hosted') },
  { icon: 'terminal', title: pair('الدخول عبر <bdi dir="ltr">SSH</bdi>', 'SSH access') },
  { icon: 'plus', title: pair('نضيف لك أي ميزة تحتاجها', 'Add any feature you need') },
  { icon: 'clock', title: pair('تحديثات مدى الحياة', 'Lifetime updates') },
  { icon: 'users', title: pair('دعم لمدة سنة', 'One year of support') },
];

const modules = ['tasks', 'chat', 'teams', 'documents', 'data', 'meetings', 'mail', 'crm', 'people', 'engineering', 'ai_moeen', 'mcp'];

function quoteLink(locale, address, company = '') {
  const ar = locale === 'ar';
  const subject = ar ? 'عرض سعر لامتلاك نسخة من دير' : 'Own Deer quote request';
  const body = ar
    ? `الشركة: ${company}\nعدد أعضاء الفريق:\nأين تريد تشغيل دير (خادمك أو السحابة):\nالميزات التي تحتاجها:\n`
    : `Company: ${company}\nTeam size:\nWhere you want to run Deer (your server or the cloud):\nFeatures you need:\n`;
  return `mailto:${address}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function ownPage(locale, contactEmail = 'team@deerapp.co') {
  const t = (ar, en) => (locale === 'ar' ? ar : en);
  const entry = infoPages.own;
  return `<article class="own">
    <header class="own-hero">
      <h1>${entry.title[locale]}</h1>
      <label class="own-address" dir="ltr" style="--n:${SAMPLE.length}">
        <span aria-hidden="true">deer.</span><span class="own-address__name" data-value="${SAMPLE}"><input data-own-name type="text" maxlength="24" placeholder="${SAMPLE}" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="${t('اكتب اسم شركتك', 'Type your company name')}"></span><span aria-hidden="true">.com</span>
      </label>
      <p>${entry.lead[locale]}</p>
      <a class="btn btn--solid btn--lg" data-own-quote data-email="${contactEmail}" href="${quoteLink(locale, contactEmail).replaceAll('&', '&amp;')}">${t('اطلب عرض سعر', 'Request a quote')}${arrow}</a>
    </header>
    <section class="own-lists">
      <div><h2 data-plain>${t('دفعة واحدة تشمل', 'One payment covers')}</h2><ul role="list">${ownFeatures.map(item => `<li>${item.title[locale]}</li>`).join('')}</ul></div>
      <div><h2 data-plain>${t('وكل أقسام دير', 'And all of Deer')}</h2><ul role="list">${modules.map(id => `<li><a href="${sitePages[id].path}">${sitePages[id].label[locale]}</a></li>`).join('')}</ul></div>
    </section>
    <p class="own-note">${t('تدفع تكلفة الاستضافة والخدمات الخارجية التي تربطها، مثل الذكاء الاصطناعي والمكالمات، لمزوّديها. وتطبيقات الجوال وسطح المكتب المنشورة تتصل بسحابة دير.', 'Hosting and the outside services you connect, such as AI and calls, are billed by their providers. The published phone and desktop apps connect to Deer’s cloud.')}</p>
  </article>`;
}

/** Visitors type their company into the address. The quote email then carries the name. */
export function initOwnPage() {
  document.addEventListener('input', event => {
    const input = event.target.closest('[data-own-name]');
    if (!input) return;
    const clean = input.value.toLowerCase().replace(/\s+/g, '-').replace(/[^\p{L}\p{M}\p{N}-]/gu, '');
    if (clean !== input.value) input.value = clean;
    const shown = clean || SAMPLE;
    input.parentElement.dataset.value = shown;
    input.closest('.own-address').style.setProperty('--n', Math.max(shown.length, 4));
    const quote = document.querySelector('[data-own-quote]');
    quote.href = quoteLink(document.documentElement.lang === 'en' ? 'en' : 'ar', quote.dataset.email, clean);
  });
}
