---
title: AI agents
description: Set up AI agents with their own name, colour, instructions and skills, and keep each one to yourself or share it with your workspace.
nav: AI agents
---

An AI agent is AI with a role you define: a name, a colour, standing instructions and the skills it should bring. Every workspace starts with the built-in agent, **AI**. You can add agents for work you repeat, such as writing minutes or planning tasks. AI agents are part of the {{badge:Pro}} plan, like AI itself.

## How agents work {#how-agents-work}

Every agent uses the same AI, the same actions and the same safety rules. What changes is how it works for you:

- **The built-in AI** exists in every workspace. It is called with `@AI` and cannot be edited or deleted.
- **Your agents** follow the instructions and skills you give them. They introduce themselves by their name.

Instructions shape tone, focus and method. They never give an agent more access than the person using it, and they never skip an approval.

Owners, admins and members can create agents. Guests cannot.

## Create an agent {#create-an-agent}

:::steps
#### Open AI agents
Under **Chats** in the sidebar, right-click any agent and choose **Manage agents**. Then select **New agent**.

#### Start from a template, or from scratch
**Start from a template** offers **Minutes Writer**, **Task Planner**, **Release Writer** and **Sales Assistant**. A template fills in the name, colour and instructions, and you can change all of them.

#### Name it
Enter a **Name** of up to 60 characters. Deer turns it into a handle, such as `@task-planner`, shown under the preview. If the handle is taken, Deer adds a number.

#### Choose a colour
Pick one of 17 colours under **Colour**. Every agent appears as the square bot in its colour, so people can tell agents apart at a glance.

#### Write instructions
Describe in **Instructions** what the agent does, who it writes for and in what format. You have up to 8,000 characters, and a counter shows how many you have used.

#### Add skills
Tick up to 10 skills under **Skills**. The agent applies them when they are relevant to a request. See [Skills](/docs/ai/skills/).

#### Choose who can use it
Under **Sharing**, choose **Only you** or **Workspace**.

#### Create it
Select **Create agent**. Deer opens a conversation with your new agent.
:::

## Private and shared agents {#private-and-shared}

| | **Only you** | **Workspace** |
| --- | --- | --- |
| Who sees it | Only you. | Everyone in the workspace, under **Chats**. |
| Who can talk to it | Only you. | Everyone, each in their own private conversation. |
| Where it answers | Only in its own conversation with you. | In its conversations, and in any channel or direct message where someone mentions its handle. |
| Which skills it can carry | Your private skills and shared skills. | Shared skills only. |

A shared agent can only carry shared skills, so your private instructions never reach other people.

If you change a shared agent back to **Only you**, other people's conversations with it are archived.

## Talk to an agent {#talk-to-an-agent}

- **From the sidebar**: select the agent under **Chats** to open your latest conversation with it. Right-click it and choose **New chat** to start another. When you have more than one conversation, the arrow beside the agent lists them.
- **From AI agents**: select **Chat** on the agent's card.
- **In a channel or direct message**: mention a shared agent by its handle, such as `@task-planner`. To continue, choose **Reply to message** in its message menu, or mention it again.

Your conversations with an agent are private to you, even when the agent is shared.

## Permissions and approvals {#permissions-and-approvals}

Agents have no permission settings of their own. Each request runs with the permissions of the person who asked, and the agent can reach only the parts of Deer that AI can use: tasks, projects, chat, reminders, meetings, files, skills, profiles and, for admins, workspace settings. See [What AI can do](/docs/ai/overview/#what-ai-can-do).

There is no approval setting for each agent. Every agent follows the workspace's approval rules:

- Deletions, external actions, sharing and access changes, and administrative actions always stop for approval.
- A workspace owner or admin can also turn on **Require approval for AI write actions**, which then applies to every agent.

In a channel, an agent can only use what everyone in that channel can read. Only the person who made the request can approve its actions. See [Approvals and trust](/docs/ai/approvals/).

## Edit or delete an agent {#edit-or-delete}

The person who created an agent can edit it. Workspace owners and admins can also edit shared agents. Only people manage agents: AI and MCP clients cannot create, edit or delete them.

- **Edit**: select **Edit** on the agent's card, or right-click it under **Chats** and choose **Edit agent**. Changing the name changes the handle.
- **Delete**: open **Edit**, select **Delete agent** and confirm.

Deleting an agent stops it and archives its conversations for everyone who used it. Requests still in progress are cancelled. Its earlier replies keep its name.

## Write good instructions {#write-good-instructions}

Good instructions read like a short brief to a new colleague.

- **Lead with the job.** One sentence on what the agent is for.
- **Say who it writes for.** Your team, a customer, leadership.
- **Describe the format.** Headings, order of sections, length, language.
- **Name the limits.** What it should ask you before doing, and what it should never do.
- **Keep facts elsewhere.** Put company facts in the [knowledge base](/docs/ai/knowledge_base/) and repeatable procedures in [skills](/docs/ai/skills/).

For example:

```md title="Minutes Writer"
Write meeting minutes for the team.
Start with decisions, then action items.
Give every action item an owner and a due date.
Keep each line short. Write in the language of the meeting.
Turn action items into tasks only when I ask, and ask me before assigning anyone.
```
