import { comparisonPages } from './comparison_content.js';
import { formatUsdPrice } from './pricing_currency.js';
import { docsUrl } from './locale_paths.js';
import { seam } from './frame.js';

const arrow = '<svg class="i i--sm flip" aria-hidden="true"><use href="#i-arrow"/></svg>';

export function comparisonPage(page, locale, plans) {
  const entry = comparisonPages[page];
  const { name, label, lead, plan, cents, source, differences, image, fit, note } = entry;
  const t = (ar, en) => locale === 'ar' ? ar : en;
  const deer = t('دير', 'Deer');
  const priceRows = plans.filter(p => p.annual).map(p => ({
    name: deer + ' ' + p.title[locale], rate: p.annual,
    detail: p.id === 'plus' ? t('50 رصيد AI للمقعد شهريًا', '50 AI credits per seat each month') :
      t('قاعدة المعرفة و200 رصيد AI للمقعد شهريًا', 'Knowledge base and 200 AI credits per seat each month'),
  }));
  const vendor = `<bdi>${name} ${plan}</bdi>`;
  priceRows.splice(1, 0, { name: vendor, rate: cents, detail: `<a href="${source}">${t('راجع تفاصيل الخطة', 'View plan details')} ${arrow}</a>` });
  const seats = 10;
  const difference = cents - plans.find(p => p.id === 'plus').annual;
  const cheaper = difference > 0 ? t('دير بلس', 'Deer Plus') : vendor;
  const higher = difference > 0 ? vendor : t('دير بلس', 'Deer Plus');
  const delta = Math.abs(difference) * 12;
  const amount = `<bdi data-delta="${delta}">${formatUsdPrice(delta * seats)}</bdi>`;
  const ceiling = Math.max(...priceRows.map(row => row.rate));
  const tryDeer = `<a class="btn btn--solid btn--lg" data-try-deer href="https://app.deerapp.co/signup">${t('جرّب دير', 'Try Deer')}${arrow}</a>`;
  return `<article class="guide compare">
    <header class="g-band g-split compare-hero">
      <div><h1 data-plain>${label[locale]}</h1><p>${lead[locale]}</p>
        <div class="btn-row">${tryDeer}<a class="btn btn--ghost" href="#cost">${t('احسب التكلفة', 'Compare costs')}</a></div>
      </div>
      <figure class="g-stage"><canvas data-deer-art="dither_waves" data-manual data-transparent aria-hidden="true"></canvas>
        <img src="/assets/${image.path}_${locale}_light.webp" alt="" fetchpriority="high">
      </figure>
    </header>
    ${seam('hatch')}
    <section class="g-band compare-work">
      <h2>${t('كيف يختلف العمل اليومي؟', 'How does the work get done?')}</h2>
      <div class="compare-head"><span></span><strong>${deer}</strong><strong>${name}</strong></div>
      ${differences.map(({ topic, deer: ours, other, guide }) => `<div class="compare-row">
        <h3>${topic[locale]}</h3>
        <div><b>${deer}</b><p>${ours[locale]}</p><a href="${docsUrl('/docs/' + guide + '/',locale)}">${t('خطوات التنفيذ', 'See the steps')}${arrow}</a></div>
        <div><b>${name}</b><p>${other[locale]}</p></div>
      </div>`).join('')}
      <p class="g-note">${t('تشمل بلس وبرو ميزات AI، وتختص برو بقاعدة المعرفة. للاطّلاع على مزايا الخطط الأخرى، راجع', 'Deer AI requires Plus or Pro. Knowledge base requires Pro. For feature availability by tier, see')} <a href="${source}">${t('خطط', 'plans from')} <bdi>${name}</bdi></a>.</p>
    </section>
    ${seam('dots')}
    <section class="g-band g-split compare-cost" id="cost" data-cost>
      <div><h2>${t('كم يدفع فريقك سنويًا؟', 'What would your team pay per year?')}</h2>
        <label for="seat-range">${t('عدد المقاعد', 'Paid seats')} <output for="seat-range">${seats}</output></label>
        <input id="seat-range" type="range" min="1" max="100" value="${seats}" aria-label="${t('عدد المقاعد', 'Paid seats')}">
        <p class="compare-delta" aria-live="polite">${t(`تقلّ تكلفة ${cheaper} عن ${higher} بمقدار ${amount} سنويًا.`, `${cheaper} costs ${amount} less per year than ${higher}.`)}</p>
        <p class="g-note">${t('سعر المقعد الشهري بالدولار × 12 × عدد المقاعد، قبل الضريبة. هذا تقدير يفترض الدفع السنوي. قد تختلف الفاتورة بحسب شرائح المقاعد والعروض.', 'Monthly USD rate × 12 × seats, before tax. Estimates assume annual billing. Seat bundles and promotions can change the invoice.')}</p>
      </div>
      <div class="compare-bars" aria-live="polite">
        ${priceRows.map(row => `<div data-rate="${row.rate}">
          <h3>${row.name}<bdi data-annual>${formatUsdPrice(row.rate * 12 * seats)}</bdi></h3>
          <div class="compare-meter"><i style="width:${100 * row.rate / ceiling}%"></i></div>
          <small><bdi>${formatUsdPrice(row.rate)}</bdi> ${t('للمقعد شهريًا', 'per seat/month')} · ${row.detail}</small>
        </div>`).join('')}
      </div>
      <div class="compare-sources g-note">
        ${note ? `<p>${note[locale]}</p>` : ''}
        ${t('راجعنا الأسعار في 17 ديسمبر 2026.', 'Prices checked December 17, 2026.')}
        <a href="/pricing/">${t('أسعار دير', 'Deer pricing')}</a> · <a href="${source}">${t('أسعار', '')} <bdi>${name}</bdi> ${t('', 'pricing')}</a>
      </div>
    </section>
    <section class="g-band g-split compare-choice">
      <div><h2>${t('متى تختار دير؟', 'When to choose Deer')}</h2><p>${entry.strength[locale]}</p><p class="g-note">${t('جرّب العمل مع زميلين مجانًا بالعربية أو الإنجليزية. يتطلّب AI اشتراكًا مدفوعًا.', 'Try the workspace free with two teammates in Arabic or English. AI requires a paid plan.')}</p>${tryDeer}</div>
      <div><h2>${t('متى تختار', 'When to choose')} <bdi>${name}</bdi>${t('؟','')}</h2><p>${fit[locale]}</p><a href="${source}">${t('استعرض الخطط', 'Explore plans')}${arrow}</a></div>
    </section>
    <nav class="g-band compare-more" aria-label="${t('مقارنات أخرى', 'Other comparisons')}">
      ${Object.values(comparisonPages).filter(other => other !== entry).map(other => `<a href="${other.path}">${other.label[locale]}${arrow}</a>`).join('')}
    </nav>
  </article>`;
}
