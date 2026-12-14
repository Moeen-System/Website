import { comparisonPages } from '../public/assets/comparison_content.js';
import { navigation, sitePages } from '../public/assets/site_content.js';
import { appIcon, aria, label, link, textWordmark, upcomingList } from './build_navigation.mjs';
import { STATUS_OVERALL, statusFeedUrl } from '../public/assets/status_content.js';
import { SOCIAL_PROFILES } from '../public/assets/social_links.js';

const text = (ar, en) => ({ ar, en });
// Each assistant opens with the question ready. Gemini's link can't carry one, so it is copied.
const question = {
  ar: 'ما دير، وكيف يستفيد منه فريقي؟ استند إلى الموقع الرسمي https://deerapp.co/ وميّز بين ما هو متاح الآن وما سيأتي قريباً.',
  en: 'What is Deer and how could my team use it? Use the official site https://deerapp.co/ and distinguish available features from upcoming ones.',
};
const assistants = [['chatgpt', 'ChatGPT', 'https://chatgpt.com/?q='], ['claude', 'Claude', 'https://claude.ai/new?q='], ['grok', 'Grok', 'https://grok.com/?q='], ['gemini', 'Gemini', '']];
const assistant = ([id, name, base]) => `<a class="ask-ai__link" href="${base ? base + encodeURIComponent(question.ar) : 'https://gemini.google.com/app'}"${base ? ` data-href-en="${base + encodeURIComponent(question.en)}"` : ` data-ask-copy="${question.ar}" data-ask-copy-en="${question.en}"`} target="_blank" rel="noopener noreferrer" ${aria(text(base ? `اسأل ${name} عن دير` : `انسخ السؤال وافتح ${name}`, base ? `Ask ${name} about Deer` : `Copy the question and open ${name}`))} title="${name}"><img src="/assets/logos/${id}.svg" alt="" width="17" height="17" data-mono="${id}"></a>`;
const more = (href, title) => `<a href="${href}">${label(title)}</a>`;
const group = (title, items) => `<div class="footer-group">${label(title, 'h3')}${items}</div>`;

// The live system status link. It starts neutral; status_pill.js reads the App's feed and names the state.
function statusPill() {
  const origin = new URL(process.env.WAITLIST_API_URL).origin;
  return `<a class="status-pill" href="/status/" data-status-pill data-feed="${statusFeedUrl(origin)}"><span class="status-dot" aria-hidden="true"></span><span data-status-text>${label(STATUS_OVERALL.loading)}</span></a>`;
}

export function buildFooter(page = 'home') {
  const groups = navigation.filter(item => typeof item === 'object' && item.id !== 'resources');
  const resources = ['changelog', 'roadmap', 'blog', 'pricing', 'docs'];
  const menuLinks = tiles => tiles.map(([id]) => link(id, page)).join('');
  const menuColumn = item => {
    if (item.id === 'product') {
      const [workspace, ai] = item.sections;
      const architecture = sitePages[item.featured];
      const architectureLink = `<a class="footer-link--badged" href="${architecture.path}"${page === item.featured ? ' aria-current="page"' : ''}>${label(architecture.label)}<small class="footer-link__badge" dir="ltr">AI</small></a>`;
      return group(item.label, menuLinks(workspace.tiles) + architectureLink + link(item.bottom[0], page)) +
        group(ai.label, menuLinks(ai.tiles));
    }
    return group(item.label, item.upcoming ? upcomingList(item) : menuLinks(item.tiles));
  };
  const extras = [
    ['/#security', text('الأمان', 'Security')], ['/#download', text('التنزيل', 'Download')], ['/#faq', text('الأسئلة الشائعة', 'FAQ')],
    ['https://github.com/Moeen-System/Downloads/releases', text('نسخ التطبيق', 'App releases')],
  ].map(([url, title]) => more(url, title)).join('');
  const socials = SOCIAL_PROFILES.map(({ name, url, mark }) => `<a href="${url}" target="_blank" rel="noopener me" aria-label="${name}" title="${name}">${mark}</a>`).join('');
  return `<footer class="footer site-footer"><div class="wrap">
    <div class="site-footer__top">
      <a class="site-footer__brand" href="/" ${aria(text('دير، الصفحة الرئيسية', 'Deer home'))}>${appIcon(32)}${textWordmark()}</a>
      <div class="site-footer__actions"><div class="ask-ai">${label(text('اسأل الذكاء الاصطناعي عنّا:', 'Ask AI about us:'))}${assistants.map(assistant).join('')}</div>
      <button class="btn btn--ghost" type="button" data-language-footer>${label(text('English', 'العربية'))}</button></div>
    </div>
    <nav class="site-footer__columns" ${aria(text('روابط الموقع', 'Site links'))}>
      ${groups.filter(item => item.id !== 'company').map(menuColumn).join('')}
      ${group(text('الموارد', 'Resources'), resources.map(id => link(id, page)).join('') + extras)}
      ${groups.filter(item => item.id === 'company').map(menuColumn).join('')}
      ${group(text('المقارنات', 'Compare'), Object.keys(comparisonPages).map(id => link(id, page)).join(''))}
    </nav>
    <div class="site-footer__base"><div>${label(text('© 2026 دير', '© 2026 Deer'))} ${more('https://app.deerapp.co/signup', text('إنشاء حساب', 'Create account'))} ${more('https://app.deerapp.co/', text('تسجيل الدخول', 'Sign in'))} ${link('privacy', page)} ${link('terms', page)} ${link('refund', page)}</div>
    <div class="site-footer__end">${statusPill()}<div class="footer-socials">${socials}</div></div></div>
    <p class="footer-legal">${label(text('أسماء المنتجات وشعاراتها علامات تجارية لمالكيها.', 'Product names and logos are trademarks of their owners.'))}</p>
    <p class="footer-word" aria-hidden="true" lang="ar" dir="rtl"><span></span></p></div></footer>`;
}
