---
title: Projects
description: Bring people, tasks, files and a chat channel together in a project, and manage who belongs to it.
nav: Projects
---

A project groups the people who work on something together with its brief, shared tasks, docs, files and a linked chat channel. Between versions 0.32 and 0.54 projects were called Teams. A person's place in the company is their department, which comes from [People](/docs/workspace/people/), not from a project.

![A project with its members, linked channel and task progress](shot:mod_teams)

## What a project holds {#what-a-project-holds}

Open **Projects** from the top of the sidebar, then select a project. A project page has five tabs:

| Tab | What it holds |
| --- | --- |
| **Summary** | The project's properties, its brief and its activity. |
| **Members** | The people in the project, with their email and department. |
| **Tasks** | The project's tasks, with the same views, filters and side panel as [Tasks](/docs/workspace/tasks/). |
| **Docs** | The project's docs. See [Docs](/docs/workspace/docs/). |
| **Files** | The project's files. See [Files](/docs/workspace/files/). |

The **Channel** button in the header opens the project's linked channel beside the page, so you can talk without leaving the project.

A project's tasks are the same records you see in Tasks. A change made in the project shows up everywhere else, and the reverse.

## Create a project {#create-a-project}

:::steps
#### Start a new project
On the Projects page, select **New project**. You can also type `/` in a chat message and choose **Create project**.

#### Name it and choose who can see it
Enter a **Project name**. Under **Sharing**, choose **Workspace** to let the whole workspace see the project, or **Project members only** to keep it to its members.

#### Set the task key
Enter a **Task key (Latin letters)**: 2 to 8 Latin letters, unique in the workspace. Every task in the project starts with this key, such as `APP-12`.

#### Finish the details
Add a **Brief**, pick an **Icon** and a **Color**, and choose a **Linked channel** if one already exists. Then create the project.
:::

You become the project's first member. To see projects that are archived, use the **Active**, **Archived** and **All** filter on the Projects page, and **Search projects…** to find one by name or key.

## Manage members {#members}

Open the **Members** tab and select **Manage project members**. Search by name or email, tick the people you want and select **Save members**. To remove one person, open the menu on their row and select **Remove from project**.

Membership decides who works in the project:

- Members of a project see every task in it, including tasks assigned to others.
- In a project limited to **Project members only**, only members, workspace owners and admins can open the project and its tasks.
- Project membership does not change anyone's workspace role or permissions. See [Roles and permissions](/docs/admin/roles_and_permissions/).

## Link a chat channel {#linked-channel}

On the **Summary** tab, the **Channel** property shows the linked channel.

- Select **Change channel** to pick an existing channel, or **No channel** to unlink it. Direct messages cannot be linked.
- Select **Create channel** to make a new channel for the project. The channel is private when the project is limited to its members, and it starts with all project members. When you later change project members, this channel's members change with them.

Linking an existing channel does not copy or move its messages. Comments on project tasks can be posted to linked channels; see [Comments and activity](/docs/workspace/tasks/#comments).

## Link tasks to a project {#link-tasks}

- Create a task from the project's **Tasks** tab, or choose the project in the **Project** field of any new task.
- To move an existing task, open it and change **Project** in its side panel. Choose **No project** to make it standalone.
- On Home, the empty **My tasks** section offers **New project** when your workspace has no projects yet.

## Link repositories {#repositories}

Open **Summary** and find **Repositories** under **Properties**. With access to Engineering and permission to edit the project, select the repositories that belong to it. Their [issues appear in the project’s task view](/docs/workspace/tasks/#repository-issues) when repository issues are enabled.

## Brief, status and activity {#summary}

The **Summary** tab shows the project's **Status**, **Project key**, member count, task progress (for example, 3/6 completed) and linked **Channel**.

- Select **Edit** beside **Brief** to write the brief, then **Save brief**.
- **Activity** lists what happened in the project: tasks created, edited, moved, assigned, commented on or deleted, subtasks completed and project changes. Changes by AI or MCP carry their mark, and a change that is paused shows **Awaiting approval**.

## Owner and member controls {#controls}

Project members and workspace owners and admins can manage a project, if their role can write Projects. Other people can view a project shared with the workspace but cannot change it.

- **Manage project** edits the name, icon, color, brief, linked channel and status.
- **Project options** → **Archive project** archives it, and **Restore project** brings it back. An archived project keeps its tasks, but it cannot take new tasks or new channels.

AI can create a project for you {{badge:Plus}}, but it waits for your approval before it changes an existing project: its details, members or status. See [Approvals](/docs/ai/approvals/).

## Project actions {#project-actions}

| Action | What it does | Risk |
| --- | --- | --- |
| `projects.create` | Creates a project with its members, tasks, files and channel. | Write |
| `projects.update` | Updates a project's details, linked channel, status and members. | Write |
| `projects.edit` | Edits a project's name, appearance, brief, channel and status. | Write |
| `chat.create_channel` | Creates a channel, optionally linked to a project. | Write |

See the [actions reference](/docs/developers/actions_reference/) for parameters.
