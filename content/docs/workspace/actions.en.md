---
title: Actions
description: Follow what happens to your tasks, projects and meetings, accept workspace invitations and approve or reject work that AI and MCP clients ask to do.
nav: Actions
---

**Actions** is where updates about your work arrive. It was called Inbox before, and it still opens at `app.deerapp.co/inbox`. Open it from the top of the sidebar; the number beside it counts what you have not read.

## What appears in Actions {#what-appears}

Actions shows changes to work you can open:

- Changes other people make to tasks and projects you can see: a new task, an edit, a status change, a new assignee, a comment, a completed subtask or a deletion.
- Work that AI or an MCP client did on your behalf. These entries carry the AI or MCP mark, so you can always tell them apart from a person's work.
- Updates to meetings on your calendar, including meetings from a connected calendar.
- Changes to docs you can open: a new doc, an edit, a move, a share, an archive or a comment.
- Leave requests and decisions that concern you, and reminders you set.
- Invitations to join another workspace, sent to your email address.

Your own changes do not appear. Chat messages, mentions and replies stay in [Chat](/docs/workspace/chat/).

## Read the feed {#read-the-feed}

Updates about the same record are grouped together. Each group starts with the record: its key, its title and, for a task, its current status. Under it, a timeline lists what happened, oldest first, with who did it and when. When a group holds several updates, the header shows how many and the people involved.

If an update came from a connected app, such as a calendar, that app's logo sits on the entry.

Select the record header to open the record and mark the whole group read. Select a single entry to open it and mark only that entry read. Unread entries are shown in bold.

## Filter the feed {#filter}

Use the tabs at the top of the page. Actions opens on **For you**.

| Tab | What it shows |
| --- | --- |
| **For you** | What is waiting on you: unread updates, approvals you can decide, and unread conversations in your Mail **Focus** inbox. Opening an email here takes you to Mail and marks it read, which you can undo. |
| **All** | Everything in Actions. |
| **Unread** | Only what you have not read, with a count. |
| **Tasks** | Updates about tasks and projects. |
| **Meetings** | Updates about meetings. |
| **Docs** | Updates about docs. |
| **Approvals** | Pending AI and MCP requests you can decide. |
| **Workspace invitations** | Invitations to join other workspaces, with a count. |

## Mark items read {#mark-read}

- Hover a group or an entry and select **Mark as read**.
- Select **Mark all read** to clear everything at once.
- Use the keyboard: <kbd>J</kbd> and <kbd>K</kbd> move through the list, <kbd>Enter</kbd> opens the selected item and <kbd>E</kbd> marks it done.

Read state is saved to your account in this workspace, so it follows you to the desktop app and other browsers.

## Accept a workspace invitation {#invitations}

An invitation shows the workspace name and logo, the role you will have (**Admin**, **Member** or **Guest**) and when the invitation expires. Select **Accept and join** to join. Members and admins land on Home; guests land in Chat. See [Members and projects](/docs/admin/members_and_teams/).

## Notifications {#notifications}

The bell in the page header opens **Deer notifications**. It shows workspace access invitations, Deer updates, service notices and billing notices. Filter by **Access**, **Updates**, **Service** or **Unread**. You can accept an invitation from the bell or from **Workspace invitations** in Actions.

Direct messages, mentions, replies and reminders are available through **Chat** and **Home** as appropriate. Look in **Actions** for approval requests.

## Approve or reject non-human work {#approve-or-reject}

In Deer, AI and MCP clients act through the same actions as people, with the same permission checks. Some actions never run without a person's decision. When that happens, the work pauses and waits for you. See [Approvals](/docs/ai/approvals/) for the full policy.

### Approve an AI request {#ai-requests}

When AI needs your approval, it stops before the action runs:

:::steps
#### Notice the request
Open **Actions**, then **Approvals**, for the AI requests waiting for you. In the conversation, **Waiting for your approval** appears above the message box.

#### Review the card
Open the card in Actions or select **Review** in the conversation. The card shows the proposed action and its inputs.

#### Decide
Select **Approve** to let the action run, or **Reject** to stop it. AI continues the conversation with the result.
:::

Only the person who asked AI can approve its actions. Someone typing “approved” in a channel does not count. If the record changes after AI asked, the approval no longer applies and AI has to ask again. Rejected actions are recorded in the [audit log](/docs/admin/audit_log/) with the AI as the actor.

AI always waits for approval before an external action, a deletion, an admin action, a change to an existing project, a change to channel settings or members, or moving and sharing files. Workspace owners and admins can also turn on **Require approval for AI write actions** in **Settings → AI control and usage**, so AI asks before it creates or edits any record. AI is part of the Pro plan {{badge:Pro}}.

### Approve an MCP request {#mcp-requests}

An MCP client, such as Claude Desktop or Cursor, can ask to delete a task. Deer does not delete it straight away:

1. The client receives a response that the action is waiting for approval in Deer.
2. The MCP connection owner opens **Actions**, then **Approvals**, or returns to **Approval requests** in **Settings**, then **MCP**.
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
