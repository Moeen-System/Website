// Draws the visuals shown in the docs from the App's demo workspace.
//
//   DEER_APP_DIR=/path/to/App node scripts/build_docs_views.mjs            every visual
//   DEER_APP_DIR=/path/to/App node scripts/build_docs_views.mjs tasks mail only these visuals
//
// Each visual is a scene from docs_scenes.mjs, drawn in Arabic and English, for wide screens and
// for phones. The caption under it is live text on the page (see docs/docs_site.md).
// The App checkout needs its dependencies. Chrome is used unless CHROME_PATH names a browser.
import { createRequire } from 'node:module';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { englishSamples } from './home_visuals/english.mjs';
import { SCENES } from './docs_scenes.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const app = path.resolve(process.env.DEER_APP_DIR || path.join(root, '../App'));
const requireApp = createRequire(path.join(app, 'package.json'));
const { chromium } = requireApp('playwright-core');
const { createServer } = await import(pathToFileURL(requireApp.resolve('vite')));

const output = root + 'public/assets/docs_views/';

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

async function translate(page, selector) {
  await page.evaluate(({ words, selector }) => {
    const walk = document.createTreeWalker(document.querySelector(selector), NodeFilter.SHOW_TEXT);
    while (walk.nextNode()) for (const [ar, en] of Object.entries(words)) if (walk.currentNode.data.includes(ar)) {
      walk.currentNode.data = walk.currentNode.data.replace(ar, en);
      walk.currentNode.parentElement.dir = 'ltr';
    }
  }, { words: ENGLISH, selector });
  await page.evaluate(englishSamples, selector);
}

async function save(page, png, file) {
  const webp = await page.evaluate(async data => {
    const img = new Image();
    img.src = 'data:image/png;base64,' + data;
    await img.decode();
    const surface = document.createElement('canvas');
    surface.width = img.width; surface.height = img.height;
    surface.getContext('2d').drawImage(img, 0, 0);
    return surface.toDataURL('image/webp', 0.9).split(',')[1];
  }, png.toString('base64'));
  await writeFile(`${output}${file}.webp`, Buffer.from(webp, 'base64'));
}

// Draws one scene over the App page, so the pieces keep the App's own styles and fonts.
async function draw(page, origin, locale, name) {
  const scene = SCENES[name];
  const t = (ar, en) => (locale === 'ar' ? ar : en);
  const visit = async route => {
    await page.goto(origin + route, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.querySelector('main')?.innerText.trim().length > 30);
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(500);
  };
  await page.setViewportSize({ width: 1440, height: 900 });
  await visit('/');
  const parts = await scene.parts?.({ page, t, visit });
  const logo = await readFile(root + 'public/assets/brand/mark_black.svg', 'utf8');
  for (const [suffix, width, height] of [['', 744, 400], ['_phone', 350, scene.phone ?? 400]]) {
    await page.evaluate(({ markup, css, width, height, sign }) => {
      document.getElementById('docs-art')?.remove();
      const art = document.createElement('div');
      art.id = 'docs-art';
      art.style.cssText = `position:fixed;top:0;left:0;z-index:2147483647;width:${width}px;height:${height}px;overflow:hidden;background:#141414;container:art / inline-size;--s:${sign}`;
      art.innerHTML = `<style>#docs-art * { animation: none !important; transition: none !important } #docs-art .hidden { display: flex !important }${css}</style><div class="scene" style="position:absolute;inset:0">${markup}</div>`;
      document.body.append(art);
    }, { markup: scene.html(parts, t, { logo }), css: scene.css, width, height, sign: locale === 'ar' ? -1 : 1 });
    if (locale === 'en') await translate(page, '#docs-art');
    await page.evaluate(() => Promise.all([...document.querySelectorAll('#docs-art img')].map(img => img.decode().catch(() => {}))));
    await save(page, await page.locator('#docs-art').screenshot({ animations: 'disabled' }), `${name}${suffix}_${locale}`);
  }
}

const only = process.argv.slice(2);
const names = Object.keys(SCENES).filter(name => !only.length || only.includes(name));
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
      try { await draw(page, origin, locale, name); } catch (error) { console.error(`${name} ${locale}: ${error.message.split('\n')[0]}`); process.exitCode = 1; }
    }
  }));
} finally {
  await browser?.close();
  await server.close();
}
