---
title: Members and projects
description: Invite people to your workspace, manage pending invitations, remove members, and group people into projects with shared tasks, files and a channel.
nav: Members and projects
---

## Who manages members {#who-manages-members}

Owners and admins manage the people in a workspace from **Settings**, then **Members**. Members and guests do not see this page.

| Task | Owner | Admin |
| --- | --- | --- |
| Invite a member or a guest | Yes | Yes |
| Invite an admin | Yes | No |
| Cancel a pending invitation | Yes | Yes, except invitations for admins |
| Remove a member or a guest | Yes | Yes |
| Remove an admin | Yes | No |
| Remove the owner | No | No |

The person who creates a workspace becomes its owner. See [Roles and permissions](/docs/admin/roles_and_permissions/) for what each role can open and change.

## Invite people {#invite-people}

:::steps
#### Open Members
Open **Settings**, then **Members** under **Workspace**.

#### Choose Invite member
Select **Invite member** at the top of the page.

#### Enter the email and role
Type the person's **Email** and choose a **Role**: **Admin**, **Member** or **Guest**. Only the owner can invite an admin.

#### Send the invitation
Confirm. Deer emails the person a link to join, and the address appears under **Pending invitations**.
:::

A few rules apply to every invitation:

- The link stays valid for five days and works once.
- An address can have only one pending invitation in a workspace. Someone who is already a member cannot be invited again.
- Sending an invitation does not give access. The person joins only when they accept.
- Pending invitations take up seats. On the Free plan, the owner, every member and every unexpired invitation count toward the limit of three seats. When the workspace is full, Deer refuses new invitations. See [Billing](/docs/admin/billing/#seats).
- During first workspace setup, use **Invite more** after sending to add another batch within the available seats. An invitation accepted in **Deer notifications** appears in the workspace member list.

You can also invite people while you set up a new workspace. The setup flow has its own invitation step and uses the same rules.

> [!NOTE]
> Inviting someone sends an email outside the workspace, so AI asks for your approval before it sends an invitation for you. See [Approvals](/docs/ai/approvals/).

## Accept an invitation {#accept-an-invitation}

The invited person opens the link in their email.

- **New to Deer:** they choose **Create an account to accept**, enter their full name and a password, and join the workspace.
- **Already have an account:** they sign in with the address that received the invitation, then accept. The invitation also appears in **Actions** under **Workspace invitations**, with an **Accept invitation** button.

An invitation can only be accepted by the account that owns the invited address. Accepting it from the email link also confirms that address. If the link has expired or was cancelled, Deer says so, and an owner or admin needs to send a new invitation.

When the person joins, Deer emails them a welcome to the workspace and lets the owner know by email who joined.

## Cancel a pending invitation {#cancel-an-invitation}

Open **Members**, find the address under **Pending invitations** and select **Cancel invitation**. The link stops working and the seat is free again. Only the owner can cancel an invitation for an admin.

## Remove a member {#remove-a-member}

Removing a member erases their private data in this workspace. It cannot be undone.

:::steps
#### Find the person
Open **Settings**, then **Members**, and find the person in the members table.

#### Choose Remove member
Select **Remove member** in their row. Deer explains what will be erased.

#### Confirm
Select **Continue**, type the person's email address exactly as shown, then select **Delete permanently**.
:::

When you remove someone:

- Their membership ends at once, and Deer disconnects them from any call in the workspace.
- Their private files, folders and skills, the mail and calendar cached for them, their personal records and the direct messages they sent in this workspace are erased.
- Shared project work stays: tasks, project files and channel messages remain for everyone else. Tasks and comments they created show **Former member** as their author.
- Their events in this workspace's audit log, and invitations they sent, are deleted.
- Their Deer account and their other workspaces are not affected.
- Any invitation for their address in this workspace is deleted, so an old link cannot bring them back.

The owner cannot be removed, and only the owner can remove an admin. For the full list of what is kept and erased, see [Data and privacy](/docs/admin/data_and_privacy/#remove-a-member).

## Change what a member can do {#change-access}

A member's role is set when you invite them. Settings does not have a control to change a role after the person joins. To give one person more or less access than their role, add a permission override for them in **Roles & permissions**. See [Permission overrides](/docs/admin/roles_and_permissions/#permission-overrides).

> [!WARNING]
> Removing a member and inviting them again with a different role erases their private data in the workspace. Use a permission override when you only need to change access.

## Projects {#projects}

A project brings people, tasks, files and a channel together. Projects live in the **Projects** module in the sidebar. Owners, admins and members can create and join projects. Guests cannot open **Projects** unless an owner or admin grants them access.

![A project with its members, linked channel and tasks](shot:mod_teams)

This section covers what administrators need. For the full guide, see [Projects](/docs/workspace/projects/).

### Create a project {#create-a-project}

:::steps
#### Open Projects
Select **Projects** in the sidebar, then **New project**.

#### Fill in the details
Enter a **Project name** and a **Task key** of two to eight Latin letters, unique in the workspace. Task numbers in the project start with this key. Choose who can see the project under **Sharing**: **Workspace** or **Project members only**. You can add a **Brief**, an **Icon**, a **Color** and a **Linked channel**.

#### Create the project
Confirm. You become the project's first member.
:::

### Manage project members {#manage-project-members}

Project members, owners and admins can manage a project. Open the project, choose **Manage project members**, search for people and select **Save members**. To take one person out, choose **Remove from project** from their options.

Project membership decides who works together in the project. It does not change anyone's workspace role or permissions. Project members see every shared task in the project, including tasks assigned to others.

### The project channel and files {#project-channel-and-files}

Each project can have one linked channel. Link an existing channel with **Choose channel**, or select **Create channel** on the project page to make a new one. A channel created from the project starts with the project's members, and it follows the project: when you add or remove project members, Deer updates the channel's members to match.

Project files sit in the project's **Files** view. Opening a project's files requires project membership.

### Archive a project {#archive-a-project}

When a project's work is done, choose **Archive project** from **Project options**. Its tasks and files are kept. Choose **Restore project** to make it active again.

> [!NOTE]
> AI can create a project for you, but it asks for your approval before it changes an existing project, its members or its channel.

## Departments {#departments}

A person's department is where they sit in the company, and it comes from their record in [People](/docs/workspace/people/). It shows in **Settings**, **Members**, on a project's **Members** tab and on profiles. A department does not change anyone's access: roles and workspace rules decide that.

## Guests {#guests}

Guests are people outside your company, such as clients or contractors. By default, a guest can read **Chat**, **Tasks**, **Files** and the **Directory**, and nothing else. They cannot open workspace settings. You can widen or narrow a guest's access with an override. See [Default access by role](/docs/admin/roles_and_permissions/#default-access).
