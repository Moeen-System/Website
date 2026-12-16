// Link preview cards: one 1200 x 630 image per page and language, shown when a deerapp.co or
// docs.deerapp.co link is shared. The page builders describe each card through seoHead();
// `node scripts/build_link_previews.mjs` draws the cards into public/og/. See docs/link_previews.md.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { coverFor } from './preview_content.mjs';
import { ORIGIN, basePath } from '../public/assets/locale_paths.js';

const root = fileURLToPath(new URL('../', import.meta.url));
export const CARD_FOLDER = 'public/og/';
export const CARD_SIZE = { width: 1200, height: 630 };
// Include the drawing code in the fingerprint. Copy and captures are tracked per card.
const template = createHash('sha256');
for (const source of ['preview_layout.mjs', 'preview_art/inter-latin-wght-normal.woff2', 'docs_icons.svg']) {
  template.update(readFileSync(new URL(source, import.meta.url)));
}
const designHash = template.digest('hex');

export const cardPath = file => file.endsWith('.png') ? 'public/' + file : CARD_FOLDER + file;

const cards = new Map();
let drawn;
const drawnCards = () => {
  if (!drawn) {
    try { drawn = JSON.parse(readFileSync(root + CARD_FOLDER + 'cards.json', 'utf8')); } catch { drawn = {}; }
  }
  return drawn;
};

// '/product/tasks/' is 'product_tasks'; the docs host shares the namespace under 'docs_'.
export function cardKey(path) {
  const route = basePath(path).replace(/^\/|\/$/g, '');
  return route ? route.replace(/[^a-z0-9]+/gi, '_').toLowerCase() : 'home';
}

// Registration is also used during a normal site build, without Chrome or local fonts.
export function previewCard({ path, locale, title, eyebrow, visual }) {
  const key = cardKey(path);
  const cover = coverFor({ key, locale, title, eyebrow, visual });
  const spec = { key, locale, ...cover };
  const file = key === 'home' ? `og_${locale}.png` : `${key}_${locale}.jpg`;
  const lockup = `scripts/preview_art/lockup_${locale}_${cover.design === 'architecture' ? 'white' : 'black'}.svg`;
  const digest = createHash('sha256').update(designHash).update(JSON.stringify(spec));
  digest.update(readFileSync(root + lockup));
  if (cover.visual?.type === 'shot') digest.update(readFileSync(root + cover.visual.src));
  const hash = digest.digest('hex').slice(0, 16);
  cards.set(file, { file, hash, spec: { ...spec, lockup } });
  const asset = cardPath(file);
  if (!existsSync(root + asset)) return null;
  const heading = cover.title.replaceAll('|', ' ');
  const imageAlt = [locale === 'ar' ? 'دير' : 'Deer', cover.label, heading]
    .filter((part, i, all) => part && all.indexOf(part) === i).join(' · ');
  return { image: ORIGIN + asset.slice('public'.length), imageAlt, ...CARD_SIZE };
}

/** Writes the list of cards the build asked for and reports any that need drawing. */
export async function writeCardList(out) {
  const list = [...cards.values()].sort((a, b) => a.file.localeCompare(b.file));
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, JSON.stringify(list, null, 1));
  const done = drawnCards();
  const missing = list.filter(card => !done[card.file]);
  const stale = list.filter(card => done[card.file] && done[card.file] !== card.hash);
  if (missing.length || stale.length) {
    console.warn(`Link preview cards: ${missing.length} missing, ${stale.length} out of date. Run node scripts/build_link_previews.mjs.`);
  }
  return { list, missing, stale };
}
