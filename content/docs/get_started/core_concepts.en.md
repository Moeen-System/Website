---
title: Core concepts
description: The few ideas behind everything in Deer, from workspaces, roles and teams to actions, approvals and plans.
nav: Core concepts
---

A few ideas explain almost everything in Deer. Read this page once and the rest of the docs will make sense.

## Workspace {#workspace}

A **workspace** is your company's space in Deer. It holds your members, teams, tasks, conversations, docs, files and settings. One account can belong to several workspaces. Switch between them from the workspace menu at the top of the sidebar.

Each workspace has its own plan, members and data. Nothing in one workspace is visible from another.

## Members and roles {#members-and-roles}

Everyone in a workspace is a **member** with one role:

| Role | What they can do |
| --- | --- |
| **Owner** | Everything, including billing and deleting the workspace. |
| **Admin** | Manages members, permissions and modules. Reads the audit log. |
| **Member** | Works in the modules their role allows. |
| **Guest** | Sees only what was shared with them. |

Owners and admins can adjust access per module in **Settings**, under **Roles & permissions**. A setting for one member takes precedence over their role. See [Roles and permissions](/docs/admin/roles_and_permissions/).

## Teams {#projects}

A **team** brings its members together with their tasks, docs, files and channel. Use one for a group that works together every day, or for a single piece of work such as a launch or a client. Team files are visible only to its members. A person's place in the company is their **department**, which comes from People. See [Teams](/docs/workspace/teams/).

## Modules and records {#modules-and-records}

A **module** is one area of the product, such as Tasks, Chat or Files. The sidebar shows the modules your role can open.

A **record** is one thing inside a module: a task, a message, a file, a meeting or a team. Lists open a record in a side panel next to the list, so you keep your place.

## Actions {#actions}

An **action** is anything that reads or changes data: **Create task**, **Invite member**, **Create team**, and so on. Every change in Deer happens through an action. There is no second, hidden path.

The same action list powers:

- the buttons and forms in the interface,
- the command palette (<kbd>⌘</kbd> <kbd>K</kbd>),
- AI,
- Claude Code, Codex and other clients connected over MCP.

For example, you can create a task with a button, in an AI conversation or through an MCP tool. The same permissions apply, but each tool supports a different set of actions. Developers can read the full list in the [actions reference](/docs/developers/actions_reference/).

## Actors {#actors}

The **actor** is who performed an action. Deer records one for every change and shows its mark next to the result.

| Actor | Who it is |
| --- | --- |
| **Person** | A member using the interface. |
| **AI** | Deer's built-in AI, acting for the person who asked. |
| **MCP** | An external client, such as Claude Code or Cursor, acting for the person who connected it. |
| **Automation** {{badge:Soon}} | A workflow that runs when an event happens. Running automations is on the [roadmap](/roadmap/). |

A non-human actor never holds more permission than the person it acts for. An MCP client is limited further by the access chosen when it was created.

## Risk levels {#risk-levels}

Every action has a risk level. It decides when Deer asks for confirmation or approval.

| Risk | Meaning | Examples |
| --- | --- | --- |
| **Read** | Changes nothing. | List tasks or skills. |
| **Write** | Creates or edits inside the workspace. | Create a task, rename a file. |
| **Destructive** | Deletes, or cannot be undone. | Delete a task or a file. |
| **External** | Leaves the workspace: email, an integration, money. | Send an email. |

The command palette shows a badge next to every destructive or external action.

## Approvals {#approvals}

An **approval** is a person allowing a non-human action before it runs.

| Who acts | Read or write | Destructive | External |
| --- | --- | --- | --- |
| A person | Runs | Asks the person to confirm | Runs |
| AI or MCP | Runs | Waits for approval | Waits for approval |

AI also asks for approval before administrative steps and before changes that affect access, such as sharing a file, changing channel members or editing a team. Workspace admins can require approval for every AI write in **Settings**, under **AI control and usage**.

An approval card shows the exact action and its inputs. Select **Approve** or **Reject**. The requests you can decide are in **Activity**, under **Approvals**. See [Approvals](/docs/ai/approvals/).

## Audit log {#audit-log}

The **audit log** lists actions in the workspace: who acted, the actor type, who they acted for, what they did and the result. Owners and admins open it from **Settings**, under **Audit log**. Each entry has a status such as **Success**, **Denied**, **Awaiting approval** or **Rejected**. See [Audit log](/docs/admin/audit_log/).

## Plans {#plans}

Every workspace has its own plan:

| Plan | What it includes |
| --- | --- |
| **Free** | The workspace modules for up to three seats, 5 GB of storage and 60 days of team chat. |
| **Plus** | AI with 50 credits per seat each month, the full chat history and 250 GB of storage. |
| **Pro** | 200 AI credits per seat each month, the company knowledge base and 1 TB of storage. |

Seats count members and pending invitations. Changing one workspace's plan does not change another. See [Pricing](/pricing/) and [Billing](/docs/admin/billing/).
