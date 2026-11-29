---
title: Teams
description: Bring people, tasks, files and a chat channel together in a team, and manage who belongs to it.
nav: Teams
---

A team groups the people who work together with their shared tasks, files and a linked chat channel. Teams were called Projects in earlier versions of Deer. The page still opens at `app.deerapp.co/projects`, and the actions keep their `projects.` ids.

![A team with its members, linked channel and task progress](shot:mod_teams)

## What a team holds {#what-a-team-holds}

Open **Teams** from the top of the sidebar, then select a team. A team page has four tabs:

| Tab | What it holds |
| --- | --- |
| **Summary** | The team's properties, its brief and its activity. |
| **Members** | The people in the team, with their email and department. |
| **Tasks** | The team's tasks, with the same views, filters and side panel as [Tasks](/docs/workspace/tasks/). |
| **Files** | The team's files. See [Files](/docs/workspace/files/). |

The **Channel** button in the header opens the team's linked channel beside the page, so you can talk without leaving the team.

A team's tasks are the same records you see in Tasks. A change made in the team shows up everywhere else, and the reverse.

## Create a team {#create-a-team}

:::steps
#### Start a new team
On the Teams page, select **New team**. You can also type `/` in a chat message and choose **Create team**.

#### Name it and choose who can see it
Enter a **Team name**. Under **Sharing**, choose **Workspace** to let the whole workspace see the team, or **Team members only** to keep it to its members.

#### Set the task key
Enter a **Task key (Latin letters)**: 2 to 8 Latin letters, unique in the workspace. Every task in the team starts with this key, such as `APP-12`.

#### Finish the details
Add a **Brief**, pick an **Icon** and a **Color**, and choose a **Linked channel** if one already exists. Then create the team.
:::

You become the team's first member. To see teams that are archived, use the **Active**, **Archived** and **All** filter on the Teams page, and **Search teams…** to find one by name or key.

## Manage members {#members}

Open the **Members** tab and select **Manage team members**. Search by name or email, tick the people you want and select **Save members**. To remove one person, open the menu on their row and select **Remove from team**.

Membership decides who works in the team:

- Members of a team see every task in it, including tasks assigned to others.
- In a team limited to **Team members only**, only members, workspace owners and admins can open the team and its tasks.
- Team membership does not change anyone's workspace role or permissions. See [Roles and permissions](/docs/admin/roles_and_permissions/).

## Link a chat channel {#linked-channel}

On the **Summary** tab, the **Channel** property shows the linked channel.

- Select **Change channel** to pick an existing channel, or **No channel** to unlink it. Direct messages cannot be linked.
- Select **Create channel** to make a new channel for the team. The channel is private when the team is limited to its members, and it starts with all team members. When you later change team members, this channel's members change with them.

Linking an existing channel does not copy or move its messages. Comments on team tasks can be posted to linked channels; see [Comments and activity](/docs/workspace/tasks/#comments).

## Link tasks to a team {#link-tasks}

- Create a task from the team's **Tasks** tab, or choose the team in the **Team** field of any new task.
- To move an existing task, open it and change **Team** in its side panel. Choose **No team** to make it standalone.
- On Home, the empty **My tasks** section offers **New team** when your workspace has no teams yet.

## Brief, status and activity {#summary}

The **Summary** tab shows the team's **Status**, **Team key**, member count, task progress (for example, 3/6 completed) and linked **Channel**.

- Select **Edit** beside **Brief** to write the brief, then **Save brief**.
- **Activity** lists what happened in the team: tasks created, edited, moved, assigned, commented on or deleted, subtasks completed and team changes. Changes by AI or MCP carry their mark, and a change that is paused shows **Awaiting approval**.

## Owner and member controls {#controls}

Team members and workspace owners and admins can manage a team, if their role can write Teams. Other people can view a team shared with the workspace but cannot change it.

- **Manage team** edits the name, icon, color, brief, linked channel and status.
- **Team options** → **Archive team** archives it, and **Restore team** brings it back. An archived team keeps its tasks, but it cannot take new tasks or new channels.

AI can create a team for you {{badge:Pro}}, but it waits for your approval before it changes an existing team: its details, members or status. See [Approvals](/docs/ai/approvals/).

## Team actions {#team-actions}

| Action | What it does | Risk |
| --- | --- | --- |
| `projects.create` | Creates a team with its members, tasks, files and channel. | Write |
| `projects.update` | Updates a team's details, linked channel, status and members. | Write |
| `projects.edit` | Edits a team's name, appearance, brief, channel and status. | Write |
| `chat.create_channel` | Creates a channel, optionally linked to a team. | Write |

See the [actions reference](/docs/developers/actions_reference/) for parameters.
