import { comparisonPages } from './comparison_content.js';
import { formatUsdPrice } from './pricing_currency.js';
import { docsUrl } from './locale_paths.js';
import { seam } from './frame.js';

const arrow = '<svg class="i i--sm flip" aria-hidden="true"><use href="#i-arrow"/></svg>';

export function comparisonPage(page, locale, plans) {
  const entry = comparisonPages[page];
  const { name, label, lead, plan, cents, source, differences, image, fit, note, heading, visualAlt, reviewed, workflow, faq, sourceLabel, costContext } = entry;
  const t = (ar, en) => locale === 'ar' ? ar : en;
  const deer = t('دير', 'Deer');
  const priceRows = plans.filter(p => p.annual).map(p => ({
    name: deer + ' ' + p.title[locale], rate: p.annual,
    detail: p.id === 'plus' ? t(`${p.aiCredits} رصيد الذكاء الاصطناعي للمقعد شهرياً`, `${p.aiCredits} AI credits per seat each month`) :
      t(`قاعدة المعرفة و${p.aiCredits} رصيد الذكاء الاصطناعي للمقعد شهرياً`, `Knowledge base and ${p.aiCredits} AI credits per seat each month`),
  }));
  const hasVendorPrice = Number.isFinite(cents);
  const vendor = `<bdi>${name}${plan ? ` ${plan}` : ''}</bdi>`;
  if (hasVendorPrice) priceRows.splice(1, 0, { name: vendor, rate: cents, vendor: true, detail: `<a href="${source}">${t('راجع تفاصيل الخطة', 'View plan details')} ${arrow}</a>` });
  const seats = 10;
  const difference = hasVendorPrice ? cents - plans.find(p => p.id === 'plus').annual : 0;
  const cheaper = difference > 0 ? t('دير بلس', 'Deer Plus') : vendor;
  const higher = difference > 0 ? vendor : t('دير بلس', 'Deer Plus');
  const delta = Math.abs(difference) * 12;
  const amount = `<bdi data-delta="${delta}">${formatUsdPrice(delta * seats)}</bdi>`;
  const ceiling = Math.max(...priceRows.map(row => row.rate));
  const reviewedDate = new Intl.DateTimeFormat(locale === 'ar' ? 'ar' : 'en-US', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(`${reviewed ?? '2026-12-17'}T00:00:00Z`));
  const sourceText = sourceLabel?.[locale] ?? t(`خطط ${name}`, `${name} pricing`);
  const tryDeer = `<a class="btn btn--solid btn--lg" data-try-deer href="https://app.deerapp.co/signup">${t('جرّب دير', 'Try Deer')}${arrow}</a>`;
  return `<article class="guide compare">
    <header class="g-band g-split compare-hero">
      <div><h1 data-plain>${(heading ?? label)[locale]}</h1><p>${lead[locale]}</p>
        <div class="btn-row">${tryDeer}<a class="btn btn--ghost" href="#cost">${hasVendorPrice ? t('احسب التكلفة', 'Compare costs') : t('احسب تكلفة دير', 'Estimate Deer costs')}</a></div>
      </div>
      <figure class="g-stage"><canvas data-deer-art="dither_waves" data-manual data-transparent aria-hidden="true"></canvas>
        <img src="/assets/${image.path}_${locale}_light.webp" alt="${visualAlt?.[locale] ?? ''}" fetchpriority="high">
      </figure>
    </header>
    ${seam('hatch')}
    <section class="g-band compare-work">
      <h2>${t('كيف يختلف العمل اليومي؟', 'How does the work get done?')}</h2>
      <div class="compare-head"><span></span><strong>${deer}</strong><strong>${name}</strong></div>
      ${differences.map(({ topic, deer: ours, other, guide, source: rowSource }) => `<div class="compare-row">
        <h3>${topic[locale]}</h3>
        <div><b>${deer}</b><p>${ours[locale]}</p><a href="${docsUrl('/docs/' + guide + '/',locale)}">${t('خطوات التنفيذ', 'See the steps')}${arrow}</a></div>
        <div><b>${name}</b><p>${other[locale]}</p>${rowSource ? `<a href="${rowSource}">${t('المصدر', 'Source')}${arrow}</a>` : ''}</div>
      </div>`).join('')}
      <p class="g-note">${t('تشمل بلس وبرو ميزات الذكاء الاصطناعي، وتختص برو بقاعدة المعرفة.', 'Deer AI requires Plus or Pro. Knowledge base requires Pro.')} <a href="${source}">${sourceText}${arrow}</a></p>
    </section>
    ${seam('dots')}
    <section class="g-band g-split compare-cost" id="cost" data-cost>
      <div><h2>${hasVendorPrice ? t('كم يدفع فريقك سنوياً؟', 'What would your team pay per year?') : t('كم يدفع فريقك لدير؟', 'What would your team pay for Deer?')}</h2>
        <label for="seat-range">${t('عدد المقاعد', 'Paid seats')} <output for="seat-range">${seats}</output></label>
        <input id="seat-range" type="range" min="1" max="100" value="${seats}" aria-label="${t('عدد المقاعد', 'Paid seats')}">
        ${hasVendorPrice ? `<p class="compare-delta" aria-live="polite">${t(`تقلّ تكلفة ${cheaper} عن ${higher} بمقدار ${amount} سنوياً.`, `${cheaper} costs ${amount} less per year than ${higher}.`)}</p>` : `<p>${costContext[locale]}</p>`}
        <p class="g-note">${t('سعر المقعد الشهري بالدولار × 12 × عدد المقاعد، قبل الضريبة. هذا تقدير يفترض الدفع السنوي. قد تختلف الفاتورة بحسب شرائح المقاعد والعروض.', 'Monthly USD rate × 12 × seats, before tax. Estimates assume annual billing. Seat bundles and promotions can change the invoice.')}</p>
      </div>
      <div class="compare-bars" aria-live="polite">
        ${priceRows.map(row => `<div data-rate="${row.rate}"${row.vendor ? ' data-vendor' : ''}>
          <h3>${row.name}<bdi data-annual>${formatUsdPrice(row.rate * 12 * seats)}</bdi></h3>
          <div class="compare-meter"><i style="width:${100 * row.rate / ceiling}%"></i></div>
          <small><bdi>${formatUsdPrice(row.rate)}</bdi> ${t('للمقعد شهرياً', 'per seat/month')} · ${row.detail}</small>
        </div>`).join('')}
      </div>
      <div class="compare-sources g-note">
        ${note ? `<p>${note[locale]}</p>` : ''}
        ${t(`راجعنا المعلومات في ${reviewedDate}.`, `Information checked ${reviewedDate}.`)}
        <a href="/pricing/">${t('أسعار دير', 'Deer pricing')}</a> · <a href="${source}">${sourceText}</a>
      </div>
    </section>
    ${workflow ? `<section class="g-band compare-workflow"><h2>${workflow.title[locale]}</h2>
      <ol>${workflow.steps.map(([title, body]) => `<li><h3>${title[locale]}</h3><p>${body[locale]}</p></li>`).join('')}</ol>
      <a href="${docsUrl('/docs/get_started/quickstart/', locale)}">${t('دليل البدء', 'Quickstart guide')}${arrow}</a></section>` : ''}
    <section class="g-band g-split compare-choice">
      <div><h2>${t('متى تختار دير؟', 'When to choose Deer')}</h2><p>${entry.strength[locale]}</p><p class="g-note">${t('جرّب العمل مع زميلين مجاناً بالعربية أو الإنجليزية. يتطلّب الذكاء الاصطناعي اشتراكاً مدفوعاً.', 'Try the workspace free with two teammates in Arabic or English. AI requires a paid plan.')}</p>${tryDeer}</div>
      <div><h2>${t('متى تختار', 'When to choose')} <bdi>${name}</bdi>${t('؟','')}</h2><p>${fit[locale]}</p><a href="${source}">${sourceLabel?.[locale] ?? t('استعرض الخطط', 'Explore plans')}${arrow}</a></div>
    </section>
    ${faq?.length ? `<section class="g-band compare-faq"><h2>${t('أسئلة شائعة', 'Frequently asked questions')}</h2>
      ${faq.map(([q, a], i) => `<details${i ? '' : ' open'}><summary>${q[locale]}</summary><p>${a[locale]}</p></details>`).join('')}</section>` : ''}
    <nav class="g-band compare-more" aria-label="${t('مقارنات أخرى', 'Other comparisons')}">
      ${Object.values(comparisonPages).filter(other => other !== entry).map(other => `<a href="${other.path}">${other.label[locale]}${arrow}</a>`).join('')}
    </nav>
  </article>`;
}
