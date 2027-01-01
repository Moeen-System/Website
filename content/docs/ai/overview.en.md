---
title: AI in Deer
description: Ask AI to find information and get work done in your workspace, with your permissions and your approval.
nav: Overview
---

Ask AI for what you need in your own words. It can find an answer, create tasks, summarize a channel, schedule a meeting or write a doc. It sees only what you can see, and stops for your approval before anything sensitive. AI is part of the Plus and Pro plans {{badge:Plus}}.

![AI finished three steps and waits for approval before sending an email](view:ai_request "AI does the steps, and stops when it needs your approval")

## Ask your first question {#open-ai}

:::steps
#### Open AI
Select **AI Agent** in the sidebar for the full page, or **Ask AI** in the page header to open it beside your work. You can also press <kbd>⌘</kbd> <kbd>J</kbd>, or <kbd>Ctrl</kbd> <kbd>J</kbd> on Windows.

#### Write what you need
Write as you would to a colleague, for example “What are my overdue tasks?”. AI answers in the language you write in.

#### Review the result
Read the answer and open the links to its sources. If AI wants to change something sensitive, it shows you the change and waits for **Approve**.
:::

Your chats with AI are private. To find an earlier one or keep it in the sidebar, see [AI chats](/docs/ai/ai_chats/).

## See what AI can do {#what-ai-can-do}

| In | You can ask AI to |
| --- | --- |
| Tasks and teams | Find, create, assign and update tasks. Create a team. |
| Chat | Summarize a channel, send a message, start a poll or an approval request. |
| Docs and files | Find and read them, write a doc, create a file, rename or move. |
| Calendar | Check when you are free, schedule, move or cancel a meeting. |
| Mail | Search your mailbox, write and send a message. |
| CRM | Look up and update records, find new leads. |
| Engineering | Review pull requests, explain a change, follow issues. |
| People | Answer about leave and the employee records you can see. |
| Connected apps | Read from and act in the apps you connected. |
| Workspace | Invite members or update settings, if you are an admin. |

Mail, People, leads and connected apps work only in your private AI chats.

If something important is missing, AI asks before it acts. “Make a meeting tomorrow” brings back a question about the time and the people, often with answers you can select.

### Try these {#example-requests}

- “What is left before the customer app launch?”
- “Create a task called Review invoice and assign it to Sara.”
- “Summarize the latest in the product channel.”
- “Schedule a 30-minute review with Sara tomorrow at 14:00.”
- “Move the Q3 reports into the Finance folder.”

## Ask AI in a shared conversation {#mention-ai}

Type `@AI` in a channel or direct message, then your request. Everyone there sees the answer, so AI uses only what all of them can open.

To continue, reply to AI's message or mention it again. A message without a mention does not reach it.

## Attach files or speak {#attached-files}

Attach files to your message and AI reads them with your request:

- **Documents:** PDF, Word, Excel, PowerPoint, HTML and text files. AI reads the first part of a very long file, then continues if it needs more.
- **Images and scans:** PNG, JPEG, WebP and GIF, and scanned PDFs, when your workspace's AI can read images.
- **Voice:** select **Record a voice message** and speak. A voice message on its own is your request. Each recording can be up to 15 minutes.

AI does not read video, archives or old formats such as DOC and XLS. Save those as DOCX or XLSX first.

## Follow and undo AI's work {#plan-and-undo}

For a longer request, AI first writes a **Plan** and updates it as it works. **What it did** lists each step. Open a step to see what changed and the earlier value.

- Select **Undo** on a step to reverse it, or undo all the changes together.
- Select **Stop** under the reply to end the request. What is already done stays done.

Everything AI creates or changes carries the AI mark, never your name alone. Admins can review it in the [audit log](/docs/admin/audit_log/).

## Run a request on a schedule {#routines}

A routine is a request AI runs for you at set times. Ask, for example, “every weekday at 8, summarize my overdue tasks”, then approve the routine AI proposes. You can also choose **New AI routine** in the command palette.

The answer arrives in your AI chat, marked **Scheduled routine**, and you get a notification. Each run uses AI credits. To change, snooze or cancel a routine, open [Reminders](/docs/workspace/reminders/).

## Let AI remember your preferences {#memory}

Tell AI “remember that I prefer short answers” and it keeps a note. Only you can see your notes, and AI uses them only in your private chats.

To review, add or delete them, open **Settings**, then **My account**, under **AI memory**. For facts the whole team needs, use [Workspace knowledge](/docs/ai/knowledge_base/).

## Choose the engine {#engine}

The engine picker beside **Send** shows what answers you. An owner or admin chooses the model and the **Reasoning** level for the workspace. More reasoning is more careful but slower.

On a Mac, you can choose Claude Code or Codex for your own chats instead. They run on your own account and use no Deer AI credits. See [Claude Code and Codex on your Mac](/docs/ai/on_your_mac/).

## Try AI on the Free plan {#free-trial}

Free includes 5 messages a month to try Deer AI. In this trial AI answers general questions, but does not open your workspace's records. See [Usage](/docs/ai/usage/).

## Common questions {#questions}

:::questions
#### What does AI never do?
It never changes passwords, sign-in, billing or its own settings, never approves its own requests, and does not join calls. It also cannot do anything you are not allowed to do.

#### Is my data shown to other people?
No. In a shared conversation, AI uses only what everyone there can open. Your private chats, notes and mail stay yours.

#### Can AI be wrong?
Yes. Check the sources it links to, and read each approval before you accept it.
:::

## Related guides {#related}

:::cards
- [AI chats](/docs/ai/ai_chats/) Find, name and pin your chats.
- [Skills](/docs/ai/skills/) Save instructions AI can follow again.
- [Approvals](/docs/ai/approvals/) See what waits for your decision.
- [Usage](/docs/ai/usage/) Credits and limits for each plan.
:::
