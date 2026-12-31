// Full-page demo screens for the homepage module cards.
// DEER_APP_DIR=/path/to/App node scripts/home_visuals/modules/capture.mjs /absolute/output/folder [name,name]
import { createRequire } from 'node:module';
import { pathToFileURL } from 'node:url';
import { mkdir } from 'node:fs/promises';
import path from 'node:path';
import { englishSamples } from '../english.mjs';

const app = path.resolve(process.env.DEER_APP_DIR || '../App');
const output = path.resolve(process.argv[2]);
const only = process.argv[3]?.split(',');
const requireApp = createRequire(path.join(app, 'package.json'));
const { chromium } = requireApp('playwright-core');
const { createServer } = await import(pathToFileURL(requireApp.resolve('vite')));

const screens = {
  chat: { route: '/chat?channel=c_product', phone: ['عمر الزهراني', 'Omar Al-Zahrani'] },
  calls: { route: '/meetings', theme: 'dark', async act(page, t) { await page.getByRole('tab', { name: t('القادمة', 'Agenda') }).first().click(); } },
  meetings: { route: '/meetings', today: '2026-11-03T08:00:00Z' },
  mail: { route: '/mail', async act(page, t) {
    // The English page shows a message that was written in English.
    if (t(1, 0)) return;
    await page.setViewportSize({ width: 1440, height: 900 }); // The message list needs the room.
    const subject = 'Notes on the annual plan proposal';
    await page.getByText(subject, { exact: true }).first().evaluate(el => el.click()); // The list keeps moving, so skip the pointer.
    await page.getByRole('heading', { name: subject, exact: true }).first().waitFor();
    await page.setViewportSize({ width: 760, height: 560 });
  } },
  tasks: { route: '/tasks', card: 'main article:has-text("APP-144")', async act(page, t) {
    await page.locator('main').getByRole('button', { name: t('قائمة', 'List') }).first().click();
    await page.locator('[role^="menuitem"]').filter({ hasText: t('لوحة', 'Board') }).first().click();
    await page.locator('main article').first().waitFor();
    await page.keyboard.press('Escape');
  } },
  projects: { route: '/projects/p_app' },
  docs: { route: '/docs/recent', theme: 'dark', async act(page) {
    await page.locator('main').getByText('مواصفات: تسجيل الدخول بالجوال').last().click();
    await page.locator('main .doc-prose').first().waitFor();
  } },
  files: { route: '/data', height: 900, async act(page) {
    await page.getByText('ملفات الإطلاق').or(page.getByText('Launch assets')).first().waitFor({ state: 'attached' });
  } },
  crm: { route: '/crm/deals', theme: 'dark', async act(page) { await page.locator('main article').first().waitFor(); } },
  people: { route: '/hr/overview', phone: ['يحتاج إلى انتباهك', 'Needs your attention'] },
  engineering: { route: '/engineering/overview', height: 900 },
  ai: { route: '/tasks', phone: ['سأنشئ المهمة', 'I will create the task'], theme: 'dark', async act(page, t) {
    await page.keyboard.press('ControlOrMeta+j');
    const ai = page.locator('[data-sheet-view="ai"]:visible');
    const box = ai.getByRole('textbox');
    await box.fill(t('أنشئ مهمة بعنوان راجع ملاحظات الإطلاق', 'Create a task titled Review launch notes'));
    await box.press('Enter');
    const result = ai.locator('article[aria-label="AI"]').last();
    await result.locator(':scope > .grid').first().waitFor();
  } },
};

// Sample text the shared helper leaves in Arabic: a document's title field and a page preview.
function remaining() {
  const words = {
    'مواصفات: تسجيل الدخول بالجوال': 'Mobile sign-in spec',
    'الحضور: سارة، عمر، يوسف، هند.': 'Present: Sara, Omar, Yousef, Hind.',
    'ما اتفقنا عليه': 'What we agreed',
    'ننهي ربط «مدى» قبل نهاية الأسبوع.': 'Finish the Mada integration this week.',
    'يراجع يوسف تجربة تسجيل الدخول مع فريق الدعم.': 'Yousef reviews sign-in with Support.',
    'بنود العمل': 'Action items',
  };
  const swap = text => Object.entries(words).reduce((t, [ar, en]) => t.replace(ar, en), text);
  // The page header puts the last word in its own span.
  for (const ending of document.querySelectorAll('[data-page-nav-ending]')) {
    const label = ending.parentElement, text = swap(label.textContent);
    if (text !== label.textContent) { label.textContent = text; label.dir = 'ltr'; }
  }
  const nodes = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let node;
  while ((node = nodes.nextNode())) { const text = swap(node.data); if (text !== node.data) { node.data = text; const block = node.parentElement.closest('[dir]'); if (block && block !== document.documentElement) block.dir = 'ltr'; } }
  for (const field of document.querySelectorAll('textarea, input')) { const text = swap(field.value); if (text !== field.value) { field.value = text; field.dir = 'ltr'; } }
}

const statusBar = 54;

// A phone's status bar above the captured app. The renderer draws the camera cutout.
// Content between the app's header and the text in "from" is scrolled away.
async function withStatusBar(page, shot, locale, theme, from) {
  const ink = theme === 'dark' ? '#fff' : '#000';
  const header = 48, start = await page.getByText(from).evaluateAll((all, below) => Math.min(...all.map(el => el.getBoundingClientRect().top).filter(top => top > below)), header) - 12;
  if (!Number.isFinite(start)) throw new Error(`No text to start from: ${from}`);
  await page.unrouteAll();
  await page.setViewportSize({ width: 390, height: 844 });
  await page.setContent(`<body style="margin:0;"><div dir="${locale === 'ar' ? 'rtl' : 'ltr'}" style="height:${statusBar}px;box-sizing:border-box;padding:8px 36px 0;display:flex;justify-content:space-between;align-items:center;font:600 17px system-ui,sans-serif;color:${ink}"><span>9:41</span><svg width="27" height="13" viewBox="0 0 27 13" fill="none"><rect x=".5" y=".5" width="23" height="12" rx="3.8" stroke="${ink}" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2.5" fill="${ink}"/></svg></div>${[[0, header], [start, 844 - statusBar - header]].map(([y, h]) => `<div style="height:${h}px;overflow:hidden"><img style="display:block;width:390px;margin-top:${-y}px" src="data:image/png;base64,${shot.toString('base64')}"></div>`).join('')}</body>`);
  // Continue the color of the app's own header.
  await page.evaluate(async () => {
    const image = document.images[0], canvas = document.createElement('canvas'), pen = canvas.getContext('2d');
    await image.decode();
    pen.drawImage(image, image.naturalWidth / 2, 8, 1, 1, 0, 0, 1, 1);
    document.body.style.background = `rgb(${[...pen.getImageData(0, 0, 1, 1).data].slice(0, 3)})`;
  });
}

async function capture(browser, origin, locale, name) {
  // Some cards show the app in its dark theme, on a phone, or one card of it alone.
  const { route, act, today = '2026-11-21T08:00:00Z', height = 560, theme = 'light', phone, card } = screens[name];
  const page = await browser.newPage({ viewport: phone ? { width: 390, height: 1200 } : { width: 760, height }, deviceScaleFactor: card ? 6 : phone ? 4 : 3, isMobile: !!phone, hasTouch: !!phone, reducedMotion: 'reduce', timezoneId: 'Asia/Amman' });
  page.setDefaultTimeout(10000);
  await page.route(/^https?:\/\//, r => new URL(r.request().url()).origin === origin ? r.continue() : r.abort());
  await page.clock.setFixedTime(new Date(today));
  await page.addInitScript(({ locale, theme }) => {
    localStorage.setItem('moeen.prefs', JSON.stringify({ state: { locale, theme, layout: 'edge-to-edge', soundEnabled: false, sidebarCollapsed: true } }));
    localStorage.setItem('moeen.session', JSON.stringify({ state: { status: 'signed-in', onboarding: false } }));
  }, { locale, theme });
    try {
      await page.goto(origin + route, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => document.querySelector('main')?.innerText.trim().length > 50);
      await page.mouse.move(420, 2);
      await act?.(page, (ar, en) => locale === 'ar' ? ar : en);
      await page.evaluate(() => document.fonts.ready);
      await page.waitForTimeout(400);
      // The demo administrator shortcut and build number are not part of the product view.
      await page.addStyleTag({ content: 'a[href="/settings/platform"] { display: none !important; }' });
      if (locale === 'en') await page.evaluate(englishSamples, 'body').catch(e => console.log(name, e.message.slice(0, 300)));
      await page.evaluate(() => document.activeElement?.blur());
      if (locale === 'en') await page.evaluate(remaining);
      await page.mouse.move(420, 2); // Away from the edge, where the hidden sidebar slides out.
      await page.waitForTimeout(300);
      if (locale === 'en') await page.evaluate(remaining); // The page header redraws after the first pass.
      const file = path.join(output, `${name}_${locale}.png`);
      if (card) { await page.locator(card).first().screenshot({ path: file, animations: 'disabled' }); return; }
      if (phone) await withStatusBar(page, await page.screenshot({ animations: 'disabled' }), locale, theme, phone[locale === 'ar' ? 0 : 1]);
      await page.screenshot({ path: file, animations: 'disabled' });
    } catch (e) { console.log('FAILED', name, locale, theme, e.message.slice(0, 300)); process.exitCode = 1; }
    finally { await page.close(); }
}

process.env.VITE_API_MODE = 'demo';
const server = await createServer({ root: path.join(app, 'apps/web'), server: { host: '127.0.0.1', port: 0, hmr: false } });
let browser;
try {
  await server.listen();
  const origin = new URL(server.resolvedUrls.local[0]).origin;
  await mkdir(output, { recursive: true });
  browser = await chromium.launch({ channel: 'chrome' });
  const jobs = Object.keys(screens).filter(name => !only || only.includes(name)).flatMap(name => [['ar', name], ['en', name]]);
  await capture(browser, origin, ...jobs.shift()); // Let vite finish its first bundle before loading pages in parallel.
  await Promise.all(Array.from({ length: 4 }, async () => { while (jobs.length) await capture(browser, origin, ...jobs.shift()); }));
} finally { await browser?.close(); await server.close(); }
