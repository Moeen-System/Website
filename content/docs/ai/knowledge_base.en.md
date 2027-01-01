---
title: Workspace knowledge
description: Let AI answer from your docs, files and company information, without showing anyone something they cannot open.
nav: Workspace knowledge
---

AI answers better when it knows your company. It can look in your docs and files, and use the facts you write for it. Every answer links to its source.

## See what AI can use {#what-gets-indexed}

| Source | Plan |
| --- | --- |
| A short overview of your workspace: people, departments, teams, channels, CRM tables and workspace docs | Every plan with AI |
| Company knowledge you write in Settings | Every plan with AI |
| Your Deer docs, searched by their words | Every plan |
| Your Deer docs and uploaded files, searched by meaning | Pro {{badge:Pro}} |

Searching by meaning finds the right passage even when you use different words. On Plus, AI can still read a file you attach or name.

Other AI apps connected through [MCP](/docs/connect/mcp/), and Claude Code or Codex on your Mac, use the same search with the same access checks.

## Write company knowledge {#company-knowledge}

Write the facts people would otherwise repeat: what the company does, which team is responsible for what, your terms and your procedures.

:::steps
#### Open the setting
Go to **Settings**, then **General**. Owners find **Workspace memory** under **Company and access**. On Pro, admins can edit the same text under **Company knowledge for AI**.

#### Write the facts
Write up to 60,000 characters.

#### Save
Save the section. New answers use the text right away.
:::

> [!IMPORTANT]
> AI uses this text for everyone in the workspace. Do not add anything some members should not know.

## Ask about your docs and files {#how-ai-finds-answers}

Ask a normal question, such as “What is our refund policy?”. AI searches, answers, and links each fact to its doc or file, with the page or row when it can.

To search one file only, write its exact name, such as `pricing_2026.pdf`.

## Know which files are searched {#formats}

On Pro, AI searches files in **Files** and files sent in chat, as long as they are 10 MB or smaller:

- PDF files that contain text, Word, Excel and PowerPoint.
- OpenDocument, EPUB, RTF, HTML and plain text, such as CSV and Markdown.

Images, scanned PDFs, audio, video and old formats such as DOC are not searched. You can still [attach](/docs/ai/overview/#attached-files) an image or a scan to a message.

New files are ready shortly after you upload them. A doc is ready about one minute after the last edit. This does not use AI credits.

## Access is always respected {#permissions}

- In your private AI chats, AI uses only what you can open.
- In a channel or direct message, it uses only what everyone there can open.
- If a source is deleted or you lose access to it, answers based on it are hidden.

An owner can stop AI from reading the workspace overview by turning off **Workspace knowledge for AI** in [Roles and permissions](/docs/admin/roles_and_permissions/).

## Common questions {#questions}

:::questions
#### Why didn't AI find my file?
Check its format and size, that you can open it, and that your plan is Pro. On other plans, attach the file to your message.

#### Does AI read salaries or my mail for everyone?
No. The workspace overview never includes salaries, mail or private content.

#### What happens if we leave Pro?
Files stay in **Files**. AI stops searching inside them, but still searches your docs by their words.
:::

## Related guides {#related}

:::cards
- [Docs](/docs/workspace/docs/) Write what the team should know.
- [Files](/docs/workspace/files/) Upload and share files.
- [Skills](/docs/ai/skills/) Tell AI how to do the work.
:::
