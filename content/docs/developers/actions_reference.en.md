---
title: Actions reference
description: Every action the Deer cloud beta runs, grouped by module, with what it does, its risk and who may run it by default.
nav: Actions reference
---

## How to read this reference {#how-to-read}

Each row is one action, the single definition that the interface, AI and MCP use. See [the hybrid model](/docs/developers/hybrid_model/) for how actions, actors and approvals fit together.

**Risk** is Read, Write, Destructive or External. A non-human actor that asks for a Destructive or External action stops for a person's approval.

**Who** shows the default roles that hold the action's permission:

| Label | Roles |
| --- | --- |
| Everyone | Owner, admin, member and guest |
| Members | Owner, admin and member |
| Admins | Owner and admin |
| Owner | The workspace owner only |
| Your account | Any signed-in person, outside any workspace role |

Owners and admins can change module access for a role or a person, so your workspace may differ. Many actions also check the record itself: you can edit only your own messages, open only projects you belong to, and so on.

Modules still in preview, such as Finance, have no cloud actions yet and are not listed. Actions that only Deer staff can run are not listed either.

## Tasks {#tasks}

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `tasks.list` | Lists tasks, filtered by assignee, project, status or overdue state. | Read | Everyone |
| `tasks.create` | Creates a task. | Write | Members |
| `tasks.update` | Edits a task: title, description, project, assignees, priority, status, due date, repeat, blockers, labels and comment channels. | Write | Members |
| `tasks.set_status` | Changes a task's status. | Write | Members |
| `tasks.assign` | Sets who is assigned. | Write | Members |
| `tasks.add_comment` | Adds a comment with text, images or a voice note. | Write | Members |
| `tasks.set_subtask` | Checks or unchecks a subtask. | Write | Members |
| `tasks.delete` | Moves a task to trash for 30 days. | Destructive | Members |
| `tasks.restore` | Restores a task from trash. | Write | Members |
| `tasks.purge` | Deletes a task from trash for good. | Destructive | Members |
| `tasks.save_view` | Saves a personal task view. | Write | Everyone |
| `tasks.delete_view` | Removes a saved task view. | Write | Everyone |
| `tasks.add_subtask` | Adds a subtask. | Write | Members |
| `tasks.remove_subtask` | Removes a subtask. | Write | Members |
| `tasks.log_time` | Logs time on a task. | Write | **Time tracking** rule: Members |
| `tasks.delete_time` | Deletes a time entry. Others' entries follow the **Edit other people's time** rule. | Write | Members |
| `tasks.start_timer` | Starts your timer on a task. | Write | **Time tracking** rule: Members |
| `tasks.stop_timer` | Stops your timer and logs the time. | Write | Members |
| `tasks.save_template` | Saves a task as a workspace template. | Write | **Task templates** rule: Members |
| `tasks.delete_template` | Deletes a template. Its creator, admins and the owner only. | Write | Members |
| `tasks.list_templates` | Lists the templates you can see. | Read | Everyone |

## Projects {#projects}

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `projects.create` | Creates a project, optionally linked to a channel. | Write | Members |
| `projects.update` | Changes a project's name, brief, members, channel, visibility or status. Project members, owners and admins only. | Write | Members |
| `projects.edit` | Same as `projects.update`. | Write | Members |

## Chat {#chat}

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `chat.create_channel` | Creates a public or private channel. | Write | Members |
| `chat.update_channel` | Updates a channel's name, topic and state. | Write | Members |
| `chat.member_update` | Adds or removes a channel member. | Write | Members |
| `chat.start_direct_message` | Opens a direct message between two members. | Write | Members |
| `chat.send_message` | Sends a message to a channel you can access. | Write | Members |
| `chat.edit_message` | Edits a message you wrote. | Write | Members |
| `chat.delete_message` | Deletes your message, or any message as an owner or admin. | Destructive | Members |
| `chat.react` | Adds or removes your reaction. | Write | Members |
| `chat.pin_message` | Pins or unpins a message. | Write | Members |
| `chat.list_pins` | Lists pinned messages. | Read | Everyone |
| `chat.download_attachment` | Checks access to a message attachment. | Read | Everyone |
| `chat.mark_read` | Saves your read position. | Write | Everyone |
| `chat.mark_unread` | Marks a conversation unread for you. | Write | Everyone |
| `chat.set_muted` | Mutes or unmutes a conversation for you. | Write | Everyone |
| `chat.set_typing` | Shows that you are typing, without sending draft text. | Write | Members |

### Reminders {#reminders}

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `chat.reminder_create` | Creates a private reminder. | Write | Members |
| `chat.reminder_list` | Lists your reminders. | Read | Everyone |
| `chat.reminder_update` | Edits a reminder. | Write | Members |
| `chat.reminder_snooze` | Snoozes a reminder. | Write | Members |
| `chat.reminder_cancel` | Cancels a reminder. | Write | Members |
| `chat.routine_create` | Schedules a recurring request that AI runs for you. AI proposals always need your approval. | Write | **AI routines** rule: Members |
| `chat.memory_save` | Saves a note for AI to remember in your private conversations. | Write | **AI memory** rule |
| `chat.memory_list` | Lists your AI memory notes. | Read | Everyone |
| `chat.memory_delete` | Deletes one of your AI memory notes. | Write | Members |

## AI and AI agents {#ai}

Using AI needs a plan that includes AI.

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `chat.start_ai_dm` | Opens your private conversation with AI. | Write | Members |
| `chat.ai_decide` | Approves or rejects an action AI proposed. | Write | Members |
| `chat.ai_cancel` | Stops the remaining steps of your request. | Write | Members |
| `chat.ai_device_engine` | Chooses Claude Code or Codex on your Mac, or Deer AI, for your private AI conversations. People only. | Write | **Claude Code or Codex on own computer** rule: Members |
| `agents.create` | Creates an AI agent, private or shared. | Write | Members |
| `agents.update` | Changes an agent's name, colour, instructions, skills or sharing. | Write | Members |
| `agents.delete` | Turns an agent off and archives its conversations. | Destructive | Members |
| `agents.open` | Opens a conversation with an agent. | Write | Members |
| `settings.ai_company` | Saves shared company information for AI. | Write | Admins |
| `settings.ai_controls_update` | Saves the AI pause, token limit and write approval setting. | Write | Admins |

## Meetings and calls {#meetings}

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `meetings.schedule` | Saves an event and invites attendees through a connected calendar when one is selected. | External | Members |
| `meetings.update` | Updates an event you own. | External | Members |
| `meetings.cancel` | Cancels an event you own. | Destructive | Members |
| `meetings.sync_calendar` | Fetches events from your connected calendars. | Read | Members |
| `meetings.import_calendar` | Imports iCalendar events into your account. | Write | Members |
| `meetings.export_calendar` | Exports your events as iCalendar. | Read | Members |
| `meetings.set_availability` | Saves your working hours and time zone. | Write | Members |
| `meetings.join_call` | Prepares your connection to a channel call. | External | Everyone |
| `meetings.call_presence` | Saves your call connection status. | Write | Everyone |
| `meetings.leave_call` | Leaves a call. | Write | Everyone |
| `meetings.save_booking_link` | Creates or edits a booking link that people outside the workspace can use. | External | **Booking links** rule: Members. Team links: Admins |
| `meetings.update_booking` | Changes a booked meeting: time, length, guest details, note, and its meeting link or address. The host, the link's maker or an admin. | Write | Members |
| `meetings.delete_booking_link` | Deletes a booking link. Its maker or an admin. | Write | Members |
| `meetings.restore_booking_link` | Restores a deleted booking link. | Write | Members |
| `meetings.cancel_booking` | Cancels a booked meeting and emails the guest. The host, the link's maker or an admin. | Destructive | Members |

## Mail {#mail}

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `mail.sync` | Refreshes mail from your connected account. | Read | Members |
| `mail.read_message` | Loads a message's body and attachments when you open it. | Read | Members |
| `mail.refresh_message` | Fetches the original content of a message. | Read | Members |
| `mail.search` | Searches your whole Gmail or Outlook mailbox. | Read | Members |
| `mail.list_attachments` | Lists a message's attachments. | Read | Members |
| `mail.download_attachment` | Downloads an attachment from your mail. | Read | Members |
| `mail.update` | Marks, stars or moves a message in your mail account. | External | Members |
| `mail.send` | Sends a message, schedules it for later, or saves a draft from your connected account. | External | Members |
| `mail.set_scheduled` | Changes the time of a scheduled message or cancels it. | Write | Members |
| `mail.snooze` | Snoozes a conversation until a time. Gmail and Outlook are not changed. | Write | Members |
| `mail.set_sender_focus` | Moves a sender to Focus or Other, for you only. | Write | Members |
| `mail.unsubscribe` | Unsubscribes from a mailing list through the sender's own link or address. | External | Members |

## Docs {#docs}

Each doc also checks your role on it: reader, commenter, editor or owner. See [Docs](/docs/workspace/docs/).

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `docs.list` | Lists the docs you can open, with search. | Read | Everyone |
| `docs.get` | Reads a doc's title, Markdown text, place and your role. | Read | Everyone |
| `docs.versions` | Lists a doc's saved versions. | Read | Everyone |
| `docs.version` | Reads one saved version. | Read | Everyone |
| `docs.comments` | Lists a doc's comments and replies. | Read | Everyone |
| `docs.activity` | Lists who created, moved, shared and commented on a doc. | Read | Everyone |
| `docs.presence` | Marks you as present in a doc and lists who else is. | Read | Everyone |
| `docs.create` | Creates a doc or a page inside a doc. | Write | Members. The workspace home follows the **Publish to the workspace home** rule. |
| `docs.update` | Edits a doc's title, icon or text, with a revision check. | Write | Members |
| `docs.move` | Moves a doc and its pages. The owner only. | Write | Members |
| `docs.share` | Changes a doc's audience role and individual roles. The owner only. | Write | Members |
| `docs.archive` | Archives a doc and its pages. Others' docs follow the **Archive other people's docs** rule. | Destructive | Members |
| `docs.restore` | Restores an archived doc. | Write | Members |
| `docs.delete` | Deletes an archived doc for good, with its versions and comments. | Destructive | **Delete docs for good** rule: Members |
| `docs.restore_version` | Brings back an earlier version. | Write | Members |
| `docs.pin`, `docs.unpin` | Pins or unpins a doc in your sidebar. | Write | Everyone |
| `docs.comment` | Adds a comment or a reply. Needs commenter access. | Write | Everyone |
| `docs.edit_comment`, `docs.resolve_comment`, `docs.delete_comment`, `docs.restore_comment` | Edits, resolves, deletes or restores a comment. | Write | Everyone |

## Files {#files}

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `data.upload` | Stores a file with explicit sharing. | Write | Members |
| `data.create_text` | Saves text as a file. | Write | Members |
| `data.create_folder` | Creates a private or shared folder. | Write | Members |
| `data.rename_file` | Renames a file, keeping its sharing. | Write | Members |
| `data.rename_folder` | Renames a folder, keeping its sharing. | Write | Members |
| `data.move_file` | Moves a file into a folder you can access. | Write | Members |
| `data.download` | Checks download access to a file. | Read | Everyone |
| `data.share_items` | Changes sharing for selected items and their contents. | Write | Members |
| `data.duplicate_items` | Duplicates selected items. | Write | Members |
| `data.group_items` | Groups selected items into a new folder. | Write | Members |
| `data.delete_file` | Moves a file to trash for 30 days. | Destructive | Members |
| `data.delete_items` | Moves selected items and folder contents to trash. | Destructive | Members |
| `data.restore_file` | Restores an item from trash with everything deleted alongside it. | Write | Members |
| `data.purge_file` | Deletes an item from trash for good. | Destructive | Members |

## CRM {#crm}

Rules marked in the table are owner choices with these defaults. See [Feature rules](/docs/admin/roles_and_permissions/#feature-rules).

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `crm.schema` | Lists tables, their columns with ids, types and options, and saved views. | Read | Members |
| `crm.query` | Finds records in a table with search, filters and sorts. | Read | Members |
| `crm.get_record` | Reads one record with its notes, linked tasks and activity. | Read | Members |
| `crm.create_record` | Creates a person, company, deal or a record in a table the workspace created. Refuses a duplicate email or domain. | Write | Members |
| `crm.update_record` | Changes values on a record. Only the given fields change. | Write | Members. Others' records follow the **Edit records others added** rule. |
| `crm.archive_record` | Hides a record from views and keeps its values. | Destructive | **Archive records** rule: Members |
| `crm.restore_record` | Returns an archived record to views. | Write | Members |
| `crm.add_note` | Adds a note to a record. | Write | Members |
| `crm.delete_note` | Deletes a note you wrote. | Destructive | Members |
| `crm.link_task` | Links an existing task to a record, or unlinks it. | Write | Members |
| `crm.save_attribute` | Adds a column to a table, or renames it and edits its options. | Write | **Tables and columns** rule: Admins |
| `crm.archive_attribute` | Hides a custom column. Stored values are kept. | Destructive | **Tables and columns** rule: Admins |
| `crm.save_object` | Creates a table, or renames it. | Write | **Tables and columns** rule: Admins |
| `crm.archive_object` | Hides a table the workspace created, with its rows. Data is kept. | Destructive | **Tables and columns** rule: Admins |
| `crm.import_records` | Imports rows into a table, skipping or updating duplicates. | Write | **Import data** rule: Members |
| `crm.save_view` | Saves a view's filters, sorts and layout, personal or shared. | Write | Members |
| `crm.delete_view` | Deletes a saved view. | Write | Members |
| `crm.capture_from_mail` | Adds the people and companies your team emails. Also runs after each mail sync. | Write | **Contacts from email** rule: Off |
| `crm.discard_mail_contacts` | Archives records a capture added that nobody changed. | Write | Members |
| `crm.set_mail_sharing` | Turns contacts from your own mail on or off. | Write | Members |
| `crm.share_email`, `crm.unshare_email` | Shows one of your emails on a record to the team, or stops sharing it. | Write | Members |

## People {#people}

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `hr.request_leave` | Submits a leave request for review. | Write | Members |
| `hr.cancel_leave` | Cancels your pending leave request. | Write | Members |
| `hr.decide_leave` | Approves or rejects a pending leave request. The direct manager, or the **Decide leave outside own team** rule. | Write | Members |
| `hr.reopen_leave` | Returns a decided request to pending. | Write | Members |
| `hr.save_employee` | Saves employment details for a member. | Write | **Edit employee records** rule: Admins |
| `hr.save_compensation` | Saves a person's standing monthly pay. | Write | **See salaries** rule: Admins |
| `hr.create_payroll_run` | Creates a month's payroll run from standing pay. | Write | **Prepare payroll** rule: Admins |
| `hr.update_payslip` | Changes the amounts or note on a payslip. | Write | **Prepare payroll** rule: Admins |
| `hr.set_payroll_status` | Sends a run for review, approves it, returns it to draft or marks it paid. Marking paid has no undo. | Write | **Prepare payroll** and **Approve and pay payroll** rules |
| `hr.delete_payroll_run` | Deletes a draft payroll run. | Destructive | **Prepare payroll** rule: Admins |
| `hr.save_payroll` | Saves payroll amounts for a period. | Write | Admins |
| `hr.read_payroll` | Reads or exports payroll for a period. Recorded in the audit log. | Read | Admins |
| `hr.save_job`, `hr.set_job_status`, `hr.remove_job` | Creates, edits, publishes, pauses, closes or removes a job. | Write | **Manage job openings** rule: Admins |
| `hr.add_candidate`, `hr.move_candidate`, `hr.remove_candidate` | Adds, moves or removes a candidate. | Write | **Move candidates between stages** rule: Members |
| `hr.schedule_interview`, `hr.set_interview_status` | Schedules an interview, or marks it done or cancelled. | Write | Members |
| `hr.add_scorecard`, `hr.remove_scorecard` | Adds or removes your scorecard. | Write | Members |

## Engineering {#engineering}

Engineering needs a connected GitHub or GitLab account. See [Engineering](/docs/workspace/engineering/).

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `engineering.connect_source` | Connects your GitHub or GitLab account as the workspace source. | External | **Connect GitHub or GitLab** rule: Admins |
| `engineering.disconnect_source` | Disconnects the Git provider. | Write | **Connect GitHub or GitLab** rule: Admins |
| `engineering.browse_source` | Lists your account, its organizations or groups, and an owner's repositories. | Read | **Connect GitHub or GitLab** rule: Admins |
| `engineering.choose_repos` | Changes the organization and repositories Engineering reads. | Write | **Connect GitHub or GitLab** rule: Admins |
| `engineering.sync` | Reads the chosen repositories with their pull requests, issues and pipelines. | Read | Members |
| `engineering.merge_pull` | Merges a pull request on the provider. | External | **Merge pull requests** rule: Members |
| `engineering.close_pull`, `engineering.reopen_pull` | Closes or reopens a pull request on the provider. | Write | Members |
| `engineering.link_task` | Links a pull request to a task. | Write | Members |
| `engineering.set_issue_state` | Closes or reopens the issue at the provider. | Write | **Close and assign issues** rule: Members |
| `engineering.set_issue_assignees` | Updates assignees at the provider. | Write | **Close and assign issues** rule: Members |
| `engineering.link_issue` | Links an issue to a task. | Write | Members |
| `engineering.rerun_pipeline`, `engineering.cancel_pipeline` | Re-runs or cancels a pipeline on the provider. | Write | **Run and cancel pipelines** rule: Members |
| `engineering.deploy` | Deploys a version to an environment on the provider. | External | **Deploy to staging and previews** rule: Members; **Deploy to production**: Admins |
| `engineering.rollback` | Deploys an earlier release again. | External | **Deploy to staging and previews** rule: Members; **Deploy to production**: Admins |
| `engineering.decide_deployment` | Approves or rejects a deployment waiting for review. People only. | External | **Deploy to production** rule: Admins |

## Profile and notifications {#profile}

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `profiles.update` | Updates your profile details. | Write | Members |
| `inbox.mark_read` | Marks notifications read. | Write | Members |
| `settings.save_notifications` | Saves your notification preferences. | Write | Members |
| `settings.save_shortcuts` | Saves your keyboard shortcuts. | Write | Members |

## Skills {#skills}

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `skills.list` | Lists your skills and shared skills. | Read | Members |
| `skills.create` | Saves a new skill with instructions and sharing. | Write | Members |
| `skills.update` | Changes a skill's instructions or sharing. | Write | Members |
| `skills.set_enabled` | Turns a skill on or off. | Write | Members |
| `skills.delete` | Deletes a skill and its instructions. | Destructive | Members |

## Integrations {#integrations}

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `integrations.connect` | Opens app authorization for your account. | External | Members |
| `integrations.confirm_connection` | Verifies a new app connection is yours. | Write | Members |
| `integrations.tools` | Lists a connected app's tools. | Read | Members |
| `integrations.run_tool` | Queues an app tool run with your account. | External | Members |
| `integrations.disconnect` | Disconnects one of your accounts and removes the mail and calendar copies Deer saved. | Destructive | Members |
| `integrations.request` | Asks the Deer team to add an app or system. | Write | **Request an integration** rule: Members |
| `integrations.withdraw_request` | Withdraws your request while it is new. | Write | Members |
| `integrations.list_requests` | Lists integration requests. Owners and admins see all of them. | Read | Members |

## MCP {#mcp}

Admins hold MCP access unless the owner restricts it.

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `mcp.create_client` | Creates an MCP connection under your identity: full access to every action Deer AI may run, or task read or read and write access with optional docs access. | Write | Admins |
| `mcp.set_client_status` | Revokes an MCP connection and its token immediately. | Destructive | Admins |
| `mcp.resolve_approval` | Approves or rejects a client's request. The connection owner only. | Write | Admins |

## Workspace settings {#settings}

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `settings.update_workspace` | Updates the workspace name and logo. | Write | Admins |
| `settings.invite_member` | Emails an invitation. Only the owner can invite admins. | External | Admins |
| `settings.cancel_invitation` | Cancels a pending invitation. | Write | Admins |
| `settings.remove_member` | Removes a member and their private data. Only the owner can remove admins. | Destructive | Admins |
| `settings.set_permission` | Changes a role or member permission for a module. | Write | Admins |
| `settings.set_rule` | Changes a feature rule. Only the owner can. | Write | Owner |
| `settings.set_module` | Turns a module on or off. Its content is kept. | Write | Admins |
| `settings.set_page` | Shows or hides a page inside a module. | Write | Admins |
| `settings.storage_get` | Reads storage usage. Owners and admins also see it by member, by kind and the largest files. | Read | Members |
| `settings.security_update` | Requires two-step verification for every member, or stops requiring it. | Write | Admins |
| `settings.region_update` | Saves the time zone, week start, Hijri dates and numerals. | Write | Admins |
| `settings.currency_get` | Reads the price display currency. | Read | Members |
| `settings.currency_update` | Changes the price display currency. | Write | Admins |
| `settings.billing_get` | Reads the plan, seats and pricing. | Read | Members |
| `settings.billing_update` | Saves billing details. | Write | Admins |
| `settings.billing_checkout` | Checks a subscription quote and payment availability. | External | Admins |
| `settings.billing_change_preview` | Quotes the prorated difference and next charge. People only. | Read | Admins |
| `settings.billing_change` | Confirms a change to plan, cycle or seats on an active subscription. People only. | External | Admins |
| `settings.billing_invoices` | Lists subscription invoices, the payment method and the next payment date. People only, not AI or MCP. | Read | Admins |
| `settings.billing_invoice` | Opens the PDF of a subscription invoice. People only. | Read | Admins |
| `settings.billing_payment_method` | Opens a secure page to change the card. Nothing is charged. People only. | External | Admins |
| `settings.usage_get` | Reads AI usage and limits. | Read | Members |
| `settings.export_workspace` | Downloads an archive of workspace data. Recorded in the audit log. | Read | Owner |
| `settings.delete_workspace` | Permanently deletes the workspace and all its data. | Destructive | Owner |
| `settings.connect_import` | Checks a Pumble key and previews channels before a move. | External | Plus and Pro owners and admins |
| `settings.start_import` | Starts moving the selected public channels. | Write | Plus and Pro owners and admins |
| `settings.cancel_import` | Stops the move and deletes its key. Moved data stays. | Write | Owners and admins |
| `settings.list_imports` | Lists moves and their progress. | Read | Owners and admins |
| `settings.appearance_workspace` | Saves the workspace's default interface colors. | Write | Owners and admins |
| `settings.appearance_personal` | Saves your own color preference in the workspace. | Write | Members with access |

## Your account {#account}

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `settings.create_workspace` | Creates a new workspace. | Write | Your account |
| `settings.accept_invitation` | Accepts an invitation sent to your email. | Write | Your account |
| `inbox.read_invitations` | Marks your invitations read. | Write | Your account |
| `profiles.finish_onboarding` | Records that account setup is complete. | Write | Your account |
| `settings.account_deletion_options` | Lists the workspaces you own and who can take each one over. | Read | Your account |
| `settings.delete_account` | Ends your sessions and deletes your account and private data in every workspace after 30 days. Each workspace you own is deleted or handed to another member. | Destructive | Your account |
| `settings.cancel_account_deletion` | Keeps your account during the 30 days. | Write | Your account |

## Public {#public}

| Action | What it does | Risk | Who |
| --- | --- | --- | --- |
| `settings.join_waitlist` | Saves an email for Deer updates without creating an account. | Write | Anyone, through the [public endpoint](/docs/developers/api/#public-actions) |

:::cards
- [The hybrid model](/docs/developers/hybrid_model/) Actors, permissions, risk and approvals.
- [MCP tools](/docs/connect/mcp_tools/) The task and docs actions available to MCP clients.
- [Roles and permissions](/docs/admin/roles_and_permissions/) Change who can run what.
:::
