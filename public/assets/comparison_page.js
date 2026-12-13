import { comparisonPages } from './comparison_content.js';
import { capture } from './workspace_pages.js';
import { formatUsdPrice } from './pricing_currency.js';

export function comparisonPage(page, locale, plans) {
  const { name, label, lead, plan, cents, source, differences } = comparisonPages[page];
  const t = (ar, en) => locale === 'ar' ? ar : en;
  const deer = t('دير', 'Deer');
  const nameMarkup = `<bdi>${name}</bdi>`;
  const arrow = '<svg class="i i--sm flip" aria-hidden="true"><use href="#i-arrow"/></svg>';
  const [image, product, caption] = {
    slack: ['chat_channel', 'chat', t('المحادثات والمكالمات في دير', 'Chat and calls in Deer')],
    pumble: ['team_summary', 'projects', t('قناة المشروع وأعضاؤه ومهامه', 'A project’s channel, members and tasks')],
    linear: ['task_issues', 'tasks', t('مشكلات المستودعات في قائمة المهام', 'Repository issues in the task list')],
    notion: ['docs_page', 'docs', t('مستند من مجلد المشروع', 'A doc from a project folder')],
  }[page];
  const prices = [
    ...plans.map(({ id, title, annual, seats }) => ({
      name: id === 'free' ? t('دير المجانية', 'Deer Free') : `${deer} ${title[locale]}`, rate: annual, pro: id === 'pro',
      detail: seats && t(`حتى ${seats} مقاعد`, `Up to ${seats} seats`),
    })),
    { name: `<bdi>${name} Free</bdi>`, rate: 0 },
    { name: `<bdi>${name} ${plan}</bdi>`, rate: cents },
  ];

  return `<div class="fp comparison">
    <div class="comparison__intro">
      <header class="fp-hero comparison__hero">
        <h1 data-plain>${label[locale]}</h1>
        <p>${lead[locale]}</p>
        <a class="btn btn--solid" href="/pricing/#calculator">${t('احسب تكلفة فريقك', 'Estimate your team’s cost')}${arrow}</a>
      </header>
      <section class="comparison__prices" aria-labelledby="comparison-prices">
        <h2 id="comparison-prices" data-plain>${t('الأسعار', 'Pricing')}</h2>
        <p>${t('بالدولار الأمريكي لكل مقعد شهريًا عند الدفع سنويًا، قبل الضريبة.', 'USD per seat per month, billed yearly, before tax.')}</p>
        <table aria-labelledby="comparison-prices">
          <thead class="page-sr"><tr><th scope="col">${t('الخطة', 'Plan')}</th><th scope="col">${t('سعر المقعد', 'Seat price')}</th></tr></thead>
          <tbody>${prices.map(({ name: title, rate, detail, pro }) => `<tr${pro ? ' class="comparison__pro"' : ''}><th scope="row">${title}${detail ? ` <small>${detail}</small>` : ''}</th><td><bdi>${formatUsdPrice(rate)}</bdi></td></tr>`).join('')}</tbody>
        </table>
        <div class="comparison__links">
          <a href="/pricing/">${t('خطط دير', 'Deer plans')}</a>
          <a href="${source}">${t(`أسعار ${nameMarkup}`, `${nameMarkup} pricing`)}</a>
        </div>
      </section>
    </div>

    <section class="comparison__features" aria-labelledby="comparison-features">
      <h2 id="comparison-features" data-plain>${t('كيف يختلف العمل في دير؟', 'How work differs in Deer')}</h2>
      <figure class="comparison__capture">${capture(image, caption, locale)}
        <figcaption><a href="/product/${product}/">${caption}${arrow}</a></figcaption></figure>
      ${differences.map(({ topic, deer: ours, other }) => `<section class="comparison__feature">
        <h3>${topic[locale]}</h3>
        <dl>
          <div><dt>${deer}</dt><dd>${ours[locale]}</dd></div>
          <div><dt>${nameMarkup}</dt><dd>${other[locale]}</dd></div>
        </dl>
      </section>`).join('')}
    </section>

    <section class="comparison__details">
      <div>
        <h2 data-plain>${t('واجهة تبدأ بالعربية', 'Arabic-first by design')}</h2>
        <p>${t('صُمّمت واجهة دير بالعربية ومن اليمين إلى اليسار. ويمكن لكل عضو اختيار العربية أو الإنجليزية والعمل على المهام والمحادثات نفسها.',
          'Deer is designed for Arabic and right-to-left reading. Each team member can choose Arabic or English and work in the same tasks and conversations.')}</p>
      </div>
      <div>
        <h2 data-plain>${t('AI يعمل بصلاحيات واضحة', 'AI with clear permissions')}</h2>
        <p>${t('في خطتي بلس وبرو، ينفّذ AI إجراءات دير ضمن الصلاحيات الممنوحة له. ويتوقف للموافقة قبل تنفيذ إجراء خارجي أو إجراء لا يمكن التراجع عنه. وما ينفّذه يظهر في سجل التدقيق.',
          'On Plus and Pro, AI runs Deer actions within its granted permissions. External or destructive actions require human approval, and the audit log records what AI does.')}</p>
        <a href="/product/architecture/">${t('كيف يعمل AI في دير؟', 'See how AI works in Deer')}${arrow}</a>
      </div>
    </section>
  </div>`;
}
