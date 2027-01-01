# Docs site

The public Deer documentation is served at **https://docs.deerapp.co/**. It is dark only and shares the waitlist page's tokens, dot grid, construction frame and wordmark wipe. `node scripts/build_site.mjs` builds it with the rest of the site through `scripts/build_docs.mjs`, into its own folder, `dist_docs/`.

## Its own address

docs.deerapp.co is a second Render static site (`deer-docs` in `render.yaml`) that runs the same build and publishes `dist_docs/`. The docs folder holds the pages, their Markdown copies, `search_index.json`, its own `sitemap.xml` and `robots.txt`, copies of `llms.txt` and the assets its pages load (styles, scripts, brand marks, fonts and the screenshots the pages use).

- The website's **Docs** links (menu, mobile menu and footer) open https://docs.deerapp.co/ in a new tab, or https://docs.deerapp.co/en/ from an English page.
- deerapp.co no longer publishes `/docs/`. Render redirects `/docs/*` and `/en/docs/*` to the same page on docs.deerapp.co with a 301, so shared links and search results move with their ranking.
- Links from the docs to the rest of the site (Website, Changelog, Roadmap, Pricing, Support) go to deerapp.co in the reader's language.
- Link preview cards for docs pages are in [link_previews.md](link_previews.md).

## Where content lives

```
content/docs/
  navigation.json            sections, page order, and the pages nested under another page
  <section>/<slug>.ar.md     Arabic page
  <section>/<slug>.en.md     English page
```

Every page exists in both languages with the same claims, the same headings in the same order and the same heading ids. Arabic is written first, from meaning, following the App repository's Arabic natural writing skill. It is not a word-for-word translation of the English.

A page is published at `docs.deerapp.co/<section>/<slug>/` in Arabic and `docs.deerapp.co/en/<section>/<slug>/` in English. Each address contains one article in its own language. The language switch opens the other address with the same anchor. Search uses a separate bilingual index. Each page is also published as plain Markdown at `/<section>/<slug>.md` and `/en/<section>/<slug>.md` for AI assistants. Section and slug ids are snake_case; URLs use them as they are.

Pages and links in `content/docs/` keep their `/docs/` paths (`[Tasks](/docs/workspace/tasks/)`). The build checks them against the pages and writes them as docs.deerapp.co addresses.

## Who reads it

Deer users, workspace owners and admins, and developers who connect clients through MCP. The App repository is private: the docs describe what a person sees and does, and the public interfaces (MCP, action ids, scopes, the public waitlist action). Never include source paths, internal service ids, database table names, environment variables, owner email addresses or links to the private App repository.

## Truthfulness

Document the behaviour of the current cloud beta only, verified against the App source, not only against planning documents. Anything planned is labelled with the `{{badge:...}}` Soon badge and links to the roadmap at `/roadmap/`. Never describe demo behaviour as real, never claim a provider connection that the product does not make, and never invent limits, prices or shortcuts.

## Writing rules

- No em dashes or en dashes anywhere. Use a comma, colon, period, parentheses or a simple hyphen.
- Use the glossary terms in both languages. AI is written `AI` in both languages, except inside an interface label that spells it out. In Arabic, never write bare وكلاء: a coding agent is وكيل برمجة. Put tanween on the alif (عاماً).
- Write interface labels exactly as the App shows them, in **bold**, in both languages.
- Address the reader directly. Short sentences. One idea per paragraph. Lead with the task, then the detail.
- Headings name a task and start with a verb: `Create a channel`, `أنشئ قناة`. Keep them short, because they are also the table of contents.
- Put anything with an order in numbered steps, and key presses in `<kbd>`.
- End a page with `## Common questions` / `## أسئلة شائعة`, when readers really ask them, then `## Related guides` / `## أدلة ذات صلة` with two or three cards.

## Front matter

```md
---
title: Tasks
description: One sentence that says what the page helps the reader do.
nav: Tasks
---
```

`title` is the page heading and the browser title. `description` is the lead paragraph and the meta description. `nav` is an optional shorter sidebar label.

## Page layout

Every page has an icon, set in `scripts/build_docs.mjs` and drawn from `scripts/docs_icons.svg`. The sidebar shows it beside the page name, and nested pages sit on a line under their parent. The page header holds the breadcrumb, the title and **Copy page**, which copies the page as Markdown for use in an AI assistant.

When a page is renamed, move both language files, update `navigation.json` and add redirects for the old address, its Markdown copy and the English pair in `render.yaml`. Search the website for links to the old address too: the build fails on any that remain.

## Supported Markdown

- `##` and `###` headings, each with an explicit id that is identical in both languages: `## Create a task {#create-a-task}`. The table of contents lists `##` and `###`. Do not use `#`.
- Paragraphs, `**bold**`, `*italic*`, `` `code` ``, `[links](/docs/workspace/tasks/#anchor)` and `<kbd>⌘</kbd>`.
- Bulleted and numbered lists, one level deep.
- Tables in GitHub style, with a header row.
- Fenced code with a language and an optional title: ```` ```json title="claude_desktop_config.json" ````. Highlighted languages: `json`, `bash`, `http`, `ts`, `js`.
- Callouts, as GitHub alerts: `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`. Every following line starting with `>` belongs to the callout.
- Badges inline: `{{badge:Pro}}`, `{{badge:Beta}}`, `{{badge:Soon}}`. Write the badge text in the page language: `{{badge:برو}}`, `{{badge:قريباً}}`.
- Product views: `![Alt text](view:tasks "Your team's tasks, grouped by status")`, after the opening paragraphs. The page shows the app fading out, with a bracket and the caption beside it. Keep the caption to one short sentence about what the reader gains. See [Product views](#product-views).
- Screenshots: `![Alt text](shot:mod_tasks)` loads `/assets/shots2/mod_tasks_<language>_dark.png`. Only use names that exist in `public/assets/shots2/` with both `_ar_dark` and `_en_dark` files.

Blocks:

```md
:::steps
#### Open Settings
Text for the first step.

#### Create a client
Text for the second step.
:::

:::cards
- [Tasks](/docs/workspace/tasks/) Plan work with owners, due dates and status.
- [Chat](/docs/workspace/chat/) Channels and direct messages.
:::

:::tabs
@@ Claude Desktop
Content for the first tab, including code fences.
@@ Cursor
Content for the second tab.
:::
```

Common questions use `####` for each question inside a `:::questions` block. Each one opens and closes on its own:

```md
:::questions
#### Can a guest join a call?
Yes. Share the call link with them.
:::
```

Step titles and questions (`####`) are not listed in the table of contents.

## Product views

`scripts/build_docs_views.mjs` captures each view from the App's demo workspace, in Arabic and English, into `public/assets/docs_views/`. The route, the steps before the capture and the crop are in the script. `content/docs/views.json` says which part of the picture the bracket covers, as fractions of its height. Everything below 0.7 fades out.

```sh
DEER_APP_DIR=/path/to/App node scripts/build_docs_views.mjs          # every view
DEER_APP_DIR=/path/to/App node scripts/build_docs_views.mjs tasks    # one view
```

A visual is drawn for what its page explains, so no two pages share a composition. Scenes are in `scripts/docs_scenes.mjs`: each one copies real pieces of the demo workspace, arranges them, and is drawn once for wide screens and once for phones. In `views.json`, a scene has `phone`, the height of its phone picture, instead of a bracket.

Capture from the App's current `main`, and capture again when a page's design changes. The script hides demo-only notices and stops when sample text in an English view is still in Arabic. The caption, the bracket and the fade are page markup, so changing them does not need a new capture.

## Keeping the docs current

The docs describe merged App behaviour, and they are updated in batches, not in every App branch or commit. `content/docs/sync.json` records the App commit and version the docs were last checked against. The build shows that version on every page.

From this checkout, run:

```sh
node scripts/docs_status.mjs ../Moeen
```

It fetches the App's `main`, lists the pull requests merged since the last docs update, marks the ones with user-facing source changes and names the docs pages each one affects. When three user-facing pull requests have merged, or the oldest has waited seven days, it says it is time to ask the owner.

Agents do not run it after every change. The docs are refreshed with the rest of Deer's visuals and content when the owner says "update visuals and content" (or "حدّث المرئيات والمحتوى"), following the App's `update_visuals_and_content` skill, and agents suggest that refresh at good milestones such as a new module or a minor release. When the owner says "update the Docs" (or "حدّث الدليل") on its own, agents follow the App's `update_docs` skill:

1. Run the status script and read each listed pull request's changes on the App's `main`.
2. Update every affected page in both languages, add pages for new features to `navigation.json`, and remove or relabel pages for features that were removed. Check the glossary, keyboard shortcuts, FAQ, actions reference and MCP tools pages too.
3. Set `app_commit`, `app_version` and `synced_at` in `sync.json` to the App commit that was checked.
4. Run `DOCS_STRICT=1 node scripts/build_site.mjs`, review the changed pages in Arabic and English, and open a pull request that lists the App pull requests it covers.

## Search

The build writes `search_index.json` at the root of docs.deerapp.co with every page title, heading and paragraph in both languages. The docs script loads it the first time a reader opens search (<kbd>⌘</kbd> <kbd>K</kbd> or <kbd>/</kbd>).
