// Link preview cards: one 1200 x 630 image per page and language, shown when a deerapp.co or
// docs.deerapp.co link is shared. The page builders describe each card through seoHead();
// `node scripts/build_link_previews.mjs` draws the cards into public/og/. See docs/link_previews.md.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { ORIGIN, basePath } from '../public/assets/locale_paths.js';

const root = fileURLToPath(new URL('../', import.meta.url));
export const CARD_FOLDER = 'public/og/';
export const CARD_SIZE = { width: 1200, height: 630 };
// Bump when the card drawing in build_link_previews.mjs changes, so every card is redrawn.
export const CARD_TEMPLATE = 2;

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

// A screenshot is part of the card, so a new capture redraws it.
function fingerprint(visual) {
  if (visual?.type !== 'shot') return null;
  try { return statSync(root + visual.src).size; } catch { return 'missing'; }
}

/**
 * Registers the card for one page in one language and returns its image, or null when the
 * card has not been drawn yet (the page then keeps the site-wide card).
 * visual: { type: 'shot', src } | { type: 'icon', name } | { type: 'blocks', kind, items }
 */
export function previewCard({ path, locale, eyebrow, title, description, visual, url, alt }) {
  const key = cardKey(path);
  const file = `${key}_${locale}.jpg`;
  const spec = { key, locale, eyebrow, title, description, visual, url };
  const hash = createHash('sha256').update(JSON.stringify([CARD_TEMPLATE, spec, fingerprint(visual)])).digest('hex').slice(0, 16);
  cards.set(file, { file, hash, spec });
  if (!existsSync(root + CARD_FOLDER + file)) return null;
  return { image: `${ORIGIN}/og/${file}`, imageAlt: alt ?? title, ...CARD_SIZE };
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
