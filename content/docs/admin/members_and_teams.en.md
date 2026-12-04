---
title: Members and teams
description: Invite people to your workspace, manage pending invitations, remove members, and group people into teams with shared tasks, files and a channel.
nav: Members and teams
---

## Who manages members {#who-manages-members}

Owners and admins manage the people in a workspace from **Settings**, then **Members & teams**. Members and guests do not see this page.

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
#### Open Members & teams
Open **Settings**, then **Members & teams** under **Workspace**.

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

Open **Members & teams**, find the address under **Pending invitations** and select **Cancel invitation**. The link stops working and the seat is free again. Only the owner can cancel an invitation for an admin.

## Remove a member {#remove-a-member}

Removing a member erases their private data in this workspace. It cannot be undone.

:::steps
#### Find the person
Open **Settings**, then **Members & teams**, and find the person in the members table.

#### Choose Remove member
Select **Remove member** in their row. Deer explains what will be erased.

#### Confirm
Select **Continue**, type the person's email address exactly as shown, then select **Delete permanently**.
:::

When you remove someone:

- Their membership ends at once, and Deer disconnects them from any call in the workspace.
- Their private files, folders and skills, the mail and calendar cached for them, their personal records and the direct messages they sent in this workspace are erased.
- Shared team work stays: tasks, team files and channel messages remain for everyone else. Tasks and comments they created show **Former member** as their author.
- Their events in this workspace's audit log, and invitations they sent, are deleted.
- Their Deer account and their other workspaces are not affected.
- Any invitation for their address in this workspace is deleted, so an old link cannot bring them back.

The owner cannot be removed, and only the owner can remove an admin. For the full list of what is kept and erased, see [Data and privacy](/docs/admin/data_and_privacy/#remove-a-member).

## Change what a member can do {#change-access}

A member's role is set when you invite them. Settings does not have a control to change a role after the person joins. To give one person more or less access than their role, add a permission override for them in **Roles & permissions**. See [Permission overrides](/docs/admin/roles_and_permissions/#permission-overrides).

> [!WARNING]
> Removing a member and inviting them again with a different role erases their private data in the workspace. Use a permission override when you only need to change access.

## Teams {#teams}

A team brings people, tasks, files and a channel together. Teams live in the **Teams** module in the sidebar. Owners, admins and members can create and join teams. Guests cannot open **Teams** unless an owner or admin grants them access.

![A team with its members, linked channel and tasks](shot:mod_teams)

This section covers what administrators need. For the full guide, see [Teams](/docs/workspace/projects/).

### Create a team {#create-a-team}

:::steps
#### Open Teams
Select **Teams** in the sidebar, then **New team**.

#### Fill in the details
Enter a **Team name** and a **Task key** of two to eight Latin letters, unique in the workspace. Task numbers in the team start with this key. Choose who can see the team under **Sharing**: **Workspace** or **Team members only**. You can add a **Brief**, an **Icon**, a **Color** and a **Linked channel**.

#### Create the team
Confirm. You become the team's first member.
:::

### Manage team members {#manage-team-members}

Team members, owners and admins can manage a team. Open the team, choose **Manage team members**, search for people and select **Save members**. To take one person out, choose **Remove from team** from their options.

Team membership decides who works together in the team. It does not change anyone's workspace role or permissions. Team members see every shared task in the team, including tasks assigned to others.

### The team channel and files {#team-channel-and-files}

Each team can have one linked channel. Link an existing channel with **Choose channel**, or select **Create channel** on the team page to make a new one. A channel created from the team starts with the team's members, and it follows the team: when you add or remove team members, Deer updates the channel's members to match.

Team files sit in the team's **Files** view. Opening a team's files requires team membership.

### Archive a team {#archive-a-team}

When a team's work is done, choose **Archive team** from **Team options**. Its tasks and files are kept. Choose **Restore team** to make it active again.

> [!NOTE]
> AI can create a team for you, but it asks for your approval before it changes an existing team, its members or its channel.

## Guests {#guests}

Guests are people outside your company, such as clients or contractors. By default, a guest can read **Chat**, **Tasks**, **Files** and the **Directory**, and nothing else. They cannot open workspace settings. You can widen or narrow a guest's access with an override. See [Default access by role](/docs/admin/roles_and_permissions/#default-access).
