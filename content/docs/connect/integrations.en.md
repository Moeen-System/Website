---
title: Integrations
description: Browse the app directory, connect your own app accounts to Deer and understand what Deer reads and writes through each connection.
nav: Integrations
---

## What integrations do {#what-integrations-do}

Integrations connect an app account you already use, such as Gmail or Google Calendar, to your account in a Deer workspace. Some apps power Deer features directly: Mail reads and sends through Gmail or Outlook, and Meetings syncs and schedules through your calendars. Other apps can be connected and used through their app tools.

A connection is personal. It belongs to you, in the workspace where you made it. Other members, including owners and admins, cannot use your connection or see what it reads.

![The Integrations page with the app directory](shot:integrations)

## The app directory {#app-directory}

Open **Integrations** to see the **App directory**. Search by app or category, filter with **App category**, or select **Connected accounts** to show only the apps you have connected.

| App | Category | What Deer does with it today |
| --- | --- | --- |
| Gmail | Communication | Powers [Mail](/docs/workspace/mail/): read, organise, reply and send. |
| Outlook | Communication | Powers [Mail](/docs/workspace/mail/): read, organise, reply and send. |
| Google Calendar | Calendars & meetings | Powers [Meetings](/docs/workspace/meetings/): calendar sync, scheduling and Google Meet links. |
| Outlook Calendar | Calendars & meetings | Powers [Meetings](/docs/workspace/meetings/): calendar sync, scheduling and Microsoft Teams links. |
| Zoom | Calendars & meetings | Creates Zoom links when you schedule a meeting in Meetings. |
| GitHub, GitLab | Development | Powers [Engineering](/docs/workspace/engineering/): repositories, pull requests and pipelines. |
| Google Drive, Google Sheets, Google Docs, OneDrive, Calendly, Cal.com, Google Meet, Apple Calendar, Yahoo Calendar | Files and calendars | Account connection and app tools only. No dedicated Deer screen uses these connections yet. |

> [!NOTE]
> An app being listed does not mean it can be connected in your workspace today. Each app panel checks availability first. If it shows **Account connections are currently unavailable for this app.**, that app cannot be connected yet.

Can't find the app you use, or have your own system? Select **Request an integration**, choose the **Request type** and describe what Deer should do with it, then **Send request**. Your requests and their status appear under **Integration requests** on the same page, and you can **Withdraw request** while it is new. Owners and admins see every request in the workspace.

Calendar files are a separate path. You can import an iCalendar (ICS) file exported from Apple Calendar, Yahoo Calendar, Cal.com or any other calendar in Meetings, without connecting an account.

## Who can connect apps {#who-can-connect}

| Role | View the directory | Connect your own accounts |
| --- | --- | --- |
| Owner | Yes | Yes |
| Admin | Yes | Yes |
| Member | Yes | Yes |
| Guest | No | No |

Viewing needs the `integrations:read` permission and connecting needs `integrations:write`. An owner or admin can change these for a role or a person in the workspace permissions. See [Roles and permissions](/docs/admin/roles_and_permissions/).

## Connect an app {#connect-an-app}

:::steps
#### Open the app
Open **Integrations** and select the app in the **App directory**. Its panel opens beside the list. From Mail you can also select **Manage accounts**, and from Meetings, **Connect apps and calendars**.

#### Check availability
The panel checks whether the app can be connected and, when it can, shows the number of **Available tools**.

#### Connect the account
Select **Connect account**. The app's own authorization window opens. Review the permissions it asks for and approve them.

#### Return to Deer
Finish in the window, then come back to Deer. Deer verifies that the new connection belongs to you and this workspace before it marks the app **Connected**. In the desktop app, the authorization opens in your browser and Deer checks for completion on its own.
:::

To link a second account of the same app, for example a second mailbox, select **Connect another account**.

> [!TIP]
> If the window closes before you finish, or Deer shows **Connection timed out. Try again.**, start again from **Connect account**. An unfinished attempt is never treated as connected.

## Run an app tool {#app-tools}

Each connected app offers a list of tools from its provider, for example reading a file or creating an issue. Tools run with your connected account and only within the permissions you approved.

:::steps
#### Show the tools
In the app panel, select **Show tools** to load the full list for that app.

#### Choose a tool and its input
Select a tool, or type its name in **Tool name**. Enter its input as a JSON object in **Tool input as JSON**.

#### Confirm
Select **Confirm tool execution**. Deer queues the request and shows its status.
:::

| Status | Meaning |
| --- | --- |
| **The request is being processed.** | The tool is queued or running. |
| **Tool execution completed.** | The app accepted the request. |
| **The result is uncertain. Check the app account before retrying.** | Deer could not confirm the outcome. Check the app before you run the tool again. |
| **Execution stopped because account or connection access is no longer available.** | Your permission or the connection changed before the tool ran. |

Deer never retries a tool automatically after an uncertain result. This prevents a second email, a second deletion or any other duplicate change in the app.

## What Deer reads and writes {#what-deer-reads-and-writes}

- **Reads.** Deer reads from an app only for a feature you use: Mail syncs your recent messages and contacts, and Meetings syncs your calendars. Synced mail stays private to you, and synced calendar events are private unless you share them.
- **Writes.** Deer changes something in an app only when you ask: sending or organising mail, scheduling, editing or cancelling a meeting, or running an app tool. These are **External** actions.
- **Credentials.** Deer does not show or store your app password in the interface. The authorization is held on the server side, and only the permissions you approved apply.
- **Updates from apps.** Deer fetches changes when a feature syncs. Apps do not push changes to Deer yet {{badge:Soon}}. See the [roadmap](/roadmap/).

## Disconnect an app {#disconnect}

Open the app's panel in Integrations. It lists your connected accounts, each with **Disconnect**. Deer stops accessing the account and removes the mail and calendar copies it saved from it. Your mail and calendar at the provider are not touched.

Your connections are also removed when you leave or are removed from the workspace, when you delete your account, or when the workspace is deleted. You can also withdraw Deer's access from the security or connected apps settings of your account at the app's provider.

## AI, MCP and integrations {#ai-and-mcp}

In your private AI chat, you can ask Deer AI to use supported tools from connected apps, search your mail or sync your calendar. These actions are unavailable in shared channels. An MCP connection limited to tasks and docs cannot use integrations. See [MCP access](/docs/connect/mcp/#what-it-can-do).

The approval rule is already part of every integration action. `integrations.connect` and `integrations.run_tool` are **External**. When an AI agent, an MCP client or an automation asks to run an External action, it stops for a person's approval. See [Approvals](/docs/ai/approvals/).

## Move channels from Pumble {#move-from-pumble}

    To bring over public channel history, messages and files, use **Move from another app** in workspace settings. See [Move channels from Pumble](/docs/admin/move_from_pumble/).

## Integration actions {#integration-actions}

Everything on this page runs through these actions, with the same permission check and audit record.

| Action | What it does | Risk | Permission |
| --- | --- | --- | --- |
| `integrations.connect` | Opens app authorization for your account in this workspace. | External | `integrations:write` |
| `integrations.confirm_connection` | Verifies that the new app connection belongs to you. | Write | `integrations:write` |
| `integrations.tools` | Lists the tools of a connected app. | Read | `integrations:read` |
| `integrations.run_tool` | Queues one app tool run with your connected account. | External | `integrations:write` |
| `integrations.disconnect` | Disconnects one of your connected accounts and removes what Deer saved from it. | Destructive | `integrations:write` |
| `integrations.request` | Asks the Deer team to add an app or system. | Write | `integrations:read` |
| `integrations.withdraw_request` | Withdraws your request while it is new. | Write | `integrations:read` |
| `integrations.list_requests` | Lists integration requests: all of them for owners and admins, your own for others. | Read | `integrations:read` |

:::cards
- [Mail](/docs/workspace/mail/) Read and send mail from a connected Gmail or Outlook account.
- [Meetings](/docs/workspace/meetings/) Sync calendars and schedule meetings.
- [MCP](/docs/connect/mcp/) Let an external AI client work with your tasks.
- [Actions reference](/docs/developers/actions_reference/) Every action, its risk and who may run it.
:::
