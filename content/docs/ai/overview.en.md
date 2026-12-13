---
title: AI in Deer
description: Ask AI to find information and get work done across your workspace, with your permissions and your approval.
nav: Overview
---

**AI** is the built-in AI agent in every Deer workspace. It reads what you are allowed to read, works through the same actions you use in the interface, and stops for your approval before anything sensitive. AI is part of the Plus and Pro plans {{badge:Plus}}, and its [knowledge base](/docs/ai/knowledge_base/) is part of Pro {{badge:Pro}}.

![A message in a channel that mentions AI and asks it to summarize what is left before beta](shot:ai_scene_request)

To apply saved instructions in an AI conversation, choose them from **Skills** in the composer before sending. See [Skills](/docs/ai/skills/#name-it-in-a-request).

## Open AI {#open-ai}

You can reach AI from several places. Each one starts a request with you as the requester.

| Where | What happens |
| --- | --- |
| **Ask AI** in the page header, or <kbd>⌘</kbd> <kbd>J</kbd> (<kbd>Ctrl</kbd> <kbd>J</kbd> on Windows) | Opens your private AI conversation in a panel beside the page. |
| **AI** in the sidebar | Opens the AI page: your AI chats in a list, like Mail, with the open chat beside it. Right-click **AI** for **New chat** or **Open in the side sheet**. |
| `@AI` in a channel or direct message | AI answers in that conversation, where everyone in it can see the reply. |
| **Ask AI** in a message's menu | Sends that message's text to your private AI conversation as a new request. |
| An AI agent | Opens a conversation with an agent you or a teammate set up. See [AI agents](/docs/ai/agents/). |

A private AI conversation is visible only to you. You can keep several conversations, and each one keeps its own history. On the AI page, **Search chats…** finds an earlier one, and **New chat** starts another. If your last conversation had no message for 15 minutes, **AI** starts a new one, and the earlier conversation stays in your chat list.

### Mention AI in a conversation {#mention-ai}

Type `@AI` anywhere in a message to call it in a channel or direct message. `@Deer` and `@دير` reach the same agent. Mentions inside quotes, code or links do not call AI.

To answer a question AI asked you in a shared conversation, choose **Reply to message** in its message menu, or mention it again. A normal message without a mention does not reach AI.

## What AI can do {#what-ai-can-do}

AI can run any action in Deer that you are allowed to run, the same actions people use in the interface. Every action checks your permissions and the workspace rules, so AI can never do more than you can. Anything that deletes, sends outside Deer or changes access still waits for your approval.

| Area | Examples |
| --- | --- |
| Tasks | Find tasks, create a task, change its status, assign it, comment on it. |
| Projects | Look up a project, create one, update its members or details. |
| Chat | Summarize a channel, send a message, create a channel, pin or react. |
| Reminders and routines | Create, list, edit, snooze or cancel your personal reminders and AI routines. |
| Docs | Find and read docs, write a new doc, edit one or comment on it. |
| Meetings | Check availability, schedule, reschedule or cancel a Deer meeting. |
| Files | Find and read documents, create a text file, rename, move or share files. |
| Skills | Pick the skill that fits your request on its own, or use one you ask for. |
| Mail, People and connected apps | Read and send your email, look up leave or employee records you can see, and use apps you connected. Only in your private AI conversation. |
| CRM and Engineering | Look up and update records, link deals and pull requests to tasks. |
| Workspace | Invite or remove members, update workspace details, if you are an admin. |

When important details are missing, AI asks a short set of questions before it acts. A request such as "Make a meeting tomorrow" brings back questions about the time, length and who should attend, not an invented meeting. Answer in the same conversation and AI continues the request. In your private AI conversation, AI sometimes asks one question with two to four answers shown as buttons under its reply, so you can answer with a tap.

## Routines {#routines}

A routine is a request that AI runs for you on a schedule. Ask, for example, "every weekday at 8, summarize my overdue tasks", and approve the routine AI proposes. You can also choose **New AI routine** from the command palette.

At each time, the request appears in your AI conversation marked **Scheduled routine**, AI answers it as if you had asked, and the reply notifies you. Changes still wait for your approval as usual. Manage routines like reminders: list them, change the time, snooze or cancel. Only you can change a routine's request.

Each run uses the workspace's AI credits. Without an AI plan or credits, a run is skipped and the next one is kept. The **AI routines** rule in [Roles and permissions](/docs/admin/roles_and_permissions/) sets who may schedule them, and a person's routines stop when the rule no longer allows them. Routines need Deer's cloud service, and the demo does not run them.

## Memory {#memory}

Ask AI to remember something, such as "remember that I prefer short answers", and it keeps a note. AI uses your notes only in your private AI conversations, never in shared channels, and nobody else can see them.

Review, add or delete your notes in **Settings**, **My account**, under **AI memory**. The workspace owner can turn the **AI memory** rule off. AI then stops saving and using notes, and you can still delete yours. Knowledge for the whole team belongs in the [knowledge base](/docs/ai/knowledge_base/).

## Plan, steps and undo {#plan-and-undo}

On a request that takes three or more steps, AI first writes a **Plan** and keeps it current as it works. The plan shows only to you, even in a shared channel.

- **What it did** lists each step. Open a finished step to see what it changed, field by field, with the earlier value.
- A step that can be reversed offers **Undo** once the reply is done. **Undone** marks it afterwards.
- A step that needs your approval shows **Waiting for your approval**, with **Approve** and **Reject**. Nothing happens until you approve.

## Replies, code and voice notes {#replies}

AI replies, like chat messages, show headings, lists, tables and code. A code block has a **Copy** button.

Select **Record a voice message** in the composer to speak your request. AI reads an automatic transcript of voice notes and audio files you attach, up to 15 minutes each. When transcription is not set up for your workspace, the conversation says so.

## Engine and model {#engine}

The composer on the AI page shows the engine and model AI uses. A workspace owner or admin chooses the **Engine and model** and the **Reasoning** level. Everyone else sees the choice but cannot change it. More reasoning is more careful but slower.

### Claude Code or Codex on your Mac {#on-this-mac}

In the Deer Mac app, the engine picker also shows **On this Mac** with Claude Code or Codex if one is installed on your Mac. Choose one and it answers your private AI conversations with your own Claude or ChatGPT account, and uses no Deer AI credits. Choosing Deer AI again turns it off.

- The first time, the Mac app asks for your consent for that workspace. **Allowed on this Mac** then shows in the picker, and **Take back** removes the consent.
- Everything the agent does in Deer runs through your permissions and appears in the audit log as AI.
- The answer runs only in the Mac app on your Mac. On the web or a phone, the conversation says so and offers **Answer with Deer AI** for that request.
- Custom agents, shared channels and routines keep using Deer AI.

The workspace owner decides which roles may use it with the **Claude Code or Codex on own computer** rule in [Roles and permissions](/docs/admin/roles_and_permissions/#feature-rules).

## Workspace knowledge {#workspace-knowledge}

Before each request, AI reads a short briefing about the workspace: its members and roles, departments, projects, channels, CRM tables, workspace docs and connected repositories. It includes only what the people in the conversation may see, and never salaries, mail or private content. The workspace owner can turn the **Workspace knowledge for AI** rule off in [Roles and permissions](/docs/admin/roles_and_permissions/#feature-rules).

## What AI does not do {#what-ai-does-not-do}

Some actions stay with people. AI never changes passwords, two-step sign-in or sessions, billing or plans, creates or deletes accounts and workspaces, moves data from other apps, creates MCP connections, changes its own AI settings or approves its own requests. It does not join calls. Mail, People and connected apps are used only in your private AI conversation, never in a shared channel.

To work in Deer from Claude Code, Codex or another agent instead, see [Connect a coding agent](/docs/connect/mcp/#coding-agent).

## Read attached files {#attached-files}

Attach files to your message and AI reads them with your request, without waiting for the knowledge base to index them.

- **Documents**: PDF, Word, Excel and PowerPoint files (DOCX, XLSX, PPTX and their template and macro variants), OpenDocument files, EPUB, RTF, HTML and plain text such as CSV, JSON, Markdown, XML or YAML.
- **Length**: AI reads about 40,000 characters of each file and 120,000 for the whole request. It can read the rest of a long document once the document is indexed.
- **Images and scanned PDFs**: AI looks at PNG, JPEG, WebP and GIF images, and at PDFs without a text layer, when your workspace's AI can read images. If it cannot, the message box tells you before you send.
- **Voice notes and audio**: AI reads an automatic transcript, when transcription is set up.
- **Not read**: video, archives and older formats such as DOC, XLS, PPT, Pages, Numbers and Keynote. Save Office files as DOCX, XLSX or PPTX and attach them again.

AI checks that you can open each file before reading it. If the file is later deleted, the answer that used it is hidden.

## How AI's work is labelled {#labelled-work}

Everything AI does is marked as AI's work, never as yours:

- Its replies appear under its name and its bot avatar. **What it did** lists each step it took.
- Tasks, files and other records it creates or changes carry the AI mark.
- The [audit log](/docs/admin/audit_log/) records AI as the actor, with the agent and the request it belonged to.

![AI's reply in a channel, explaining which tasks remain and which one it created](shot:ai_scene_response)

When AI uses a document, the answer links to it. Opening the link checks your access again before the file downloads.

## Example requests {#example-requests}

Write the way you would ask a colleague. AI answers in the language you write in.

- "What remains before the customer app launch?"
- "Create a task called Review invoice and assign it to Sara."
- "Schedule a 30-minute shipment review with Sara tomorrow at 14:00."
- "Remind me every Sunday at 9:00 to review the sprint."
- "Summarize the latest in the product channel."
- "What is the acceptance code in `shipment_export_requirements.md`?"
- "Move the Q3 reports into the Finance folder."

Some of these stop for your approval first. See [Approvals and trust](/docs/ai/approvals/).

## Stop a request {#stop-a-request}

While AI is working, select **Stop** under its reply. The remaining steps are cancelled. Anything already done stays done and is listed in the reply.

:::cards
- [AI agents](/docs/ai/agents/) Set up agents with their own instructions and skills.
- [Skills](/docs/ai/skills/) Save instructions AI can follow again and again.
- [Approvals and trust](/docs/ai/approvals/) What stops for your decision, and why.
- [Usage and limits](/docs/ai/usage/) Monthly tokens per plan and what happens at the limit.
:::
