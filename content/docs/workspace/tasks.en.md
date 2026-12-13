---
title: Tasks
description: Plan and track work with assignees, due dates, priorities and status, in a list, a board or a calendar, and let AI and MCP clients help with the same actions.
nav: Tasks
---

Tasks holds every task in your workspace: tasks that belong to a [project](/docs/workspace/projects/) and standalone tasks that belong to no project. A task is the same record everywhere it appears, on Home, in a project, in a chat mention or in an AI answer, so a change in one place shows up in all of them.

![The task board with Backlog, To do and In progress columns](shot:board)

## Open Tasks {#open-tasks}

Select **Tasks** in the sidebar. The toolbar at the top holds everything that changes what you see:

- The scope tabs: **All**, **Mine** and **Created by AI** (shown as **AI** when space is short).
- **New task**, the main button on the page.
- **Search…**, which matches a task's title or key.
- **Filter**, the **Saved views** bookmark and the view switcher.
- **Review this view with AI**, the AI button at the end.

## Work with repository issues {#repository-issues}

With access to Engineering and **Repository issues in Tasks** enabled, open **All** in List or Board view. Use **Filter**, then **Source** or **Repository**, to narrow the list. An unlinked issue has its provider number. A linked issue appears once, as its Deer task.

Open an issue to close or reopen it or change its provider assignees if your role allows it. Plan it as a task to give it a Deer priority, due date or time entries. When **Keep linked tasks and issues in step** is enabled, finishing a linked task closes the issue. Closing the issue at the provider finishes the task on the next sync.

## Choose a view {#views}

The view switcher has four views, and a fifth, **Time**, while time tracking is on. All of them show the same tasks, after your scope, search and filters.

| View | What it shows |
| --- | --- |
| **List** | Tasks grouped by status. Each row shows the title, priority, key, labels, project, due date and the first assignee. |
| **Board** | One column per status. Drag a card to another column to change its status. |
| **Calendar** | A month grid of tasks by due date. Overdue tasks are marked **Overdue**, and a counter shows how many tasks have no due date. Select a day number to create a task due that day. |
| **Trash** | Deleted tasks, which you can restore or delete forever. |
| **Time** | The time logged on tasks this week. Shown while time tracking is on. See [Track time](#track-time). |

Tasks move through five statuses in this order: **Backlog**, **To do**, **In progress**, **In review** and **Done**.

## Create a task {#create-a-task}

:::steps
#### Start a new task
Select **New task**, or the plus button beside a status group or column. You can also type `/` in a chat message, or press <kbd>⌘</kbd> <kbd>K</kbd> and search for **Create task**.

#### Fill in the form
Only **Title** is required. Leave **Project** empty to create a standalone task.

#### Create it
Deer gives the task its key. A new task starts in **To do** with **Medium** priority unless you choose otherwise.
:::

To start from a saved template instead, open the menu beside **New task** and choose **New task from template**. See [Task templates](#templates).

You can also turn a chat message or an email into a task. In chat, choose **Turn into task** on the message. In Mail, choose **To task** above an open message. The task's panel shows the message under **Source**, and the message lists the tasks made from it, so each one links to the other.

### Task fields {#task-fields}

| Field | Details |
| --- | --- |
| **Title** | Required. |
| **Description** | Free text. |
| **Project** | Optional. Archived projects cannot take new tasks. |
| **Assignees** | One person, several people or nobody. A task with nobody shows **Unassigned**. |
| **Priority** | **Urgent**, **High**, **Medium** or **Low**. |
| **Status** | One of the five statuses. |
| **Due date** | A calendar day. Past due dates on open tasks appear in red. |
| **Repeat** | **Does not repeat**, **Daily**, **Workdays**, **Weekly** or **Monthly**. |
| **Blocked by** | Other tasks this one waits for. |
| **Labels** | Added from the side panel, up to 25 per task, each up to 60 characters. |

### Task keys {#task-keys}

Every task has a key. A project task uses the project's key and the next number, such as `APP-148`. A standalone task uses `TASK` and a workspace-wide number, such as `TASK-12`. Use the key to search, to mention a task in chat or to refer to it when you ask AI.

## Work in the side panel {#side-panel}

Select a task to open it in a side panel beside the list, so you never lose your place. The panel header shows the key and three controls: **Review task with AI**, **Edit** and **More**, which holds **Delete task**.

Change any property directly in the panel. Each change is saved as soon as you choose it:

- **Status**, **Assignees**, **Priority**, **Project** and **Due** (with **Clear date** to remove it).
- **Repeat**. When you complete a repeating task, Deer creates its next occurrence once, due on the next date in the pattern, with its subtasks reset.
- **Blocked by**. Choose up to 20 tasks this task waits for. A task cannot wait on itself, directly or through a chain. In the list, a lock marks a task that is **Waiting on other tasks**.
- **Labels**. Type a label in **New label** and select **Add**.

The panel shows **Subtasks** with a progress bar. Tick a subtask to complete it, type in **Add a subtask** to add one, or remove one you no longer need.

A task made from a chat message or an email shows it under **Source**. Select it to open the original message.

## Track time {#track-time}

When time tracking is on, the task panel has a **Time** section.

- **Log** time you already spent. Enter a **Duration** between 1 minute and 24 hours, such as `45m`, `1:30` or `1h 30m`, and an optional **Note**. Arabic units and digits work too.
- **Start timer** while you work, then **Stop and log** when you finish, or **Discard** the timer. You can run one timer at a time. To start another, stop the one running on the other task first.
- Mark an entry **Billable** or **Non-billable**, and delete an entry you logged by mistake with **Delete entry**.

The **Time** view in the view switcher shows a week of logged time. Move between weeks with **Previous week**, **This week** and **Next week**, switch between **My time** and **Everyone**, and group the week **By day** or **By project**. **Export CSV** downloads the entries.

Owners decide how this works in [Roles and permissions](/docs/admin/roles_and_permissions/):

| Rule | Default | What it decides |
| --- | --- | --- |
| **Time tracking** | On | Whether members can log time and run timers. When it is off, the panel shows **Time tracking is off**. |
| **Edit other people's time** | Admins | Who can edit or delete time that someone else logged. Everyone can edit their own. |
| **Export time** | Members | Who can download logged time as a CSV file for invoicing. |

You see time logged on tasks you can open. Project totals follow the task's current project.

## Task templates {#templates}

A template keeps a task's title, description, priority, labels, assignees, project, repeat and subtasks, so you can start the same kind of task again in one click.

:::steps
#### Save a task as a template
Open the task, open **More** and choose **Save as template**.

#### Start a task from it
Open the menu beside **New task** and choose **New task from template**, then pick the template. The new task gets the template's subtasks and labels, and a due date if the template sets one.
:::

The **Task templates** rule decides who can save templates for the workspace. Members can by default. The person who saved a template, and owners and admins, can delete it. A template saved with a project is visible only to people who can open that project.

## Comments and activity {#comments}

The **Activity** section shows who created the task and when. A task created by AI or an MCP client carries that actor's mark.

Under **Comments**, write in **Write a comment…** and select **Send**. A comment can also carry up to five images (PNG, JPEG, WebP or GIF) and one voice recording, up to 10 MB in total. Use **Attach image** or **Record a voice message**.

For a task in a project, comments can also be posted to the project's linked channels. Use the **Comment sharing channels** button above the comments:

| Option | Where comments go |
| --- | --- |
| **All linked channels** | The task and every active channel linked to the project that you can post in. |
| **Task only** | The task only. |
| **Selected channels** | The task and the channels you tick. |

A shared comment appears in the channel with the task key and title, and the comment in the task links to that message.

## Search, filter and save views {#filter-and-save}

Select **Filter** to show the filter panel. You can filter by **Project**, **Assignee** (including **Me** and **Unassigned**), **Priority** and **Status**. Active filters are listed under the toolbar. Select **Clear filters** to reset them.

To keep a setup, open **Saved views** and select **Save current view**. A saved view remembers the scope, the list or board layout, the search text and the filters. Saved views are private to you in this workspace, up to 20 views.

## Delete and restore {#delete-and-restore}

**Delete task** moves the task to **Trash** with its comments. It stays there for 30 days, then it is deleted for good. In **Trash**, you can restore a task or delete it forever. Deleting forever cannot be undone.

## Who can see a task {#visibility}

A standalone task, and a task in a project shared with the workspace, is visible to everyone whose role can read Tasks. A task in a project limited to **Project members only** is visible to that project's members and to workspace owners and admins. Members of a project see every task in it, including tasks assigned to others.

## AI and MCP on tasks {#ai-and-mcp}

AI and MCP clients use the same task actions you do, with the same permission checks, and every change they make carries their mark in the task, in [Actions](/docs/workspace/actions/) and in the [audit log](/docs/admin/audit_log/). The **Created by AI** tab lists tasks AI created.

**AI** {{badge:Plus}}. Select **Review task with AI** in a task, or **Review this view with AI** in the toolbar, to open your AI conversation with a request to review the task or the visible tasks. You can also ask AI in plain words, such as “create a task to review the launch plan tomorrow”. AI waits for your approval before deleting a task. If owners or admins turn on **Require approval for AI write actions**, it also asks before creating or editing tasks. See [Approvals](/docs/ai/approvals/).

**MCP.** An MCP client with task access can list, create, edit, assign, comment on, change the status of and delete tasks, and tick subtasks. Deleting a task waits for approval in Deer. See [MCP](/docs/connect/mcp/) and [MCP tools](/docs/connect/mcp_tools/).

## Task actions {#task-actions}

| Action | What it does | Risk | MCP |
| --- | --- | --- | --- |
| `tasks.list` | Lists tasks, filtered by assignee, project, status or overdue state. | Read | Yes |
| `tasks.create` | Creates a project or standalone task. | Write | Yes |
| `tasks.update` | Edits task properties, labels and comment sharing channels. | Write | Yes |
| `tasks.set_status` | Moves a task to another status. | Write | Yes |
| `tasks.assign` | Assigns a task to one or more people, or nobody. | Write | Yes |
| `tasks.add_comment` | Adds a comment and shares it in linked channels. | Write | Yes |
| `tasks.set_subtask` | Completes or reopens a subtask. | Write | Yes |
| `tasks.add_subtask` | Adds a subtask. | Write | No |
| `tasks.remove_subtask` | Removes a subtask. | Write | No |
| `tasks.log_time` | Logs time on a task. | Write | No |
| `tasks.delete_time` | Deletes a time entry. | Write | No |
| `tasks.start_timer` | Starts your timer on a task. | Write | No |
| `tasks.stop_timer` | Stops your timer and logs the time. | Write | No |
| `tasks.save_template` | Saves a task as a template. | Write | No |
| `tasks.delete_template` | Deletes a template. | Write | No |
| `tasks.list_templates` | Lists the templates you can see. | Read | No |
| `tasks.delete` | Moves a task to trash for 30 days. | Destructive | Yes, with approval |
| `tasks.restore` | Restores a task from trash. | Write | No |
| `tasks.purge` | Deletes a task from trash forever. | Destructive | No |
| `tasks.save_view` | Saves your current view. | Write | No |
| `tasks.delete_view` | Removes one of your saved views. | Write | No |

Every action except `tasks.list`, `tasks.save_view` and `tasks.delete_view` needs a role that can write Tasks. See [Roles and permissions](/docs/admin/roles_and_permissions/) and the [actions reference](/docs/developers/actions_reference/).
