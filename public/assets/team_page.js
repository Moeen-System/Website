import { seam } from './frame.js';
import { sitePages } from './site_content.js';

const glyph = {
  chat: 'chat', documents: 'docs', tasks: 'tasks', engineering: 'code', teams: 'board',
  mail: 'mail', people: 'hr', meetings: 'meetings', data: 'folder', crm: 'database', ai_moeen: 'agents',
};

function moduleIcon(name) {
  return `<svg class="i" aria-hidden="true"><use href="#d-${glyph[name]}"/></svg>`;
}

export function teamPage(page, locale, { examples, prompt }, { escape, icon }) {
  const entry = sitePages[page];
  const t = (ar, en) => locale === 'ar' ? ar : en;
  const local = text => escape(text[locale]);
  const arrow = icon('arrow', 'i i--sm flip');
  const signup = `<a class="btn btn--solid btn--lg" data-try-deer href="https://app.deerapp.co/signup"><span>${t('جرّب دير', 'Try Deer')}</span><span class="btn__arrow" aria-hidden="true">${arrow}</span></a>`;
  const image = entry.image.path.slice('app_shots/'.length);

  function renderStep({ module, body }) {
    const tool = sitePages[module];
    return `<li>
      <a href="${tool.path}">${moduleIcon(module)}<span>${local(tool.label)}</span></a>
      <p>${local(body)}</p>
    </li>`;
  }

  function copyButton(type, label) {
    return `<button type="button" class="btn btn--ghost" data-team-copy="${type}" hidden>
      <svg class="i" aria-hidden="true"><use href="#d-copy"/></svg>
      <span aria-live="polite">${label}</span>
    </button>`;
  }

  function renderVisual(visual) {
    if (typeof visual === 'string') {
      return `<img class="deer-visual" data-app="${visual}" src="/assets/app_shots/${visual}_${locale}_light.webp" loading="lazy" alt="">`;
    }
    return `<div class="team-checklist">
      <div role="group" aria-label="${local(visual.title)}">
        <h3>${moduleIcon('documents')}${local(visual.title)}</h3>
        ${visual.items.map(item => `<label><input type="checkbox"><span>${local(item)}</span></label>`).join('')}
      </div>
      ${copyButton('checklist', t('انسخ القائمة', 'Copy checklist'))}
    </div>`;
  }

  function renderExample({ id, title, visual, steps }) {
    return `<section class="team-case" id="${id}" aria-labelledby="${id}-title">
      <div>
        <h2 id="${id}-title">${local(title)}</h2>
        <ol>${steps.map(renderStep).join('')}</ol>
      </div>
      <figure>${renderVisual(visual)}</figure>
    </section>`;
  }

  return `<article class="team-guide">
    <header class="team-hero">
      <div class="team-intro">
        <h1>${local(entry.title)}</h1>
        <p>${local(entry.lead)}</p>
        ${signup}
      </div>
      <figure>
        <canvas data-deer-art="dither_waves" data-manual data-transparent aria-hidden="true"></canvas>
        <img data-app="${image}" src="/assets/${entry.image.path}_${locale}_light.webp" alt="${local(entry.image.alt)}" width="1108" height="732" fetchpriority="high">
      </figure>
    </header>
    <nav class="team-index" aria-label="${t('أمثلة من عمل الفريق', 'Team workflows')}">
      ${examples.map(({ id, label }) => `<a href="#${id}">${local(label)}${icon('arrow')}</a>`).join('')}
    </nav>
    ${examples.map(renderExample).join('')}
    ${seam('hatch')}
    <section class="team-prompt">
      <div>
        <img src="/assets/brand/ai_bot.svg" width="40" height="40" alt="">
        <h2>${t('جرّب هذا الطلب مع الذكاء الاصطناعي', 'Try this with Deer AI')}</h2>
        <a href="/pricing/">${t('متاح في خطتَي بلس وبرو', 'Available on Plus and Pro')}${arrow}</a>
      </div>
      <div>
        <blockquote>${local(prompt)}</blockquote>
        ${copyButton('prompt', t('انسخ الطلب', 'Copy prompt'))}
      </div>
    </section>
    ${seam('dots')}
    <aside class="related" style="--n:${entry.related.length}">
      <h2>${t('دير لفرق أخرى', 'Explore other teams')}</h2>
      ${entry.related.map(id => `<a href="${sitePages[id].path}"><strong>${local(sitePages[id].label)}</strong>${arrow}</a>`).join('')}
    </aside>
  </article>`;
}
