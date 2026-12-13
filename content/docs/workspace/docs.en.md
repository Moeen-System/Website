---
title: Docs
description: Write proposals, specs, meeting notes and handbooks in Docs, keep each one in the right place, share it with the right people, and review its history and comments.
nav: Docs
---

Docs is where your team writes things down: proposals, specs, decisions, meeting notes and handbooks. Every doc has a place that decides who sees it, and it can hold pages inside it for longer work.

## Where a doc lives {#places}

Open **Docs** from the sidebar. Its pages are listed under it:

| Page | What it holds | Who can open it |
| --- | --- | --- |
| **Recent** | Everything you can open, newest edit first, with your pinned docs at the top. | You |
| **My docs** | Your own docs. | Only you and people you share them with. |
| **Workspace** | The workspace home that everyone sees. | Every member. Guests only when a doc is shared with them. |
| **Projects** | Docs that belong to a project. They also appear in the **Docs** tab on the project's page. | Members of the project. |
| **Shared with me** | Docs someone else owns that you were added to. | You |
| **Archive** | Archived docs you can open, ready to restore or delete for good. | You |

A doc can also sit inside another doc as a page, up to five levels deep. Pages follow their top doc's place and sharing. Moving a doc moves its pages with it.

## Create a doc {#create}

:::steps
#### Start a new doc
Select **New doc** in the header of any Docs page, or right-click a place in the sidebar and choose **New doc here**. In a project, choose **New doc in a project**. You can also choose **New doc** from the **Actions** list in a chat message.

#### Give it a title
Type in **Doc title**, and select **Add icon** if you want an emoji beside it.

#### Start writing
Start typing. The doc saves about a second after you stop.
:::

To add a page inside a doc, open the doc and choose **New page inside** from its **More** menu, or right-click it in a list.

## Write and format {#write}

- Select text to bold, italicize, underline, add a link, or comment on it.
- On an empty line, **Insert** adds headings, bulleted and numbered lists, a **Checklist**, a quote, a **Code block**, a **Table** or a **Divider**.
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

The owner always manages the doc. Workspace owners and admins with editor access can manage project and workspace docs, but never someone's personal docs. Sharing is changed on the top doc and applies to every page inside it.

To put a doc somewhere else, choose **Move doc**: to **My docs**, a project, the workspace home, or inside another doc.

## Comments, history and activity {#comments-and-history}

- **Comments.** Select a passage and choose **Comment on the selected passage**, or write a general comment in **Add a comment**. Selecting the quote in a comment highlights the passage in the doc. Reply to a comment, mark it **Resolve**, or **Reopen** it.
- **Version history.** Each save keeps a version. Edits by one person within ten minutes share one version, and up to 500 versions are kept for each doc. Select **Show version** to read one and **Restore this version** to bring it back. Restoring adds a new version, so the text it replaced stays in history.
- **Activity.** Lists who created, edited, moved, shared, archived, restored and commented on the doc, with the AI, MCP or automation mark where it applies.

## Lists, pins and search {#lists}

Every Docs page works like [Files](/docs/workspace/files/): switch between **List** and **Grid**, sort by name or date, search titles and text with **Search docs**, and select several docs to pin, archive, restore or delete them together. Search folds Arabic letter variants, so a word matches however its alef or taa marbuta is written.

In **Grid**, Docs works as folders, like Files. A doc with pages inside it shows as a folder; open it to see the doc and its pages, with the folder path above them. **New doc** inside a folder adds a page to that folder's doc. Each project has its own folder, and right-clicking the background inside a folder offers **Go to parent folder**.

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

## AI and MCP {#ai-and-mcp}

AI uses the same actions you do, limited to the docs you can open. Choose **Ask AI about this doc** to start a conversation about it. When AI asks to move, share or archive a doc, it waits for your [approval](/docs/ai/approvals/).

An MCP client can read and write docs when its connection includes Docs access. It can list, read, create and edit docs, read versions and comments, add comments and restore a version. Moving, sharing and archiving are not available to MCP. See [MCP tools](/docs/connect/mcp_tools/#docs-tools).

## Actions {#actions}

| Action | What it does | Risk |
| --- | --- | --- |
| `docs.list` | Lists the docs you can open. | Read |
| `docs.get` | Reads a doc's title and Markdown text. | Read |
| `docs.versions` | Lists a doc's saved versions, newest first. | Read |
| `docs.version` | Reads one saved version. | Read |
| `docs.comments` | Lists a doc's comments and replies. | Read |
| `docs.activity` | Lists who created, moved, shared and commented on a doc. | Read |
| `docs.create` | Creates a doc or a page inside a doc. | Write |
| `docs.update` | Edits a doc's title, icon or text. | Write |
| `docs.move` | Moves a doc and its pages. | Write |
| `docs.share` | Changes a doc's audience role and individual roles. | Write |
| `docs.archive` | Archives a doc and its pages. | Destructive |
| `docs.restore` | Restores an archived doc. | Write |
| `docs.delete` | Deletes an archived doc for good. | Destructive |
| `docs.restore_version` | Brings back an earlier version. | Write |
| `docs.pin`, `docs.unpin` | Pins or unpins a doc in your sidebar. | Write |
| `docs.comment` | Adds a comment or a reply. | Write |
| `docs.edit_comment`, `docs.resolve_comment`, `docs.delete_comment`, `docs.restore_comment` | Edits, resolves, deletes or restores a comment. | Write |

:::cards
- [Projects](/docs/workspace/projects/) Each project's page has its own Docs tab.
- [Files](/docs/workspace/files/) Store files, folders and attachments.
- [MCP tools](/docs/connect/mcp_tools/) Read and write docs from an external agent.
:::
