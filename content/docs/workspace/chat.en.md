---
title: Chat
description: Talk in channels and direct messages, mention people and AI, share files, turn messages into tasks and keep track of what you have read.
nav: Chat
---

Chat is where your workspace talks. Channels hold project and topic conversations, and direct messages hold private ones. Your conversations with AI sit in the same list, so asking AI feels like asking a colleague.

## Find your conversations {#conversations}

Conversations live in the sidebar, under three groups:

| Group | What it holds |
| --- | --- |
| **Pinned** | Conversations you pinned with **Pin to top**. |
| **Channels** | Public channels (`#`) and private channels (lock icon) you belong to. |
| **Chats** | Direct messages with each workspace member, and your conversations with AI and AI agents. |

Each conversation shows its unread count. Mentions of you make the count stand out. Open a conversation's menu in the sidebar to mark it read or unread, mute it or pin it to the top.

## Create a channel {#create-a-channel}

:::steps
#### Start a channel
Select the plus button beside **Channels**, or type `/` in a message and choose **Create channel**.

#### Name it
Enter a **Channel name**, such as `app-launch`.

#### Choose who can join
Turn on **Private channel** to limit it to the people you add. Leave it off for a public channel anyone in the workspace can read.
:::

You can also create a channel for a project from the project page. That channel starts with all project members. See [Projects](/docs/workspace/projects/#linked-channel).

## Manage a channel {#manage-a-channel}

Select **Manage channel** in the channel header. You can change the **Channel name**, the **Topic** and **Private channel**, add or remove **Members**, and select **Archive channel** or **Restore channel**.

The channel creator and workspace admins manage a channel. An archived channel stays readable, but nobody can post in it until it is restored.

## Send a direct message {#direct-messages}

Select a person's name under **Chats** to open your direct conversation with them. A direct message is visible only to the two of you.

## Write a message {#write-messages}

Type in the message box and press <kbd>Enter</kbd> to send. The toolbar under the box gives you:

- **Message formatting**: **Bold**, **Italic**, **Underline**, **Link**, **Code**, **Bullet list**, **Numbered list** and **Quote**.
- **Emoji**, and **Send a GIF or sticker**. GIFs and stickers come from KLIPY and are sent as their own message.
- **Mention**, to insert `@` and pick someone or something.
- **Actions**, which inserts `/` so you can start an action such as **Create task**, **Create project**, **Schedule meeting** or **Create email** without leaving the conversation.
- **Link a task or project**, to insert a link to a record.
- **Record a voice message**.

## Mention people, channels and records {#mentions}

Type `@` to open the list of **People, skills, apps and records**:

- Type `@` and a person's name. The mention is highlighted in Chat and appears for them on Home.
- `#` and a name links a channel.
- `@` and a task key, such as `@APP-148`, links that task.

The list groups what it finds into sections: people, files, projects, channels and tasks. You can mention a folder, and browse files one folder at a time.

## Ask AI in a conversation {#mention-ai}

{{badge:Plus}} Type `@AI` in any channel or direct message to bring AI into the conversation. To ask a shared AI agent instead, mention its handle. Reply to an AI message to continue with the same agent.

AI answers in the conversation, with its mark on the message. It works only with what you can access and through the same actions you can run. When an action needs approval, AI pauses and shows **Waiting for your approval** above the message box. Only the person who asked can approve. See [Actions](/docs/workspace/actions/#ai-requests).

You can also hover any message and select **Ask AI about this message**.

> [!NOTE]
> AI is part of the Plus and Pro plans. If your workspace plan does not include AI, or AI is paused or out of tokens, your message is still sent to the channel; AI simply does not reply. See [AI usage](/docs/ai/usage/).

## Reply to a message {#replies}

Hover a message and select **Reply to message**. The message box shows **Replying to** with the original message; select **Cancel reply** to drop it. Your reply appears in the conversation with a preview of the original. Select the preview to jump to the original message.

## React to a message {#reactions}

Hover a message and choose 👍 or 🙌. Reactions show under the message with a count. Select a reaction to add yours or take it back. Reactions do not change unread counts.

## Share files and voice {#files}

Select **Attach a file or record**, then **Upload file**, or drop or paste files into the message box. A message can carry up to 5 files, up to 10 MB in total. Empty files cannot be attached.

Select an attachment to preview it. Images, audio, video, PDF, Word, Excel, CSV and plain text open inside Deer; older DOC and XLS files offer a download instead. Files you share in a conversation are also saved in its folder in [Files](/docs/workspace/files/). Only people who can read the conversation can open them there.

## Pin, edit and delete {#pin-edit-delete}

Open a message's **More** menu:

- **Pin message** pins it for everyone. Open **Pinned messages** above the conversation to jump to any pinned message.
- **Copy message** copies its text.
- **Edit message** changes the text of a message you wrote. Press <kbd>Enter</kbd> to save or <kbd>Esc</kbd> to cancel. Edited messages show **(edited)**.
- **Delete message** removes a message you wrote. Workspace owners and admins can delete any message. Deleting also removes the message's attachments from the channel folder for everyone, and cannot be undone.

## Turn a message into a task {#turn-into-task}

Hover a message and select **Turn into task**. The task form opens with the message text as the title, so you can add a project, assignees and a due date before you create it. See [Tasks](/docs/workspace/tasks/#create-a-task).

The new task shows the message under **Source**, and the message lists the tasks made from it, so you can move between them.

## Delivery and read state {#delivery-and-read-state}

**Sending.** The message box clears at once. A message that is still on its way shows dimmed, with **Sending…** or **Queued, will send automatically** when you are offline. Queued messages wait on your device, in order, and send when the connection returns, while Deer is open on that workspace. If a message fails, it shows **Not sent** with **Retry** and **Discard unsent**. Signing out removes unsent messages from the device.

**Reading.** The unread count shows messages that arrived after your last read position. A **New messages** line marks where you left off. Reading the latest messages in a conversation clears its count everywhere. Select **Mark as unread** to come back later, or **Mark as read** to clear it.

**Typing and presence.** Deer shows who is typing without sending what they type, and a dot on each avatar shows who is online. A phone icon beside a name means that person is in a call you can see.

**Notifications.** Select **Mute notifications** in **Conversation options** to stop sounds and new message notifications for a conversation. It stays in the list with its unread count. The [desktop app](/docs/get_started/desktop_app/) shows system notifications while it is running.

## Start a huddle {#huddles}

Select **Huddle** in a channel header to start a quick audio call. When a huddle is running, the channel shows **Huddle in progress** with a **Join** button. Once you join, the call moves into a small floating box that stays with you on every page. See [Calls](/docs/workspace/meetings/#calls).

## Messages moved from Pumble {#moved-messages}

Deer shows moved messages with their original timestamps and replies. If the author does not match a workspace member, their name carries the **From Pumble** mark. Moved messages do not notify members or add to unread counts. See [Move channels from Pumble](/docs/admin/move_from_pumble/).

## Chat actions {#chat-actions}

| Action | What it does | Risk |
| --- | --- | --- |
| `chat.send_message` | Sends a message, with files or a reply. | Write |
| `chat.react` | Adds or removes a reaction. | Write |
| `chat.edit_message` | Edits a message you wrote. | Write |
| `chat.delete_message` | Deletes a message. | Destructive |
| `chat.pin_message` | Pins or unpins a message. | Write |
| `chat.create_channel` | Creates a public or private channel. | Write |
| `chat.update_channel` | Updates a channel's name, topic, privacy or archive state. | Write |
| `chat.member_update` | Adds or removes a channel member. | Write |
| `chat.start_direct_message` | Opens a direct message with a member. | Write |
| `chat.mark_read` / `chat.mark_unread` | Saves your read position. | Write |
| `chat.set_muted` | Mutes or unmutes a conversation for you. | Write |
| `chat.download_attachment` | Downloads an attachment. | Read |

AI waits for approval before deleting a message or changing a channel's settings or members. See the [actions reference](/docs/developers/actions_reference/).
