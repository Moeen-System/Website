# Docs site

The public Deer documentation is served at `/docs/`. It is dark only and shares the waitlist page's tokens, dot grid, construction frame and wordmark wipe. `node scripts/build_site.mjs` builds it with the rest of the site through `scripts/build_docs.mjs`.

## Where content lives

```
content/docs/
  navigation.json            sections, their order and the page order inside each
  <section>/<slug>.ar.md     Arabic page
  <section>/<slug>.en.md     English page
```

Every page exists in both languages with the same claims, the same headings in the same order and the same heading ids. Arabic is written first, from meaning, following the App repository's Arabic natural writing skill. It is not a word-for-word translation of the English.

A page is published at `/docs/<section>/<slug>/` in Arabic and `/en/docs/<section>/<slug>/` in English. Both addresses carry both languages for the in-page search; the address decides which one shows. Each page is also published as plain Markdown at `/docs/<section>/<slug>.md` and `/en/docs/<section>/<slug>.md` for AI assistants. Section and slug ids are snake_case; URLs use them as they are.

## Who reads it

Deer users, workspace owners and admins, and developers who connect clients through MCP. The App repository is private: the docs describe what a person sees and does, and the public interfaces (MCP, action ids, scopes, the public waitlist action). Never include source paths, internal service ids, database table names, environment variables, owner email addresses or links to the private App repository.

## Truthfulness

Document the behaviour of the current cloud beta only, verified against the App source, not only against planning documents. Anything planned is labelled with the `{{badge:...}}` Soon badge and links to the roadmap at `/roadmap/`. Never describe demo behaviour as real, never claim a provider connection that the product does not make, and never invent limits, prices or shortcuts.

## Writing rules

- No em dashes or en dashes anywhere. Use a comma, colon, period, parentheses or a simple hyphen.
- Use the glossary terms in both languages. AI is written `AI` in both languages. In Arabic, write وكلاء الذكاء الاصطناعي, never bare وكلاء, and put tanween on the alif (عاماً).
- Write interface labels exactly as the App shows them, in **bold**, in both languages.
- Address the reader directly. Short sentences. One idea per paragraph. Lead with the task, then the detail.

## Front matter

```md
---
title: Tasks
description: One sentence that says what the page helps the reader do.
nav: Tasks
---
```

`title` is the page heading and the browser title. `description` is the lead paragraph and the meta description. `nav` is an optional shorter sidebar label.

## Supported Markdown

- `##` and `###` headings, each with an explicit id that is identical in both languages: `## Create a task {#create-a-task}`. The table of contents lists `##` and `###`. Do not use `#`.
- Paragraphs, `**bold**`, `*italic*`, `` `code` ``, `[links](/docs/workspace/tasks/#anchor)` and `<kbd>⌘</kbd>`.
- Bulleted and numbered lists, one level deep.
- Tables in GitHub style, with a header row.
- Fenced code with a language and an optional title: ```` ```json title="claude_desktop_config.json" ````. Highlighted languages: `json`, `bash`, `http`, `ts`, `js`.
- Callouts, as GitHub alerts: `> [!NOTE]`, `> [!TIP]`, `> [!IMPORTANT]`, `> [!WARNING]`. Every following line starting with `>` belongs to the callout.
- Badges inline: `{{badge:Pro}}`, `{{badge:Beta}}`, `{{badge:Soon}}`. Write the badge text in the page language: `{{badge:برو}}`, `{{badge:قريباً}}`.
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

Step titles (`####`) are not listed in the table of contents.

## Keeping the docs current

The docs describe merged App behaviour, and they are updated in batches, not in every App branch or commit. `content/docs/sync.json` records the App commit and version the docs were last checked against. The build shows that version on every page.

From this checkout, run:

```sh
node scripts/docs_status.mjs ../Moeen
```

It fetches the App's `main`, lists the pull requests merged since the last docs update, marks the ones with user-facing source changes and names the docs pages each one affects. When three user-facing pull requests have merged, or the oldest has waited seven days, it says it is time to ask the owner.

The App's `AGENTS.md` tells coding agents to run it after merging a user-facing change and to ask the owner once, "Update the Docs now?", when that threshold is reached. When the owner says "update the Docs" (or "حدّث الدليل"), agents follow the App's `update_docs` skill:

1. Run the status script and read each listed pull request's changes on the App's `main`.
2. Update every affected page in both languages, add pages for new features to `navigation.json`, and remove or relabel pages for features that were removed. Check the glossary, keyboard shortcuts, FAQ, actions reference and MCP tools pages too.
3. Set `app_commit`, `app_version` and `synced_at` in `sync.json` to the App commit that was checked.
4. Run `DOCS_STRICT=1 node scripts/build_site.mjs`, review the changed pages in Arabic and English, and open a pull request that lists the App pull requests it covers.

## Search

The build writes `/docs/search_index.json` with every page title, heading and paragraph in both languages. The docs script loads it the first time a reader opens search (<kbd>⌘</kbd> <kbd>K</kbd> or <kbd>/</kbd>).
