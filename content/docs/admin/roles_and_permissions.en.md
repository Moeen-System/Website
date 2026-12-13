---
title: Roles and permissions
description: Understand the four workspace roles, change what a role or one member can open, and see how AI and MCP clients stay within a person's permissions.
nav: Roles and permissions
---

## The four roles {#roles}

Every person in a workspace has one role. The role sets what they can open and change in each module.

| Role | Who it is for |
| --- | --- |
| **Owner** | The person who created the workspace. Everything, including billing and deleting the workspace. |
| **Admin** | Manages members, permissions and modules. Reads the audit log. |
| **Member** | Works in the modules available to them. |
| **Guest** | Sees only what was shared with them. |

A workspace has one owner. The owner's access cannot be overridden or reduced.

## Default access by role {#default-access}

Each module grants one of four levels: **Admin**, **Read & write**, **Read** or **Hidden / denied**. These are the defaults before any override.

| Module | Owner | Admin | Member | Guest |
| --- | --- | --- | --- | --- |
| Actions | Admin | Admin | Read & write | Hidden |
| Projects | Admin | Admin | Read & write | Hidden |
| Chat | Admin | Admin | Read & write | Read |
| Meetings | Admin | Admin | Read & write | Hidden |
| Mail | Admin | Admin | Read & write | Hidden |
| Tasks | Admin | Admin | Read & write | Read |
| Files | Admin | Admin | Read & write | Read |
| Directory | Admin | Admin | Read & write | Read |
| People | Admin | Admin | Read | Hidden |
| Engineering | Admin | Admin | Read & write | Hidden |
| Skills | Admin | Admin | Read & write | Hidden |
| Integrations | Admin | Admin | Read & write | Hidden |
| MCP | Admin | Admin | Hidden | Hidden |
| Workspace settings | Admin | Admin | Hidden | Hidden |
| Audit log | Admin | Read | Hidden | Hidden |

Members only read **People** by default because it holds sensitive employment records. They can still request leave for themselves. See [People](/docs/workspace/people/).

> [!NOTE]
> Your own preferences, such as **My account**, **Security & sign-in**, **Appearance & language** and **Notifications**, are personal settings. Every role can change their own. Members and guests can also view **Plans** and **AI control and usage**.

Docs follows the same pattern without its own row: members read and write, and guests read only the docs shared with them. See [Docs](/docs/workspace/docs/#share).

## Modules and pages {#modules-and-access}

**Settings**, **Modules & access** lets owners and admins shape the workspace for the team:

- Turn on the modules the team needs and turn off the rest. A module that is off leaves the sidebar, and its content is kept until you turn it back on.
- Hide individual pages inside a module.
- Choose who sees each module, with the same access levels as above.

A module that Deer itself has paused shows **Turned off by Deer**.

## What only the owner can do {#owner-controls}

Owners and admins share most workspace settings: the workspace name and logo, members and guests, permissions for members and guests, billing details, AI controls, MCP connections and the sign-in policy. A few controls belong to the owner alone:

- Invite an admin, cancel an admin's invitation and remove an admin.
- Change permissions for the **Admin** role or for any admin.
- Export the workspace data. See [Data and privacy](/docs/admin/data_and_privacy/#export-workspace-data).
- Delete the workspace.

Owners and admins can set workspace colors, export audit results to CSV, and move Pumble channels in Plus and Pro workspaces. The full workspace archive is available to owners.

Admins can open the audit log but, like everyone else, cannot change or delete its entries.

## Permission overrides {#permission-overrides}

An override changes access to one module, either for a whole role or for one member. Use it to hide a module from guests, give one member read-only access to Mail, or let a trusted guest write in Tasks.

:::steps
#### Open Roles & permissions
Open **Settings**, then **Roles & permissions** under **Workspace**.

#### Choose a role or a member
In **Role or member**, pick a role (**Admin**, **Member** or **Guest**) or a person. Only the owner sees the Admin role and admins in this list.

#### Set the override
For each module, choose a value in the **Override** column: **Inherit**, **Hidden / denied**, **Read**, **Read & write** or **Admin**. The change saves at once.

#### Check the result
The **Effective access** column shows what the role or person can do now.
:::

### How overrides combine {#how-overrides-combine}

Deer decides a person's access to a module in this order:

1. An override set for that person.
2. An override set for their role.
3. The role's default from the table above.

**Inherit** removes the override at that level, so the next level applies. A member override wins over a role override, in either direction: you can give one guest more than other guests, or one member less than other members.

Some limits always apply:

- The owner's access cannot be overridden.
- **MCP** can only be overridden for the Admin role or for an admin. Members and guests never get MCP access.
- **Workspace settings** and the **Audit log** are not in the override table. Their access always follows the role.

### Where overrides take effect {#where-overrides-take-effect}

The same check runs everywhere: the sidebar, pages, search, the AI, MCP clients and the server itself. Hiding a module removes it from the sidebar and blocks its pages, and the server refuses its actions even if someone tries them directly. Taking away a person's Chat access also ends any call they are in.

## Feature rules {#feature-rules}

Module access decides whether someone can open a module and edit in it. Feature rules go further: they are the owner's decisions inside each module, such as who deletes, who exports, who changes structure and whether messages can be edited after sending. Find them at the bottom of **Settings**, **Roles & permissions**, under **Feature rules**. Only the workspace owner changes them. Everyone else sees **Only the workspace owner changes these rules.**

| Module | Rule | Default |
| --- | --- | --- |
| Chat | **Edit messages after sending** | On. Edited messages are marked as edited. |
| Chat | **Delete other people's messages** | Admins and owner |
| Chat | **Delete messages** | Everyone, including guests |
| Tasks | **Delete tasks** | Members, admins and owner |
| CRM | **Archive records** | Members, admins and owner |
| CRM | **Edit records others added** | Members, admins and owner |
| CRM | **Tables and columns** | Admins and owner |
| CRM | **Import data** | Members, admins and owner |
| CRM | **Export data** | Members, admins and owner |
| Tasks | **Time tracking** | On |
| Tasks | **Edit other people's time** | Admins and owner |
| Tasks | **Export time** | Members, admins and owner |
| Tasks | **Task templates** | Members, admins and owner |
| Meetings | **Booking links** | Members, admins and owner |
| Meetings | **Team booking links** | Admins and owner |
| Chat | **AI memory** | On |
| Chat | **AI routines** | Members, admins and owner |
| Chat | **Workspace knowledge for AI** | On |
| Chat | **Claude Code or Codex on own computer** | Members, admins and owner |
| Docs | **Publish to the workspace home** | Members, admins and owner |
| Docs | **Archive other people's docs** | Admins and owner |
| Docs | **Delete docs for good** | Members, admins and owner |
| Docs | **Download docs** | Members, admins and owner |
| CRM | **Contacts from email** | Off |
| Integrations | **Request an integration** | Members, admins and owner |
| People | **Edit employee records**, **See salaries**, **Prepare payroll**, **Decide leave outside own team**, **Manage job openings**, **See expected salaries of candidates**, **Export people data** | Admins and owner |
| People | **Approve and pay payroll** | Owner |
| People | **A second person approves payroll** | On |
| People | **Move candidates between stages** | Members, admins and owner |
| Engineering | **Connect GitHub or GitLab and configure repositories**, **Deploy to production** | Admins and owner |
| Engineering | **Merge pull requests**, **Run and cancel pipelines**, **Deploy to staging and previews** | Members, admins and owner |
| Engineering | **Authors merge their own pull requests** | On |
| Engineering | **Merge without meeting requirements** | Owner |

A rule names the least senior role allowed. Higher roles are always allowed too. The rules apply to the interface, AI and MCP alike, and Deer hides the controls a person is not allowed to use.

## AI, agents and MCP {#ai-and-mcp}

AI, AI agents, MCP clients and automations never act on their own authority. Each one acts on behalf of a person, and its access is the overlap of two things: what that person may do, and what the AI or client was granted. A non-human actor can never do more than the person it acts for.

### AI and AI agents {#ai-agents}

When you ask AI or an AI agent to do something, it acts as you. It can use only the actions your role and overrides allow, in the channels and records you can open. It asks for your approval before any action that:

- sends something outside the workspace or deletes something;
- needs admin access to a module;
- changes an existing project, a channel's members or settings, or moves or shares files.

Owners and admins can also require approval for every AI change in **Settings**, then **AI control and usage**, with **Require approval for AI write actions**. See [Approvals](/docs/ai/approvals/) and [Usage](/docs/ai/usage/).

### MCP connections {#mcp-connections}

An MCP connection lets an outside client, such as an AI desktop app, work in Deer under your identity. Owners and admins create connections in **Settings**, then **MCP**. Each connection belongs to the person who made it and has one scope:

| Task access | Scope | What the client can do |
| --- | --- | --- |
| **Read** | `tasks:read` | List and read tasks. |
| **Read & write** | `tasks:write` | Create, update, assign, comment on and delete tasks. |

Deleting a task through MCP waits for your approval in Deer. A workspace can have up to 30 active connections. **Revoke** ends a connection immediately. See [MCP](/docs/connect/mcp/).

Every action by AI, an agent, an MCP client or an automation is recorded with its actor and the person it acted for. See [Audit log](/docs/admin/audit_log/).

## Repository issues {#repository-issues}

In Tasks, **Repository issues in Tasks** controls issue visibility and **Keep linked tasks and issues in step** controls completion sync. In Engineering, **Close and assign issues** sets who may change the state and assignees at the provider. See [Tasks](/docs/workspace/tasks/#repository-issues).

## Not available yet {#not-available}

Custom roles, single sign-on with SAML and automatic member provisioning with SCIM are not available in the beta. Check the [roadmap](/roadmap/) for what is planned.
