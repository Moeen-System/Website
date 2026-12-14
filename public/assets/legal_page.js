// The privacy policy and terms pages (/privacy/, /terms/): a contents list beside the text, the date of
// the last change, and the contact address. The words live in legal_content.js.
import { LEGAL_UPDATED, PRIVACY, REFUND, TERMS } from './legal_content.js';
import { sitePages } from './site_content.js';

export function legalPage(page, locale, email = 'team@deerapp.co') {
  const t = (ar, en) => (locale === 'ar' ? ar : en);
  const L = pair => pair[locale];
  const doc = { privacy: PRIVACY, terms: TERMS, refund: REFUND }[page], entry = sitePages[page];
  const other = page === 'terms' ? sitePages.refund : page === 'refund' ? sitePages.terms : sitePages.terms;
  const contact = { id: 'contact', title: { ar: 'التواصل', en: 'Contact' } };
  const section = part => `<section id="${part.id}" class="legal__section">
      <h2 data-plain>${L(part.title)}</h2>
      ${part.lead ? `<p>${L(part.lead)}</p>` : ''}
      ${(part.text ?? []).map(text => `<p>${L(text)}</p>`).join('')}
      ${part.list ? `<ul>${part.list.map(item => `<li>${L(item)}</li>`).join('')}</ul>` : ''}
      ${part.after ? `<p>${L(part.after)}</p>` : ''}
    </section>`;
  return `<article class="legal">
    <header class="legal__head">
      <span class="eyebrow">${t('قانوني', 'Legal')}</span>
      <h1>${L(entry.title)}</h1>
      <p class="legal__date">${t('آخر تحديث:', 'Last updated:')} <time>${L(doc.updated ?? LEGAL_UPDATED)}</time></p>
      <p class="legal__intro">${L(doc.intro)}</p>
    </header>
    <div class="legal__body">
      <nav class="legal__toc" aria-label="${t('المحتويات', 'Contents')}">
        <p>${t('المحتويات', 'Contents')}</p>
        <ol>${[...doc.sections, contact].map(part => `<li><a href="#${part.id}">${L(part.title)}</a></li>`).join('')}</ol>
      </nav>
      <div class="legal__text">
        ${doc.sections.map(section).join('')}
        <section id="contact" class="legal__section">
          <h2 data-plain>${L(contact.title)}</h2>
          <p>${(page === 'refund' ? t('لطلب استرداد أو لأي سؤال عن الدفع، راسلنا على', 'To ask for a refund or with any billing question, write to us at') : t('لأي سؤال عن هذه الصفحة أو عن بياناتك، راسلنا على', 'For any question about this page or your data, write to us at'))} <a href="mailto:${email}" dir="ltr">${email}</a>.</p>
        </section>
        <p class="legal__other">${t('اقرأ كذلك:', 'Read also:')} <a href="${other.path}">${L(other.title)}</a></p>
      </div>
    </div>
  </article>`;
}
