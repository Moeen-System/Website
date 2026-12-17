# Deer link previews

Each indexable website and documentation page has a 1200 × 630 Open Graph and X card in both languages. The two hosts use the same images on deerapp.co. The homepage uses `public/og_ar.png` and `public/og_en.png`. Other cards live in `public/og/<page>_<locale>.jpg`. The image URLs include the per-card version in `public/og/cards.json` so crawlers can pick up a new image when they refresh the page.

## Art direction

Use a white Deer lockup on black. Keep the title short enough to read at 360 × 189. Arabic uses the Arabic lockup, right alignment and a localized capture. The drawing code reflects only the abstract line artwork.

- The homepage centers the signature between two waves.
- Product and team covers pair the page name with a dark interface detail or phone photograph. The localized WebPs under `scripts/preview_art/noir` come from Deer Brand's Desktop Noir macro collection and High Class focus examples. Other captures come from the site's existing product and Mobile Noir assets.
- Documentation uses the article title and a fan of lines that changes by chapter. Comparison, company and information pages use short titles with folded line artwork. Pricing, changelog and roadmap covers use enduring page names so amounts and release details stay on the page.

## Rendering

Use Chrome, the App checkout’s `playwright-core` and locally installed Thmanyah Sans Medium and Bold. Set `DEER_APP_DIR` for a separate App checkout and use the website’s normal `WAITLIST_API_URL` for the build. Keep the licensed Arabic fonts local. The Inter face in `scripts/preview_art` includes its OFL license.

```sh
node scripts/build_link_previews.mjs
node scripts/build_link_previews.mjs --all
node scripts/build_link_previews.mjs --only=product_chat,pricing,docs_ai
npm run build
```

The first command builds the site, reads `.cache/link_previews.json`, draws missing and changed cards, removes retired JPEGs and rebuilds the pages. Use `--all` for a complete redraw or `--only` to match filenames or page keys. Commit the images and manifest with the source. A regular website build serves the committed images without Chrome or local fonts.

Edit the short titles and asset choices in `scripts/preview_content.mjs`. An optional vertical bar forces a line break. The layout, typography and line drawings live in `scripts/preview_layout.mjs`. Review both languages at full size and thumbnail size. Check the card count against the two sitemaps and confirm the build reports no stale cards.
