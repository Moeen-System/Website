// Draws the link preview cards (1200 x 630 JPEG, PNG on home) that the build asks for, into public/.
//
//   node scripts/build_link_previews.mjs          build the site, then draw new and changed cards
//   node scripts/build_link_previews.mjs --all    redraw every card
//
// Drawing needs Google Chrome and playwright-core. The Website has no dependencies, so
// playwright-core is borrowed from the App checkout beside this one (or DEER_APP_DIR), the
// same package the App's `pnpm preview_cards` uses. See docs/link_previews.md.
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, unlinkSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { card, compose } from './preview_layout.mjs';
import { CARD_FOLDER, CARD_SIZE, cardPath } from './link_previews.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const all = process.argv.includes('--all');
// --only=pricing,docs_ai draws just the cards whose file names contain one of the words.
const only = process.argv.find(arg => arg.startsWith('--only='))?.slice(7).split(',');
const out = root + CARD_FOLDER;
mkdirSync(out, { recursive: true });

execFileSync(process.execPath, [root + 'scripts/build_site.mjs'], { cwd: root, stdio: 'inherit' });
const list = JSON.parse(readFileSync(root + '.cache/link_previews.json', 'utf8'));
const recordFile = out + 'cards.json';
const record = existsSync(recordFile) ? JSON.parse(readFileSync(recordFile, 'utf8')) : {};
const todo = list.filter(card => (only ? only.some(word => card.file.includes(word) || word === card.spec.key) : all || record[card.file] !== card.hash || !existsSync(root + cardPath(card.file))));

function playwright() {
  const candidates = [process.env.DEER_APP_DIR, path.join(root, '../Moeen'), path.join(root, '../App')].filter(Boolean);
  for (const dir of candidates) {
    try { return createRequire(path.join(dir, 'package.json'))('playwright-core'); } catch {}
  }
  throw Error('playwright-core not found. Install the App checkout beside this one, or set DEER_APP_DIR to it.');
}

// ---- Drawing --------------------------------------------------------------------------

if (todo.length) {
  const { chromium } = playwright();
  const here = mkdtempSync(path.join(tmpdir(), 'deer_cards_'));
  const browser = await chromium.launch({ channel: 'chrome' });
  const tab = await browser.newPage({ viewport: CARD_SIZE, deviceScaleFactor: 1 });
  try {
    for (const { file, hash, spec } of todo) {
      const page = path.join(here, file + '.html');
      writeFileSync(page, card(spec));
      await tab.goto(pathToFileURL(page).href);
      await tab.evaluate(compose, spec);
      const output = cardPath(file);
      const format = file.endsWith('.png') ? { type: 'png' } : { type: 'jpeg', quality: 94 };
      await tab.screenshot({ path: root + output, ...format });
      record[file] = hash;
      console.log(`drew ${output}`);
    }
  } finally {
    await browser.close();
    rmSync(here, { recursive: true, force: true });
  }
}

// Cards for pages that no longer exist are removed.
const wanted = new Set(list.map(card => card.file));
for (const file of readdirSync(out)) {
  if (file.endsWith('.jpg') && !wanted.has(file)) { unlinkSync(out + file); delete record[file]; console.log(`removed ${CARD_FOLDER}${file}`); }
}
for (const file of Object.keys(record)) if (!wanted.has(file)) delete record[file];
writeFileSync(recordFile, JSON.stringify(Object.fromEntries(Object.entries(record).sort()), null, 1) + '\n');
console.log(`${todo.length} cards drawn, ${list.length} in all.`);
// The pages pick up new cards on the next build.
if (todo.length) execFileSync(process.execPath, [root + 'scripts/build_site.mjs'], { cwd: root, stdio: 'ignore' });
