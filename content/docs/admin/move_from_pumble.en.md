---
title: Move channels from Pumble
description: Bring public channels, messages, thread replies and files from Pumble into your Deer workspace.
nav: Move from Pumble
---

Bring your public channels to Deer with their messages, replies and files. You need the Plus or Pro plan {{badge:Plus}}, and to be an owner or admin. Open **Settings**, then **General**, and find **Move from another app**.

## Know what moves {#what-moves}

- The public channels you choose, with their names and topics. If Deer already has a public channel with the same name, the messages go into it. Archived channels stay archived.
- Messages with their original timestamps and their replies in order. Mentions show people's names. Moved messages do not send notifications.
- Files Deer can download within [your plan's limits](/docs/admin/billing/#file-storage). Look in the message or in the channel folder under **Files**.
- People are matched to current workspace members by email. Messages from anyone without a match show their Pumble name and the **From Pumble** mark.

Private channels and direct messages stay in Pumble. Deer does not change the contents of Pumble.

## Connect Pumble and start {#start-the-move}

1. In Pumble, install the API add-on from **Add apps**. From **API**, choose **Add API key**, then **Generate**, using an owner or admin account.
2. In Deer, choose **Connect Pumble**, paste the key into **Pumble key** and select **Continue**. Deer previews the channels that key can access before moving anything.
3. Review the public channels, select the ones you want and choose **Start the move**.

## Follow or stop the move {#follow-the-move}

The move continues in the background. Check the message and file counts for each channel, or open a channel from the report. The report gives reasons for skipped files, such as size, storage or a file that could not be downloaded. If a file could not be downloaded, refer to its copy in Pumble.

Select **Stop the move** to stop it. What already moved stays in Deer. Starting a new move for the same channels adds missing messages without duplicating existing ones. Deer stores the Pumble key encrypted and deletes it when the move finishes or stops. The move stops if the workspace loses its plan eligibility or the person who started it loses admin access.

## Common questions {#questions}

:::questions
#### Can I move private channels?
No. Private channels and direct messages stay in Pumble.

#### Will my team get hundreds of notifications?
No. Moved messages do not send notifications.

#### Can I move from Slack?
Not yet. You can request it with [Request an integration](/docs/connect/integrations/#request).
:::

## Related guides {#related}

:::cards
- [Chat](/docs/workspace/chat/) Work with your channels in Deer.
- [Members and teams](/docs/admin/members_and_teams/) Invite your team before the move.
- [Plans and billing](/docs/admin/billing/) File and storage limits.
:::
