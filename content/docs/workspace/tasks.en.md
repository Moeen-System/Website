---
title: Tasks
description: Plan and track work with assignees, due dates, priorities and status, in a list, a board or a calendar, next to your GitHub and GitLab issues.
nav: Tasks
---

Plan what needs doing, who does it and when. A task can belong to a [team](/docs/workspace/teams/) or stand on its own. Change it once and it changes everywhere it appears: on Home, in its team and in chat.

![One task with its parts named: status, name, priority, team, due date and assignee](view:tasks "What every task tells you at a glance")

## Open Tasks {#open-tasks}

Select **Tasks** in the sidebar. From the toolbar you can:

- Switch between **All**, **Mine** and **Created by AI**.
- Find a task by its title or key with **Search…**.
- Narrow the list with **Filter**, or open one of your **Saved views**.
- Change the layout from **Display**.
- Ask AI to look over what you see with **Review this view with AI**.

## Choose a view {#views}

Open **Display** and choose how to see the same tasks:

| View | What it shows |
| --- | --- |
| **List** | Tasks grouped by status. Each row shows the title, priority, key, labels, team, due date and the first assignee. |
| **Board** | One column per status. Drag a card to another column to change its status. |
| **Calendar** | A month grid of tasks by due date. Overdue tasks are marked **Overdue**, and a counter shows how many tasks have no due date. Select a day number to create a task due that day. |
| **Trash** | Deleted tasks, which you can restore or delete forever. |
| **Time** | The time logged on tasks this week. Shown while time tracking is on. See [Track time](#track-time). |

Tasks move through five statuses in this order: **Backlog**, **To do**, **In progress**, **In review** and **Done**.

## Create a task {#create-a-task}

:::steps
#### Start a new task
Select **New task**, or press <kbd>N</kbd> then <kbd>T</kbd> anywhere in Deer. The plus button beside a status adds the task with that status.

#### Fill in the form
Only **Title** is required. Leave **Team** empty to create a standalone task.

#### Create it
Deer gives the task its key. A new task starts in **To do** with **Medium** priority unless you choose otherwise.
:::

To start from a saved template instead, open the menu beside **New task** and choose **New task from template**. See [Task templates](#templates).

You can also turn a message into a task: choose **Turn into task** in chat or **To task** in Mail. The task and the message then link to each other.

### Task fields {#task-fields}

| Field | Details |
| --- | --- |
| **Title** | Required. |
| **Description** | Free text. |
| **Team** | Optional. Archived teams cannot take new tasks. |
| **Assignees** | One person, several people or nobody. A task with nobody shows **Unassigned**. |
| **Priority** | **Urgent**, **High**, **Medium** or **Low**. |
| **Status** | One of the five statuses. |
| **Due date** | A calendar day. Past due dates on open tasks appear in red. |
| **Repeat** | **Does not repeat**, **Daily**, **Workdays**, **Weekly** or **Monthly**. |
| **Blocked by** | Other tasks this one waits for. |
| **Labels** | Added from the side panel, up to 25 per task, each up to 60 characters. |

### Task keys {#task-keys}

Every task has a key. A team task uses the team's key and the next number, such as `APP-148`. A standalone task uses `TASK` and a workspace-wide number, such as `TASK-12`. Use the key to search, to mention a task in chat or to refer to it when you ask AI.

## Work in the side panel {#side-panel}

Select a task to open it beside the list, so you never lose your place.

Change any property directly in the panel. Each change is saved at once:

- **Status**, **Assignees**, **Priority**, **Team** and **Due** (with **Clear date** to remove it).
- **Repeat**. When you complete a repeating task, Deer creates its next occurrence once, due on the next date in the pattern, with its subtasks reset.
- **Blocked by**. Choose up to 20 tasks this task waits for. A task cannot wait on itself, directly or through a chain. In the list, a lock marks a task that is **Waiting on other tasks**.
- **Labels**. Type a label in **New label** and select **Add**.

The panel shows **Subtasks** with a progress bar. Tick a subtask to complete it, type in **Add a subtask** to add one, or remove one you no longer need.

A task made from a chat message or an email shows it under **Source**. Select it to open the original message.

### Hand a task to AI {#hand-to-ai}

Open **More** in the task panel:

- **Ask AI to work on it** {{badge:Plus}} opens an AI chat that starts from this task.
- **Copy for your coding agent** copies the task with instructions. Paste it into Claude Code or Codex. See [Connect MCP](/docs/connect/mcp/).

## See GitHub and GitLab issues {#issues}

If your workspace connects [Engineering](/docs/workspace/engineering/), its issues appear in Tasks beside your own tasks. Use **Source** in the filter to show **Deer tasks only** or **Repository issues only**.

- Select an issue to change its status or assignees. The change reaches GitHub or GitLab.
- Choose **Plan as a task** to follow the issue as a Deer task.
- Finishing a linked task closes its issue, and closing the issue finishes the task.

Name a task key such as `PAY-12` in a pull request and Deer links the two. When the pull request merges, the task moves to **Done** and the team's channel gets a note.

An owner can turn the issues or this syncing off in [Roles and permissions](/docs/admin/roles_and_permissions/).

## Track time {#track-time}

When time tracking is on, the task panel has a **Time** section.

- **Log** time you already spent. Enter a **Duration** between 1 minute and 24 hours, such as `45m`, `1:30` or `1h 30m`, and an optional **Note**. Arabic units and digits work too.
- **Start timer** while you work, then **Stop and log** when you finish, or **Discard** the timer. You can run one timer at a time. To start another, stop the one running on the other task first.
- Mark an entry **Billable** or **Non-billable**, and delete an entry you logged by mistake with **Delete entry**.

The **Time** view in the view switcher shows a week of logged time. Move between weeks with **Previous week**, **This week** and **Next week**, switch between **My time** and **Everyone**, and group the week **By day** or **By team**. **Export CSV** downloads the entries.

Owners decide how this works in [Roles and permissions](/docs/admin/roles_and_permissions/):

| Rule | Default | What it decides |
| --- | --- | --- |
| **Time tracking** | On | Whether members can log time and run timers. When it is off, the panel shows **Time tracking is off**. |
| **Edit other people's time** | Admins | Who can edit or delete time that someone else logged. Everyone can edit their own. |
| **Export time** | Members | Who can download logged time as a CSV file for invoicing. |

You see time logged on tasks you can open. Team totals follow the task's current team.

## Task templates {#templates}

A template keeps a task's title, description, priority, labels, assignees, team, repeat and subtasks, so you can start the same kind of task again in one click.

:::steps
#### Save a task as a template
Open the task, open **More** and choose **Save as template**.

#### Start a task from it
Open the menu beside **New task** and choose **New task from template**, then pick the template. The new task gets the template's subtasks and labels, and a due date if the template sets one.
:::

The **Task templates** rule decides who can save templates for the workspace. Members can by default. The person who saved a template, and owners and admins, can delete it. A template saved with a team is visible only to people who can open that team.

## Comments and activity {#comments}

Under **Comments**, write in **Write a comment…** and select **Send**. A comment can also carry up to five images (PNG, JPEG, WebP or GIF) and one voice recording, up to 10 MB in total. Use **Attach image** or **Record a voice message**.

For a task in a team, comments can also be posted to the team's linked channels. Use the **Comment sharing channels** button above the comments:

| Option | Where comments go |
| --- | --- |
| **All linked channels** | The task and every active channel linked to the team that you can post in. |
| **Task only** | The task only. |
| **Selected channels** | The task and the channels you tick. |

A shared comment appears in the channel with the task key and title, and the comment in the task links to that message.

## Search, filter and save views {#filter-and-save}

Select **Filter** to show the filter panel. You can filter by **Team**, **Assignee** (including **Me** and **Unassigned**), **Priority**, **Status**, **Source** and **Repository**. Active filters are listed under the toolbar. Select **Clear filters** to reset them.

To keep a setup, open **Saved views** and select **Save current view**. A saved view remembers the scope, the list or board layout, the search text and the filters. Saved views are private to you in this workspace, up to 20 views.

## Delete and restore {#delete-and-restore}

**Delete task** moves the task to **Trash** with its comments. It stays there for 30 days, then it is deleted for good. In **Trash**, you can restore a task or delete it forever. Deleting forever cannot be undone.

## Who can see a task {#visibility}

A standalone task, and a task in a team shared with the workspace, is visible to everyone whose role can read Tasks. A task in a team limited to **Team members only** is visible to that team's members and to workspace owners and admins. Members of a team see every task in it, including tasks assigned to others.

## Use AI with your tasks {#ai-and-mcp}

{{badge:Plus}} Ask in plain words, such as “create a task to review the launch plan tomorrow”. You can also select **Review task with AI** in a task.

Whatever AI adds or changes carries its mark. AI waits for your approval before it deletes a task. An owner or admin can also require approval before it creates or edits one. See [Approvals](/docs/ai/approvals/).

Other AI apps can work with your tasks through [MCP](/docs/connect/mcp/).

## Common questions {#questions}

:::questions
#### What is the difference between a team task and a standalone task?
A team task uses the team's key and appears in the team. A standalone task uses `TASK` and appears only in Tasks and wherever it is mentioned.

#### Can I get a deleted task back?
Yes, for 30 days. Open **Trash** from **Display** and restore it.

#### Why can't I find a task a colleague sent me?
It may belong to a team limited to its members. Ask to be added to the team.
:::

## Related guides {#related}

:::cards
- [Teams](/docs/workspace/teams/) Group the work and the people who do it.
- [Reminders](/docs/workspace/reminders/) Remember something without creating a task.
- [Engineering](/docs/workspace/engineering/) Link tasks to pull requests and issues.
:::
