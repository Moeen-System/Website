---
title: Core concepts
description: Understand workspaces, roles, projects, actions, actors, risk levels, approvals, the audit log and plans before you go deeper.
nav: Core concepts
---

A few ideas explain almost everything in Deer. Read this page once and the rest of the docs will make sense.

## Workspace {#workspace}

A **workspace** is your company's space in Deer. It holds your members, projects, tasks, conversations, files and settings. One account can belong to several workspaces. Switch between them from the workspace menu at the top of the sidebar.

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

## Projects {#projects}

A **project** groups members with a brief, their own tasks, docs, files and a linked channel. Use projects for any shared piece of work, such as a launch or a client. Project files are visible only to project members. Where a person sits in the company is their **department**, which comes from People. See [Projects](/docs/workspace/projects/).

## Modules and records {#modules-and-records}

A **module** is one area of the product, such as Tasks, Chat or Files. The sidebar shows the modules your role can open.

A **record** is one thing inside a module: a task, a message, a file, a meeting or a project. Lists open a record in a side panel next to the list, so you keep your place.

## Actions {#actions}

An **action** is anything that reads or changes data: **Create task**, **Invite member**, **Create project**, and so on. Every change in Deer happens through an action. There is no second, hidden path.

The same action list powers:

- the buttons and forms in the interface,
- the command palette (<kbd>⌘</kbd> <kbd>K</kbd>),
- AI and AI agents,
- MCP clients.

For example, you can create a task with a button, in an AI conversation or through an MCP tool. The same permissions apply, but each tool supports a different set of actions. Developers can read the full list in the [actions reference](/docs/developers/actions_reference/).

## Actors {#actors}

The **actor** is who performed an action. Deer records one for every change and shows its mark next to the result.

| Actor | Who it is |
| --- | --- |
| **Person** | A member using the interface. |
| **AI** | The built-in agent on Plus and Pro, acting for the person who asked. |
| **AI agent** | An agent a person creates with a name, instructions and skills. It works with that person's permissions. |
| **MCP** | An external AI client connected through MCP, acting for the person who set it up. |
| **Automation** {{badge:Soon}} | A workflow that runs when an event happens. Running automations is on the [roadmap](/roadmap/). |

A non-human actor never holds more permission than the person it acts for. An MCP client is limited further by the access chosen when it was created.

## Risk levels {#risk-levels}

Every action has a risk level. It decides when Deer asks for confirmation or approval.

| Risk | Meaning | Examples |
| --- | --- | --- |
| **Read** | Changes nothing. | List tasks or skills. |
| **Write** | Creates or edits inside the workspace. | Create a task, rename a file. |
| **Destructive** | Deletes, or cannot be undone. | Delete a task or an AI agent. |
| **External** | Leaves the workspace: email, an integration, money. | Send an email. |

The command palette shows a badge next to every destructive or external action.

## Approvals {#approvals}

An **approval** is a person allowing a non-human action before it runs.

| Who acts | Read or write | Destructive | External |
| --- | --- | --- | --- |
| A person | Runs | Asks the person to confirm | Runs |
| AI, AI agent or MCP | Runs | Waits for approval | Waits for approval |

AI also asks for approval before administrative steps and before changes that affect access, such as sharing a file or changing channel members. Workspace admins can require approval for every AI write in **Settings**, under **AI control and usage**.

An approval card shows the exact action and its inputs. Select **Approve** or **Reject**. Find requests you can decide in **Actions**, then **Approvals**. See [Approvals](/docs/ai/approvals/).

## Audit log {#audit-log}

The **audit log** lists actions in the workspace: who acted, the actor type, who they acted for, what they did and the result. Owners and admins open it from **Settings**, under **Audit log**. Each entry has a status such as **Success**, **Denied**, **Awaiting approval** or **Rejected**. See [Audit log](/docs/admin/audit_log/).

## Plans {#plans}

Every workspace has its own plan:

| Plan | What it includes |
| --- | --- |
| **Free** | Workspace tools for up to three seats. |
| **Plus** | Everything in Free, more seats and AI with 50 credits per seat each month. |
| **Pro** | Everything in Plus, with 200 AI credits per seat each month and the company knowledge base. |

Seats count members and pending invitations. Changing one workspace's plan does not change another. Online payment is not available in the beta yet {{badge:Soon}}. See [Pricing](/pricing/) and [Billing](/docs/admin/billing/).
