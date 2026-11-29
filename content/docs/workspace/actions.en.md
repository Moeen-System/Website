---
title: Actions
description: Follow what happens to your tasks, teams and meetings, accept workspace invitations and approve or reject work that AI and MCP clients ask to do.
nav: Actions
---

**Actions** is where updates about your work arrive. It was called Inbox before, and it still opens at `app.deerapp.co/inbox`. Open it from the top of the sidebar; the number beside it counts what you have not read.

## What appears in Actions {#what-appears}

Actions shows changes to work you can open:

- Changes other people make to tasks and teams you can see: a new task, an edit, a status change, a new assignee, a comment, a completed subtask or a deletion.
- Work that AI or an MCP client did on your behalf. These entries carry the AI or MCP mark, so you can always tell them apart from a person's work.
- Updates to meetings on your calendar, including meetings from a connected calendar.
- Invitations to join another workspace, sent to your email address.

Your own changes do not appear. Chat messages, mentions and replies stay in [Chat](/docs/workspace/chat/) and in [Notifications](#notifications), not in Actions.

## Read the feed {#read-the-feed}

Updates about the same record are grouped together. Each group starts with the record: its key, its title and, for a task, its current status. Under it, a timeline lists what happened, oldest first, with who did it and when. When a group holds several updates, the header shows how many and the people involved.

If an update came from a connected app, such as a calendar, that app's logo sits on the entry.

Select the record header to open the record and mark the whole group read. Select a single entry to open it and mark only that entry read. Unread entries are shown in bold.

## Filter the feed {#filter}

Use the tabs at the top of the page:

| Tab | What it shows |
| --- | --- |
| **All** | Everything in Actions. |
| **Unread** | Only what you have not read, with a count. |
| **Tasks** | Updates about tasks and teams. |
| **Meetings** | Updates about meetings. |
| **Approvals** | Approval items. |
| **Workspace invitations** | Invitations to join other workspaces, with a count. |

## Mark items read {#mark-read}

- Hover a group or an entry and select **Mark as read**.
- Select **Mark all read** to clear everything at once.

Read state is saved to your account in this workspace, so it follows you to the desktop app and other browsers.

## Accept a workspace invitation {#invitations}

An invitation shows the workspace name and logo, the role you will have (**Admin**, **Member** or **Guest**) and when the invitation expires. Select **Accept and join** to join. Members and admins land on Home; guests land in Chat. See [Members and teams](/docs/admin/members_and_teams/).

## Notifications {#notifications}

The bell in the page header opens **Notifications**, a personal list that complements Actions. It holds direct messages, mentions, replies, tasks assigned to you, meeting changes, approval requests, reminders and invitations.

- Use the **All**, **Unread**, **Messages** and **Work** tabs to narrow the list.
- Select **Mark as read** or **Mark as unread** on any item, or **Mark all as read**.
- Select **Notification settings** to choose what you hear about.

The same unread items feed **Needs you** on [Home](/docs/workspace/home/#needs-you).

## Approve or reject non-human work {#approve-or-reject}

In Deer, AI and MCP clients act through the same actions as people, with the same permission checks. Some actions never run without a person's decision. When that happens, the work pauses and waits for you. See [Approvals](/docs/ai/approvals/) for the full policy.

### Approve an AI request {#ai-requests}

When AI needs your approval, it stops before the action runs:

:::steps
#### Notice the request
You get an **Approval requested** notification, and it appears on Home under **Waiting for your decision**. In the conversation, a **Waiting for your approval** strip sits above the message box.

#### Review the card
Open the notification or select **Review**. The card shows exactly what AI will do and says **Nothing happens until you approve.**

#### Decide
Select **Approve** to let the action run, or **Reject** to stop it. AI continues the conversation with the result.
:::

Only the person who asked AI can approve its actions. Someone typing “approved” in a channel does not count. If the record changes after AI asked, the approval no longer applies and AI has to ask again. Rejected actions are recorded in the [audit log](/docs/admin/audit_log/) with the AI as the actor.

AI always waits for approval before an external action, a deletion, an admin action, a change to an existing team, a change to channel settings or members, or moving and sharing files. Workspace owners and admins can also turn on **Require approval for AI write actions** in **Settings → AI control and usage**, so AI asks before it creates or edits any record. AI is part of the Pro plan {{badge:Pro}}.

### Approve an MCP request {#mcp-requests}

An MCP client, such as Claude Desktop or Cursor, can ask to delete a task. Deer does not delete it straight away:

1. The client receives a response that the action is waiting for approval in Deer.
2. The person who owns the MCP connection opens **Settings → MCP**. Under **Approval requests**, each request shows the task and the client name.
3. Select **Approve deletion** or **Reject**. After approval, the card reads **Approved. The client can retry the call.**

A request expires after 15 minutes. See [MCP](/docs/connect/mcp/) for how clients retry an approved call.

## Related actions {#related-actions}

| Action | What it does | Risk |
| --- | --- | --- |
| `inbox.mark_read` | Saves read status for your notifications. | Write |
| `inbox.read_invitations` | Saves read status for invitations sent to your account. | Write |
| `settings.accept_invitation` | Accepts a workspace invitation. | Write |
| `chat.ai_decide` | Approves or rejects an action AI proposed. | Write |
| `mcp.resolve_approval` | Approves or rejects an MCP request. | Write |

See the [actions reference](/docs/developers/actions_reference/) for parameters.
