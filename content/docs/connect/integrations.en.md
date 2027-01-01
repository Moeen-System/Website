---
title: Integrations
description: Connect Gmail, Google Calendar, GitHub, Slack, Notion and other apps to Deer, and control what Deer can do with them.
nav: Integrations
---

Connect the apps you already use and work with them from Deer. Your connection is yours alone: nobody else in the workspace, including admins, can use it or see what it reads.

![Apps such as Gmail, Slack and GitHub connected to Deer](view:integrations "The apps you already use, connected to Deer")

## Connect an app {#connect-an-app}

:::steps
#### Choose the app
Open **Integrations** and select the app in the **App directory**. You can search, or filter with **App category**.

#### Start the connection
Select **Connect account**, then **Open browser**. To use another browser, select **Copy link** and open it there.

#### Approve the permissions
Sign in to the app, review what it asks for and approve. Then return to Deer. The app shows **Connected**.
:::

To add a second account, such as another mailbox, select **Connect another account**.

> [!NOTE]
> If the panel shows **Account connections are currently unavailable for this app.**, the app cannot be connected in your workspace yet.

## See what each app does {#app-directory}

| App | What you can do in Deer |
| --- | --- |
| Gmail, Outlook | Read, organise and send mail in [Mail](/docs/workspace/mail/). |
| Google Calendar, Outlook Calendar | Sync events and schedule meetings with Google Meet or Teams links in [Calendar](/docs/workspace/calendar/). |
| Zoom | Add a Zoom link when you schedule a meeting. |
| GitHub, GitLab | Follow repositories, pull requests and pipelines in [Engineering](/docs/workspace/engineering/). |
| Apollo | [Find leads](/docs/workspace/find_leads/) and add them to your CRM. |
| HubSpot | Browse your records from [CRM](/docs/workspace/crm/). |
| Linear | Browse your issues from Tasks and Engineering. |
| Notion | Browse your pages from [Docs](/docs/workspace/docs/). |
| Google Drive, OneDrive | Browse your files from [Files](/docs/workspace/files/). |
| Slack | Browse your channel list from Chat. |
| Calendly, Cal.com | Browse your appointments from Calendar. |
| Google Docs, Google Sheets | Ask AI to read or update them. |

## Browse an app's content in Deer {#browse}

After you connect an app, its logo appears in the header of the page it belongs to. Only you see it. Select it to browse your files, pages, issues or records.

Deer shows this content live and does not save a copy. Each item opens in its own app.

## Ask AI to use your apps {#ai-and-mcp}

In your private AI chats, ask for what you need: “Find the contract in Google Drive”, “Update this issue in Linear”, or “Add a row to the sales sheet”. AI reads without asking, and waits for your [approval](/docs/ai/approvals/) before it creates, sends, changes or deletes anything.

This does not work in shared conversations, because results come from your personal account. An owner controls it with **Full AI access to connected apps** in [Roles and permissions](/docs/admin/roles_and_permissions/).

## Reconnect an account {#reconnect}

If Deer can no longer open an account, for example after you changed its password, the app shows **Reconnect**. Select it and sign in again.

## Disconnect an app {#disconnect}

Open the app in Integrations and select **Disconnect** beside the account. Deer stops reaching it and deletes the mail and calendar copies it saved. Nothing changes in the app itself.

Your connections are also removed when you leave the workspace or delete your account.

## Import a calendar file {#import-calendar}

To bring in events from any other calendar, export an ICS file from it, then select **Import a calendar file** in Integrations. The file can be up to 5 MB.

## Request an app {#request}

Select **Request an integration**, choose **An existing app** or **Our own system** and describe what you need. Follow its status under **Integration requests**. You can select **Withdraw request** while it is new.

To bring your message history from Pumble, see [Move channels from Pumble](/docs/admin/move_from_pumble/).

## Run an app tool yourself {#app-tools}

This option is for advanced users. In the app's panel, select **Show tools**, choose a tool, enter its input as JSON, then select **Confirm tool execution**.

If you see **The result is uncertain. Check the app account before retrying.**, check the app first. Deer does not repeat the request, so nothing is sent or deleted twice.

## What Deer reads and changes {#what-deer-reads-and-writes}

- Deer reads from an app only for a feature you use, and never changes anything there unless you ask.
- Synced mail stays private to you. Synced events are private unless you share them.
- Deer never sees your password for the app. Only the permissions you approved apply.
- Changes in an app appear in Deer at the next sync, not instantly.

## Common questions {#questions}

:::questions
#### Who can connect apps?
Owners, admins and members can. Guests cannot. An admin can change this for a role or a person.

#### Can an admin see my connected mailbox?
No. Every connection belongs to the person who made it.

#### The connection timed out. What should I do?
Start again from **Connect account**. An unfinished attempt is never saved as connected.
:::

## Related guides {#related}

:::cards
- [Mail](/docs/workspace/mail/) Read and send mail from Gmail or Outlook.
- [Calendar](/docs/workspace/calendar/) Sync calendars and schedule meetings.
- [MCP](/docs/connect/mcp/) Let an external AI client work in Deer.
- [Approvals](/docs/ai/approvals/) See what waits for your decision.
:::
