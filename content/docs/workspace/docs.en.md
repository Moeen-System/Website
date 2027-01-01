---
title: Docs
description: Write proposals, specs, meeting notes and handbooks in Docs, keep each one in the right place, share it with the right people, and review its history and comments.
nav: Docs
---

Write proposals, decisions, meeting notes and handbooks together. Where you keep a doc decides who sees it, and a long doc can hold pages inside it.

![Team docs fanned out, with a sign-in spec in front](view:docs "Specs, notes and handbooks in one place")

## Choose where a doc lives {#places}

Open **Docs** from the sidebar. Its pages are listed under it:

| Page | What it holds | Who can open it |
| --- | --- | --- |
| **Recent** | Everything you can open, newest edit first, with your pinned docs at the top. | You |
| **My docs** | Your own docs. | Only you and people you share them with. |
| **Workspace** | The workspace home that everyone sees. | Every member. Guests only when a doc is shared with them. |
| **Teams** | Docs that belong to a team. They also appear in the **Docs** tab on the team's page. | Members of the team. |
| **Shared with me** | Docs someone else owns that you were added to. | You |
| **Archive** | Archived docs you can open, ready to restore or delete for good. | You |

A doc can also sit inside another doc as a page, up to five levels deep. Pages follow their top doc's place and sharing. Moving a doc moves its pages with it.

## Create a doc {#create}

:::steps
#### Start a new doc
Select **New doc** in the header of any Docs page, or right-click a place in the sidebar and choose **New doc here**. In a team, choose **New doc in a team**. In chat, type `/` and choose **New doc**.

#### Give it a title
Type in **Doc title**, and select **Add icon** if you want an emoji beside it.

#### Start writing
Start typing. The doc saves about a second after you stop.
:::

To add a page, open the doc and choose **New page**. Deer asks where it should go: **Same level**, beside this doc, or **Subpage**, inside it.

## Write and format {#write}

- Select text to bold, italicize, underline, add a link, or comment on it.
- On an empty line, **Insert** adds headings, bulleted and numbered lists, a **Checklist**, a quote, a **Code block**, a **Table**, a **Divider** or an image.
- To add images, paste them into the doc or select **Insert image**. PNG, JPEG and SVG work.
- Markdown shortcuts work as you type: `#` for headings, `-` for lists and `[ ]` for checklist items.
- Each paragraph follows the direction of its own text, so Arabic and English can share one doc.

The header shows **Saving…**, then **Saved**. If someone else saved the doc while you were typing, Deer asks you to choose: **Load their version** or **Keep mine**. Nothing is lost either way, because both stay in version history.

People in the doc appear as avatars in its header. This shows who is reading or editing. Two people cannot yet type in the same paragraph at the same time and see each other's letters live.

## Share a doc {#share}

Choose **Share** in an open doc. Each doc has a role for everyone in its place, and you can add people one by one with their own role:

| Role | Read | Comment | Edit text | Share and move |
| --- | --- | --- | --- | --- |
| **Reader** | Yes | No | No | No |
| **Commenter** | Yes | Yes | No | No |
| **Editor** | Yes | Yes | Yes | No |
| Owner | Yes | Yes | Yes | Yes |

The owner always manages the doc. Workspace owners and admins with editor access can manage team and workspace docs, but never someone's personal docs. Sharing is changed on the top doc and applies to every page inside it.

To put a doc somewhere else, choose **Move doc** and search for a team or another doc, or pick **My docs** or the workspace home. Its pages move with it and follow the new place's sharing.

## Comment and go back to an earlier version {#comments-and-history}

- **Comments.** Select a passage and choose **Comment on the selected passage**, or write a general comment in **Add a comment**. Selecting the quote in a comment highlights the passage in the doc. Reply to a comment, mark it **Resolve**, or **Reopen** it.
- **Version history.** Each save keeps a version. Edits by one person within ten minutes share one version, and up to 500 versions are kept for each doc. Select **Show version** to read one and **Restore this version** to bring it back. Restoring adds a new version, so the text it replaced stays in history.
- **Activity.** Lists who created, edited, moved, shared, archived, restored and commented on the doc, with the AI, MCP or automation mark where it applies.

## Find, pin and sort docs {#lists}

Every Docs page works like [Files](/docs/workspace/files/): switch between **List** and **Grid**, sort by name or date, search titles and text with **Search docs**, and select several docs to pin, archive, restore or delete them together.

**Grid** is the default, and Deer remembers your choice on each device. In it, Docs works as folders, like Files. A doc with pages inside it shows as a folder; open it to see the doc and its pages, with the folder path above them. **New doc** inside a folder adds a page to that folder's doc. Each team has its own folder, and right-clicking the background inside a folder offers **Go to parent folder**.

**Pin to sidebar** keeps a doc you use often under Docs in the sidebar. Pins are personal.

## Import and export {#import-export}

- **Import a file** reads `.md`, `.markdown`, `.txt`, `.html`, `.htm` and `.docx` files up to 10 MB, so Notion exports and Google Docs downloads work. A leading `# Heading` becomes the title. Deer reads the file as text: scripts, macros, images and linked files are not loaded.
- **Download Markdown** saves the doc as a Markdown file. **Print or save as PDF** uses your browser's print dialog.

## Archive and delete {#archive-and-delete}

**Archive** moves a doc and its pages to **Archive**. You can archive your own docs. In **Archive**, choose **Restore** to bring a doc back, or **Delete for good** to remove it with its archived pages, versions and comments. Deleting for good cannot be undone, so Deer asks you to confirm. Everything else in Docs can be undone with <kbd>⌘</kbd> <kbd>Z</kbd>.

Owners decide the rest in [Roles and permissions](/docs/admin/roles_and_permissions/):

| Rule | Default | What it decides |
| --- | --- | --- |
| **Publish to the workspace home** | Members | Who can put docs on the workspace home or take them off it. |
| **Archive other people's docs** | Admins | Who can archive a doc someone else owns, when they can edit it. |
| **Delete docs for good** | Members | Who can delete archived docs for good, with their versions and comments. |
| **Download docs** | Members | Who can download docs as Markdown files. |

## Use AI with your docs {#ai-and-mcp}

Choose **Ask AI about this doc** to ask questions, summarize it or draft the next part. AI works only with the docs you can open, and waits for your [approval](/docs/ai/approvals/) before it moves, shares or archives one. It can also answer from your docs in any chat. See [Workspace knowledge](/docs/ai/knowledge_base/).

Other AI apps can read and write your docs through [MCP](/docs/connect/mcp/).

## Common questions {#questions}

:::questions
#### Can two people write in the same doc?
Yes, but not live in the same paragraph. If someone saved the doc while you were typing, Deer lets you choose which version to keep, and the other stays in version history.

#### Can I bring docs from Notion or Google Docs?
Yes. Export them as Markdown, HTML or Word, then use **Import a file**. Images inside the file are not imported.

#### Why can't a colleague open my doc?
Docs in **My docs** are private. Select **Share** to add the person, or move the doc to a team.
:::

## Related guides {#related}

:::cards
- [Teams](/docs/workspace/teams/) Each team has its own Docs tab.
- [Files](/docs/workspace/files/) Store files, folders and attachments.
- [Workspace knowledge](/docs/ai/knowledge_base/) Let AI answer from what you wrote.
:::
