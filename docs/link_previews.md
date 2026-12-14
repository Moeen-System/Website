# Link previews

Every page has its own 1200 x 630 card in Arabic and English, shown when a deerapp.co or docs.deerapp.co link is shared in WhatsApp, Slack, X, LinkedIn, iMessage or a search result. Each address shows the card in its own language.

## The cards

| Page | Card |
| --- | --- |
| Home | The brand card, `public/og_ar.png` and `public/og_en.png`, generated in Moeen-System/App with `pnpm preview_cards`. Copy both files here after regenerating them. |
| Product and AI pages | The headline and lead beside the complete dark artwork selected in `site_content.js`. Mac and Integrations use the matching blocks from the visual library. |
| Blog articles | The article headline and lead beside its screenshot. |
| Pricing | The Free, Plus and Pro plans with their seat prices, from `plans` in `product_content.js`. |
| Roadmap | The upcoming modules, marked Coming soon. |
| Changelog | The three latest releases from the App changelog feed. |
| Company pages and Blog | The page's icon in the brand construction frame. |
| Docs pages | The page title and description with the page's first screenshot, or its icon. |

Every card uses the brand card's construction: the dark ground, the dot grid, the guide rules and crosses, Inter and IBM Plex Sans Arabic. The address at the bottom names the page.

Cards live in `public/og/` as `<page>_<language>.jpg` (for example `product_tasks_ar.jpg`, `docs_workspace_tasks_en.jpg`) and are served from `https://deerapp.co/og/` for both hosts. `public/og/cards.json` records what each card was drawn from.

## Drawing them

```sh
node scripts/build_link_previews.mjs            # draws new and changed cards
node scripts/build_link_previews.mjs --all      # redraws every card
node scripts/build_link_previews.mjs --only=pricing,docs_ai
```

The script builds the site, reads the list of cards the pages asked for (`.cache/link_previews.json`), draws the ones that changed with Google Chrome, removes cards for pages that no longer exist and builds again so the pages point to the new files. The Website has no dependencies, so drawing borrows `playwright-core` from the App checkout beside this one (`../Moeen` or `../App`, or set `DEER_APP_DIR`).

A card changes when its page's title, description, section or screenshot changes, or when the drawing changes (bump `CARD_TEMPLATE` in `scripts/link_previews.mjs`). The build then warns `Link preview cards: … out of date`; draw them and commit `public/og/` with the change. Until a card is drawn, its page keeps the site card, so a missing card never breaks a page.

## Where the code is

- `scripts/link_previews.mjs`: card names, what each card shows and whether it is current. `seoHead()` in `scripts/seo.mjs` asks it for the page's card through its `preview` option.
- `scripts/build_product_pages.mjs` (`cardFor`) and `scripts/build_docs.mjs` describe the website and docs cards.
- `scripts/build_link_previews.mjs`: the drawing.
