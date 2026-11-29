# Deer website

The website is published separately from Moeen-System/App. It uses the supplied Deer artwork, bilingual copy and the same color modes.

Run `node scripts/build_site.mjs`. It uses the public `WAITLIST_API_URL` from the environment, whose origin is the App that serves the roadmap and changelog feeds, fills Arabic copy for the first static render and emits `dist/`. Render builds omit the fictional logo and testimonial sections and the standalone Thmanyah files used by the local preview. `WEB_PORT` is only for local preview.

Production reads the project owner's Thmanyah Sans webfont bundle from the Render secret file `thmanyah_webfonts.json`. Its three keys are `400`, `500` and `600 700`, each containing a base64-encoded WOFF2 face. The build combines the faces into one same-origin package that starts downloading in the head of the homepage, and product pages. The shared font stack prefers an installed Thmanyah Sans face, then the packaged font, then IBM Plex Sans Arabic. If the package finishes after an Arabic page has painted, the page keeps the font it started with. Keep the bundle out of Git. See the [Thmanyah font license](https://font.thmanyah.com/licenses).

The website has no waitlist. Sign-up is open, so every call to action reads "جرّب دير" (Try Deer) and opens the App's sign-up at `https://app.deerapp.co/signup`, and the footer offers Create account and Sign in. `/waitlist` and `/waitlist/` redirect to the same sign-up page, through `render.yaml` and a static fallback page, so shared links keep working. The App still owns the public `settings.join_waitlist` action and the existing registrations; the website no longer calls it.

Hosting uses the existing Render static site. The Deer cutover targets `deerapp.co` and redirects `www.deerapp.co` to the apex. The canonical workspace origin is `app.deerapp.co`. Verify DNS and TLS before publishing the new website links. The old publication record below documents the previous domain.


## Public product pages

The landing page and public product pages use the same navigation. Edit the route list, menu order, and bilingual feature and company copy in `public/assets/site_content.js`. The build emits the Product, AI, Company, Blog, Docs, Pricing, Roadmap and Changelog routes. Public pages use the site's saved language and theme and support direct links with `?lang=ar` or `?lang=en`. Docs is a separate dark-only section with its own layout, search and bilingual Markdown content; see [docs_site.md](docs_site.md).

Feature, company and article copy lives in `public/assets/page_story_content.js`. Their compositions are rendered in `public/assets/product_content.js` and styled in `public/assets/product_pages.css`. Match the section order to how people work with the feature. Use demo workspace captures with Arabic and English light and dark variants when a screenshot illustrates the workflow. Use the shared 1px media outline for screenshot frames. In transparent illustrations, apply the same edge to the panels during capture so the empty canvas stays transparent. Use the App repository's capability docs to verify product claims before publishing.

- **Pricing** mirrors the Free, Plus and Pro seat rates from [App billing](https://github.com/Moeen-System/App/blob/main/docs/billing.md) in `public/assets/product_content.js`. Plus offers private group support via WhatsApp, Slack and Deer seven days a week. Pro includes Plus and links to the team email for feature requests. Both plans list the website's upcoming use cases and the App roadmap's standalone editors, CRM, Engineering and Automations with a Soon label. [App roadmap](https://github.com/Moeen-System/App/blob/main/docs/roadmap.md)
- **Lifetime** is a one-time $5,000 website offer with lifetime updates and support. Its button opens a plan inquiry to the Deer team. The recurring plan buttons link to enrollment, and the annual calculator uses the seat-based rates.
- **Calculator rates** use reference USD prices per seat per month with annual billing. Asana Starter is $10.99, Trello Standard is $5, Linear Basic is $10, Google Workspace Starter is $7, and Claude Team Standard is $20. Visitors select the apps they pay for and can edit every rate. A selected AI app uses the Pro rate. [Asana](https://asana.com/pricing), [Trello](https://trello.com/pricing), [Linear](https://linear.app/pricing), [Google Workspace](https://workspace.google.com/pricing.html), [Claude](https://claude.com/pricing)
- **Display currency** defaults to SAR for Saudi Arabia, JD for Jordan and USD elsewhere, using the country code from the same-origin Cloudflare trace endpoint. The selector saves manual choices in browser storage. USD cents remain the source for plan prices and calculator reference rates. Local equivalents use 3.75 SAR and 0.709 JD per USD, rounded to the nearest whole unit for display. Editing a calculator price uses the selected currency. [Cloudflare endpoint](https://developers.cloudflare.com/fundamentals/reference/cdn-cgi-endpoint/), [Saudi Central Bank](https://sama.gov.sa/en-US/Currency/FinExc/pages/currency.aspx), [Central Bank of Jordan](https://www.cbj.gov.jo/en/Pages/foreignexchangerates)
- **Roadmap** uses `/roadmap.json` on the app origin. It renders an initial copy at build time and fetches the feed on load, every minute while visible, and when the page becomes visible again. The feed identifies saved data when GitHub sync is unavailable.
- **Changelog** reads `/changelog/releases.json` on the app origin at build time. Image-only cards use the App's original feature screenshots and crop regions. Refresh the local screenshots with `node scripts/build_changelog_captures.mjs ../Moeen`, which uses Git and the WebP encoder `cwebp`. The workspace-agents release has its own bilingual, theme-aware capture so product page updates do not change the release image. Rebuild the website to import new release notes from the App.
- **Contribution calendar** on About and Changelog shows the 365 days ending on the latest recorded App commit. Each square is one calendar day and its shade reflects the number of commits. Refresh the shared daily counts from the App checkout with `node scripts/build_commit_log.mjs ../Moeen`.

The app origin comes from `WAITLIST_API_URL`. Support, feature requests and plan inquiries use the `team@deerapp.co` mailbox listed in Spacemail. `TEAM_EMAIL` can override that public address.

### Brain update

The 28 November 2026 website changes document the Plus support channels and schedule, Pro feature requests, upcoming modules and the one-time Lifetime offer above. The follow-up release documents display currencies and rounding, the Resources menu, daily contribution counts, and the current App screenshots and font loading. The connected Brain exposes only the Operations workspace and returned no matching source for the website. Reconciliation of the website brand and canonical domains into the Deer Brain remains pending an authorized writable destination.

## Website copy

Use Deer’s Arabic natural writing skill from the App repository at `.agents/skills/arabic_natural_writing/SKILL.md` for Arabic on every website page. Draft from meaning, keep product terms consistent with the glossary, and make sure the English version makes the same claims. Check both reading directions after editing.

The built-in AI is called AI in both languages. Export its black square bot from the App repository with `node scripts/build_brand.mjs` and use `brand/logo/brain/ai_bot.svg` for the website avatar. Use release-matched demo captures across the site. The Deer screenshots use the fictional Madar workspace from App Beta 0.43, including Claude's [AI file-reading release](https://github.com/Moeen-System/App/pull/218). They include Arabic and English variants in light and dark. The two Chat product captures show App `0.43.1-beta.1`, including the merged section and channel label. The release screenshots preserve their historical source versions.

Use the App design-system illustrations for the navigation, company cards and pricing plans. From the App checkout, run `node scripts/build_brand.mjs --navigation-dir=<website-checkout>/public/assets/iso`. Then run `node scripts/build_iso.mjs <app-checkout>` from the website checkout to copy the Records, Projects and Workflow scenes for the Free, Plus and Pro cards. Commit the light and dark exports together.

Use the rounded glyphs registered in the App repository’s `packages/ui/src/components/icon.tsx` for website controls and feature icons. The static pages embed those shapes as SVG.


## Verified publication, 16 November 2026

- Public address: https://moeen.dev/. https://www.moeen.dev/ redirects to the root. Both are verified in Render with issued certificates and return HTTPS 200.
- Static service: `moeen-website`, ID `srv-dbt1q5ek1f9s73ajrang`. The initial deployment is `dep-dbt1q5mk1f9s73ajrb90`, from website commit `d10b19a698f4e1088cb580f0d4563d67c7710cad` on `production`.
- Render source is the public Website repository. Automatic deploys and PR previews are off. Build is `node scripts/build_site.mjs`, publish directory `dist`, and `WAITLIST_API_URL` is `https://app.moeen.dev/api/public/actions`.
- Spaceship DNS adds only `@ A 216.24.57.1` and `www CNAME moeen-website.onrender.com`, with 30-minute TTL. The existing app CNAME, Spacemail records and Resend records remain intact.
- The four response headers in `render.yaml` were also applied through Render's Headers page because the service was created manually, rather than from a Blueprint. HTTPS, the redirect, CSP, no-sniff header and both favicon assets were checked live.
- App PR #110 is merged at `4c75021f01718c06e42ee51a4cbdc309254f81a9`, with `main`, `staging` and `production` aligned. Its GitHub CI and full local `pnpm check` passed, including 52 API tests with zero failures or skips. Beta 0.31 is live and migration 0013 stores registrations in the existing PostgreSQL database.
- Backend configuration deployment `dep-dbt239m1egvs73f6qukg` uses that same application source. `WAITLIST_ORIGINS` explicitly allows `https://moeen.dev`, `https://www.moeen.dev` and `https://moeen-website.onrender.com`; it does not grant private API access or credentialed CORS.
- Arabic and English, validation, real fonts and the logo hover fill were checked on the public HTTPS page. Desktop/mobile layouts and a successful form-to-database registration were checked locally with an isolated QA database; the generated QA account and registrations were removed afterward.
- The verified product-owner account opened the live private page at `https://app.moeen.dev/settings/anas-doleh/waitlist`. The production list was empty at review. Live negative API checks confirmed invalid-input rejection, hostile-origin rejection and private-list authentication. No synthetic address was submitted to production and no signup email is sent by this form.

Future source changes use a feature branch and pull request. Documentation-only publication records do not require rebuilding the unchanged static assets.
