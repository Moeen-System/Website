---
title: Chat
description: Talk in channels and direct messages, mention people and AI, share files, run polls and turn messages into tasks.
nav: Chat
---

Chat is where your workspace talks. Use channels for team and topic conversations, and direct messages for private ones. Your chats with AI sit in the same list.

![A member mentions AI in a chat, and it sums up what is left and creates a task](view:chat "Mention AI in a conversation to get a summary and create tasks")

## Find a conversation {#conversations}

Your conversations are in the sidebar:

| Group | What it holds |
| --- | --- |
| **Pinned** | The conversations you pinned to the top. |
| **Chats** | Your channels, direct messages and the AI chats you added. Team channels carry a **Team** badge, and **Deer Support** is here too. |

A number shows unread messages, and it stands out when someone mentions you. Right-click a conversation to mark it read or unread, mute it or pin it.

## Create a channel {#create-a-channel}

:::steps
#### Open the form
Select **New channel** beside **Chats**, or press <kbd>N</kbd> then <kbd>C</kbd>.

#### Name it
Enter a **Channel name**, such as `app-launch`.

#### Choose who can read it
Turn on **Private channel** to limit it to the people you add. Leave it off so anyone in the workspace can read it.
:::

If the channel is for a team, create it from the team's page and all team members join automatically. See [Connect a chat channel](/docs/workspace/teams/#linked-channel).

## Manage a channel {#manage-a-channel}

Select **Manage channel** in the channel header to change its name, topic, privacy or members. The channel's creator and workspace admins can do this.

**Archive channel** closes a channel without deleting it. People can still read it, but nobody can post until someone selects **Restore channel**.

## Send a direct message {#direct-messages}

Select a person's name under **Chats**. Only the two of you can see the conversation.

## Write a message {#write-messages}

Type your message and press <kbd>Enter</kbd> to send it. The buttons under the box add more:

- **Message formatting:** bold, italic, underline, links, code, lists and quotes.
- **Emoji** and **Send a GIF or sticker**.
- **Mention:** adds `@` so you can pick a person, file or record.
- **Actions:** adds `/` so you can start something without leaving the chat, such as a task, a team, a meeting or an email.
- **Attach a file or record:** uploads a file, or links a task or team.
- **Record a voice message**.

## Mention people, files and records {#mentions}

Type `@` and start writing a name. The list is grouped into people, files, teams, channels, tasks, and skills and apps.

- `@` and a person's name notifies them.
- `@` and a task key, such as `@APP-148`, links that task.
- `#` and a name links a channel.

You can also open a folder in the list and pick a file from it.

## Ask AI in a conversation {#mention-ai}

{{badge:Plus}} Type `@AI` in any channel or direct message, then your question. AI answers in the conversation, and everyone there sees the answer. To ask about one message, hover it and select **Ask AI about this message**.

AI sees only what you can see and does only what you are allowed to do. When a step needs approval, AI stops until you approve it. Nobody else can approve on your behalf. See [Approvals](/docs/ai/approvals/).

> [!NOTE]
> If your plan does not include AI, or its credits have run out, your message still reaches the channel but AI does not reply. See [AI usage](/docs/ai/usage/).

## Write faster with AI {#write-with-ai}

{{badge:Plus}} Select **Write with AI** in the message box to get help with your own message:

- **Suggest replies** offers answers to the latest messages.
- **Rewrite** improves the text you typed.
- **Summarize thread** tells you what the conversation is about.

You review the text first. Nothing is sent until you send it. Each use takes AI credits.

## Reply to a message {#replies}

Hover a message and select **Reply to message**. Your reply appears with a preview of the original, and selecting the preview takes you back to it.

## React to a message {#reactions}

Hover a message and choose an emoji. Select a reaction under a message to add yours or take it back. Reactions do not count as unread messages.

## Share files {#files}

Drop or paste files into the message box, or select **Attach a file or record** and then **Upload file**. One message can carry up to 5 files. Their total size depends on your plan:

| Plan | Limit per message |
| --- | --- |
| Free | 10 MB |
| Plus | 25 MB |
| Pro | 2 GB |

Files larger than 50 MB upload from Deer in your browser only.

Images, audio, video, PDF, Word, Excel, CSV and text files open inside Deer. Every file is also kept in the conversation's folder in [Files](/docs/workspace/files/), where only people who can read the conversation can open it.

## Send and read voice messages {#voice}

Select **Record a voice message**, speak, then send it. You can listen to it first with **Stop and review**.

{{badge:Plus}} Select **Transcribe** under a voice message to read it as text with a short **Summary**. Use **Copy text** to reuse it, or **Hide text** to close it. Voice messages stay in the chat and are not added to Files.

## Run a poll {#polls}

Ask a question and let people choose.

- **On your phone:** open the + menu in a conversation and choose **Poll**.
- **On the web:** ask AI to create it, or find the poll action in the command palette with <kbd>Ctrl</kbd> <kbd>K</kbd>, or <kbd>⌘</kbd> <kbd>K</kbd> on Mac.

Everyone in the conversation votes on the card itself. An **Anonymous** poll hides who chose what. **Close poll** ends the voting, and **Reopen poll** starts it again.

## Ask for an approval {#approval-requests}

Use an approval request when you need a clear yes or no from a colleague, for example on a price or a design. Create it the same way as a poll, and choose who can decide.

Approvers select **Approve** or **Reject**, with a comment if they want. The first decision settles the request. You can use **Withdraw request** if you no longer need it.

## Send later or snooze {#send-later}

In the [mobile app](/docs/get_started/mobile_app/), press and hold **Send** to choose when the message goes out. You can also snooze a conversation so it returns to you at a better time. On the web, ask AI to schedule a message for you.

## Use the message menu {#pin-edit-delete}

Hover a message and open **More**, or right-click it:

| Option | What it does |
| --- | --- |
| **Pin message** | Pins it for everyone under **Pinned messages**. |
| **Copy message** | Copies the text. |
| **Copy link to message** | Copies a link that opens this message. |
| **Save** | Keeps it in your [saved items](/docs/workspace/reminders/). Only you see it. |
| **Remind me about this** | Sets a reminder linked to the message. |
| **Edit message** | Changes a message you wrote. It then shows **(edited)**. |
| **Delete message** | Deletes a message you wrote and its files, for everyone. This cannot be undone. |

Owners and admins can delete anyone's messages by default. An owner can change who may edit or delete in [Roles and permissions](/docs/admin/roles_and_permissions/).

## Turn a message into a task {#turn-into-task}

Hover a message and select **Turn into task**. The form opens with the message as the title, so you only add the team, the assignee and the date.

The task keeps a link to the message, and the message shows the task.

## Know what was sent and read {#delivery-and-read-state}

- **Offline messages:** Deer keeps them on your device and sends them in order when you are back online, while Deer is open. If one fails, select **Retry**.
- **Unread messages:** the **New messages** line shows where you stopped. Use **Mark as unread** to come back to a conversation later.
- **Who is there:** a dot on a picture means the person is online, and a phone icon means they are in a call.
- **Muted conversations:** **Mute notifications** stops the alerts but keeps the unread count. See [Notifications](/docs/workspace/notifications/).

## Start a huddle {#huddles}

Select **Huddle** in the conversation header. See [Calls](/docs/workspace/calls/).

## Common questions {#questions}

:::questions
#### How long are messages kept?
Plus and Pro keep everything. The Free plan keeps team messages and their files for 60 days. Your AI chats and your conversation with Deer Support are not affected. If you move to Free, the 60 days start then, so you have time to export. See [Billing](/docs/admin/billing/).

#### Can I bring our history from Pumble?
Yes. Moved messages keep their original dates and replies, and carry the **From Pumble** mark when the author is not a member. See [Move from Pumble](/docs/admin/move_from_pumble/).

#### Can other people see my chats with AI?
No. Your AI chats are private to you, unless you mention AI in a shared conversation.
:::

## Related guides {#related}

:::cards
- [Calls](/docs/workspace/calls/) Talk instead of typing.
- [AI chats](/docs/ai/ai_chats/) Work with AI in private.
- [Notifications](/docs/workspace/notifications/) Choose what alerts you.
:::
