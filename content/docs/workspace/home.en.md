---
title: Home
description: See your day on one page, from the Daily Brief and your tasks to meetings, mail and what needs your decision.
nav: Home
---

Home is the first page you see after you sign in. It answers one question: what needs me today? Everything on it opens the record it comes from, so you can act without searching.

![The Home greeting with the tasks and today’s meetings cards](view:home "Your whole day, ready when you open Deer")

## What Home shows {#what-home-shows}

At the top, Home greets you and shows the [Daily Brief](#daily-brief). Below it you see these sections:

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

Home also follows the modules you use. The Mail, Engineering, CRM, Docs and People sections appear when something waits for you there or you opened the module in the last 30 days, with the ones you use most first.

To add work, select **New task** at the top of the page.

## Read the Daily Brief {#daily-brief}

The **Daily Brief** sums up your day in a few lines: overdue and due tasks, today's meetings, and what is waiting for your reply or decision. Select **Refresh brief** to update it.

- On every plan, the brief lists the facts from your work.
- On Plus and Pro, AI writes it for you once a day {{badge:Plus}}. It does not use your workspace's AI credits.

The brief only uses what you can open. The workspace owner can turn it off in **Settings**, under **Roles & permissions**.

## Follow the first steps {#first-steps}

In a new workspace, Home shows **First steps**:

1. **Create a team**
2. **Invite your team**
3. **Connect GitHub or GitLab**
4. **Connect your coding agent**

Each step is checked off when it is done. Select **Hide first steps** when you no longer need the list.

## Work on your tasks {#my-tasks}

**My tasks** lists open tasks assigned to you, with overdue and soonest due tasks first. Each row shows the status, the title and the due date. Urgent tasks carry a priority badge, and overdue dates are marked **Overdue**. When a timer is running, **Timer running** shows its task, and the section shows the time you **Logged this week**.

Select a row to open the task in [Tasks](/docs/workspace/tasks/), with its side panel open. Select **All tasks** to see the whole list. When nothing is assigned to you, the section reads **No open tasks assigned to you**.

## Handle what needs you {#needs-you}

**Needs your attention** shows the three most important unread items. Decisions come first: approval requests, workspace invitations and leave requests. Mentions and replies follow, then other updates. Select **Show more** to see the rest of the list, and **Show less** to fold it again.

- **Approve** appears on a leave request you are allowed to decide.
- **Join** appears on a meeting that is live now.
- Select any other row to open it. Opening an item marks it read.

Hover a row and select **Mark as read** to clear it without opening it. Select **Activity** to see everything in [Activity](/docs/workspace/activity/).

> [!TIP]
> When the list is empty, Home shows **You’re all caught up**. New mentions and requests appear here as they arrive.

## Join today's meetings {#todays-meetings}

**Today’s meetings** shows your meetings for today that have not ended, with the start time or **All day**. A meeting in progress shows **Live now**: select it to join the call. Select **Meetings** to open the full agenda. See [Calendar](/docs/workspace/calendar/).

## Review automated activity {#what-deer-did}

**Automated activity** lists the three most recent actions performed by AI, an automation or an MCP client. Each entry shows what changed, who acted and when. An action paused for a person shows **Awaiting approval**.

This section reads from the audit log, so workspace owners and admins see it. Select **Audit log** to open the [audit log](/docs/admin/audit_log/).

## Ask AI {#ask-ai}

Select **Ask AI** in the page header, or press <kbd>⌘</kbd> <kbd>J</kbd>, to open AI from Home. AI is part of Plus and Pro {{badge:Plus}}.

On Free, Home may offer **Try Deer AI**: five messages a month to ask a question or request a short draft. This trial cannot read your workspace. See [AI overview](/docs/ai/overview/).

## Related guides {#related}

:::cards
- [Activity](/docs/workspace/activity/) See what happened and answer requests.
- [Tasks](/docs/workspace/tasks/) Plan work with assignees, due dates and status.
- [Approvals](/docs/ai/approvals/) What AI asks you before it acts.
- [Keyboard shortcuts](/docs/resources/keyboard_shortcuts/) Open search, AI and the sidebar from the keyboard.
:::
