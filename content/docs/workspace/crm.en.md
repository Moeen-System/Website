---
title: CRM
description: Track people, companies and deals in tables and on a pipeline board, import your existing lists and follow up with tasks.
nav: CRM
---

Keep your customers, companies and deals next to the work you do for them. Each deal has an owner from your team, and its follow-ups are ordinary tasks.

![A deal being dragged to the next column](view:crm "Drag a deal to its next stage")

## Learn the three tables {#what-crm-holds}

CRM opens in the sidebar with three tables: **Deals**, **Companies** and **People**. Each table is a list of records, and each record has columns such as **Stage**, **Value**, **Owner** or **Job title**.

| Table | One record is | Main columns |
| --- | --- | --- |
| **Deals** | A deal | **Stage**, **Value**, **Company**, **Owner**, **Expected close**, **Contacts**, **Probability %** |
| **Companies** | A company | Domain, industry, **City**, **Employees**, **Owner**, **People**, **Deals** |
| **People** | A person | Email, phone, **Job title**, company |

Deals move through the stages **Lead**, **Qualified**, **Proposal**, **Negotiation**, **Won** and **Lost**. Companies show their logo and people show their avatar.

You can also [create your own tables](#your-own-tables) for anything else you track, such as partners, suppliers or candidates.

## Add a record {#add-a-record}

:::steps
#### Open the table
Select **CRM** in the sidebar, then **Deals**, **Companies** or **People**.

#### Select the New button
Select **New deal**, **New company** or **New person** at the top of the page.

#### Enter the name and save
Every record needs a name. Fill in the other fields on the record after you add it.
:::

Have a paper business card? Scan it with the [mobile app](/docs/get_started/mobile_app/) and check the details before you save.

Deer refuses a second person with the same email or a second company with the same domain, so the table does not fill with duplicates.

## Switch between table and board {#views}

Each table opens as a **Table**. Deals can also open as a **Board**: one column per stage, with a card per deal. Drag a card to another column to change its stage. Above the table and the board, Deer shows the **OPEN**, **WEIGHTED** and **WON** totals for the deals in view. The weighted total multiplies each deal's value by its probability.

- **Search** finds records by name and other text, in Arabic or English.
- **Filter** narrows the view with conditions. Choose **All conditions** or **Any condition**.
- **Sort** orders the rows by one or more columns.
- **Group by** splits the board by a status or select column.

### Saved views {#saved-views}

Select **Save view** to keep the current search, filters, sort and layout. A view is personal until you choose **Share with workspace**. Select **Pin to sidebar** to open the view straight from the sidebar.

## Edit records {#edit-records}

Select any cell to edit it in place. Press <kbd>Enter</kbd> to save or <kbd>Esc</kbd> to cancel.

To change many records at once, tick their rows. The bar that appears offers **Edit field** to set one field on all of them, **Export CSV** and **Archive**. **Ask AI about the selection** sends the selected records to AI {{badge:Pro}}.

Archiving hides a record from views and keeps its values and links, so you can restore it. Press <kbd>⌘</kbd> <kbd>Z</kbd> to undo an archive or an edit straight away. See [Undo](/docs/get_started/navigation/#undo).

## Open a record {#record-panel}

Select a record's name to open its panel beside the table. The panel shows every field, and lets you follow up:

- **Activity**: who created and changed the record and when, including work by AI.
- **Notes**: notes from your team. Only the author can delete a note.
- **Tasks**: tasks linked to the record. Select **Follow-up task** to create one, or **Link a task** to link an existing task.
- **Attachments**: contracts, images and documents. Select **Add files** to add several at once. People who can open the table and Files can see them.

Linked companies, people and deals show on both sides. A person linked to a company appears in that company's **People** column too.

## Import a file {#import}

:::steps
#### Choose Import data
Select **Import data** on the table. You need permission to import (see [Feature rules](#rules)).

#### Upload or paste
Drop an Excel (.xlsx), CSV or TSV file of up to 5,000 rows, or paste cells copied from Excel or Google Sheets with the title row.

#### Review the columns
Deer recognises each column's type, such as names, companies, domains, emails, phone numbers, dates, amounts and team members. Check each match, rename it, choose **Skip this column**, or create a new column for it. Choose the column that holds the name: every record needs one.

#### Choose what happens to duplicates
If a record already exists with the same email, domain or name, choose **Skip it** or **Update it**.

#### Import
Keep the window open until it finishes. Deer reports how many records were added, updated and skipped.
:::

## Create your own tables and columns {#your-own-tables}

Select **New table**, on the page or in the sidebar, to create a table for anything you track. It starts with a **Name** column. Add the other columns you need with **Add column**:

Text, long text, number, currency, rating, date, checkbox, select, multi-select, status, email, phone, URL, domain, member or relationship.

A relationship column links to another table. Turn on **Allow more than one record** to link several. A matching column appears on the linked table, so the link shows from both sides.

Removing an option from a select column clears it from the records that use it. Archiving a table or a column you created hides it from records and views, and Deer keeps its data.

## Work with Apollo {#apollo}

Connect your own Apollo account from **CRM** or [Integrations](/docs/connect/integrations/) to see the contacts, companies and deals you saved there. Nothing is copied until you choose it: select the rows you want and **Add to CRM**. Records already in CRM stay as they are, and nothing changes in Apollo.

To search for new people, see [Find leads](/docs/workspace/find_leads/).

## Collect contacts from email {#contacts-from-email}

CRM can suggest people and companies from the mail your team exchanges. It is off by default. The workspace owner turns on **Contacts from email** in [Roles and permissions](/docs/admin/roles_and_permissions/#feature-rules).

- When it is on, Deer adds the people your team writes to, and their companies, after each mail sync. Only names, addresses and message counts are shared. The emails themselves stay private to their owner.
- Each member can turn **Add the people I email** off for their own mail. Turning it off removes their message counts and keeps the records.
- On a record, **Your emails** lists your own mail with that person or company. **Only you see these until you share them.** Choose **Share with team** to show one email under **Shared emails**, and **Stop sharing** to take it back.
- Records added from email that nobody has changed can be removed again with undo.

## Decide who can do what {#rules}

CRM follows your role's access to the module. The workspace owner also sets these rules in **Settings**, **Roles & permissions**:

| Rule | Default |
| --- | --- |
| **Archive records** | Members, admins and owner |
| **Edit records others added** | Members, admins and owner. People can always edit records they added. |
| **Tables and columns** | Admins and owner |
| **Import data** | Members, admins and owner |
| **Export data** | Members, admins and owner |
| **Contacts from email** | Off |

Controls you are not allowed to use are hidden. See [Feature rules](/docs/admin/roles_and_permissions/#feature-rules).

## Use AI with your customers {#ai-and-mcp}

{{badge:Plus}} Ask AI to look up a record, add one, write a note, link a task or bring in rows from a file. Its work carries the **Added by AI** mark. It waits for your [approval](/docs/ai/approvals/) before it archives a record.

Other AI apps can work with CRM through an [MCP connection](/docs/connect/mcp/) with full access.

## Common questions {#questions}

:::questions
#### Can I move my customers from Excel?
Yes. Use **Import data** with an Excel or CSV file, or paste the cells.

#### What is the difference between archiving and deleting?
Archiving hides the record and keeps its data, so you can restore it. CRM has no permanent delete for records.

#### Can I limit who sees CRM?
Yes. An admin decides which roles and members can open it in [Roles and permissions](/docs/admin/roles_and_permissions/).
:::

## Related guides {#related}

:::cards
- [Find leads](/docs/workspace/find_leads/) Look for new people and add them to CRM.
- [Tasks](/docs/workspace/tasks/) Follow up on a deal.
- [Booking links](/docs/workspace/booking_links/) Let a client choose a meeting time.
:::
