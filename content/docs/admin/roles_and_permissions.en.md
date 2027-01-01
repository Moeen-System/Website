---
title: Roles and permissions
description: Understand the four workspace roles, change what a role or one member can open, and see how AI and MCP clients stay within a person's permissions.
nav: Roles and permissions
---

Decide what each person can open and change. Start with their role, adjust a module when you need to, then set the finer rules inside each feature.

## Understand the four roles {#roles}

| Role | Who it is for |
| --- | --- |
| **Owner** | Controls everything, including feature rules and deleting the workspace. |
| **Admin** | Manages members, permissions and modules. Reads the audit log. |
| **Member** | Works in the modules available to them. |
| **Guest** | Sees only what was shared with them. |

The person who creates the workspace is its owner. The owner's access cannot be reduced. To change someone's role, see [Members and teams](/docs/admin/members_and_teams/#change-access).

## See the default access {#default-access}

Each module grants one of four levels: **Admin**, **Read & write**, **Read** or **Hidden / denied**. These are the defaults before any override.

| Module | Owner | Admin | Member | Guest |
| --- | --- | --- | --- | --- |
| Activity | Admin | Admin | Read & write | Hidden |
| Teams | Admin | Admin | Read & write | Hidden |
| Chat | Admin | Admin | Read & write | Read |
| Calendar | Admin | Admin | Read & write | Hidden |
| Mail | Admin | Admin | Read & write | Hidden |
| Tasks | Admin | Admin | Read & write | Read |
| Docs | Admin | Admin | Read & write | Read |
| Files | Admin | Admin | Read & write | Read |
| CRM | Admin | Admin | Read & write | Hidden |
| Directory | Admin | Admin | Read & write | Read |
| People | Admin | Admin | Read | Hidden |
| Engineering | Admin | Admin | Read & write | Hidden |
| Skills | Admin | Admin | Read & write | Hidden |
| Integrations | Admin | Admin | Read & write | Hidden |
| MCP | Admin | Admin | Hidden | Hidden |
| Workspace settings | Admin | Admin | Read | Hidden |
| Audit log | Admin | Read | Hidden | Hidden |

Members only read **People** by default because it holds sensitive employment records. They can still request leave for themselves. See [People](/docs/workspace/people/).

> [!NOTE]
> Your own preferences, such as **My account**, **Security & sign-in**, **Appearance & language** and **Notifications**, are personal settings. Every role can change their own. Members and guests can also view **Plans** and **AI control and usage**.

Guests read only what is shared with them. See [share a doc](/docs/workspace/docs/#share).

## Turn modules on or off {#modules-and-access}

**Settings**, **Modules & access** lets owners and admins shape the workspace for the team:

- Turn on the modules the team needs and turn off the rest. A module that is off leaves the sidebar, and its content is kept until you turn it back on.
- Hide individual pages inside a module.
- Choose who sees each module, with the same access levels as above.

A module that Deer itself has paused shows **Turned off by Deer**.

## Know what only the owner can do {#owner-controls}

Owners and admins share most workspace settings: the workspace name and logo, members and guests, permissions for members and guests, billing details, AI controls, MCP connections and the sign-in policy. A few controls belong to the owner alone:

- Invite, appoint or remove an admin.
- Change feature rules.
- Let people [join by work email](/docs/admin/members_and_teams/#join-by-domain).
- Change permissions for the **Admin** role or for any admin.
- Export the workspace data. See [Data and privacy](/docs/admin/data_and_privacy/#export-workspace-data).
- Delete the workspace.

Admins can open the audit log but, like everyone else, cannot change or delete its entries.

## Change access with an override {#permission-overrides}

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

## Limit salary data and CRM tables {#people-and-crm-access}

Two modules have finer choices in the same page, **Roles & permissions**:

- **Employee data access** decides who works as an HR administrator. To keep salaries between the owner and the HR team, choose **Self-service** for the Admin role, then choose **HR administrator** for each person in HR.
- **CRM pages** hides or shows each CRM table for a role or a person. Hiding a table also hides its views and attachments.

## Set feature rules {#feature-rules}

Module access decides whether someone can open a module and edit in it. Feature rules go further: they are the owner's decisions inside each module, such as who deletes, who exports, who changes structure and whether messages can be edited after sending. Find them at the bottom of **Settings**, **Roles & permissions**, under **Feature rules**. Only the owner can change them.

| Module | Rule | Default |
| --- | --- | --- |
| Home | **Daily Brief**, **Deer AI trial** | On |
| Teams | **Create teams**, **Manage teams** | Everyone |
| Tasks | **Task templates**, **Export time**, **Delete tasks** | Members and above |
| Tasks | **Edit other people's time** | Admins and owner |
| Tasks | **Time tracking**, **Repository issues in Tasks**, **Keep linked tasks, issues and pull requests in step** | On |
| Chat and AI | **Delete messages** | Everyone |
| Chat and AI | **AI routines**, **Claude Code or Codex on own computer**, **Polls**, **Approval requests in chat**, **Add people to a call** | Members and above |
| Chat and AI | **Delete other people's messages** | Admins and owner |
| Chat and AI | **Edit messages after sending**, **AI memory**, **Workspace knowledge for AI**, **Voice messages**, **Reply suggestions and rewrites**, **Voice message transcripts**, **Talk to AI**, **Send later**, **Snooze conversations**, **Channel huddles**, **Reply from notifications** | On |
| Calendar | **Booking links** | Members and above |
| Calendar | **Team booking links** | Admins and owner |
| Docs | **Publish to the workspace home**, **Delete docs for good**, **Download docs** | Members and above |
| Docs | **Archive other people's docs** | Admins and owner |
| Files | **Document scanning** | On |
| CRM | **Archive records**, **Edit records others added**, **Import data**, **Export data** | Members and above |
| CRM | **Tables and columns** | Admins and owner |
| CRM | **Business card scanning** | On |
| CRM | **Contacts from email** | Off |
| People | **Move candidates between stages** | Members and above |
| People | **Edit employee records**, **See salaries**, **Prepare payroll**, **Decide leave outside own team**, **Manage job openings**, **See expected salaries of candidates**, **Export people data** | Admins and owner |
| People | **Approve and pay payroll** | Owner |
| People | **A second person approves payroll** | On |
| Engineering | **Merge pull requests**, **Close and assign issues**, **Run and cancel pipelines**, **Deploy to staging and previews** | Members and above |
| Engineering | **Connect GitHub or GitLab and configure repositories**, **Deploy to production** | Admins and owner |
| Engineering | **Merge without meeting requirements** | Owner |
| Engineering | **Authors merge their own pull requests** | On |
| Integrations | **Full AI access to connected apps** | Everyone |
| Integrations | **Request an integration** | Members and above |
| Profiles | **Custom status**, **Automatic status from calendar and leave**, **Focus mode** | On |
| Workspace settings | **Workspace overview** | Admins and owner |

A rule names the lowest role allowed. Higher roles are always allowed too. The rules apply to the interface, AI and MCP alike, and Deer hides the controls a person is not allowed to use.

## Understand what AI and MCP can do {#ai-and-mcp}

AI, MCP clients and automations always act for a person. They can never do more than that person, and sensitive actions wait for that person's [approval](/docs/ai/approvals/).

- **AI** uses your role, your overrides and the feature rules. To make every AI change wait for approval, turn on **Require approval for AI write actions** in **Settings**, then **AI control and usage**.
- **MCP connections** are limited further by the access you chose when you created them. See [MCP](/docs/connect/mcp/#what-it-can-do).

Everything they do is in the [audit log](/docs/admin/audit_log/), with the person they acted for.

## What is not available yet {#not-available}

Custom roles, single sign-on with SAML and automatic member provisioning with SCIM are not available in the beta. Check the [roadmap](/roadmap/) for what is planned.

## Common questions {#questions}

:::questions
#### I hid a module. Is its content deleted?
No. It comes back when you show the module again.

#### Why can't a member change something their role allows?
Check for an override on that person and the feature rules of that module. Either one can limit them.

#### Can I create my own roles?
Not yet. Use overrides and feature rules to adjust the four roles.
:::

## Related guides {#related}

:::cards
- [Members and teams](/docs/admin/members_and_teams/) Invite people and change their role.
- [Audit log](/docs/admin/audit_log/) See who did what.
- [Approvals](/docs/ai/approvals/) See what AI must ask about.
:::
