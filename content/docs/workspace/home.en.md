---
title: Home
description: See what needs you today on one page: your tasks, meetings, unread mail, pull requests, deals, docs and recent AI work.
nav: Home
---

Home is the first page you see after you sign in. It answers one question: what needs my attention today? Everything on it links to the record it comes from, so you can act without searching.

## What Home shows {#what-home-shows}

The heading greets you by name, with today's date under it. Your tasks come first. Today's meetings and recent automated activity sit beside them on a wide screen, and below them on a narrow one.

| Section | What it shows |
| --- | --- |
| **My tasks** | Up to four open tasks assigned to you. |
| **Needs your attention** | Approvals, invitations, mentions, replies and other personal notifications you have not read. |
| **Today’s meetings** | Up to three of today's meetings that have not ended. |
| **Automated activity** | The three most recent actions taken by AI, an automation or an MCP client. |
| **Unread mail** | Unread messages in your **Focus** mail. |
| **Your pull requests** | Pull requests waiting for your review, and yours with failing checks. |
| **My open deals** | Open CRM deals you own, with those past their close date marked. |
| **Docs** | Your pinned docs and the docs you opened recently. |
| **Time off** | Who is away today. |

A section appears only when your role can read the module behind it. For example, if your role cannot read Meetings, **Today’s meetings** does not appear.

Home follows the modules you use. The Mail, Engineering, CRM, Docs and People sections appear when something waits for you there or you opened the module in the last 30 days, with the modules you use most first. Deer counts your visits on your device only and sends nothing to the server. See [Roles and permissions](/docs/admin/roles_and_permissions/).

To add work, select **New task** at the top of the page.

## Work on your tasks {#my-tasks}

**My tasks** lists open tasks assigned to you, with overdue and soonest due tasks first. Each row shows the status, the title and the due date. Urgent tasks carry a priority badge, and overdue dates are marked **Overdue**. When a timer is running, **Timer running** shows its task, and the section shows the time you **Logged this week**.

Select a row to open the task in [Tasks](/docs/workspace/tasks/), with its side panel open. Select **All tasks** to see the whole list. When nothing is assigned to you, the section reads **No open tasks assigned to you**.

## Handle what needs you {#needs-you}

**Needs your attention** shows the three most important unread items. Decisions come first: approval requests, workspace invitations and leave requests. Mentions and replies follow, then other updates. Select **Show more** to see the rest of the list, and **Show less** to fold it again.

- **Approve** appears on a leave request you are allowed to decide.
- **Join** appears on a meeting that is live now.
- Select any other row to open it. Opening an item marks it read.

Hover a row and select **Mark as read** to clear it without opening it. Select **Actions** to see everything in [Actions](/docs/workspace/actions/).

> [!TIP]
> When the list is empty, Home shows **You’re all caught up**. New mentions and requests appear here as they arrive.

## Join today's meetings {#todays-meetings}

**Today’s meetings** shows your meetings for today that have not ended, with the start time or **All day**. A meeting in progress shows **Live now**: select it to join the call. Select **Meetings** to open the full agenda. See [Meetings](/docs/workspace/meetings/).

## Review automated activity {#what-deer-did}

**Automated activity** lists the three most recent actions performed by AI, an automation or an MCP client. Each entry shows what changed, who acted and when. An action paused for a person shows **Awaiting approval**.

This section reads from the audit log, so workspace owners and admins see it. Select **Audit log** to open the [audit log](/docs/admin/audit_log/).

## Ask AI {#ask-ai}

Select **Ask AI** in the page header, or press <kbd>⌘</kbd> <kbd>J</kbd>, to open your AI conversation from Home. AI is part of the Plus and Pro plans {{badge:Plus}}. See [AI overview](/docs/ai/overview/).

## Related pages {#related}

:::cards
- [Actions](/docs/workspace/actions/) Follow updates to your tasks, projects and meetings.
- [Tasks](/docs/workspace/tasks/) Plan work with assignees, due dates and status.
- [Approvals](/docs/ai/approvals/) How Deer pauses AI and MCP work for a person.
- [Keyboard shortcuts](/docs/resources/keyboard_shortcuts/) Open search, AI and the sidebar from the keyboard.
:::
