---
title: Meetings
description: Schedule meetings, see your calendars in one place, invite guests and join calls from Deer.
nav: Meetings
---

Meetings brings your Deer events and your connected Google and Outlook calendars into one agenda. You schedule a meeting once, choose where it lives (Deer, Google Meet, Microsoft Teams, Zoom or a calendar) and Deer sends the request to that platform for you.

## The Meetings page {#the-meetings-page}

Open **Meetings** from the sidebar. The page has four tabs:

| Tab | What it shows |
| --- | --- |
| **Upcoming** | Events that have not ended, grouped by day, earliest first. |
| **Past meetings** | Events that have ended, most recent first. |
| **Recordings & minutes** | Recordings, minutes and transcripts. Recording is not available yet {{badge:Soon}}. |
| **Booking links** | Your booking links, the meetings people booked through them and your working hours. See [Booking links](#booking-links). |

Under **Upcoming**, the next or **Live now** meeting is featured. Select **Details** to open it beside the list. You can enter an available Deer meeting from the page. External meeting links open in a new tab.

Times follow your workspace region or your device, as shown under the list in **Times in**.

## Schedule a meeting {#schedule-a-meeting}

:::steps
#### Open the form
Select **New meeting**. You can also find **Schedule meeting** in the command palette.

#### Add a title and guests
Type a **Title**. In **Guests**, select a name or type an email address and press <kbd>Enter</kbd>. You are included automatically.

#### Choose the time
Pick the **Date**, then **From** and **To**. For a meeting that runs overnight or over several days, turn on **Ends on another day** and choose the end date. A meeting lasts between 5 minutes and 7 days.

#### Choose how people attend
Set **Attendance** to **Remote** or **On-site**. Remote meetings can carry an optional **Meeting link**. On-site meetings need a **Place**; Deer suggests places you used before and offers **Search Google Maps** for the text you entered.

#### Choose the platform
Pick a **Meeting platform**. For a connected platform, also choose the **Calendar** (or **Zoom account**) to save it in.

#### Set sharing and schedule
Choose **Sharing**, add an optional **Description**, then select **Schedule meeting**.
:::

### Meeting platforms {#meeting-platforms}

| Platform | What happens |
| --- | --- |
| **Deer** | The event is saved in Deer only. Workspace members you invite are notified in Deer. It cannot invite people outside Deer. |
| **Google Calendar** | The event is created in the Google calendar you choose, and Google sends the invitations. |
| **Outlook Calendar** | The event is created in the Outlook calendar you choose, and Outlook sends the invitations. |
| **Google Meet** | A Google Calendar event with its own Google Meet link. |
| **Microsoft Teams** | An Outlook Calendar event with a Teams link. The calendar must support Teams meetings. |
| **Zoom** | A Zoom meeting created with your Zoom account. Guest addresses are added to the Zoom meeting. |

For Google Meet, Microsoft Teams and Zoom, the platform creates the join link when you schedule, so the form hides the **Meeting link** field. These three are remote only: choosing **On-site** removes them from the list.

> [!NOTE]
> To invite people from outside Deer, choose a connected calendar or meeting app. With the **Deer** platform, the form asks you to **Choose a connected calendar to invite people outside Deer**. You can add up to 50 external addresses to one meeting.

### After you schedule {#after-you-schedule}

A **Deer** meeting is saved at once. A meeting on a connected platform is sent to that platform, and a message at the top of the page follows it:

- **Sending the request to the connected platform…** while it is in progress.
- **Meeting saved on the connected platform.** when it is done. Select **View meeting** to open it.
- **Could not confirm the result. Check the platform before retrying.** when Deer cannot tell whether the platform saved it. Deer does not send the request again on its own, so you do not get a duplicate.
- **The request stopped. Check the account connection and permissions.** when the platform refused it.

For Google Meet, the link can take a moment. The event details then show **The platform is preparing the join link.**

### Guest suggestions {#guest-suggestions}

**Guests** suggests workspace members, your mail and calendar contacts, attendees of events you can see, and guests you invited before, each tagged with its source. Workspace members become Deer participants; everyone else becomes a calendar invitee. The external addresses you invite are remembered privately for you, and they are also suggested when you write mail.

## Who can see a meeting {#who-can-see-a-meeting}

**Sharing** decides who sees the event in Deer:

| Option | Who sees it |
| --- | --- |
| **Not related** | You and the people you invited. This is the default. |
| **Private** | You and the people you invited, kept as a private event. |
| **Workspace** | Every member of the workspace. |

Events synced from your calendars are **Private** by default. The calendar platform's own sharing rules still apply to the invitations it sends.

## Edit or cancel a meeting {#edit-or-cancel-a-meeting}

Open an event you own and select **Edit meeting** or **Cancel meeting**. The same form opens for editing; select **Save changes** when you are done. Changes to an event on a connected platform are sent to that platform, which updates its invitations. For a **Deer** event, invited workspace members are notified in Deer.

A few limits apply:

- Only the person who owns the event can edit or cancel it.
- Events from a calendar you can only read show **This calendar is read-only.**
- A Google Meet, Teams or Zoom meeting stays remote. The description of a Teams meeting cannot be edited from Deer.

## Booking links {#booking-links}

A booking link lets people outside Deer pick a time when you are free and book it, without an account. The meeting then appears in **Meetings** like any other.

:::steps
#### Set your working hours
In **Booking links**, open **My working hours** and choose the days and hours people can book, then **Save hours**. New links start from Sunday to Thursday, 9:00 to 17:00.

#### Create a link
Select **New link**. Give it a title, a **Duration** (15, 30, 45, 60 or 90 minutes) and **Where** it happens: **Online**, **In person** or **Phone call**. Deer makes the address from the title, such as `/book/intro-call`, using Latin letters and digits.

#### Share it
Select **Copy link** and send it to clients or add it to your email signature. **Open booking page** shows the page as your guests see it.
:::

On the booking page, a guest picks a day on a month calendar that marks the free days, then a time grouped into morning, afternoon and evening, shown in their own time zone. They select **Continue**, enters their **Name** and **Email**, and an optional **Phone number** and **Note for the host**, then selects **Confirm booking**. Deer only offers times inside your working hours that do not clash with your Deer events or connected calendars. The guest receives an email with a link to **Reschedule** or **Cancel meeting**, and you get a notice when a meeting is booked, moved or canceled.

**Booked meetings** lists upcoming meetings booked through your links or that you host. From a link's **More** menu you can **Edit** it, **Pause bookings** and **Resume bookings**, or **Delete link**. Deleting a link can be undone. Canceling a booked meeting emails the guest.

To change a booked meeting, select **Edit** on it or right-click it and choose **Edit meeting**. The host, the link's maker or an admin can change the time, the length, the guest's details and note, and the meeting link or address for that meeting. Changes can be undone.

A team link spreads meetings across several **Hosts**, offering a time when one of them is free. The host list shows every member, with you first, and a link needs at least one host.

Owners decide who may publish links in [Roles and permissions](/docs/admin/roles_and_permissions/):

| Rule | Default | What it decides |
| --- | --- | --- |
| **Booking links** | Members | Who can publish a link that lets anyone outside the workspace book time with them. A link stops answering when its maker no longer passes this rule. |
| **Team booking links** | Admins | Who can create a link that spreads bookings across several members. |

## Connect your calendars {#connect-your-calendars}

Select **Connect apps and calendars** and pick **Google Calendar and Google Meet**, **Outlook Calendar and Microsoft Teams** or **Zoom**. Each connection belongs to you: Deer reads and writes with your own account, and other members do not see your private events. Connecting needs permission to manage integrations; if you do not have it, the form says **Ask a workspace admin to connect an account for this platform.** See [Integrations](/docs/connect/integrations/).

After you connect Google or Outlook:

- Deer syncs every calendar you can read, covering the past 3 months and the next year.
- Syncing runs when you open Meetings and every minute while the page is open and active. Select **Sync** to run it now.
- Use the **Calendars** menu to show **All calendars**, one account, or **Deer events** only.
- **Manage accounts** opens Integrations.

When you schedule on Google or Outlook, Deer lists the calendars you can write to, including secondary calendars, and only those that support Meet or Teams when you pick a conferencing platform.

## Calls {#calls}

Voice and video calls happen in channels. In [Chat](/docs/workspace/chat/), select **Huddle** or **Video meeting** in a channel to open the **Channel call** panel, then select **Join**.

- You join with your microphone and camera off.
- The call toolbar has **Microphone**, **Camera**, **Share** and **Leave**. Open a control's options to choose a microphone, speaker or camera, or to **Request system audio** when sharing your screen.
- If the browser blocks sound, select **Enable call audio**.
- Guests, and people who cannot write in the channel, join to listen and watch only.
- Archived channels cannot start calls.

A call you join sits in a small floating box in a corner of the screen and stays with you as you move between pages. It shows the person's picture, or their camera when it is on. Hover over it for mute, camera, share screen and full screen. Drag it anywhere and resize it from any edge. In the desktop app it floats outside the Deer window, and full screen opens in its own window. On the web, full screen opens in a side panel.

A direct call rings for up to one minute, then ends if nobody answers. Once answered, it ends for you when the other person leaves. If Deer is not allowed to use your microphone, camera or screen, buttons under the call ask for access or open the right system setting.

Google Meet, Teams and Zoom meetings open in their own app through **Join call** or **Open call link**.

## Follow-up tasks {#follow-up-tasks}

In a call, **Transcript and AI minutes** shows that recording, transcription and minutes are coming {{badge:Soon}}. Automatically creating tasks from action items is also planned. See the [roadmap](/roadmap/).

For now, create follow-up tasks in [Tasks](/docs/workspace/tasks/), or ask AI to create them for you after the meeting.

## Notifications {#notifications}

When someone adds you to a meeting on the **Deer** platform, changes its time or details, or cancels it, a notice appears in [Actions](/docs/workspace/actions/). Use the **Meetings** filter there to see only meeting notices. Notices created by AI carry its mark.

You can also start a meeting from an email: **Schedule meeting** in the Mail toolbar fills in the subject and everyone on the message. See [Mail](/docs/workspace/mail/#meetings-and-chat).

## AI and meetings {#ai-and-meetings}

AI can schedule, edit and cancel Deer meetings for you, save your working hours, and import or export your calendar. It works with your own permissions and leaves an entry in the audit log.

- Scheduling, editing and cancelling always stop for your [approval](/docs/ai/approvals/).
- AI cannot read, edit or cancel events synced from your connected Google or Outlook accounts, and its calendar export leaves them out.

Full-access MCP clients can request eligible meeting actions within the connection owner’s permissions. See [MCP tools](/docs/connect/mcp_tools/).

## Actions {#actions}

Everything above runs through these actions, whoever starts them:

| Action | What it does | Risk |
| --- | --- | --- |
| `meetings.schedule` | Saves a meeting and invites participants, through a connected platform when one is selected. | External |
| `meetings.update` | Edits a meeting you own. | External |
| `meetings.cancel` | Cancels a meeting you own. | Destructive |
| `meetings.sync_calendar` | Fetches events from one of your connected calendars. | Read |
| `meetings.import_calendar` | Saves the events of an iCalendar file to your account, private to you. | Write |
| `meetings.export_calendar` | Exports your events as an iCalendar file. | Read |
| `meetings.set_availability` | Saves your weekly working hours, time zone and the gap between bookings. | Write |
| `meetings.join_call` | Prepares your connection to a channel call. | External |
| `meetings.call_presence` | Keeps your presence in a channel call up to date. | Write |
| `meetings.leave_call` | Records that you left a channel call. | Write |
| `meetings.save_booking_link` | Creates or edits a booking link that people outside the workspace can use. | External |
| `meetings.delete_booking_link` | Deletes a booking link. | Write |
| `meetings.restore_booking_link` | Restores a deleted booking link. | Write |
| `meetings.cancel_booking` | Cancels a booked meeting and emails the guest. | Destructive |

By default, owners, admins and members can use Meetings, and guests cannot. See [Roles and permissions](/docs/admin/roles_and_permissions/) and the [actions reference](/docs/developers/actions_reference/).
