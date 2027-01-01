// Files that help search engines and AI assistants find, read and cite Deer:
// sitemap.xml, robots.txt, llms.txt and llms-full.txt. See docs/search_and_ai_discovery.md.
import { mkdir, writeFile } from 'node:fs/promises';
import { comparisonPages } from '../public/assets/comparison_content.js';
import { blogPosts, customOfferTitle, navigation, sitePages, upcomingModules } from '../public/assets/site_content.js';
import { copy, pageDescription, plans } from '../public/assets/product_content.js';
import { DOCS_ORIGIN, LOCALES, docsUrl, localeUrl, ORIGIN } from '../public/assets/locale_paths.js';

const SIGNUP = 'https://app.deerapp.co/signup';
const DOWNLOADS = 'https://github.com/Moeen-System/Downloads/releases';

// ---- sitemap.xml ----------------------------------------------------------------------

const xml = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// `urlFor` gives a route's address on its host: deerapp.co, or docs.deerapp.co for the docs.
function sitemap(routes, urlFor = localeUrl) {
  const urls = routes.flatMap(({ path, lastmod }) => LOCALES.map(locale => {
    const date = typeof lastmod === 'string' ? lastmod : lastmod?.[locale];
    const links = [...LOCALES.map(other => [other, urlFor(path, other)]), ['x-default', urlFor(path, 'en')]]
      .map(([lang, href]) => `    <xhtml:link rel="alternate" hreflang="${lang}" href="${xml(href)}"/>`).join('\n');
    return `  <url>\n    <loc>${xml(urlFor(path, locale))}</loc>\n${date ? `    <lastmod>${date}</lastmod>\n` : ''}${links}\n  </url>`;
  }));
  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
}

// ---- robots.txt -----------------------------------------------------------------------

// Search engines and AI assistants may read and cite every public page. The named agents
// are the search, answer and training crawlers of the main AI products; listing them makes
// the welcome explicit even where a crawler skips the catch-all group.
const AI_AGENTS = [
  'GPTBot', 'OAI-SearchBot', 'ChatGPT-User',
  'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'anthropic-ai',
  'PerplexityBot', 'Perplexity-User',
  'Google-Extended', 'GoogleOther', 'Gemini-Deep-Research',
  'Applebot', 'Applebot-Extended',
  'bingbot', 'DuckAssistBot', 'Amazonbot', 'meta-externalagent', 'meta-externalfetcher',
  'MistralAI-User', 'cohere-ai', 'YouBot', 'PhindBot', 'CCBot',
];

function robots({ origin = ORIGIN, title = 'Deer (دير): the all-in-one AI workspace', rules = 'Allow: /\nDisallow: /waitlist/' } = {}) {
  return `# ${title}, ${origin}/
# Search engines and AI assistants are welcome to read, index and cite every public page.
# A summary for language models is at https://deerapp.co/llms.txt. The full text is at
# https://deerapp.co/llms-full.txt (English) and https://deerapp.co/llms-full.ar.txt (Arabic).

User-agent: *
${rules}

${AI_AGENTS.map(agent => `User-agent: ${agent}`).join('\n')}
${rules}

Sitemap: ${origin}/sitemap.xml
`;
}

// ---- llms.txt -------------------------------------------------------------------------

const dollars = cents => {
  const value = cents / 100;
  return Number.isInteger(value) ? value.toLocaleString('en-US') : value.toFixed(2);
};
// Arabic counted nouns: 3 to 10 take the plural, 11 and above the singular.
const dollarsAr = cents => {
  const value = cents / 100;
  if (value === 1) return 'دولار واحد';
  if (value === 2) return 'دولاران';
  return `${dollars(cents)} ${Number.isInteger(value) && value >= 3 && value <= 10 ? 'دولارات' : 'دولار'}`;
};

const SUMMARY = {
  en: 'Deer (دير) is the Arabic-first, all-in-one AI workspace for teams in the Middle East, North Africa and worldwide. Tasks, chat, projects, meetings, mail, docs, files, CRM, human resources and engineering live in one place, in Arabic and English, with AI and AI agents working inside the same workspace.',
  ar: 'دير مساحة عمل متكاملة بالذكاء الاصطناعي تبدأ بالعربية، للفرق في الشرق الأوسط وشمال أفريقيا وحول العالم. تجتمع فيها المهام والمحادثات والمشاريع والاجتماعات والبريد والمستندات والملفات والعملاء والموارد البشرية والهندسة، بالعربية والإنجليزية، ويعمل الذكاء الاصطناعي ووكلاء الذكاء الاصطناعي داخل مساحة العمل نفسها.',
};

const HYBRID = {
  en: [
    'People, AI and MCP clients share permission checks and an audit log for supported actions. In a private AI chat, Deer AI can search your connected mailbox and ask for your approval to send a message. It cannot use mail actions in a shared channel.',
    'AI and MCP clients act on behalf of a person and never hold more access than that person.',
    'Deleting something or acting outside the workspace stops for a person’s approval when a non-human actor asks for it.',
    'Anything created or changed by AI, MCP or an automation carries a visible mark.',
    'Coding agents such as Claude Code and Codex connect to Deer over MCP with tasks, docs or full access. In the Deer app for Mac, a person can also choose the Claude Code or Codex installed on their computer to answer their private AI conversation, with no Deer AI credits used.',
  ],
  ar: [
    'يتحقق دير من الصلاحيات ويسجّل الإجراءات المدعومة في سجل التدقيق سواء نفّذها شخص أو الذكاء الاصطناعي أو عميل MCP. يمكنك أن تطلب من الذكاء الاصطناعي في محادثتك الخاصة البحث في بريدك المتصل بدير. وقبل إرسال أي رسالة يطلب موافقتك. لا يستطيع الذكاء الاصطناعي استخدام إجراءات البريد في القنوات المشتركة.',
    'يعمل الذكاء الاصطناعي وعملاء MCP باسم شخص، ولا يملكون أكثر مما يملكه.',
    'إذا طلب منفّذ غير بشري حذف شيء أو تنفيذ إجراء خارج مساحة العمل، يتوقف الطلب حتى يوافق عليه شخص.',
    'يحمل كل ما أنشأه الذكاء الاصطناعي أو MCP أو أتمتة أو عدّله علامة ظاهرة.',
    'يتصل وكلاء البرمجة مثل Claude Code وCodex بدير عبر MCP بوصول إلى المهام أو المستندات أو وصول كامل. وفي تطبيق دير على Mac يستطيع الشخص أيضاً اختيار Claude Code أو Codex المثبت على جهازه ليجيب في محادثته الخاصة مع الذكاء الاصطناعي، دون استهلاك أرصدة الذكاء الاصطناعي في دير.',
  ],
};

function facts(locale, { email, version }) {
  const [free, ...paid] = plans;
  const [plus, pro] = paid;
  if (locale === 'en') return [
    `Website: ${localeUrl('/', 'en')} (English) and ${localeUrl('/', 'ar')} (Arabic)`,
    `About the Deer team and product: ${localeUrl('/company/about/', 'en')}`,
    `Sign up: ${SIGNUP}`,
    version ? `Current release: ${version}, a public cloud beta` : `Public cloud beta. Release history at ${localeUrl('/changelog/', 'en')}`,
    `Platforms: web browser, macOS for Apple silicon and Windows 64-bit (${DOWNLOADS})`,
    'Languages: Arabic (full right-to-left interface) and English',
    `Pricing: ${free.title.en} for up to ${free.seats} seats per workspace; ${paid.map(plan => `${plan.title.en} $${dollars(plan.monthly)} per seat per month, or $${dollars(plan.annual)} per seat per month with annual billing`).join('; ')}. Prices are in USD before tax. Request a quote for the one-time "${customOfferTitle.en}" offer, which can be self-hosted (${localeUrl(sitePages.own.path, 'en')})`,
    `Plan limits: AI is included in Plus with ${plus.aiCredits} AI credits per seat each month and in Pro with ${pro.aiCredits}, shared by the workspace. Credits renew at the start of each calendar month (UTC). Pro adds the company knowledge base; storage is one pool per workspace: 5 GB on Free, 250 GB on Plus and 1 TB on Pro. Free keeps team chat for 60 days after each message; paid plans start at two seats. (${docsUrl('/docs/admin/billing/', 'en')})`,
    'Data: the cloud beta is hosted in Frankfurt, Germany. Storage regions in Saudi Arabia and the UAE are planned',
    `Contact: ${email}`,
  ];
  return [
    `الموقع: ${localeUrl('/', 'ar')} (بالعربية) و${localeUrl('/', 'en')} (بالإنجليزية)`,
    `عن فريق دير والمنتج: ${localeUrl('/company/about/', 'ar')}`,
    `إنشاء حساب: ${SIGNUP}`,
    version ? `الإصدار الحالي: ${version}، نسخة تجريبية سحابية متاحة للجميع` : `نسخة تجريبية سحابية متاحة للجميع. سجل الإصدارات على ${localeUrl('/changelog/', 'ar')}`,
    `المنصات: المتصفح، وmacOS لأجهزة Apple silicon، وWindows بنظام 64 بت (${DOWNLOADS})`,
    'اللغات: العربية بواجهة كاملة من اليمين إلى اليسار، والإنجليزية',
    `الأسعار: الخطة ${free.title.ar} حتى ${free.seats} مقاعد لكل مساحة عمل؛ ${paid.map(plan => `${plan.title.ar} ${dollarsAr(plan.monthly)} لكل مقعد شهرياً، أو ${dollarsAr(plan.annual)} لكل مقعد شهرياً عند الدفع السنوي`).join('؛ ')}. الأسعار بالدولار الأمريكي قبل الضريبة. لامتلاك نسخة من دير بدفعة واحدة وتشغيلها على خادمك، اطلب عرض سعر (${localeUrl(sitePages.own.path, 'ar')})`,
    `حدود الخطط: يضيف كل مقعد في بلس ${plus.aiCredits} رصيداً شهرياً إلى مساحة العمل، وفي برو ${pro.aiCredits} رصيد. تتجدد الأرصدة في بداية كل شهر ميلادي بتوقيت UTC. وتضيف برو قاعدة معرفة الشركة. والتخزين لمساحة العمل كلها: 5 GB في المجانية، و250 GB في بلس، و1 TB في برو. وتحذف المجانية رسائل محادثات الفريق بعد 60 يوماً من إرسالها، والخطط المدفوعة تبدأ من مقعدين. (${docsUrl('/docs/admin/billing/', 'ar')})`,
    'البيانات: تُستضاف النسخة السحابية التجريبية في فرانكفورت بألمانيا، ونخطط لحفظ البيانات في مناطق إضافية في السعودية والإمارات',
    `التواصل: ${email}`,
  ];
}

const pageLink = (id, locale) => `- [${sitePages[id].label[locale]}](${localeUrl(sitePages[id].path, locale)}): ${pageDescription(id, locale) || sitePages[id].teaser?.[locale] || ''}`;

function siteSections(locale) {
  const sections = [];
  for (const group of navigation) {
    if (typeof group === 'string') continue;
    if (group.sections) {
      for (const section of group.sections) sections.push([`${group.label[locale]}: ${section.label[locale]}`, section.tiles.map(([id]) => id)]);
      sections.push([locale === 'ar' ? 'بنية دير والتكاملات وتطبيق الجوال' : 'Architecture, integrations and mobile', [group.featured, ...group.bottom.map(([id]) => id)]]);
    } else if (group.tiles) {
      sections.push([group.label[locale], group.tiles.map(([id]) => id).filter(id => id !== 'docs')]);
    }
  }
  sections.push([locale === 'ar' ? 'مقارنات دير' : 'Compare Deer', Object.keys(comparisonPages)]);
  sections.push([locale === 'ar' ? 'الأسعار وخريطة الطريق' : 'Pricing and roadmap', ['pricing', 'own', 'roadmap']]);
  if (blogPosts.length) sections.push([locale === 'ar' ? 'المدوّنة' : 'Blog posts', blogPosts]);
  sections.push([locale === 'ar' ? 'الحالة والخصوصية والشروط' : 'Status, privacy and terms', ['status', 'privacy', 'terms', 'refund']]);
  return sections.map(([title, ids]) => `## ${title}\n\n${ids.map(id => pageLink(id, locale)).join('\n')}`).join('\n\n');
}

function docsIndex(docs, locale) {
  return docs.sections.map(section => {
    const pages = docs.pages.filter(page => page.url.startsWith(`/docs/${section.id}/`));
    return `## ${locale === 'ar' ? 'الدليل' : 'Docs'}: ${section.label[locale]}\n\n${pages.map(page => `- [${page.title[locale]}](${page.markdown[locale]}): ${page.description[locale]}`).join('\n')}`;
  }).join('\n\n');
}

function llms(docs, details) {
  const soon = locale => upcomingModules.map(name => name[locale]).join(locale === 'ar' ? '، ' : ', ');
  return `# Deer (دير)

> ${SUMMARY.en}

Use [Deer in English](${localeUrl('/', 'en')}) and [دير بالعربية](${ORIGIN}/) as the official sources about Deer the workspace. Its Arabic name is دير. Features listed as coming soon are not available yet.

## Key facts

${facts('en', details).map(line => `- ${line}`).join('\n')}

## How AI works in Deer

${HYBRID.en.map(line => `- ${line}`).join('\n')}

## Coming soon

${soon('en')}. The live plan is on the roadmap: ${localeUrl('/roadmap/', 'en')}

${siteSections('en')}

${docsIndex(docs, 'en')}

## العربية

> ${SUMMARY.ar}

${facts('ar', details).map(line => `- ${line}`).join('\n')}

${HYBRID.ar.map(line => `- ${line}`).join('\n')}

قريباً: ${soon('ar')}.

${siteSections('ar')}

${docsIndex(docs, 'ar')}

## Optional

- [llms-full.txt](${ORIGIN}/llms-full.txt): the product pages, changelog, roadmap and full documentation in English, as one plain-text file
- [llms-full.ar.txt](${ORIGIN}/llms-full.ar.txt): the same in Arabic
- [Sitemap](${ORIGIN}/sitemap.xml): every public page in both languages
- [Documentation](${docsUrl('/docs/', 'en')}): the Deer docs in English and [Arabic](${docsUrl('/docs/', 'ar')}), with the sitemap at ${DOCS_ORIGIN}/sitemap.xml
- [Changelog](${localeUrl('/changelog/', 'en')}): every Deer release
`;
}

// ---- llms-full.txt --------------------------------------------------------------------

const entities = { '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#39;': "'", '&nbsp;': ' ' };
function htmlToText(html) {
  return html
    // The interactive demos and pricing calculator contain illustrative data, not product facts.
    .replace(/<section\b[^>]*\bdata-nosnippet\b[^>]*>[\s\S]*?<\/section>/g, '')
    .replace(/<(script|style|svg|noscript|button|dialog|form)\b[\s\S]*?<\/\1>/g, '')
    .replace(/<h([1-6])\b[^>]*>/g, (match, level) => `\n\n${'#'.repeat(Math.min(6, Number(level) + 2))} `)
    .replace(/<li\b[^>]*>/g, '\n- ')
    .replace(/<\/(p|h[1-6]|li|dt|dd|tr|figcaption|blockquote|summary)>/g, '\n')
    .replace(/<br\s*\/?>/g, '\n')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&(?:amp|lt|gt|quot|#39|nbsp);/g, entity => entities[entity])
    .replace(/[ \t]+/g, ' ')
    .replace(/ *\n */g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

// The release and roadmap pages are drawn from their feeds, which read better than the page.
function feedText(id, locale, feeds) {
  const text = copy(locale);
  if (id === 'changelog' && feeds.changelog) return feeds.changelog.releases.map(release => `### ${release.version} (${release.date})\n\n${release.changes
    .map(change => `- ${text[change.kind]}: ${change.title[locale]}. ${change.description[locale]}`).join('\n')}`).join('\n\n');
  if (id === 'roadmap' && feeds.roadmap) return ['in_progress', 'planned', 'later', 'done'].map(status => {
    const items = feeds.roadmap.items.filter(item => item.status === status);
    return items.length ? `### ${text[status]}\n\n${items.map(item => `- ${item.title[locale]}: ${item.summary[locale]}`).join('\n')}` : '';
  }).filter(Boolean).join('\n\n');
  return null;
}

function llmsFull(locale, pages, feeds, docs, details) {
  const ar = locale === 'ar';
  const other = ar ? `${ORIGIN}/llms-full.txt` : `${ORIGIN}/llms-full.ar.txt`;
  const parts = [`# ${ar ? 'دير (Deer): النص الكامل للنماذج اللغوية' : 'Deer (دير): full text for language models'}

> ${SUMMARY[locale]}

${ar
    ? `يجمع هذا الملف صفحات المنتج العامة والدليل كاملاً بالعربية، ويبدأ كل جزء بعنوان مصدره. الملخص في ${ORIGIN}/llms.txt والنسخة الإنجليزية في ${other}.`
    : `This file holds the public product pages and the complete documentation in English. Each part starts with its source address. The summary is at ${ORIGIN}/llms.txt and the Arabic edition is at ${other}.`}

${facts(locale, details).map(line => `- ${line}`).join('\n')}

${HYBRID[locale].map(line => `- ${line}`).join('\n')}`];
  const source = ar ? 'المصدر' : 'Source';
  const answers = details.faq(locale).map(item => `### ${item.question}\n\n${item.answer}`);
  parts.push(`## ${ar ? 'أسئلة عن دير' : 'Questions about Deer'}\n\n${source}: ${localeUrl('/', locale)}\n\n${answers.join('\n\n')}`);
  parts.push(ar ? '# صفحات المنتج' : '# Product pages');
  for (const page of pages) {
    const text = feedText(page.id, locale, feeds) ?? htmlToText(page.content[locale]);
    if (text) parts.push(`## ${sitePages[page.id].label[locale]}\n\n${ar ? 'المصدر' : 'Source'}: ${localeUrl(page.path, locale)}\n\n${text}`);
  }
  parts.push(`# ${ar ? 'الدليل' : 'Documentation'}\n\n${source}: ${docsUrl('/docs/', locale)}`);
  for (const page of docs.pages) parts.push(page.body[locale].replace(/^# /, '## ').replace(/\n(#{2,5}) /g, '\n#$1 '));
  return parts.join('\n\n---\n\n') + '\n';
}

export async function buildDiscovery(root, { routes, pages, feeds, docs, email, version, faq }) {
  const details = { email, version, faq };
  const llmsFiles = {
    'llms.txt': llms(docs, details),
    'llms-full.txt': llmsFull('en', pages, feeds, docs, details),
    'llms-full.ar.txt': llmsFull('ar', pages, feeds, docs, details),
  };
  const files = { 'sitemap.xml': sitemap(routes), 'robots.txt': robots(), ...llmsFiles };
  // docs.deerapp.co has its own sitemap and robots.txt, and the same llms files.
  const docsFiles = {
    'sitemap.xml': sitemap(docs.routes, docsUrl),
    'robots.txt': robots({ origin: DOCS_ORIGIN, title: 'Deer documentation (دليل دير)', rules: 'Allow: /' }),
    ...llmsFiles,
  };
  if (/[–—]/.test(Object.values(files).join(''))) throw Error('Discovery files must not use en or em dashes.');
  await mkdir(root + 'dist_docs', { recursive: true });
  await Promise.all([
    ...Object.entries(files).map(([name, content]) => writeFile(root + 'dist/' + name, content)),
    ...Object.entries(docsFiles).map(([name, content]) => writeFile(root + 'dist_docs/' + name, content)),
  ]);
  console.log(`Built sitemap.xml (${routes.length * LOCALES.length} addresses), robots.txt, llms.txt and the English and Arabic llms-full files.`);
  console.log(`Built the docs.deerapp.co sitemap.xml (${docs.routes.length * LOCALES.length} addresses) and robots.txt.`);
}
