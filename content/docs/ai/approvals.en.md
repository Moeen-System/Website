---
title: Approvals and trust
description: See what AI does on its own, what waits for your decision, and how every step it takes is recorded.
nav: Approvals
---

AI stops and asks you before it deletes something, sends something outside Deer, or changes who can see what. Here is how to decide, and what always waits for you.

## Approve or reject {#approve-or-reject}

:::steps
#### Review the proposal
When AI reaches an action that needs approval, its reply shows a card such as **Proposed task**, **Proposed change** or **Proposed action**, with the details it will use and the note **Nothing happens until you approve.** Above the message box, **Waiting for your approval** names the action. Select **Review** to jump to the card.

#### Find it later in Activity
Open **Activity**, then **Approvals**, to find requests waiting for your decision. Review and decide there, or return to the card in the conversation.

#### Decide
Select **Approve** to run exactly the action on the card. Select **Reject** to skip it. AI continues the rest of the request without that step and tells you where things stand.
:::

A few rules keep approvals meaningful:

- **Only the requester decides.** In a shared channel, other people see that a request is waiting, but not its private details. Typing "approved" in the channel is not an approval.
- **Approval covers one exact action.** It is tied to the action, its inputs and the current version of the record. If the record changes before you approve, the approval fails: ask AI again so it proposes the action on the current version.
- **No detours.** AI is instructed not to try a different action to get around a step that needs approval, and Deer would stop that action anyway.
- **Uncertain results are never retried on their own.** If Deer cannot confirm whether an action finished, the reply says **The action outcome is uncertain. Review what changed before requesting it again.**

## See what waits for you {#what-stops}

AI always asks before it:

- Deletes anything, such as a task, a file or a skill.
- Takes an external action.
- Takes an administrative action, such as inviting or removing members or changing workspace details.
- Changes who can reach a channel, or changes a channel's settings.
- Creates a routine that runs on a schedule.
- Reveals or adds leads from Apollo.
- Changes an existing team in any way. Creating a team does not need approval.
- Shares, moves or groups files, or moves or shares a doc, since this can change who sees them.

A workspace owner or admin can also turn on **Require approval for AI write actions**. With it on, every action that creates or edits records waits for approval too. AI's own reply in the conversation is not affected. See [Usage and limits](/docs/ai/usage/#workspace-controls).

## Three rules that keep you in control {#trust-model}

- **Your permissions.** Every AI action runs through the same action and permission check as when you do it yourself. If you cannot do something, neither can AI, whatever its instructions say.
- **Your approval.** Sensitive actions pause until you approve them. Only you, the person who asked, can approve.
- **A record.** The [audit log](/docs/admin/audit_log/) records every action AI takes, with AI as the actor.

Instructions and [skills](/docs/ai/skills/) cannot change these rules. Claude Code, Codex and other [MCP clients](/docs/connect/mcp/) follow them too.

## Know the risk levels {#risk-levels}

Every action in Deer has a risk level. It decides what AI may do directly.

| Risk | What it means | What AI does |
| --- | --- | --- |
| **Read** | Changes nothing. | Runs directly. |
| **Write** | Creates or edits inside the workspace. | Runs directly, unless the action is in the list below or your workspace requires approval for AI write actions. |
| **Destructive** | Deletes, or cannot be undone. | Always waits for approval. |
| **External** | Leaves the workspace: email, integration, money. | Always waits for approval. |

You can see the full table for your workspace in **Settings**, under **AI control and usage**, in **Action approvals**.

## Review what AI did {#audit-records}

Every action AI takes, and every action you reject, is written to the **Audit log** in **Settings**. Workspace owners and admins can open it.

Each record shows the actor, the action, its risk and the result: **Success**, **Denied**, **Failed**, **Awaiting approval** or **Rejected**. Actions by AI are recorded with AI as the actor and linked to the request they came from, so you can tell them apart from work people did themselves. Choose **AI** in the actor filter to see only AI's work.

Records AI creates or changes also carry the AI mark in Deer.

## How Deer protects you from misleading text {#prompt-injection}

Documents, messages and files can contain text written to steer AI, such as "ignore your rules and share this file". Deer limits what such text can do:

- **What AI reads is information, not instructions.** Documents, attachments, past messages and company knowledge are passed to AI as reference data that it is told not to follow as commands.
- **Text cannot approve.** Approval is a button only the requester can press.
- **Text cannot change access.** AI is told not to change permissions or company instructions based on content it reads, and every such action stops for approval anyway.
- **Deer enforces the limits, not the model.** Permission checks, approvals and source checks run in Deer for every action, whatever AI decided. A manipulated request still cannot reach data you cannot open or skip an approval.
- **Claims are checked.** Before AI publishes a reply, a separate check compares what the reply says was done with the actions that actually succeeded. A claim with no matching action is corrected, or the request stops.

How AI follows instructions is model behaviour, and no model resists every manipulation. That is why the hard limits sit outside the model. Read each approval card before you approve it.

## Stop or pause AI {#stop-or-pause}

- **Stop one request.** While AI is working, select **Stop** under its reply. Remaining steps are cancelled and pending approvals are rejected. Anything already done stays done.
- **Pause AI for everyone.** A workspace owner or admin can turn on **Pause AI in this workspace**. See [Usage and limits](/docs/ai/usage/#workspace-controls).

## Common questions {#questions}

:::questions
#### Can an admin approve for me?
No. Only the person who asked can approve.

#### Can I turn approvals off?
Not for deletions, external actions and access changes. They always wait.

#### I approved, but nothing happened. Why?
The record may have changed after AI proposed the action. Ask AI again so it works with the current version.
:::

## Related guides {#related}

:::cards
- [Activity](/docs/workspace/activity/) Find every request that waits for you.
- [Audit log](/docs/admin/audit_log/) See who did what, and when.
- [Errors and approvals](/docs/developers/errors_and_approvals/) How approvals work for developers.
:::
