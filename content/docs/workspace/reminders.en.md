---
title: Reminders and notifications
description: Set personal reminders, choose which alerts and sounds reach you, and keep Deer quiet when you need to focus.
nav: Reminders
---

## How reminders work {#how-reminders-work}

A reminder is a short note that Deer sends back to you at a time you choose, once or on a schedule. Reminders are personal: only you see them, and nobody else in the workspace is told.

When a reminder is due, Deer does two things:

- It posts the text as a message in your private conversation with **AI** in Chat.

Deer delivers reminders from its servers even when the browser or desktop app is closed. Find the message in your AI conversation when you return.

> [!NOTE]
> Reminders arrive only inside Deer. They are not sent by email, to your phone or to an external calendar.

## Create a reminder {#create-a-reminder}

You can ask AI in plain language or fill in the form yourself. Both run the same **New reminder** action.

### Ask AI {#ask-ai}

Open AI and say what you want to be reminded of and when. For example:

- "Remind me in two minutes to review the shipment export."
- "Remind me every Monday at 09:00 Asia/Riyadh to review open tasks."
- "Remind me on weekdays at 10:00 Asia/Riyadh to check the launch checklist."

If AI does not know the time or the time zone, it asks instead of guessing. A reminder you ask for in a shared channel is still private to you: AI never schedules a reminder for someone else. Using AI needs the {{badge:Pro}} plan; the form below works on every plan.

### Use the form {#use-the-form}

:::steps
#### Open search
Press <kbd>⌘</kbd> <kbd>K</kbd> and type "reminder".

#### Choose New reminder
Select **New reminder** to open its form.

#### Write the reminder
Fill in **Reminder text** and **First reminder**. The first reminder must be in the future.

#### Set the time zone
Enter an IANA time zone name in **Timezone**, such as `Asia/Riyadh` or `Europe/Berlin`. Deer reads every time you enter in that zone.

#### Choose how often
Leave **Repeat** as **Once**, or pick **Daily**, **Weekly** or **Monthly**. Then save.
:::

## Repeat a reminder {#repeat-a-reminder}

A repeating reminder keeps the same local clock time, even when daylight saving changes.

| Field | What it does |
| --- | --- |
| **Repeat** | **Once**, **Daily**, **Weekly** or **Monthly**. |
| **Repeat every** | The number of days, weeks or months between reminders. `2` with **Weekly** means every other week. |
| **Weekdays** | For weekly repeats only. Comma-separated numbers from `0` for Sunday to `6` for Saturday, such as `0,1,2,3,4`. The date of **First reminder** must fall on one of these days. |
| **Repeat until** | Optional. The last time a reminder may arrive. |

Good to know:

- A monthly reminder set for the 31st arrives on the last day of shorter months, then returns to the 31st when the month has one.
- If Deer could not deliver for a while, you get one overdue reminder, not every one you missed. The schedule then continues as normal.

## Find, change, snooze or cancel {#manage-reminders}

Ask AI "Show my reminders", or run **List reminders** from search. You can filter by **Active**, **Completed**, **Canceled** or **All**. AI only lists your reminders in your private conversation with it. In a shared channel it shows nothing.

| What you want | Action | What happens |
| --- | --- | --- |
| Change the text, time or repeat | **Edit reminder** | Only the fields you change are updated. Editing only the text keeps the next delivery time. Changing the schedule moves to the next future time. |
| Push the next one later | **Snooze reminder** | Pick a time in **Remind again at**. Only the next delivery moves; a repeating reminder then keeps its original schedule. |
| Stop it | **Cancel reminder** | Future deliveries stop. The reminder is kept, and editing its schedule turns it back on. |

You cannot snooze a canceled reminder. Edit its schedule first to make it active again. A finished one-time reminder can be snoozed to bring it back.

## Where reminders arrive {#where-reminders-arrive}

Reminders always arrive in your private AI conversation, even if you have not used it before.

A reminder needs AI to be available in your workspace, because it arrives in your AI conversation. If AI is turned off when a reminder is due, Deer tries again every minute and delivers it once AI is back. If a reminder was written from files or messages you can no longer open, Deer cancels it rather than show you that content.

## Notifications {#notifications}

### The Notifications page {#notifications-page}

The **Deer notifications** bell shows access invitations, updates, service and billing notices. Reminders arrive in your AI conversation. See [Actions](/docs/workspace/actions/#notifications) for where work notifications appear.

### Message notifications {#message-notifications}

Open **Settings**, then **Notifications**. Under **Message notifications** you choose:

| Switch | Effect |
| --- | --- |
| **Enable message notifications** | Turns all message alerts and their sounds on or off. |
| **Direct messages** | Alerts for direct messages, including your conversation with AI. |
| **Channel messages** | Alerts for channels you can read. |
| **Message sound** | Plays a sound for new messages. **Test sound** plays it once. |

These choices are saved for your account in this workspace, so they follow you to other devices. You get no alert or sound for the conversation that is open in front of you, for your own messages or for muted conversations.

These alerts work while Deer is running. To hear about mentions, direct messages and approvals after you close Deer, turn on [alerts on this device](#device-alerts).

### Desktop notifications {#desktop-notifications}

In the [desktop app](/docs/get_started/desktop_app/), **Settings > Notifications** also has **Desktop notifications**. They show system alerts while you work in another app or hide the Deer window.

- **System notifications** turns them on or off.
- **Show sender and message preview** is off by default, so an alert only says that you have a new message. Turn it on only if you are happy for message text to appear on your screen, including the lock screen if your system shows alerts there.
- **Send a test** sends a test alert. **System settings** opens your system's notification settings.

Focus mode or system permissions can still hide an alert. Click an alert to open its conversation. Closing the window keeps Deer running, so alerts still arrive.

System alerts are for messages from people. An AI reminder can play a short sound in the conversation.

### Alerts on this device {#device-alerts}

In a browser or on a phone, **Settings > Notifications** has **Alerts on this device**. They reach you even when Deer is closed: mentions, direct messages, approvals, tasks assigned to you, and meeting and booking updates.

- **Send alerts here** turns them on for this browser or phone. Your browser asks for permission the first time.
- On iPhone and iPad, add Deer to your Home Screen first, open it from its icon, then turn alerts on.
- **Show sender and message preview** is off by default, so an alert only names the kind of update and the workspace.
- **Send a test alert** checks that alerts arrive.

Alerts follow your message settings and muted conversations. They belong to this device's sign-in and stop when you sign out.

## Sounds {#sounds}

Deer plays short sounds for a few moments: a new message from someone, AI finishing a reply or reaching an approval, a side panel opening or closing, and an action that fails.

To turn every sound off on this device, open **Settings > Appearance & language** and turn off **Enable sounds** under **Sounds**. This switch is saved on the device, not your account. It covers interface, message and call sounds.

### Call sounds {#call-sounds}

Under **Settings > Notifications > Call sounds** you pick two tones:

- **Incoming ringtone**: plays when someone calls you. It starts as **Default**.
- **Outgoing call tone**: plays while you wait for an answer. It starts as **Ringtone 029**.

Each tone can be **Default**, **Ringtone 029** or **Ringtone 037**. Use **Preview** to hear one and **Stop** to end it. Only direct calls ring, for up to 30 seconds. Channel calls never ring. Incoming ringing also follows **Enable message notifications**, **Direct messages** and **Message sound**.

## Keep things quiet {#keep-things-quiet}

| To | Do this |
| --- | --- |
| Silence one conversation | Open the conversation menu in Chat and choose **Mute notifications**. Choose **Unmute notifications** to undo it. |
| Stop all message alerts | Turn off **Enable message notifications**. |
| Mute this device | Turn off **Enable sounds** in **Appearance & language**. |
| Hide message text in system alerts | Leave **Show sender and message preview** off. |

Muting your AI conversation silences reminders. The messages still arrive in the conversation.

## Reminder and notification actions {#actions}

Everything above is an [action](/docs/developers/actions_reference/), so people and AI use the same permission checks and audit record.

| Action id | What it does | Risk |
| --- | --- | --- |
| `chat.reminder_create` | Creates a personal reminder, once or repeating. | Write |
| `chat.reminder_list` | Lists your own reminders by status. | Read |
| `chat.reminder_update` | Changes a reminder's text, time or repeat. | Write |
| `chat.reminder_snooze` | Moves the next delivery to a later time. | Write |
| `chat.reminder_cancel` | Stops future deliveries. Reversible by editing. | Write |
| `chat.set_muted` | Mutes or unmutes a conversation for your account. | Write |
| `settings.save_notifications` | Saves your notification switches and call tones. | Write |

## AI and approvals {#ai-and-approvals}

Reminders that AI creates or changes carry AI as their actor in the [audit log](/docs/admin/audit_log/). By default AI can create, edit, snooze and cancel your reminders without asking, because these are write actions on your own data. If your workspace owner or an admin requires approval for AI write actions, AI stops and asks you first. See [Approvals](/docs/ai/approvals/).

Once a reminder is saved, delivery does not ask again and does not call AI. The delivered message keeps the AI mark so you can always tell it was automated.
