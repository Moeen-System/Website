---
title: Frequently asked questions
description: Short, honest answers to the questions people ask most about Deer, with links to the full details.
nav: FAQ
---

## General {#general}

### Does Deer work in Arabic? {#arabic-support}

Yes. Deer is written in Arabic first, with a full right-to-left layout, and every screen is also available in English. Switch the language from your menu at the bottom of the sidebar, from the command palette or in **Settings**, under **Appearance & language**. The interface and its direction change immediately. See [Navigation](/docs/get_started/navigation/#language-and-theme).

### What does "hybrid" mean in Deer? {#what-is-hybrid}

People, AI and MCP clients use the same permissions and audit log for supported actions. For example, you can create a task yourself or ask AI to do it. Mail actions are available in your private AI chat and sending requires your approval. See [Core concepts](/docs/get_started/core_concepts/) and [Mail](/docs/workspace/mail/#ai-and-approvals).

### Is Deer finished? {#is-it-finished}

No. Deer is in a cloud beta. Your work is saved and shared with your workspace, and some areas are still on the way, such as automations, spreadsheets and finance. See [Releases](/docs/resources/releases/) and the [roadmap](/roadmap/).

## AI and approvals {#ai-and-approvals}

### Which plan includes AI? {#which-plan-ai}

Plus and Pro include AI and AI agents. Plus includes 50 AI credits per seat each month. Pro includes 200 and adds the company knowledge base. Everyone in the workspace shares the credits. See [Pricing](/pricing/) and [AI usage](/docs/ai/usage/).

### Can AI change things without asking me? {#ai-without-asking}

AI can read and make ordinary changes inside the workspace, such as creating a task, within your permissions. It stops and asks for your approval before anything that deletes data, cannot be undone or leaves the workspace, such as sending an email. It also asks before administrative steps and access changes like sharing a file. Admins can require approval for every AI change. See [Approvals](/docs/ai/approvals/).

### Who approves an AI request? {#who-approves}

The person who asked AI. The approval card shows the exact action and its details, and you choose **Approve** or **Reject**. If the details are out of date, reject the request and ask again. See [Approvals](/docs/ai/approvals/).

### How can I tell what AI or an MCP client changed? {#see-what-changed}

Anything created or changed by AI, an AI agent or an MCP client carries its mark. Owners and admins can also open **Settings**, then **Audit log**, to see every action with its actor and result. See [Audit log](/docs/admin/audit_log/).

### Is my workspace data used to train AI models? {#data-training}

AI is optional. When you use it, your request and the context it needs are sent to the AI provider Deer has configured, which processes them under its own terms. Deer does not yet show a training guarantee inside the product. Deer's [privacy policy](https://app.deerapp.co/privacy.html) states that sign-in data from Google is not used for advertising or to train AI models. See [Data and privacy](/docs/admin/data_and_privacy/).

## Plans and billing {#plans-and-billing}

### How many people can use the Free plan? {#free-seats}

Up to three seats per workspace. The owner, every other member and every pending invitation each take a seat. For more people, a workspace needs Plus or Pro. See [Billing](/docs/admin/billing/).

### Can I pay online? {#pay-online}

Not yet. Online payment is not available in the beta {{badge:Soon}}, and no card is charged. Prices are on the [pricing page](/pricing/). To ask about a paid plan, write to [team@deerapp.co](mailto:team@deerapp.co).

## Apps and devices {#apps-and-devices}

### Is there a desktop app? {#desktop-app}

Yes, for macOS on Apple silicon and for 64-bit Windows. It adds system notifications and keeps you signed in. See [Desktop app](/docs/get_started/desktop_app/).

### Is there a mobile app? {#mobile-app}

Not as a store app yet. Native apps for iOS and Android are on the [roadmap](/roadmap/) {{badge:Soon}}. Today, open [app.deerapp.co](https://app.deerapp.co) in your phone's browser. Deer fits the phone screen, with a tab bar for Home, Actions, Chat and Tasks, and tables shown as cards.

To keep Deer on your phone, add it to your Home Screen. On iPhone and iPad, open the Share menu in Safari and choose **Add to Home Screen**. On Android, choose **Install app** or **Add to Home screen** from the browser menu. Then turn on [alerts on this device](/docs/workspace/reminders/#device-alerts) to hear about mentions, direct messages and approvals while Deer is closed.

### Can I connect Claude, Cursor or another AI client? {#mcp}

Yes, through MCP. A workspace owner or admin creates a connection in **Settings**, under **MCP**, and chooses what it can access. The client then works with Deer's actions under that access, and deletions still wait for approval in Deer. See [MCP](/docs/connect/mcp/).

## Your data {#your-data}

### Can I export my workspace data? {#export}

Yes. The workspace owner can open **Settings**, then **General**, and under **Export data** select **Download archive**. The archive includes everything the owner can open in the workspace, and the export is recorded in the audit log. See [Data and privacy](/docs/admin/data_and_privacy/).

### Where is my data stored? {#data-location}

In Deer's cloud service in Frankfurt, Germany. To check your workspace's region, open **Settings**, then **General**, under **Data storage location**. Saudi Arabia and UAE data storage are on the [roadmap](/roadmap/) {{badge:Soon}}. See [Data and privacy](/docs/admin/data_and_privacy/#where-your-data-lives) for how connected services process data.

## Account {#account}

### How do I delete my account? {#delete-account}

Go to **Settings**, then **My account**, and select **Delete account** under **Irreversible actions**. This deletes your account and private data across all workspaces and signs you out on the web and desktop. Shared work stays, without your name. Delete or transfer the workspaces you own first. See [Data and privacy](/docs/admin/data_and_privacy/).

### How do I delete a workspace? {#delete-workspace}

Only the owner can. Go to **Settings**, then **General**, and select **Delete workspace** under **Irreversible actions**. This deletes the workspace's files, projects, tasks, messages and member data for everyone. Member accounts and their other workspaces remain. Export your data first if you need it.

### My invitation has expired. What now? {#invitation-expired}

Invitations expire after five days. Ask the workspace owner or an admin to send a new one, then accept it with the same email address. See [Quickstart](/docs/get_started/quickstart/#join-a-workspace).

### I forgot my password. {#forgot-password}

On the sign-in page, select **Forgot your password?** and enter your email. If the address has an account, you receive a link to set a new one. After you change it, you sign in again on your devices.

Still stuck? See [Support](/docs/resources/support/).
