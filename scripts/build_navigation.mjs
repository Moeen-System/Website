import { ARABIC_WORDMARK, ENGLISH_WORDMARK } from './wordmark_paths.mjs';
import { navigation, sitePages } from '../public/assets/site_content.js';
import { escape, icon } from '../public/assets/product_content.js';

export const label = (text, tag = 'span') => `<${tag} data-nav-en="${escape(text.en)}">${escape(text.ar)}</${tag}>`;
// The drawn wordmarks, not typed text: Arabic on Arabic pages, the English name on English ones.
// Each carries a filled and an outlined copy for the hover in landing.css.
// The outline sits under the fill. Its own fill paints the page background over the inner half of
// the stroke (paint-order: stroke in landing.css), so the overlapping shapes inside the drawn name
// never show as seams: only a clean edge around the letters remains.
const drawn = (mark, language) => `<svg class="wordmark__${language}" viewBox="${mark.viewBox}" aria-hidden="true" focusable="false"><path class="wordmark__outline" d="${mark.path}" stroke="currentColor" stroke-width="2" vector-effect="non-scaling-stroke"/><path class="wordmark__fill" d="${mark.path}" fill="currentColor"/></svg>`;
export const textWordmark = () => `<span class="wordmark">${drawn(ARABIC_WORDMARK, 'ar')}${drawn(ENGLISH_WORDMARK, 'en')}</span>`;
// The app icon: black in the light theme, white in the dark one.
export const appIcon = size => `<img class="app-icon" width="${size}" height="${size}" src="/assets/brand/app_icon_black.svg" data-light="/assets/brand/app_icon_black.svg" data-dark="/assets/brand/app_icon_white.svg" alt="">`;
export const aria = text => `aria-label="${escape(text.ar)}" data-nav-en-label="${escape(text.en)}"`;
const current = (id, page) => id === page ? ' aria-current="page"' : '';
// Pages on another address (the docs) carry both languages' links and open in a new tab.
const target = entry => entry.url
  ? `href="${entry.url.ar}" data-href-en="${entry.url.en}" target="_blank" rel="noopener"`
  : `href="${entry.path}"`;

export function link(id, page, classes = '') {
  const entry = sitePages[id];
  const soon = entry.soon ? ` <small class="soon-tag" data-nav-en="Soon">قريباً</small>` : '';
  return `<a${classes ? ` class="${classes}"` : ''} ${target(entry)}${current(id, page)}>${label(entry.navLabel ?? entry.label)}${soon}</a>`;
}

function illustration(drawing) {
  return `<span class="tile__art"><img src="/assets/iso/light/${drawing}.svg" data-light="/assets/iso/light/${drawing}.svg" data-dark="/assets/iso/dark/${drawing}.svg" alt=""></span>`;
}

function tile(id, drawing, page, { description = false, trailing = '' } = {}) {
  const entry = sitePages[id];
  return `<a class="tile" ${target(entry)}${current(id, page)}>
    ${illustration(drawing)}<span class="tile__text">${label(entry.label, 'strong')}${description && entry.teaser ? label(entry.teaser, 'small') : ''}</span>${id === 'ai_moeen' ? '<span class="tile__tag" dir="ltr">AI</span>' : ''}${entry.soon ? `<span class="tile__tag tile__tag--soon">${label({ ar: 'قريباً', en: 'Soon' })}</span>` : ''}${trailing}
  </a>`;
}

// The outline variant of the Deer mark, drawn with a stroke that keeps its weight at menu size.
const outlineMark = '<svg viewBox="-6 -6 504 663" width="40" height="53"><path d="M309.6 0L482.4 115.2L450 175.2C495.6 260.4 512.4 362.4 454.8 488.4L406.8 594C330 631.2 216 650.4 153.6 650.4C55.2 650.4 0 603.6 0 500.4C0 466.8 6 387.6 13.2 324H63.6C79.2 387.6 74.4 423.6 183.6 423.6C228 423.6 332.4 417.6 393.6 412.8C399.6 354 312 295.2 189.6 196.8L261.6 0H309.6Z" fill="none" stroke="#fff" stroke-width="1.6" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>';

function featureTile(id, page) {
  const entry = sitePages[id];
  return `<a class="product-menu__feature" href="${entry.path}"${current(id, page)}>
    <span class="product-menu__art" aria-hidden="true">${outlineMark}</span>
    <span class="tile__text">${label(entry.label, 'strong')}${label(entry.teaser, 'small')}</span>
  </a>`;
}

// Use cases: one with a page links to it, the rest are marked Coming soon.
export function upcomingList(group, illustrated = false) {
  const soon = { ar: 'قريباً', en: 'Coming soon' };
  const available = { ar: 'متاح الآن', en: 'Available' };
  return `<ul class="upcoming-list${illustrated ? ' upcoming-list--illustrated' : ''}">${group.upcoming.map(([name, drawing, page]) => page
    ? `
    <li class="upcoming-list__live"><a href="${sitePages[page].path}">${illustrated ? illustration(drawing) : ''}<span class="upcoming-list__text">${label(name)}${label(available, 'small')}</span></a></li>`
    : `
    <li>${illustrated ? illustration(drawing) : ''}<span class="upcoming-list__text">${label(name)}${label(soon, 'small')}</span></li>`).join('')}</ul>`;
}

function groupContents(group, page) {
  if (group.upcoming) return upcomingList(group, true);
  const tiles = items => items.map(([id, drawing]) => tile(id, drawing, page)).join('');
  if (!group.sections) return `<div class="mega__list">${tiles(group.tiles)}</div>`;
  return `<div class="product-menu">
    ${group.sections.map(section => `<div class="product-menu__section">
      ${label(section.label, 'h2')}
      <div class="mega__list">${tiles(section.tiles)}</div>
    </div>`).join('')}
    ${featureTile(group.featured, page)}
    <div class="product-menu__bottom">${tile(...group.bottom, page, { description: true, trailing: icon('arrow', 'i flip') })}</div>
  </div>`;
}

export function buildNavigation(page = 'home') {
  const controls = { ar: 'القائمة الرئيسية', en: 'Main navigation' };
  const groups = navigation.filter(entry => typeof entry !== 'string');
  const navItem = entry => {
    if (typeof entry === 'string') return link(entry, page, 'nav__item');
    const active = entry.tiles?.some(([id]) => id === page) ||
      entry.sections?.some(section => section.tiles.some(([id]) => id === page)) ||
      entry.featured === page || entry.bottom?.[0] === page;
    return `<button type="button" class="nav__item" data-mega="${entry.id}" aria-expanded="false" aria-controls="mega"${active ? ' data-active-group' : ''}>${label(entry.label)}${icon('chev', 'i i--xs')}</button>`;
  };
  const panel = group => `<section class="mega__view mega__view--${group.id}" tabindex="-1" data-view="${group.id}" ${aria(group.label)} inert>
    ${groupContents(group, page)}
  </section>`;
  const mobileItem = entry => {
    if (typeof entry === 'string') return link(entry, page);
    return `<details class="sheet__group"><summary>${label(entry.label)}${icon('chev')}</summary>
      <div>${groupContents(entry, page)}</div>
    </details>`;
  };
  const login = { ar: 'تسجيل الدخول', en: 'Sign in' };
  const cta = { ar: 'جرّب دير', en: 'Try Deer' };
  const greeting = `<span class="nav__welcome" hidden>${label({ ar: 'أهلاً بعودتك،', en: 'Welcome back,' })} <bdi></bdi></span>`;
  return `<header class="nav">
    <div class="wrap nav__bar">
      <a class="skip-link" href="#${page === 'home' ? 'top' : 'main'}">${label({ ar: 'تخطَّ إلى المحتوى', en: 'Skip to content' })}</a>
      <a class="nav__logo" href="/" ${aria({ ar: 'دير، الصفحة الرئيسية', en: 'Deer home' })}>
        ${appIcon(28)}${textWordmark()}
      </a>
      <nav class="nav__menu" ${aria(controls)}>${navigation.map(navItem).join('')}</nav>
      <div class="nav__end">
        <button type="button" class="icon-btn" data-language aria-label="Switch to English"><span aria-hidden="true" data-nav-en="ع">EN</span></button>
        <button type="button" class="icon-btn" data-theme-toggle aria-label="التبديل إلى المظهر الداكن">${icon('moon', 'i i--moon')}${icon('sun', 'i i--sun')}</button>
        ${greeting}
        <a class="btn btn--ghost nav__login" href="https://app.deerapp.co/">${label(login)}</a>
        <a class="btn btn--solid nav__cta" data-try-deer href="https://app.deerapp.co/signup">${label(cta)}<span class="btn__arrow" aria-hidden="true">${icon('arrow', 'i i--xs flip')}</span></a>
        <button type="button" class="icon-btn nav__toggle" aria-expanded="false" aria-controls="sheet" ${aria({ ar: 'القائمة', en: 'Menu' })}><span class="burger" aria-hidden="true"><i></i><i></i><i></i></span></button>
      </div>
    </div>
    <div class="mega" id="mega" hidden><div class="mega__frame">${groups.map(panel).join('')}</div></div>
    <nav class="sheet" id="sheet" hidden ${aria(controls)}>
      <div class="wrap sheet__list">
        ${greeting}
        ${navigation.map(mobileItem).join('')}
        <a href="https://app.deerapp.co/">${label(login)}</a>
        <a class="btn btn--solid" data-try-deer href="https://app.deerapp.co/signup">${label(cta)}</a>
      </div>
    </nav>
  </header>`;
}
