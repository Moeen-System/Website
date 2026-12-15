// Draws the link preview cards (1200 x 630 JPEG) that the build asks for, into public/og/.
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
import { fileURLToPath } from 'node:url';
import { CARD_FOLDER, CARD_SIZE } from './link_previews.mjs';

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
const todo = list.filter(card => (only ? only.some(word => card.file.includes(word)) : all || record[card.file] !== card.hash || !existsSync(out + card.file)));

function playwright() {
  const candidates = [process.env.DEER_APP_DIR, path.join(root, '../Moeen'), path.join(root, '../App')].filter(Boolean);
  for (const dir of candidates) {
    try { return createRequire(path.join(dir, 'package.json'))('playwright-core'); } catch {}
  }
  throw Error('playwright-core not found. Install the App checkout beside this one, or set DEER_APP_DIR to it.');
}

// ---- The card -------------------------------------------------------------------------

const icons = readFileSync(root + 'scripts/docs_icons.svg', 'utf8');
const esc = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const fileUrl = file => 'file://' + encodeURI(path.join(root, file));
const titleSize = title => (title.length <= 26 ? 58 : title.length <= 44 ? 50 : 42);

// The construction frame from the brand card, around a square holding an icon.
function iconArt(name) {
  const W = 236, U = 64;
  return `<svg class="art" viewBox="${-U} ${-U} ${W + U * 2} ${W + U * 2}" fill="none" aria-hidden="true">
  <defs><pattern id="hatch" width="12" height="12" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><path d="M0 0V12" class="hatch"/></pattern></defs>
  <rect x="${-U}" y="0" width="${U}" height="${W}" fill="url(#hatch)"/><rect x="${W}" y="0" width="${U}" height="${W}" fill="url(#hatch)"/>
  <rect x="0" y="${-U}" width="${W}" height="${U}" fill="url(#hatch)"/><rect x="0" y="${W}" width="${W}" height="${U}" fill="url(#hatch)"/>
  <rect x="${-U + 1}" y="${-U + 1}" width="${W + U * 2 - 2}" height="${W + U * 2 - 2}" class="frame"/>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${W - 1}" class="tile"/>
  <svg x="${W * 0.22}" y="${W * 0.22}" width="${W * 0.56}" height="${W * 0.56}" viewBox="0 0 24 24" class="glyph"><use href="#d-${esc(name)}"/></svg>
</svg>`;
}

function blocks(visual) {
  if (visual.kind === 'plans') return `<div class="blocks plans">${visual.items.map(item => `<div class="block">
    <span class="block__title">${esc(item.title)}</span>
    <span class="block__value" dir="ltr">${esc(item.value)}</span>
    <span class="block__note">${esc(item.note)}</span></div>`).join('')}</div>`;
  if (visual.kind === 'upcoming') return `<div class="blocks upcoming"><p class="blocks__label"><i aria-hidden="true"></i>${esc(visual.label)}</p>${visual.items.map(item => `<div class="chip">
    <i aria-hidden="true"></i><span>${esc(item.title)}</span></div>`).join('')}</div>`;
  return `<div class="blocks releases">${visual.items.map((item, index) => `<div class="block${index ? '' : ' block--latest'}">
    <span class="pill" dir="ltr">${esc(item.title)}</span><span class="block__date" dir="ltr">${esc(item.value)}</span>
    <span class="block__note">${esc(item.note)}</span></div>`).join('')}</div>`;
}

function visualHtml(visual) {
  if (visual?.type === 'shot' && /^public\/assets\/(app_shots|mobile)\//.test(visual.src)) {
    return `<div class="visual visual--product"><img src="${fileUrl(visual.src)}" alt=""></div>`;
  }
  if (visual?.type === 'shot') return `<div class="visual visual--shot"><div class="window"><img src="${fileUrl(visual.src)}" alt=""></div></div>`;
  if (visual?.type === 'blocks') return `<div class="visual visual--blocks">${blocks(visual)}</div>`;
  return `<div class="visual visual--icon">${iconArt(visual?.name ?? 'docs')}</div>`;
}

function card({ locale, eyebrow, title, description, visual, url }) {
  const ar = locale === 'ar';
  const address = String(url ?? '').replace(/^https:\/\//, '').replace(/\/$/, '');
  return `<!doctype html>
<html lang="${locale}" dir="${ar ? 'rtl' : 'ltr'}">
<head>
<meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=IBM+Plex+Sans+Arabic:wght@400;500;600&display=block" rel="stylesheet">
<style>
  * { box-sizing: border-box; margin: 0; }
  html, body { width: ${CARD_SIZE.width}px; height: ${CARD_SIZE.height}px; overflow: hidden; }
  body { position: relative; background: #131313; color: #FAFAFA; -webkit-font-smoothing: antialiased;
    font-family: ${ar ? '"IBM Plex Sans Arabic", "Inter"' : '"Inter", "IBM Plex Sans Arabic"'}, sans-serif; font-feature-settings: 'cv11', 'ss03'; }
  body::before { content: ""; position: absolute; inset: 0; opacity: .55;
    background-image: radial-gradient(circle, #333 1.2px, transparent 1.4px); background-size: 24px 24px;
    mask-image: radial-gradient(ellipse at ${ar ? '78%' : '22%'} 50%, #000 0, transparent 70%); }
  .sprite { position: absolute; width: 0; height: 0; }

  /* Construction guides, as on the brand card. */
  .rule { position: absolute; left: 0; right: 0; border-top: 1px solid #2A2A2A; }
  .rule.top { top: 72px; } .rule.bottom { bottom: 72px; }
  .post { position: absolute; top: 0; bottom: 0; border-left: 1px dashed #2A2A2A; }
  .post.a { left: 72px; } .post.b { right: 72px; }
  .cross { position: absolute; width: 9px; height: 9px; transform: translate(-50%, -50%); }
  .cross::before, .cross::after { content: ""; position: absolute; background: #6B6B6B; }
  .cross::before { left: 4px; top: 0; width: 1px; height: 9px; } .cross::after { top: 4px; left: 0; height: 1px; width: 9px; }

  .copy { position: absolute; top: 72px; bottom: 72px; inset-inline-start: 72px; width: 548px; padding-inline: 48px 8px;
    display: flex; flex-direction: column; justify-content: center; gap: 18px; }
  .eyebrow { display: flex; align-items: center; gap: 10px; font-size: 19px; font-weight: 500; color: #8F8F8F; white-space: nowrap; overflow: hidden; }
  .eyebrow i { flex: none; width: 8px; height: 8px; border-radius: 50%; background: #266DF0; box-shadow: 0 0 0 4px #266DF033; margin-inline-end: 4px; }
  .eyebrow b { font-weight: 500; color: #4D4D4D; }
  .eyebrow span:last-child { color: #D4D4D4; }
  h1 { font-weight: 510; letter-spacing: -0.02em; line-height: 1.1; text-wrap: balance;
    display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  :lang(ar) h1 { font-weight: 500; letter-spacing: 0; line-height: 1.38; }
  p.lead { font-size: 21px; line-height: 1.5; color: #A3A3A3; text-wrap: pretty;
    display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; }
  .address { margin-top: 6px; font: 500 16px/1 "Inter", sans-serif; color: #5C5C5C; letter-spacing: .01em; }
  :lang(ar) .address { text-align: right; }

  .visual { position: absolute; top: 72px; bottom: 72px; inset-inline-end: 112px; width: 424px; display: flex; align-items: center; justify-content: center; }
  .visual--product { inset-inline-end: 52px; width: 530px; }
  .visual--product img { width: 100%; height: auto; mix-blend-mode: lighten; }
  body:has(.visual--product) .eyebrow i { background: #D4D4D4; box-shadow: none; }
  /* Screenshots bleed past the guide and off the card's far edge. */
  .visual--shot { top: 0; bottom: 0; inset-inline-end: -150px; width: 690px; justify-content: flex-start; }
  .window { width: 100%; height: 430px; overflow: hidden; border-radius: 14px; border: 1px solid #333; background: #191919;
    box-shadow: 0 0 0 8px #FFFFFF08, 0 30px 80px #00000099; position: relative; }
  .window img { display: block; width: 100%; height: 100%; object-fit: cover; object-position: ${ar ? 'right' : 'left'} top; }
  .window::after { content: ""; position: absolute; inset: auto 0 0 0; height: 90px; background: linear-gradient(to bottom, #13131300, #131313E6); }

  .art { width: 400px; height: 400px; direction: ltr; }
  .hatch { stroke: #3D3D3D; stroke-width: 2.5; }
  .frame { stroke: #4D4D4D; stroke-width: 2; stroke-dasharray: 6 8; }
  .tile { fill: #171717; stroke: #333; stroke-width: 1; }
  .glyph { color: #FAFAFA; }
  .glyph * { stroke-width: 1.15; }

  .blocks { width: 100%; display: grid; gap: 14px; }
  .block { display: grid; grid-template-columns: 1fr auto; align-items: baseline; gap: 4px 16px; padding: 20px 24px;
    border: 1px solid #333; border-radius: 14px; background: #191919; }
  .block__title { font-size: 22px; font-weight: 500; }
  .block__value { font: 600 34px/1 "Inter", sans-serif; letter-spacing: -0.02em; grid-row: span 2; align-self: center; }
  .block__note { font-size: 17px; color: #8F8F8F; }
  .releases .block { grid-template-columns: auto 1fr; align-items: center; gap: 12px 16px; padding: 18px 22px; }
  .releases .block__note { grid-column: 1 / -1; font-size: 19px; color: #D4D4D4; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
  .block__date { font: 500 15px/1 "Inter", sans-serif; color: #6B6B6B; justify-self: end; }
  .pill { justify-self: start; font: 600 15px/1 "Inter", sans-serif; padding: 7px 10px; border-radius: 999px; border: 1px solid #333; color: #D4D4D4; }
  body:has(.releases) .eyebrow i { background: #D4D4D4; box-shadow: none; }
  .block--latest { border-color: #505050; background: #202020; }
  .block--latest .pill { border-color: #555; color: #FAFAFA; background: #333; }
  .upcoming { grid-template-columns: 1fr 1fr; }
  .chip { display: flex; align-items: center; gap: 12px; padding: 18px 20px; border: 1px dashed #3D3D3D; border-radius: 14px; background: #171717; font-size: 20px; font-weight: 500; }
  .chip i { flex: none; width: 8px; height: 8px; border-radius: 50%; border: 1.5px solid #8F8F8F; }
  .blocks__label { grid-column: 1 / -1; display: flex; align-items: center; gap: 10px; font-size: 17px; font-weight: 500; color: #8F8F8F; margin-bottom: 4px; }
  .blocks__label i { width: 8px; height: 8px; border-radius: 50%; background: #F5A524; box-shadow: 0 0 0 4px #F5A52426; }
</style>
</head>
<body>
<svg class="sprite" aria-hidden="true"><defs>${icons}</defs></svg>
<div class="rule top"></div><div class="rule bottom"></div><div class="post a"></div><div class="post b"></div>
<span class="cross" style="left:72px;top:72px"></span><span class="cross" style="left:1128px;top:72px"></span>
<span class="cross" style="left:72px;top:558px"></span><span class="cross" style="left:1128px;top:558px"></span>
${visualHtml(visual)}
<div class="copy">
  <p class="eyebrow"><i></i>${eyebrow.map(esc).map(part => `<span>${part}</span>`).join('<b>·</b>')}</p>
  <h1 style="font-size:${titleSize(title)}px">${esc(title)}</h1>
  ${description ? `<p class="lead">${esc(description)}</p>` : ''}
  <p class="address" dir="ltr">${esc(address)}</p>
</div>
</body>
</html>`;
}

// ---- Drawing --------------------------------------------------------------------------

if (todo.length) {
  const { chromium } = playwright();
  const here = mkdtempSync(path.join(tmpdir(), 'deer_cards_'));
  const browser = await chromium.launch({ channel: 'chrome' });
  const tab = await browser.newPage({ viewport: CARD_SIZE, deviceScaleFactor: 1 });
  try {
    for (const { file, hash, spec } of todo) {
      const page = path.join(here, file.replace(/\.jpg$/, '.html'));
      writeFileSync(page, card(spec));
      await tab.goto('file://' + page, { waitUntil: 'networkidle' });
      await tab.evaluate(() => document.fonts.ready);
      await tab.screenshot({ path: out + file, type: 'jpeg', quality: 86 });
      record[file] = hash;
      console.log(`drew ${CARD_FOLDER}${file}`);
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
