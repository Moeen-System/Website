---
title: Members and teams
description: Invite people to your workspace, manage pending invitations, remove members, and group people into teams with shared tasks, files and a channel.
nav: Members and teams
---

Invite people, give each one the right role, and remove access when someone leaves. Owners and admins do this from **Settings**, then **Members**.

![The four roles as steps: guest, member, admin and owner](view:members "Each role opens more than the one before it")

## See who can do what {#who-manages-members}

| Task | Owner | Admin |
| --- | --- | --- |
| Invite a member or a guest | Yes | Yes |
| Invite an admin | Yes | No |
| Cancel a pending invitation | Yes | Yes, except invitations for admins |
| Change a role between member and guest | Yes | Yes |
| Make someone an admin, or change an admin's role | Yes | No |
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
- Pending invitations take up seats. On the Free plan, the owner, every member and every unexpired invitation count toward the limit of three seats. When the workspace is full, Deer refuses new invitations. See [Plans and billing](/docs/admin/billing/#seats).

You can also invite people while you set up a new workspace.

> [!NOTE]
> Inviting someone sends an email outside the workspace, so AI asks for your approval before it sends an invitation for you. See [Approvals](/docs/ai/approvals/).

## Let your company join by work email {#join-by-domain}

Instead of inviting everyone one by one, the owner can let people with your company's email address join on their own:

1. Open **Settings**, then **General**, and find **Join with work email**.
2. Turn on **Allow signups from** your domain, such as `@example.com`, then save.

Someone who creates a new account and confirms an email on that domain joins as a **Member**, if a seat is free. Someone who already has a Deer account gets an invitation instead.

Your own email must be a confirmed work email on that domain. Public addresses such as Gmail do not work. You can turn this off at any time.

## Accept an invitation {#accept-an-invitation}

The invited person opens the link in their email.

- **New to Deer:** they choose **Create an account to accept**, enter their full name and a password, and join the workspace.
- **Already have an account:** they sign in with the address that received the invitation, then accept. The invitation also appears in **Activity** under **Workspace invitations**, with an **Accept invitation** button.

An invitation can only be accepted by the account that owns the invited address. Accepting it from the email link also confirms that address. If the link has expired or was cancelled, Deer says so, and an owner or admin needs to send a new invitation.

When the person joins, Deer emails them a welcome and tells the owner who joined.

## Change a role or access {#change-access}

To change someone's role, open **Settings**, then **Members**, and choose the new role beside their name. It applies at once and nothing is erased. Only the owner can make someone an admin. You cannot change your own role or the owner's.

To change access to one module only, such as read-only access to Mail, add an override for that person. See [Permission overrides](/docs/admin/roles_and_permissions/#permission-overrides).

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
- Shared team work stays: tasks, team files and channel messages remain for everyone else. Tasks and comments they created show **Former member** as their author.
- Their events in this workspace's audit log, and invitations they sent, are deleted.
- Their Deer account and their other workspaces are not affected.
- Any invitation for their address in this workspace is deleted, so an old link cannot bring them back.

The owner cannot be removed, and only the owner can remove an admin. For the full list of what is kept and erased, see [Data and privacy](/docs/admin/data_and_privacy/#remove-a-member).

## Group people into teams {#projects}

A team brings people, tasks, files and a channel together. Being in a team does not change anyone's role. To create a team, manage its members or archive it, see [Teams](/docs/workspace/teams/).

The owner decides who can create teams and who can manage them, in [Feature rules](/docs/admin/roles_and_permissions/#feature-rules).

## Understand departments {#departments}

A person's department is where they sit in the company, and it comes from their record in [People](/docs/workspace/people/). It shows in **Settings**, **Members**, on a team's **Members** tab and on profiles. A department does not change anyone's access: roles and workspace rules decide that.

## Invite guests {#guests}

Guests are people outside your company, such as clients or contractors. By default, a guest can read **Chat**, **Tasks**, **Files** and the **Directory**, and nothing else. They cannot open workspace settings. You can widen or narrow a guest's access with an override. See [Default access by role](/docs/admin/roles_and_permissions/#default-access).

## Common questions {#questions}

:::questions
#### The invitation did not arrive. What can I do?
Ask the person to check their spam folder. Then cancel the pending invitation and send a new one.

#### Do guests take a seat?
Yes. The owner, admins, members, guests and pending invitations all take seats.

#### Can I bring back someone I removed?
You can invite them again, but the private data erased with their removal does not come back.
:::

## Related guides {#related}

:::cards
- [Roles and permissions](/docs/admin/roles_and_permissions/) Decide what each role can do.
- [Plans and billing](/docs/admin/billing/) Add seats for your team.
- [Security](/docs/admin/security/) Require two-step verification.
:::
