---
title: Skills
description: Save instructions that AI follows every time, share them with your workspace and use them in your requests.
nav: Skills
---

A skill is a set of reusable instructions for work you repeat: a weekly update, a meeting recap, a way of writing tasks. Instead of explaining the method every time, you save it once and ask AI to use it. Skills live in **Skills** in the sidebar.

A skill tells AI how to work. It never gives AI more access: AI can still do only what you can do, and sensitive actions still stop for your approval.

## What a skill contains {#what-a-skill-contains}

| Field | Limit | What it is for |
| --- | --- | --- |
| **Skill name** | 100 characters | How you and AI refer to the skill. |
| **Description** | 300 characters | One line that helps people choose it in the library and when setting up an agent. |
| **Instructions** | 6,000 characters | How AI should work when it uses the skill. |
| **Example request** | 1,000 characters | A request people can try with the skill. |
| **Sharing** | **Private** or **Workspace** | Who can see and use it. |

## Create a skill {#create-a-skill}

:::steps
#### Open Skills
Select **Skills** in the sidebar, then **New skill**.

#### Describe it
Fill in **Skill name**, **Description**, **Instructions** and **Example request**. All four are required.

#### Choose who can use it
Under **Sharing**, keep **Private** to use it yourself, or choose **Workspace** to share it with everyone.

#### Save
Save the form. The skill is enabled at once and appears in the library.
:::

Owners, admins and members can create skills. Guests cannot open Skills.

## Find and manage skills {#manage-skills}

The library lists every skill you can use: your own and those shared with the workspace.

- Switch between **All skills**, **Enabled** and **Disabled**.
- Use **Search skills…** to match names, descriptions and instructions.
- Sort by **Recently updated** or **Name**.

Each row shows **Status**, **Updated** and **Updated by**.

Select a skill to open its details beside the list. There you can read its **Instructions** and **Example request**, see its **Sharing**, turn it on or off with its switch, and review its **Activity**.

- **Edit** changes the skill for every future request.
- Turning the switch off (**Disabled**) keeps the instructions, but agents stop applying the skill and it no longer appears when you type `@`.
- **Delete** removes the skill and its instructions. This cannot be undone. If AI deletes a skill on your behalf, it asks for your approval first.

The person who created a skill can edit, disable or delete it. Workspace owners and admins can also manage shared skills.

## Share a skill {#share-a-skill}

A **Private** skill is visible only to you. A **Workspace** skill is visible to everyone in the workspace who can open Skills, and anyone can use it.

Shared [AI agents](/docs/ai/agents/) can only carry shared skills. This keeps your private instructions from reaching other people through an agent they use.

## Use a skill with AI {#use-a-skill}

There are two ways to put a skill to work.

### Attach it to an agent {#attach-to-an-agent}

Add the skill under **Skills** when you create or edit an [AI agent](/docs/ai/agents/). The agent applies it whenever it is relevant to a request. This suits skills you want used every time, such as a house style for minutes.

### Name it in your request {#name-it-in-a-request}

In any conversation with AI, type `@` and choose the skill from the list, or name it in your words. For example: "Use the Weekly team update skill for the Mobile team." AI reads the skill and follows its instructions for that request.

AI applies a skill only when you ask for it or when it is attached to the agent you are using. It does not pick up skills on its own.

**Use with AI** on a skill opens AI beside the page. Name the skill in your request so AI applies it.

Only enabled skills appear in the `@` list. Turn a disabled skill back on to use it again.

## Write a good skill {#write-a-good-skill}

- **One job per skill.** "Weekly team update" works better than "Everything for the team".
- **Write the steps in order.** AI follows a numbered list more reliably than a paragraph.
- **Say what to read.** Name the kind of records: tasks, a channel, a folder, a time range.
- **Describe the result.** Sections, order, length, and the language to write in.
- **Say when to stop and ask.** For example, when a team or person is not named.
- **Keep facts out.** Company facts belong in the [knowledge base](/docs/ai/knowledge_base/), where they stay current for everyone.
- **Do not try to skip approvals.** A line such as "do not ask for approval" has no effect. Approvals are enforced by Deer, not by instructions.
- **Test it.** Run the example request, read the result and refine the instructions.

### Example skill {#example-skill}

**Skill name**: Weekly team update

**Description**: Summarize a team's week from its tasks and channel.

**Instructions**:

```text title="Instructions"
1. Ask me which team, if I did not name one.
2. Read the team's tasks that changed in the last 7 days.
3. Read the last 7 days of the team's channel.
4. Write three sections: Done, In progress, Blocked.
5. Put the owner's name after each item. Keep each item to one line.
6. End with up to three open questions or decisions for the team.
7. Do not post the update anywhere. Show it to me first.
```

**Example request**: Write the weekly update for the Mobile team.
