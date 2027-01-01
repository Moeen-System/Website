---
title: Claude Code and Codex on your Mac
description: Use the Claude Code or Codex you already have on your Mac to answer your AI chats and work in your files from Deer.
nav: On your Mac
---

If you use Claude Code or Codex, you can talk to it from Deer. It runs on your Mac with your own Claude or ChatGPT account, works on every plan including Free, and uses no Deer AI credits.

## Before you start {#before-you-start}

- Install the [Deer app for Mac](/docs/get_started/desktop_app/) and sign in.
- Install Claude Code or Codex on the same Mac and sign in to it.
- Your workspace must allow it. An owner controls this with **Claude Code or Codex on own computer** in [Roles and permissions](/docs/admin/roles_and_permissions/).

## Turn it on {#turn-it-on}

:::steps
#### Open the engine picker
On the AI page in the Mac app, select the engine beside **Send**.

#### Choose your agent
Under **On this Mac**, choose Claude Code or Codex, then a model.

#### Allow it once
Send a message. The Mac asks whether agents may run for this workspace. It asks each person once in each workspace.
:::

To stop using it, choose Deer AI again. To remove the permission, select **Take back Mac access** in the picker.

## Choose how much it can do {#choose-access}

There are two modes:

- **Deer assistant** only proposes actions in Deer. It does not touch your files or run commands.
- **Full agent** works on your Mac with its own tools. It can read and edit files and run commands.

For a full agent, choose its access:

| Access on this Mac | What it means |
| --- | --- |
| **Read only** | Reads files and changes nothing. |
| **Its folder** | Edits files in its work folder only. |
| **Full access** | Works anywhere on this Mac without asking. |

> [!WARNING]
> With **Full access**, the agent can run any command and change any file without asking you. Use it only on a Mac you trust.

Inside Deer, the agent still has your permissions, and sensitive actions still wait for your [approval](/docs/ai/approvals/).

## Choose its work folder {#work-folder}

Each workspace has its own folder on your Mac, `Deer Agent`, in your home folder. To work on a project you already have, open the folder menu in the message box:

- **Choose a folder for this conversation only…** changes it for one chat.
- **Change the workspace folder…** changes it for all chats in this workspace.
- **Work on its own branch in a separate copy** lets several chats work on the same repository without getting in each other's way.

## Follow its work {#follow-its-work}

Open the agent panel beside the chat:

- **Changes** shows the files it changed, line by line.
- **Browser** opens Deer Browser. You can watch the agent use a page, take over, or point at an element to tell it about it.
- **Terminal** runs commands in the work folder, such as tests.

You can send Claude Code another message while it works. Codex reads your message after it finishes. Several chats can work at the same time.

## Follow it from the web {#from-the-web}

Open the same chat in Deer on the web to see the changes, the browser and the terminal. You can only view them. To send commands from there, turn on **Web commands** in the terminal on your Mac.

Your Mac must be on with Deer open. If it is not, choose **Answer with Deer AI**. The phone app always uses Deer AI.

## Common questions {#questions}

:::questions
#### Can my colleagues use my agent?
No. It answers only your own AI chats. Shared channels and routines keep using Deer AI.

#### Does Deer see my Claude or ChatGPT password?
No. You sign in to the agent itself on your Mac.

#### How is this different from connecting a coding agent?
Here you talk to the agent from Deer. [Connecting a coding agent](/docs/connect/mcp/#coding-agent) is the other way round: you work in your terminal and the agent reaches Deer.
:::

## Related guides {#related}

:::cards
- [Connect a coding agent](/docs/connect/mcp/) Reach Deer from your terminal.
- [Desktop app](/docs/get_started/desktop_app/) Install Deer on your Mac.
- [Approvals](/docs/ai/approvals/) See what waits for your decision.
:::
