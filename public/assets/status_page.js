// The statically rendered list is useful while the live feed loads. Every monitored row has a
// history chart: rows with a direct check show their own, the others show the shared checks they rely on.
import { STATUS_COMPONENTS, STATUS_GROUPS, STATUS_OVERALL, STATUS_RANGES, STATUS_STATES, statusFeedUrl } from './status_content.js';
import { sitePages } from './site_content.js';

export function statusPage(locale, origin) {
  const t = (ar, en) => (locale === 'ar' ? ar : en);
  const L = pair => pair[locale];
  const entry = sitePages.status;
  const feed = statusFeedUrl(origin);

  function row(id) {
    const item = STATUS_COMPONENTS[id];
    const shared = item.checks !== undefined;
    const checks = item.checks?.map(check => L(STATUS_COMPONENTS[check].label));
    const checkList = checks?.length ? new Intl.ListFormat(locale, { style: 'long', type: 'conjunction' }).format(checks) : '';
    const coverage = shared ? (checkList ? t('يعتمد على فحوص مشتركة', 'Uses shared checks') : L(STATUS_STATES.unmonitored)) : '';
    const monitored = !shared || Boolean(checkList);
    return `<li class="status-row${shared ? ' status-row--shared' : ''}" data-component="${id}" data-state="${shared && !checkList ? 'unmonitored' : 'loading'}">
      <div class="status-row__name"><b>${L(item.label)}</b><small>${L(item.note)}</small></div>
      <div class="status-row__result">
        <span class="status-row__state"><i class="status-dot" aria-hidden="true"></i><span data-state-label>${coverage}</span></span>
        ${monitored ? '<span class="status-row__uptime" data-uptime hidden></span>' : ''}
      </div>
      ${monitored ? '<div class="status-bars" data-bars role="img" hidden></div>' : ''}
      ${checkList ? `<small class="status-row__checks">${t('يعتمد على: ', 'Relies on: ')}${checkList}</small>` : ''}
    </li>`;
  }

  return `<div class="status-page" data-status-feed="${feed}">
    <div class="status-tip" role="tooltip" id="status-tip" hidden></div>
    <header class="status-hero">
      <canvas class="status-hero__art" data-deer-art="tile_wave" data-manual data-transparent aria-hidden="true"></canvas>
      <h1>${L(entry.title)}</h1>
      <p>${L(entry.lead)}</p>
      <div class="status-banner" data-status-banner data-state="loading" role="status">
        <span class="status-dot" aria-hidden="true"></span>
        <strong data-status-overall>${L(STATUS_OVERALL.loading)}</strong>
        <small data-status-updated>${t('يجري التحقق…', 'Checking…')}</small>
      </div>
    </header>

    <div class="status-history">
      <div class="status-toolbar">
        <div class="status-ranges" role="group" aria-label="${t('فترة سجل التشغيل', 'Uptime history range')}">
          ${STATUS_RANGES.map((range, index) => `<button type="button" data-range="${range.id}" aria-pressed="${index === 0}">${L(range.label)}</button>`).join('')}
        </div>
        <p class="status-legend">
          ${['operational', 'degraded', 'outage', 'none'].map(state => `<span><i class="status-dot" data-state="${state}" aria-hidden="true"></i>${L(STATUS_STATES[state])}</span>`).join('')}
        </p>
      </div>
      <div class="status-history__meta">
        <p data-history-note role="status">${t('يجري جلب سجل التشغيل…', 'Loading uptime history…')}</p>
        <button type="button" data-status-retry hidden>${t('إعادة المحاولة', 'Retry')}</button>
      </div>
      <p class="status-coverage">${t('نفحص الخدمات الأساسية مباشرةً. وتعرض التطبيقات ووحدات العمل سجل الخدمات المشتركة التي تعتمد عليها: يأخذ كل شريط أسوأ نتيجة بينها، وتظهر أدنى نسبة تشغيل.', 'Core services are checked directly. Apps and modules show the record of the shared services they rely on: each bar takes the worst result among them, with the lowest uptime.')}</p>
    </div>

    ${STATUS_GROUPS.map(group => `<details class="status-group" data-group="${group.id}"${group.id === 'apps' ? ' open' : ''}>
      <summary>
        <span class="status-group__chev" aria-hidden="true"></span>
        <h2 data-plain>${L(group.label)}</h2>
        <span class="status-group__state" data-group-state><i class="status-dot" aria-hidden="true"></i><span data-group-label></span></span>
      </summary>
      <ul role="list">${group.components.map(row).join('')}</ul>
    </details>`).join('')}

    <section class="status-notes">
      <h2 data-plain>${t('كيف نتحقق', 'How we check')}</h2>
      <ul role="list">
        <li>${t('نفحص خدمات دير عادةً كل دقيقة، والمزوّدين الخارجيين كل 5 دقائق، وتحديثات Mac كل 15 دقيقة.', 'We usually check Deer services every minute, outside providers every 5 minutes and Mac updates every 15 minutes.')}</li>
        <li>${t('تفحص دير استجابة المزوّد دون إرسال مفاتيح أو بيانات من مساحات العمل.', 'Provider checks confirm reachability without sending keys or workspace data.')}</li>
        <li>${t('نحتفظ بالنتائج 91 يوماً. تُحسب نسبة التشغيل من الفحوص المسجّلة فقط.', 'Results are kept for 91 days. Uptime uses recorded checks only.')} <span data-status-since></span></li>
        <li>${t('تغطي الفحوص المشتركة خدمات دير السحابية. ويتطلب قياس الأداء ووصول الإشعارات فحصاً على الجهاز.', 'Shared checks cover Deer’s cloud services. Device performance and notification delivery require separate checks.')}</li>
      </ul>
      <noscript><p>${t('تحتاج هذه الصفحة إلى JavaScript لعرض الحالة. ', 'This page needs JavaScript to show the status. ')}<a href="${feed}">${t('اقرأ البيانات بصيغة JSON', 'Read the data as JSON')}</a></p></noscript>
    </section>
  </div>`;
}
