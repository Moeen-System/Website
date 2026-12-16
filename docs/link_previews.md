# Deer link previews

The website and documentation share a generator for English and Arabic Open Graph and Twitter cards. Each page uses a 1200 × 630 image in its own language. Both sites serve preview images from deerapp.co.

- The homepage uses a centered Deer lockup framed by two halftone waves. It keeps the established paths `public/og_ar.png` and `public/og_en.png`.
- Hybrid agentic architecture uses the white lockup and a continuous line drawing on black.
- The remaining cards use the approved Chat composition, with a short headline, the localized lockup and a focused light product capture, illustration or icon. Pricing, roadmap and changelog use live build inputs for plans, upcoming modules and releases.
- The standard and architecture cards live in `public/og/<page>_<locale>.jpg`. The manifest in `public/og/cards.json` covers both the JPEG and PNG files.

## Drawing cards

Use Google Chrome and the App checkout’s `playwright-core` (`../App`, `../Moeen` or `DEER_APP_DIR`). For Arabic cards, install the licensed Thmanyah Sans Medium and Bold fonts on the rendering machine. Never copy them into the repository. The generator uses the local Inter font from Deer Brand with its OFL license.

```sh
node scripts/build_link_previews.mjs
node scripts/build_link_previews.mjs --all
node scripts/build_link_previews.mjs --only=product_chat,pricing,docs_ai
npm run build
```

The first command draws missing and changed cards. Use `--all` for a complete redraw or `--only` to match filenames or page keys. The generator builds the site, reads `.cache/link_previews.json`, draws the selected cards, removes retired JPEGs and builds again. Review the files at full size and at 360 × 189. Commit the rendered files and manifest alongside the source. A regular website build can use the committed images without Chrome or local fonts.

## Editing a card

1. In `scripts/preview_content.mjs`, choose a short English and Arabic headline. Use a vertical bar for an intentional line break. The optional third field selects a localized light capture. Pages without an override inherit the title and artwork from the page builder.
2. Use `scripts/preview_layout.mjs` for the composition. Its fingerprint and each card’s content, lockup and capture automatically determine which cards need redrawing. The supplied lockups, mobile cutouts, Chat block and Inter font in `scripts/preview_art` come from Deer Brand.
3. In `scripts/link_previews.mjs`, `previewCard` records the spec and returns the image and localized alt text for `seoHead`. Both documentation and website routes register cards through this function. A new page falls back to an existing visual until its own card is rendered.
