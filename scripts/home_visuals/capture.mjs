// Render homepage or product art from the same demo and tokens as the App brand gallery.
// DEER_APP_DIR=/path/to/App node scripts/home_visuals/capture.mjs [--products]
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { englishSamples } from './english.mjs';
import { arabicSamples, collectProducts } from './products.mjs';
import { makeScenes } from './scenes.mjs';

const root = fileURLToPath(new URL('../../', import.meta.url));
const app = path.resolve(process.env.DEER_APP_DIR || path.join(root, '../App'));
const requireApp = createRequire(path.join(app, 'package.json'));
const { chromium } = requireApp('playwright-core');
const { createServer } = await import(pathToFileURL(requireApp.resolve('vite')));
const products = process.argv.includes('--products');
const output = path.join(root, 'public/assets/app_shots', products ? 'products' : 'home');
const read = file => readFile(new URL(file, import.meta.url), 'utf8');

async function collect(page, origin, locale, theme) {
  const parts = {};
  const t = (ar, en) => locale === 'ar' ? ar : en;
  async function visit(route) {
    await page.goto(origin + route, { waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => document.querySelector('main')?.innerText.trim().length > 50);
    await page.evaluate(() => document.fonts.ready);
  }
  // Also refresh the full English views in the product pages that show these
  // same records. Retain the app's normal sidebar for the three hero captures.
  async function workspace(name, mainOnly = false) {
    if (products || locale !== 'en') return;
    // Keep the demo-only administrator shortcut out of public screenshots.
    await page.addStyleTag({ content: 'a[href="/settings/platform"] { display: none !important; }' });
    await page.evaluate(englishSamples, 'body');
    // The record panel is a sibling of main. Capture through its far edge.
    const x = mainOnly ? (await page.locator('main').boundingBox()).x : 0;
    const image = await page.screenshot({
      animations: 'disabled',
      clip: { x, y: 0, width: 1440 - x, height: 900 },
    });
    await saveCapture(page, image, name + '_en_' + theme, path.dirname(output));
  }
  const get = async (key, selector) => {
    const node = typeof selector === 'string' ? page.locator(selector).first() : selector;
    parts[key] = await node.evaluate(e => {
      const clone = e.cloneNode(true);
      for (const el of clone.querySelectorAll('input')) el.setAttribute('value', el.value);
      for (const el of clone.querySelectorAll('textarea')) el.textContent = el.value;
      return clone.outerHTML;
    });
  };
  await visit('/tasks');
  await page.getByRole('radio', { name: t('لوحة', 'Board'), exact: true }).click();
  await page.getByText('APP-144', { exact: true }).first().waitFor();
  await get('rail', '[data-sidebar-surface] nav');
  await get('tasks', 'main [data-page-frame]');
  await page.keyboard.press('ControlOrMeta+j');
  const ai = page.locator('[data-sheet-view="ai"]:visible');
  const composer = ai.getByRole('textbox');
  const prompt = t('أنشئ مهمة بعنوان راجع ملاحظات الإطلاق', 'Create a task titled Review launch notes');
  await composer.fill(prompt);
  await composer.press('Enter');
  const result = ai.locator('article[aria-label="AI"]').last();
  await result.getByText(t('راجع ملاحظات الإطلاق', 'Review launch notes'), { exact: false }).first().waitFor();
  await result.locator(':scope > .grid').first().waitFor();
  await get('created', result);
  await get('request', ai.getByText(prompt, { exact: true }).first());
  await visit('/chat?channel=c_product');
  for (const i of [1, 3, 4, 5]) await get('message' + i, '[data-message-id="m' + i + '"]');
  await get('chatTitle', 'main [data-page-nav-label][title^="#"]');
  await get('compose', 'main [data-page-content] form');
  await visit('/projects/p_app');
  await get('project', '[data-page-section] dl');
  await get('projectTitle', 'main h1');
  await visit('/settings/members');
  await get('invite', '[data-page-actions] button');
  await get('members', 'main table');
  await visit('/settings/mcp');
  await get('mcp', 'main table');
  await visit('/settings/audit');
  await get('audit', 'main table');
  await page.setViewportSize({ width: 1440, height: 900 });
  await visit('/crm/deals');
  await page.locator('main article').first().waitFor();
  await page.waitForFunction(() => !document.querySelector('main img[src*=".example/"]'));
  await get('pipeline', 'main [data-page-content]');
  await workspace('crm_board');
  if (!products && locale === 'en') {
    await page.locator('main article').filter({ hasText: 'UAE expansion' }).first().click();
    await page.locator('[data-sheet-record]:visible').first().waitFor();
    await page.waitForFunction(() => !document.querySelector('main img[src*=".example/"]'));
    await workspace('crm_record', true);
  }
  await visit('/crm/companies');
  await page.waitForFunction(() => !document.querySelector('main table img[src*=".example/"]'));
  await get('companies', 'main table');
  await workspace('crm_companies', true);
  await visit('/hr/leave');
  await get('leave', 'main [data-page-section] section > div > div');
  await visit('/hr/overview');
  await get('people', 'main [data-page-section]');
  await visit('/engineering/overview');
  await get('engineering', 'main [data-page-section]');
  await visit('/docs/recent');
  await get('docs', 'main table');
  await get('docNav', 'main [data-page-content] nav');
  await page.locator('main table tbody tr').first().getByText('مواصفات: تسجيل الدخول بالجوال', { exact: true }).click();
  await page.locator('main .doc-prose').first().waitFor();
  await get('docPage', 'main header:has(+ .doc-editor)');
  await get('docBody', 'main .doc-editor');
  if (!products && locale === 'en') {
    await visit('/docs/recent');
    await page.locator('main table tbody tr').first().waitFor();
    await workspace('docs_recent');
  }
  await visit('/mail');
  await get('mailTitle', '[data-page-subject] h1');
  await get('mailButtons', 'main [data-page-toolbar] [role="group"]');
  await get('mail', 'main [data-page-content] article');
  if (!products && locale === 'en') {
    const subject = 'Notes on the annual plan proposal';
    await page.getByText(subject, { exact: true }).first().click();
    await page.getByRole('heading', { name: subject, exact: true }).first().waitFor();
    await workspace('mail_read');
  }
  await page.setViewportSize({ width: 1450, height: 960 });
  if (products) {
    await collectProducts({ page, visit, get, t, locale });
    return parts;
  }
  // The company knowledge editor is a cloud-only setting. Use the existing
  // localized screen rather than trying to open a customer's workspace.
  const source = path.join(root, 'public/assets/shots2/setup_company_' + locale + '_' + theme + '.png');
  parts.company = (await readFile(source)).toString('base64');
  return parts;
}

async function saveCapture(page, image, name, folder) {
  const webp = await page.evaluate(async data => {
    const img = new Image();
    img.src = 'data:image/png;base64,' + data;
    await img.decode();
    const surface = document.createElement('canvas');
    surface.width = img.width;
    surface.height = img.height;
    surface.getContext('2d').drawImage(img, 0, 0);
    return surface.toDataURL('image/webp', 0.96).split(',')[1];
  }, image.toString('base64'));
  await writeFile(path.join(folder, name + '.webp'), Buffer.from(webp, 'base64'));
}

async function render(browser, origin, locale, theme) {
  const page = await browser.newPage({
    viewport: { width: 1450, height: 960 }, deviceScaleFactor: 2,
    reducedMotion: 'reduce', timezoneId: 'Asia/Amman',
  });
  page.setDefaultTimeout(45000);
  await page.route(/^https?:\/\//, route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort());
  await page.clock.setFixedTime(new Date('2026-11-21T08:00:00Z'));
  await page.addInitScript(({ locale, theme }) => {
    localStorage.setItem('moeen.prefs', JSON.stringify({ state: { locale, theme, layout: 'edge-to-edge', soundEnabled: false } }));
    localStorage.setItem('moeen.session', JSON.stringify({ state: { status: 'signed-in', onboarding: false } }));
  }, { locale, theme });
  const parts = await collect(page, origin, locale, theme);
  if (await page.getAttribute('html', 'lang') !== locale ||
      await page.locator('html').evaluate(el => el.classList.contains('dark')) !== (theme === 'dark')) {
    throw Error('Unexpected demo locale or theme');
  }
  await page.addStyleTag({ content: await read('./studio.css') });
  const scenes = await page.evaluate(makeScenes, { parts, locale, products });
  for (const [name, { width, height, html }] of Object.entries(scenes)) {
    await page.evaluate(async ({ name, width, height, html }) => {
      const canvas = document.createElement('div');
      canvas.id = 'home-art';
      canvas.dataset.name = name;
      canvas.style.width = width + 'px';
      canvas.style.height = height + 'px';
      canvas.innerHTML = html;
      document.body.append(canvas);
      await document.fonts.ready;
      await Promise.all([...canvas.querySelectorAll('img')].map(image => image.decode()));
    }, { name, width, height, html });
    if (locale === 'en') await page.evaluate(englishSamples, '#home-art');
    else if (products) await page.evaluate(arabicSamples);
    const canvas = page.locator('#home-art');
    const image = await canvas.screenshot({ animations: 'disabled', omitBackground: true });
    await saveCapture(page, image, name + '_' + locale + '_' + theme, output);
    await canvas.evaluate(el => el.remove());
  }
  await page.close();
  console.log(locale, theme, Object.keys(scenes).length, 'compositions');
}

process.env.VITE_API_MODE = 'demo';
const server = await createServer({ root: path.join(app, 'apps/web'), server: { host: '127.0.0.1', port: 0, hmr: false } });
let browser;
try {
  await server.listen();
  const origin = new URL(server.resolvedUrls.local[0]).origin;
  await mkdir(output, { recursive: true });
  browser = await chromium.launch({ channel: 'chrome' });
  for (const theme of ['dark', 'light']) {
    await Promise.all(['en', 'ar'].map(locale => render(browser, origin, locale, theme)));
  }
} finally {
  await browser?.close();
  await server.close();
}
