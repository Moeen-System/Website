---
title: Data and privacy
description: Learn where Deer stores your workspace data, who can see it, how to export it, and what happens when you remove a member, delete your account or delete a workspace.
nav: Data and privacy
---

Your data belongs to you. See where it is stored and who can open it, and export or delete it when you need to.

## See where your data is stored {#where-your-data-lives}

Deer is hosted in Frankfurt, Germany. When you create a workspace, you see the places available for its data. To see the location for your workspace, open **Settings**, then **General**, and look for **Data storage location**.

Data storage in Saudi Arabia and the United Arab Emirates is on the [roadmap](/roadmap/) {{badge:Soon}}. Changing your display language or region settings does not move your data. Connected services may process data outside the storage region depending on which feature you use.

Each workspace's records, messages and uploaded files are stored separately from other workspaces. Every file download checks again that you are still allowed to open the file.

Some features send data to other services when you use them:

| Feature | Service | What it receives |
| --- | --- | --- |
| Calls and meetings in Deer | The call service | Call audio, video and screen sharing while a call is running. |
| Deer AI {{badge:Plus}} | The AI provider | Your request and what is needed to answer it. |
| Claude Code or Codex on your Mac | Your own Claude or ChatGPT account | Your request and what the agent reads to answer it. |
| Mail, calendars and other integrations | The provider you connect, such as Google or Microsoft | What the connected app needs to read and send for you. |
| GIF and sticker picker | The GIF service, contacted directly by your browser | Your search terms and an identifier derived from your Deer account. |
| Sign-in with Google, Apple, GitHub or Microsoft | That provider | The sign-in request. Deer receives your name, email and photo. |

The full list and the terms that apply are in the [privacy policy](https://app.deerapp.co/privacy.html).

## Know who can see your data {#who-can-see-your-data}

Workspace membership and permissions decide who can open each record. A few rules hold everywhere:

- **Private stays private.** Your private files, folders, skills and AI conversations are visible only to you, even to an owner or admin.
- **Your mailbox is yours.** Mail and calendars you connect are visible only to you, in the workspace where you connected them.
- **Teams and channels are scoped.** Team files need team membership, and a private channel's messages are visible only to its members.

Admins can see the workspace audit log, which records actions but not the content of messages or files. See [Audit log](/docs/admin/audit_log/).

## How AI uses your data {#ai-and-your-data}

When you use AI, Deer sends your request and the context it needs to the AI provider. AI works with your permissions, so it only reads what you can open. Owners and admins can pause AI for the workspace in **Settings**, then **AI control and usage**.

The privacy policy states that Deer does not sell Google user data and does not use Google sign-in data for advertising or to train AI models.

## Export workspace data {#export-workspace-data}

The owner can download an archive of the workspace.

:::steps
#### Open General
Open **Settings**, then **General**.

#### Download the archive
Under **Export data**, select **Download archive** next to **Export workspace data**. Deer prepares a ZIP file and your browser downloads it.
:::

The archive uses open formats (JSON and the original files):

| In the archive | What it holds |
| --- | --- |
| `workspace.json` | Members and their roles. |
| One JSON file per record type | Teams, tasks, channels, skills, meetings, folders, file details, employee records and leave requests the owner can open. |
| `messages/` | The full history of every channel the owner can read, one line per message. |
| `files/` | The files the owner can open, in their folders. |
| `audit.jsonl` | The workspace audit log. |

The export contains exactly what the owner is allowed to open. Other members' private conversations, private files, mail and calendars are never included. Each export is recorded in the audit log, and you can export up to five times an hour.

Members who are not the owner can download any file they can open from **Files**.

## Delete data {#delete-data}

Deer has three ways to erase data. Each one explains what it will erase and asks you to type a name or an email to confirm. None can be undone.

| Operation | Where | Who | Erases | Keeps |
| --- | --- | --- | --- | --- |
| Remove a member | **Settings**, **Members** | Owner or admin | The person's private data in this workspace | Shared team work, their account and other workspaces |
| Delete your account | **Settings**, **My account** | You | Your account and private data in every workspace | Shared work, without your name |
| Delete a workspace | **Settings**, **General** | Owner | Everything in the workspace | Members' accounts and other workspaces |

### Remove a member {#remove-a-member}

Removing a member ends their membership and erases, in this workspace only: their private files, folders and skills, their AI conversations, the mail and calendar cached for them, their personal records and preferences, the direct messages they sent, their app connections, their audit events and the invitations they sent. Tasks and comments they created stay, shown as **Former member**. For the steps, see [Members and teams](/docs/admin/members_and_teams/#remove-a-member).

### Delete your account {#delete-your-account}

:::steps
#### Open My account
Open **Settings**, then **My account**. Under **Irreversible actions**, find **Delete account** and select **Delete my account**.

#### Read the scope and continue
Read what will be erased, then select **Continue**.

#### Choose for each workspace you own
Under **Workspaces you own**, choose for each one whether it is deleted now with all its data, which also ends its subscription, or whether to **Transfer ownership** to another member, who becomes the **New owner**. A workspace where no other member can take over can only be deleted.

#### Confirm
Type your email address exactly as shown. If you sign in with a password, enter your **Current password**. If you sign in with another provider, sign in again first: Deer accepts the deletion only within five minutes of a fresh sign-in. Select **Delete permanently**.
:::

Your web and desktop sessions end at once, and your account and private data are deleted after 30 days. If you change your mind, sign in before then and choose **Keep my account**. After 30 days the account cannot be restored.

Deleting your account:

- Erases your private data in every workspace you belong to, and in workspaces you left earlier.
- Signs you out on the web and in the desktop app, and revokes your app connections. Original mail and files at the provider are not deleted.
- Keeps shared messages and files for your colleagues, with an anonymous former member as their author instead of your name.
- Removes your reactions, your invitations and your audit events.

If you have not joined or created a workspace yet, you can also delete your account from the workspace setup screen.

### Delete a workspace {#delete-a-workspace}

Only the owner can delete a workspace. Open **Settings**, then **General**. Under **Irreversible actions**, select **Delete workspace**, read the scope, select **Continue**, type the workspace name exactly and select **Delete permanently**.

Deleting a workspace erases every record in it: tasks, teams, channels, messages and reactions, uploaded files, memberships, invitations, app connections and the audit log, and ends its subscription. Deer disconnects every member from calls first. Member accounts and their other workspaces are not affected.

If the only workspace you belong to is deleted, Deer tells you when you next sign in, and lets you create a new workspace or sign out.

## What deletion does not reach {#what-deletion-does-not-reach}

- **Your accounts at other providers.** Deer revokes its connection to Gmail, Google Drive, Outlook and other apps, but it never deletes your original mail or files there.
- **Work already sent out.** An external action that was already in progress, such as an email being sent, cannot be recalled.
- **Backups.** Copies in the hosting provider's backups follow that provider's retention period.
- **A minimal deletion record.** Deer keeps a record that a deletion happened, without the deleted content.

## Ask about your data {#questions-and-requests}

To ask about your data or to request access, correction or deletion, write to team@deerapp.co.

## Common questions {#questions}

:::questions
#### Can the owner read my private messages?
No. Private messages, files, mail and AI chats are visible only to you and the people in them.

#### Can I recover a deleted workspace?
No. Export an archive first if you may need the data.

#### Can I cancel my account deletion?
Yes, for 30 days. Sign in and choose **Keep my account**.
:::

## Related guides {#related}

:::cards
- [Security](/docs/admin/security/) Protect your account.
- [Audit log](/docs/admin/audit_log/) See who did what.
- [Plans and billing](/docs/admin/billing/) What happens to data on a smaller plan.
:::
