// Captures the product views shown in the docs from the App's demo workspace.
//
//   DEER_APP_DIR=/path/to/App node scripts/build_docs_views.mjs            every view
//   DEER_APP_DIR=/path/to/App node scripts/build_docs_views.mjs tasks mail only these views
//
// Each view is the start corner of one App page, in Arabic and English, dark. The docs page fades
// it out and draws a bracket and a caption beside it as live text (see docs/docs_site.md).
// The App checkout needs its dependencies. Chrome is used unless CHROME_PATH names a browser.
import { createRequire } from 'node:module';
import { mkdir, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { englishSamples } from './home_visuals/english.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const app = path.resolve(process.env.DEER_APP_DIR || path.join(root, '../App'));
const requireApp = createRequire(path.join(app, 'package.json'));
const { chromium } = requireApp('playwright-core');
const { createServer } = await import(pathToFileURL(requireApp.resolve('vite')));

const output = root + 'public/assets/docs_views/';
const CLIP = { width: 700, height: 560 };

const tab = (ar, en) => ({ page, t }) => page.getByRole('tab', { name: t(ar, en) }).first().click();
const scroll = top => ({ page }) => page.evaluate(top => {
  const area = [...document.querySelectorAll('main *')].find(node => node.scrollHeight > node.clientHeight + 40 && /auto|scroll/.test(getComputedStyle(node).overflowY));
  if (area) area.scrollTop = top;
}, top);
// The span each bracket covers is in content/docs/views.json, beside the view's size.
const VIEWS = {
  home: { route: '/', open: scroll(400) },
  sidebar: { route: '/tasks', start: 0 },
  activity: { route: '/inbox' },
  tasks: { route: '/tasks' },
  teams: { route: '/projects/p_app' },
  chat: { route: '/chat?channel=c_product', top: 135 },
  calendar: { route: '/meetings', open: tab('القادمة', 'Agenda') },
  booking_links: { route: '/meetings', open: tab('روابط الحجز', 'Booking links') },
  mail: { route: '/mail', start: 248 },
  docs: { route: '/docs/recent', open: ({ page, t }) => page.getByText(t('قائمة', 'List'), { exact: true }).first().click() },
  files: { route: '/data', top: 176 },
  crm: { route: '/crm/deals' },
  people: { route: '/hr/employees' },
  engineering: { route: '/engineering/pulls' },
  integrations: { route: '/integrations' },
  mcp: { route: '/settings/mcp' },
  members: { route: '/settings/members', top: 160 },
  audit_log: { route: '/settings/audit', height: 960, top: 340, open: scroll(190) },
  ai_chats: { route: '/ai', top: 130 },
  ai_request: { route: '/ai', async open({ page, t }) {
    const box = page.locator('main').getByRole('textbox').first();
    await box.fill(t('أنشئ مهمة بعنوان راجع ملاحظات الإطلاق', 'Create a task titled Review launch notes'));
    await box.press('Enter');
    await page.locator('main article[aria-label="AI"]').last().locator(':scope > .grid').first().waitFor();
  } },
};
// Sample records the demo keeps in Arabic that home_visuals/english.mjs does not translate.
const ENGLISH = {
  'أرسلت لك النسخة المعدّلة من العقد بعد ملاحظات الفريق القانوني.': 'I sent the revised contract after Legal reviewed it.',
  'أرفقت مسودة العقد الأولى وجدول أعمال الاجتماع.': 'I attached the first contract draft and the meeting agenda.',
  'هل يمكن إرسال النسخة الأخيرة من العقد قبل اجتماع الخميس؟': 'Could you send the latest contract before Thursday’s meeting?',
  'رمز تحقق عبر واتساب مع الرسائل النصية بديلًا.': 'Send the code by WhatsApp, with SMS as a fallback.',
  'تسجيل الدخول بالبصمة بعد أول دخول.': 'Offer fingerprint sign-in after the first login.',
  'إعادة إرسال الرمز بعد ٣٠ ثانية بدلًا من دقيقتين.': 'Resend the code after 30 seconds instead of two minutes.',
  'هل نحتاج موافقة قانونية لإرسال الرموز عبر واتساب؟': 'Does Legal need to approve WhatsApp verification?',
  'تكلفة الرسالة لكل مزوّد': 'Cost per message by provider',
  'الحضور: سارة، عمر، يوسف، هند.': 'Present: Sara, Omar, Yousef, Hind.',
  'ما اتفقنا عليه': 'What we agreed',
  'ننهي ربط «مدى» قبل نهاية الأسبوع.': 'Finish the Mada integration by the end of the week.',
  'يراجع يوسف تجربة تسجيل الدخول مع فريق الدعم.': 'Yousef reviews sign-in with the support team.',
  'بنود العمل': 'Action items',
  'هند: اختبار الدفع على بيئة التجربة': 'Hind: test payments in the sandbox',
  'يوسف: نموذج أولي لشاشة الرمز': 'Yousef: prototype the code screen',
  'النسخة المعدّلة من العقد': 'Revised contract',
  'محضر: تخطيط دورة العمل 18': 'Sprint 18 planning notes',
  'مواصفات: تسجيل الدخول بالجوال': 'Mobile sign-in spec',
  'مسودة: تسعير الخطط': 'Draft plan pricing',
  'دليل الموظفين': 'Employee handbook',
  'أفكار للربع القادم': 'Ideas for next quarter',
  'الإجازات والعطل': 'Time off and holidays',
  'قرارات التصميم': 'Design decisions',
  'كيف نعمل': 'How we work',
  'مكالمة تعارف': 'Intro call',
  'هدى القحطاني': 'Huda Al-Qahtani',
};

async function capture(page, origin, locale, name, view) {
  const t = (ar, en) => (locale === 'ar' ? ar : en);
  await page.setViewportSize({ width: view.width ?? 1040, height: view.height ?? 720 });
  await page.goto(origin + view.route, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => document.querySelector('main')?.innerText.trim().length > 30);
  await view.open?.({ page, t });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  if (locale === 'en') {
    await page.evaluate(words => {
      const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) for (const [ar, en] of Object.entries(words)) if (walk.currentNode.data.includes(ar)) {
        walk.currentNode.data = walk.currentNode.data.replace(ar, en);
        walk.currentNode.parentElement.dir = 'ltr';
      }
    }, ENGLISH);
    await page.evaluate(englishSamples, 'body');
  }
  // Notices that only the demo shows are not part of the product.
  await page.evaluate(() => {
    for (const link of document.querySelectorAll('a[href^="/settings/platform"]')) link.style.visibility = 'hidden';
    const walk = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) if (/عرض تجريبي|نسخة تجريبية|حسابات تجريبية|بيئة تجريبية|اتصال تجريبي|ربط تجريبي|لا تُحفظ|^تجريبي|^Demo\b|Interface demo|^Beta$|^v0\./.test(walk.currentNode.data.trim())) walk.currentNode.parentElement.style.visibility = 'hidden';
  });
  // The running call and its Join button sit in every page header; leave them to the Calls page.
  await page.evaluate(() => { for (const node of document.querySelectorAll('header *, main *')) if (/^\S+\s+12:00\s+(انضمام|Join)$/.test(node.innerText?.trim() ?? '')) node.style.visibility = 'hidden'; });
  const box = await page.locator('main').first().boundingBox();
  const size = page.viewportSize();
  const edge = view.start ?? (locale === 'ar' ? size.width - box.x - box.width : box.x);
  const clip = { ...CLIP, y: view.top ?? 0, x: locale === 'ar' ? size.width - edge - CLIP.width : edge };
  const png = await page.screenshot({ animations: 'disabled', clip });
  const webp = await page.evaluate(async data => {
    const img = new Image();
    img.src = 'data:image/png;base64,' + data;
    await img.decode();
    const surface = document.createElement('canvas');
    surface.width = img.width; surface.height = img.height;
    surface.getContext('2d').drawImage(img, 0, 0);
    return surface.toDataURL('image/webp', 0.9).split(',')[1];
  }, png.toString('base64'));
  await writeFile(`${output}${name}_${locale}.webp`, Buffer.from(webp, 'base64'));
}

const only = process.argv.slice(2);
const names = Object.keys(VIEWS).filter(name => !only.length || only.includes(name));
await mkdir(output, { recursive: true });
process.env.VITE_API_MODE = 'demo';
const server = await createServer({ root: path.join(app, 'apps/web'), logLevel: 'error', server: { host: '127.0.0.1', port: 0, hmr: false } });
let browser;
try {
  await server.listen();
  const origin = new URL(server.resolvedUrls.local[0]).origin;
  browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' });
  await Promise.all(['ar', 'en'].map(async locale => {
    const page = await browser.newPage({ deviceScaleFactor: 2, reducedMotion: 'reduce', timezoneId: 'Asia/Amman' });
    page.setDefaultTimeout(30000);
    await page.route(/^https?:\/\//, route => (new URL(route.request().url()).origin === origin ? route.continue() : route.abort()));
    await page.clock.setFixedTime(new Date('2026-11-21T08:00:00Z'));
    await page.addInitScript(({ locale }) => {
      localStorage.setItem('moeen.prefs', JSON.stringify({ state: { locale, theme: 'dark', layout: 'edge-to-edge', soundEnabled: false } }));
      localStorage.setItem('moeen.session', JSON.stringify({ state: { status: 'signed-in', onboarding: false } }));
    }, { locale });
    for (const name of names) {
      try { await capture(page, origin, locale, name, VIEWS[name]); } catch (error) { console.error(`${name} ${locale}: ${error.message.split('\n')[0]}`); process.exitCode = 1; }
    }
  }));
} finally {
  await browser?.close();
  await server.close();
}
