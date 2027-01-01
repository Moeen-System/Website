---
title: Mail
description: Connect your Gmail or Outlook account, then read, reply to and organise your mail in Deer, and turn any message into a task.
nav: Mail
---

Mail brings your own Gmail or Outlook mailbox into Deer, next to your tasks, chat and calendar. Read, reply and archive without leaving the workspace. Every change also reaches your mailbox.

> [!NOTE]
> Your mail stays yours. Colleagues, owners and admins cannot see the messages from accounts you connect.

## Connect Gmail or Outlook {#connect-an-account}

You can connect more than one account, for example a Gmail and an Outlook mailbox.

:::steps
#### Open Integrations
Open **Integrations**. From Mail you can also select **Manage accounts**.

#### Choose Gmail or Outlook
Find **Gmail** or **Outlook** in the **App directory** and open it.

#### Connect the account
Select **Connect account**. A sign-in window from Google or Microsoft opens. Review the permissions it asks for and approve them.

#### Return to Deer
Finish in the browser, then come back to Deer. Deer checks that the connection completed on its own. To add a second mailbox, select **Connect another account**.
:::

The connection uses only the permissions you approve, and it belongs to your account in this workspace. If the sheet shows **Account connections are currently unavailable for this app.**, the workspace cannot connect that provider yet.

> [!TIP]
> Approve access to your contacts when Google or Microsoft asks. Deer uses them to suggest recipients. If you connected without it, connect the account again and allow contact access.

## Read your mail {#read-mail}

![The Mail reader showing a message with the To task button above it](shot:mail)

New mail appears on its own while the page is open. Select **Sync** to refresh now, or **Load older** to bring in earlier messages. If you connected several accounts, use the **Mail accounts** menu to show one of them or **All mail accounts**.

The folder menu switches between **All mail**, **Inbox**, **Starred**, **Snoozed**, **Scheduled**, **Drafts**, **Sent**, **Archive**, **Spam** and **Trash**, and lists your labels. Above the list you can:

- Search with **Search mail…** by sender, subject, recipients or preview text. The search also asks Gmail or Outlook, so it finds older messages that Deer has not loaded yet.
- Show **All messages**, **Unread** or **Read**.
- Show only messages **With attachments**.
- Sort by **Newest first** or **Oldest first**.

The list shows one row per conversation. Open it to read the whole conversation, with earlier messages folded to one line. Opening a conversation marks it as read.

### Focus and Other {#focus-and-other}

**Inbox** and **All mail** are split into **Focus**, mail from people, and **Other**, for newsletters, promotions and automated notices. Deer relies on the sorting Gmail or Outlook already does, and never reads your messages or sends them to AI to decide.

If a sender lands in the wrong place, right-click the message and choose **Move sender to Other** or **Move sender to Focus**. Deer remembers your choice for that sender. Your choices are private to you and do not change anything in Gmail or Outlook.

### Images and formatted mail {#html-mail}

Messages look the way their sender designed them. Deer protects you while you read:

- Messages cannot run code, and forms are removed.
- Images load through Deer, so the sender cannot see where you are or when you opened the message. Tracking pixels are removed.
- Links open in a new tab.

If a message does not look right, choose **Show as plain text**.

### Attachments {#attachments}

Attachments are listed under the message. Select **Download** to save one. Images placed inside the body of a message are shown in place.

## Organize your messages {#organise-messages}

The buttons above an open message, and the **Message options** menu, let you:

- **Archive** a message or **Move to trash**.
- **Star message** or **Unstar**.
- **Mark as read** or **Mark as unread**.
- **Move to inbox** or **Move to spam**.
- **Snooze** a conversation until a time you choose. It leaves its folder for **Snoozed** and comes back when the time arrives. Choose **Unsnooze** to bring it back sooner. Snoozing stays in Deer and does not change Gmail or Outlook.
- **Unsubscribe** from a newsletter that offers it. Deer asks you to confirm, then follows the sender's own unsubscribe link or address.

Right-click a message in the list for the same commands. Select several conversations to act on them together. Each change is queued and then applied in your Gmail or Outlook account, and <kbd>⌘</kbd> <kbd>Z</kbd> undoes it.

Mail also has single-key shortcuts, such as <kbd>J</kbd> and <kbd>K</kbd> to move between conversations and <kbd>E</kbd> to archive. See [Keyboard shortcuts](/docs/resources/keyboard_shortcuts/#mail).

## Write, reply and forward {#write-and-reply}

Select **Compose email** to write a new message. On an open message, select **Reply**, **Reply all** or **Forward**.

- **From** chooses the sending account. A reply always goes from the account that received the message, and stays in the same conversation.
- **To**, **Cc** and **Bcc** accept several addresses. Up to 50 recipients in total.
- **Attach files** adds up to 5 files, with a combined size of 2.5 MB.
- When you forward a message that has attachments, **Include original attachments** sends them along, within the same limit.
- Write with formatting. Deer sends the formatted message with a plain-text copy, and a reply can quote the original message.

Select **Send**, or **Save draft** to store a draft in your mailbox. Deer does not save drafts automatically: the message stays in the composer until you send or save it.

After you press **Send**, you have five seconds to choose **Undo send**. If you leave the page during those seconds, the message goes out.

### Send later {#send-later}

Open the menu beside **Send** and choose **Send later**: tomorrow morning, Sunday morning or a time you pick, at least a minute ahead and within a year. The message waits in **Scheduled** until then. Open it there to change the time or cancel it.

After you send, Deer queues the request and shows its status. **Your mail provider accepted the message.** means it went out. If Deer shows **The result is uncertain. Check your mailbox before sending again to avoid duplicates.**, open your Sent folder before trying again.

### Write with AI {#write-with-ai}

{{badge:Plus}} In the composer, select **Write with AI**, then **Prepare reply** or **Prepare email** and say what you want. AI writes a draft in the composer for you to review. It does not send anything. Each use takes AI credits.

## Contacts {#contacts}

As you type in **To**, **Cc** or **Bcc**, Deer suggests people from:

- the contacts in your connected Google or Outlook account,
- people you have exchanged mail with,
- members of your workspace.

Contacts refresh once a day.

## Turn an email into a task {#mail-to-task}

![A message turned into a task](shot:mod_mail)

Select **To task** above an open message. The new task form opens with the subject as its title. Add an owner, a due date or more detail, then create the task. The task shows the email under **Source**, and the message lists the tasks made from it. See [Tasks](/docs/workspace/tasks/).

Unread conversations in your **Focus** inbox also appear in the **For you** list in [Activity](/docs/workspace/activity/), so you can handle them with the rest of your day.

## Start a meeting or a chat from an email {#meetings-and-chat}

- **Schedule meeting** in the message toolbar opens a new meeting titled with the subject and invites everyone on the message. See [Calendar](/docs/workspace/calendar/).
- **Share in chat** opens a chat message with the sender, subject and first lines, for you to review before sending.

## Use AI with your mail {#ai-and-approvals}

{{badge:Plus}} In a private AI chat, ask AI to search your mailbox or send a message. It shows you the message and waits for your [approval](/docs/ai/approvals/) before sending. AI cannot use your mail in shared channels.

An MCP client reaches your mail only if you give it [full access](/docs/connect/mcp/#what-it-can-do).

## Common questions {#questions}

:::questions
#### Can my manager or an admin read my mail?
No. Only you see the accounts you connect.

#### Does deleting a message in Deer delete it in Gmail or Outlook?
It moves to the trash in your mailbox, as if you did it there.

#### Why can't I open Mail?
Guests do not have access by default. Ask an admin to check your access in [Roles and permissions](/docs/admin/roles_and_permissions/).
:::

## Related guides {#related}

:::cards
- [Integrations](/docs/connect/integrations/) Connect Gmail, Outlook and other apps.
- [Tasks](/docs/workspace/tasks/) Plan the work that comes from your mail.
- [Calendar](/docs/workspace/calendar/) Meet the people you write to.
:::
