---
title: Home
description: See what needs you today, your open tasks, today's meetings and recent AI work on one page.
nav: Home
---

Home is the first page you see after you sign in. It answers one question: what needs my attention today? Everything on it links to the record it comes from, so you can act without searching.

## What Home shows {#what-home-shows}

The heading greets you by name. Under it, Deer shows today's date, how many things are waiting for you and how many meetings you have today.

| Section | What it shows |
| --- | --- |
| **Needs you** | Unread approvals, mentions, messages, meeting updates and other personal notifications. |
| **My tasks** | Open tasks assigned to you. |
| **Today's meetings** | Today's meetings that have not ended. |
| **What Deer did** | Recent actions taken by AI, an automation or an MCP client. |

A section appears only when your role can read the module behind it. For example, if your role cannot read Meetings, **Today's meetings** stays empty. See [Roles and permissions](/docs/admin/roles_and_permissions/).

## Handle what needs you {#needs-you}

**Needs you** collects the personal notifications you have not read yet. Items are grouped so decisions come first:

| Group | What it holds |
| --- | --- |
| **Waiting for your decision** | Approval requests, such as an AI action that needs your approval or a leave request you can decide. |
| **Mentions and messages** | Mentions of you, direct messages and replies to your messages. |
| **Meetings** | Changes to meetings on your calendar. |
| **Updates** | Other updates, such as a task assigned to you or a reminder. |

Each row carries the action it most likely needs, so you can handle many items without opening them:

- **Approve** on a leave request you are allowed to decide.
- **Reply** on a mention. It opens the conversation at that message.
- **Join** on a meeting that is live now.
- **Open** on everything else.

Hover a row and select **Mark as read** to clear it without opening it. Opening an item also marks it read. To see the full list, including items you have read, select **Notifications**.

> [!TIP]
> When the list is empty, Home shows **You’re all caught up**. New mentions and requests appear here as they arrive.

## Work on your tasks {#my-tasks}

**My tasks** lists every task assigned to you that is not **Done**. Each row shows the status, the task key, the title, the team and the due date. Urgent and high priority tasks carry a priority badge, and overdue dates appear in red.

Select a row to open the task in [Tasks](/docs/workspace/tasks/), with its side panel open. Select **All tasks** to see the whole list.

To add work, select **Task** at the top of the page. If your workspace has no teams yet, the empty state offers **New team** so you can [create your first team](/docs/workspace/projects/).

## Join today's meetings {#todays-meetings}

**Today's meetings** shows your meetings for today that have not ended, with the start time and duration. A meeting in progress shows **Live now**. Select **Join** to go to the meeting, or **Meetings** to open the full agenda. See [Meetings](/docs/workspace/meetings/).

## Review what Deer did {#what-deer-did}

**What Deer did** lists the six most recent actions performed by AI, an automation or an MCP client. Each entry shows who acted, what changed and when. An action that is paused for a person shows **Awaiting approval**.

This section reads from the audit log, so workspace owners and admins see its entries. Select **Log** to open the [audit log](/docs/admin/audit_log/).

## Ask AI from Home {#ask-ai}

The request box at the top of Home is the place to ask AI for something, such as “assign the contract review task to Sara”.

> [!NOTE]
> In the current cloud beta, the request box on Home does not accept text yet. Select **Ask AI** in the page header, or press <kbd>⌘</kbd> <kbd>J</kbd>, to open your AI conversation instead. AI is part of the Pro plan {{badge:Pro}}. See [AI overview](/docs/ai/overview/).

## Related pages {#related}

:::cards
- [Actions](/docs/workspace/actions/) Follow updates to your tasks, teams and meetings.
- [Tasks](/docs/workspace/tasks/) Plan work with assignees, due dates and status.
- [Approvals](/docs/ai/approvals/) How Deer pauses AI and MCP work for a person.
- [Keyboard shortcuts](/docs/resources/keyboard_shortcuts/) Open search, AI and the sidebar from the keyboard.
:::
