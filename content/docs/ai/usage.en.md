---
title: Usage and limits
description: See which plans include AI, how AI credits are counted, what happens when they run out and how your workspace data is handled.
nav: Usage and limits
---

AI usage is measured in credits that the whole workspace shares. See what your plan includes, follow your usage and buy more when you need it.

## Compare plans {#plans}

| Plan | AI | Search inside files | Monthly AI credits |
| --- | --- | --- | --- |
| **Free** | 5 trial messages a month | Not included | None |
| **Plus** | Included | Not included | 50 per seat |
| **Pro** | Included | Included | 200 per seat |

The credits of every seat are pooled, so the whole team shares them. A Pro workspace with 5 seats has 1,000 credits a month, and one person can use more than 200 when others use less. Included credits do not carry over to the next month. Adding seats adds credits right away.

Trial messages on Free answer general questions without opening your workspace's records. Claude Code or Codex [on your Mac](/docs/ai/on_your_mac/) works on every plan and uses no credits. For prices, see [Plans and billing](/docs/admin/billing/).

## Buy extra credits {#buy-credits}

Owners and admins on Plus or Pro can add credits at any time:

1. Open **Settings**, then **AI control and usage**.
2. Select **Buy credits** and choose from 100 to 2,500 credits. Each costs $0.04 before tax.
3. Select **Continue to checkout**.

Your team uses the included credits first. Extra credits that are left carry over to the next month.

## Understand how usage is counted {#how-usage-is-counted}

One AI credit is one US cent of AI model cost. A typical request uses about 1 to 3 credits. A long request that reads many records or large files uses more.

Credits are worked out from tokens. A token is a small piece of text, often part of a word. AI models read tokens in and write tokens out. Writing costs more than reading: 1 credit covers about 20,000 tokens read or 4,000 tokens written.

- **What counts.** The input and output tokens that the AI model provider reports for every AI request in your workspace, from every member.
- **One request, several calls.** A single request can take several model calls: reading records, taking actions, and a final check of the answer before it is published. Each call counts.
- **Files count when AI reads them.** Text from attached files and the passages AI reads from the knowledge base count as input. So do images AI looks at.
- **What does not count.** Preparing your docs and files for [search](/docs/ai/knowledge_base/), and answers from Claude Code or Codex on your Mac. Usage is not estimated for requests where the provider reports none.
- **The month.** Usage resets with each calendar month in UTC, at 00:00 UTC on the 1st.

## See your usage {#see-your-usage}

Open **Settings** and choose **AI control and usage**. Every member can see this page.

| Item | What it shows |
| --- | --- |
| **Recorded usage since** | The start of the current month, in UTC. |
| **Input tokens** | Tokens AI read this month. |
| **Output tokens** | Tokens AI wrote this month. |
| **Model requests** | Calls made to the AI model. |
| **AI runs** | Requests people made to AI. |
| **AI credits used this month** | Credits used so far out of the workspace's monthly credits, with a bar. |
| **Effective monthly token limit** | An optional extra limit set by your admins or by Deer, or **Unlimited**. |

When the credits run out, the page tells you and shows when they renew. **Extra credits remaining** shows what is left of the credits you bought. If your admins set a token limit, a warning appears when usage reaches the alert threshold: **Usage reached this workspace's alert threshold.** At that limit it reads **The workspace reached its monthly token limit.**

Deer checks the plan when you use AI. If the workspace moves to Free, AI requests pause until it returns to Plus or Pro. Searching inside files needs Pro. See [What happens if a payment is missed](/docs/admin/billing/#missed-payments).

## Set limits for the workspace {#workspace-controls}

Workspace owners and admins can change these settings in **AI control and usage**.

:::steps
#### Set a token limit (optional)
The plan's AI credits always apply. To keep usage lower, enter a **Monthly token limit (0 for no limit)** under **Workspace controls**. If Deer also sets a limit for your workspace, the lower of the two applies. Entering 0 removes only your workspace's own limit.

#### Set the alert
Enter an **Alert threshold (%)**. It starts at 80%.

#### Pause AI if needed
Turn on **Pause AI in this workspace** to stop all AI requests for everyone.

#### Choose the approval rule
Under **Action approvals**, turn on **Require approval for AI write actions** if you want every create or edit by AI to wait for the requester's approval. See [Approvals and trust](/docs/ai/approvals/).

#### Save
Select **Save controls**.
:::

## When the credits run out {#at-the-limit}

When the workspace uses all of this month's AI credits, or reaches a token limit:

- **New requests are refused.** AI tells you whether the credits ran out or an admin's token limit was reached.
- **Your messages still arrive.** If you mention AI in a channel or direct message, the message is posted for everyone, but AI does not reply and you see a notice.
- **Running requests stop.** A request already in progress stops at its next step. Anything it finished stays done.
- **Indexing waits.** New and changed documents queue up and are indexed once AI is available again.

AI becomes available again at the start of the next UTC month, as soon as you add seats or buy credits, or as soon as a token limit is raised. A workspace admin can raise or remove the workspace's own limit. If the limit you reached is the one Deer set, [contact support](/docs/resources/support/).

> [!NOTE]
> The limit relies on the usage the provider reports after each call, so a request that is already running can finish a step that takes the workspace slightly past the limit.

When AI is paused, people see **An administrator paused AI for this workspace.** instead, and nothing runs until it is turned back on.

## How your data is handled {#privacy}

- **AI sees only what you can see.** Your requests run with your permissions. In channels and direct messages, AI uses only what everyone in the conversation can open. See [Permissions are respected](/docs/ai/knowledge_base/#permissions).
- **What leaves Deer.** To answer, Deer sends your request, the relevant conversation, and the records, passages and attachments AI needs to its AI model provider. The keys that connect to the provider stay on Deer's servers and never reach your browser.
- **Private conversations stay private.** Only you can see your AI chats.
- **Removed people leave no AI history behind.** When a member is removed from the workspace or deletes their account, their private AI conversations and the working data of their requests are erased. AI replies already posted in shared channels stay, still marked as AI.
- **Deleted sources stay deleted.** Deleting a file removes it from the index, and answers that relied on it are hidden.
- **Deleting a workspace deletes its AI data.** Conversations, requests, approvals and the index go with it.

For how Deer stores and protects workspace data in general, see [Data and privacy](/docs/admin/data_and_privacy/).

## Common questions {#questions}

:::questions
#### How many requests do I get from 50 credits?
A typical request uses 1 to 3 credits, so roughly 15 to 50 requests. Long requests and large files use more.

#### Who can see our usage?
Every member can open **AI control and usage**. Only owners and admins can change its settings.
:::

## Related guides {#related}

:::cards
- [Plans and billing](/docs/admin/billing/) Prices, seats and payment.
- [On your Mac](/docs/ai/on_your_mac/) Use your own Claude or ChatGPT account.
- [Data and privacy](/docs/admin/data_and_privacy/) How Deer protects your data.
:::
