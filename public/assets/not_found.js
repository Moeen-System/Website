// The 404 page is one file for every missing address. It speaks English for /en/ addresses or a saved
// English choice, Arabic otherwise, and the site navigation's language and theme buttons work as elsewhere.
import { initNavigation } from './navigation.js';

const root = document.documentElement, KEY = 'moeen.landing.locale', THEME = 'moeen.landing.theme';
const render = initNavigation();
let locale = location.pathname.startsWith('/en/') || root.lang === 'en' ? 'en' : 'ar';
let theme = root.dataset.theme === 'dark' ? 'dark' : 'light';
const path = decodeURI(location.pathname);
for (const item of document.querySelectorAll('[data-path]')) item.textContent = path.length > 80 ? path.slice(0, 77) + '…' : path;

function apply() {
  root.lang = locale; root.dir = locale === 'en' ? 'ltr' : 'rtl'; root.dataset.theme = theme;
  for (const block of document.querySelectorAll('[data-locale]')) block.hidden = block.dataset.locale !== locale;
  document.title = locale === 'en' ? 'Page not found · Deer' : 'الصفحة غير موجودة · دير';
  render(locale, theme);
  root.classList.remove('i18n-pending');
}
function toggleLanguage() {
  locale = locale === 'en' ? 'ar' : 'en';
  try { localStorage.setItem(KEY, locale); } catch {}
  apply();
}
document.querySelector('[data-language]')?.addEventListener('click', toggleLanguage);
document.querySelector('[data-language-footer]')?.addEventListener('click', toggleLanguage);
document.querySelector('[data-theme-toggle]')?.addEventListener('click', () => {
  theme = theme === 'dark' ? 'light' : 'dark';
  try { localStorage.setItem(THEME, theme); } catch {}
  apply();
});
apply();
