// The system status page. The build renders every group and service with empty history; the browser
// script (status_client.js) reads the App's live feed and fills in the state, uptime and bars.
// Nothing here claims a state before the feed answers.
import { STATUS_COMPONENTS, STATUS_GROUPS, STATUS_OVERALL, STATUS_RANGES, statusFeedUrl } from './status_content.js';
import { sitePages } from './site_content.js';

export function statusPage(locale, origin) {
  const t = (ar, en) => (locale === 'ar' ? ar : en);
  const L = pair => pair[locale];
  const entry = sitePages.status;
  const feed = statusFeedUrl(origin);
  // Group sizes are two to six services: خدمتان for two, خدمات for three to ten.
  const services = count => (locale === 'ar' ? (count === 2 ? 'خدمتان' : `${count} خدمات`) : `${count} services`);
  return `<div class="status-page" data-status-feed="${feed}">
    <div class="status-tip" role="tooltip" id="status-tip" hidden></div>
    <header class="status-hero">
      <canvas class="status-hero__art" data-deer-art="tile_wave" data-manual data-transparent aria-hidden="true"></canvas>
      <span class="eyebrow">${L(entry.label)}</span>
      <h1>${L(entry.title)}</h1>
      <p>${L(entry.lead)}</p>
      <div class="status-banner" data-status-banner data-state="loading" role="status" aria-live="polite">
        <span class="status-dot" aria-hidden="true"></span>
        <strong data-status-overall>${L(STATUS_OVERALL.loading)}</strong>
        <small data-status-updated>${t('يجري التحقق…', 'Checking…')}</small>
      </div>
    </header>

    <div class="status-toolbar">
      <div class="status-ranges" role="group" aria-label="${t('الفترة', 'Period')}">
        ${STATUS_RANGES.map((range, index) => `<button type="button" data-range="${range.id}" aria-pressed="${index === 0}">${L(range.label)}</button>`).join('')}
      </div>
      <p class="status-legend">
        <span><i class="status-dot" data-state="operational"></i>${t('يعمل', 'Operational')}</span>
        <span><i class="status-dot" data-state="degraded"></i>${t('أداء متأثر', 'Degraded')}</span>
        <span><i class="status-dot" data-state="outage"></i>${t('متوقف', 'Outage')}</span>
        <span><i class="status-dot" data-state="none"></i>${t('لا توجد بيانات', 'No data')}</span>
      </p>
    </div>

    ${STATUS_GROUPS.map(group => `<details class="status-group" data-group="${group.id}">
      <summary>
        <span class="status-group__chev" aria-hidden="true"></span>
        <h2 data-plain>${L(group.label)}</h2>
        <small class="status-group__count">${services(group.components.length)}</small>
        <span class="status-group__state" data-group-state><i class="status-dot" aria-hidden="true"></i><span data-group-label></span></span>
      </summary>
      <ul role="list">${group.components.map(id => `<li class="status-row" data-component="${id}" data-state="loading">
        <div class="status-row__name"><b>${L(STATUS_COMPONENTS[id].label)}</b><small>${L(STATUS_COMPONENTS[id].note)}</small></div>
        <span class="status-row__state"><i class="status-dot" aria-hidden="true"></i><span data-state-label></span></span>
        <span class="status-row__uptime" dir="ltr" data-uptime>-</span>
        <div class="status-bars" data-bars role="img"></div>
      </li>`).join('')}</ul>
      <div class="status-axis" aria-hidden="true"><span data-axis-start></span><span>${t('الآن', 'Now')}</span></div>
    </details>`).join('')}

    <section class="status-notes">
      <h2 data-plain>${t('كيف نتحقق', 'How we check')}</h2>
      <ul role="list">
        <li>${t('يتحقق دير من كل خدمة بنفسه: كل دقيقة لخدماته، وكل 5 دقائق لمزوّدي الخدمات الخارجية، وكل 15 دقيقة لتحديثات سطح المكتب.', 'Deer checks every service itself: each minute for its own services, every 5 minutes for outside providers and every 15 minutes for desktop updates.')}</li>
        <li>${t('لا تُرسل فحوص المزوّدين أي مفاتيح أو بيانات من مساحات العمل، وتتأكد فقط من أن المزوّد يستجيب.', 'Provider checks send no keys and no workspace data. They only confirm the provider answers.')}</li>
        <li>${t('نحتفظ بالنتائج 91 يوماً.', 'Results are kept for 91 days.')} <span data-status-since></span></li>
        <li>${t('إذا تعذّر الوصول إلى دير كلياً، فلن تستطيع هذه الصفحة جلب الحالة، وذلك وحده علامة على انقطاع.', 'If Deer can’t be reached at all, this page can’t load the status, which is itself a sign of an outage.')}</li>
      </ul>
      <noscript><p>${t('تحتاج هذه الصفحة إلى JavaScript لعرض الحالة. ', 'This page needs JavaScript to show the status. ')}<a href="${feed}">${t('اقرأ البيانات بصيغة JSON', 'Read the data as JSON')}</a></p></noscript>
    </section>
  </div>`;
}
