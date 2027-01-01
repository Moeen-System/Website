---
title: Skills
description: Save instructions that AI follows every time, share them with your workspace and use them in your requests.
nav: Skills
---

A skill is a set of reusable instructions for work you repeat: a weekly update, a meeting recap, a way of writing tasks. Instead of explaining the method every time, you save it once and ask AI to use it. Open the skills library from **Skills** in the AI message box.

A skill tells AI how to work. It never gives AI more access: AI can still do only what you can do, and sensitive actions still stop for your approval.

## What a skill contains {#what-a-skill-contains}

| Field | Limit | What it is for |
| --- | --- | --- |
| **Skill name** | 100 characters | How you and AI refer to the skill. |
| **Description** | 300 characters | Says when the skill helps. AI reads it to pick the right skill on its own. |
| **Instructions** | 6,000 characters | How AI should work when it uses the skill. |
| **Example request** | 1,000 characters | A request people can try with the skill. |
| **Sharing** | **Private** or **Workspace** | Who can see and use it. |

## Create a skill {#create-a-skill}

:::steps
#### Open Skills
On the AI page, open **Skills** in the message box and go to the skills library. Then select **New skill**.

#### Describe it
Fill in **Skill name**, **Description**, **Instructions** and **Example request**. All four are required.

#### Choose who can use it
Under **Sharing**, keep **Private** to use it yourself, or choose **Workspace** to share it with everyone.

#### Save
Save the form. The skill is enabled at once and appears in the library.
:::

Owners, admins and members can create skills. Guests cannot open Skills.

## Import a skill {#import-a-skill}

Already have instructions in a file? Select **Import skill** and choose a Markdown, TXT or JSON file with up to 6,000 characters of instructions. Review the fields, then save. Nothing is added until you do.

## Find and manage skills {#manage-skills}

The library lists every skill you can use: your own and those shared with the workspace.

- Switch between **All skills**, **Enabled** and **Disabled**.
- Use **Search skills…** to match names, descriptions and instructions.
- Sort by **Recently updated** or **Name**.

Each row shows **Status**, **Updated** and **Updated by**.

Select a skill to open its details beside the list. There you can read its **Instructions** and **Example request**, see its **Sharing**, turn it on or off with its switch, and review its **Activity**.

- **Edit** changes the skill for every future request.
- Turning the switch off (**Disabled**) keeps the instructions, but AI stops using the skill and it no longer appears when you type `@`.
- **Delete** removes the skill and its instructions. This cannot be undone. If AI deletes a skill on your behalf, it asks for your approval first.

The person who created a skill can edit, disable or delete it. Workspace owners and admins can also manage shared skills.

## Share a skill {#share-a-skill}

A **Private** skill is visible only to you. A **Workspace** skill is visible to everyone in the workspace who can open Skills, and anyone can use it.

## Use a skill with AI {#use-a-skill}

You do not have to pick a skill. AI sees the names and descriptions of the skills you can use, and loads the one that fits your request on its own, up to two per request. The reply cites the skill it used. A clear description helps AI pick the right skill. If you use Claude Code or Codex on your Mac, your skills work there too.

### Choose a skill yourself {#name-it-in-a-request}

Open **Skills** in the AI message box and pick one, or type `@` and the skill's name. Then write your request. The skill applies to that request only.

## Write a good skill {#write-a-good-skill}

- **One job per skill.** "Weekly team update" works better than "Everything for the team".
- **Write the steps in order.** AI follows a numbered list more reliably than a paragraph.
- **Say what to read.** Name the kind of records: tasks, a channel, a folder, a time range.
- **Describe the result.** Sections, order, length, and the language to write in.
- **Say when to stop and ask.** For example, when a team or person is not named.
- **Keep facts out.** Company facts belong in [workspace knowledge](/docs/ai/knowledge_base/), where they stay current for everyone.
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

**Example request**: Write the weekly update for the Mobile app team.

## Common questions {#questions}

:::questions
#### Can a skill give AI more access?
No. AI can still do only what you can do, and sensitive actions still wait for approval.

#### Who can use my skill?
Only you, unless you set **Sharing** to **Workspace**.
:::

## Related guides {#related}

:::cards
- [AI chats](/docs/ai/ai_chats/) Use a skill in a chat.
- [Workspace knowledge](/docs/ai/knowledge_base/) Give AI the facts it needs.
- [Approvals](/docs/ai/approvals/) See what waits for your decision.
:::
