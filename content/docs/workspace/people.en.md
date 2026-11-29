---
title: People
description: Keep your profile current, find colleagues, maintain employment records, request and decide leave, and keep a monthly payroll register.
nav: People
---

## Profiles and the People module {#overview}

Deer has two places for people:

- **Your profile** is how colleagues see you across the workspace: your name, photo, bio and location. Every member has one.
- **People** is the HR module in the sidebar. It holds the employee directory, leave requests and the payroll register.

Profiles open from anywhere a person appears. People is a module with its own permissions, because employment records are sensitive.

## Your profile {#your-profile}

### Edit your profile {#edit-your-profile}

:::steps
#### Open your profile
Select your name at the bottom of the sidebar, then **My profile**. You can also go to **Settings**, then **My account**.

#### Choose Edit profile
On your profile page or under **Your profile** in **My account**, choose **Edit profile**.

#### Update the fields
Change **Name**, **Profile photo**, **About me** or **Location**, then save.
:::

| Field | Rules |
| --- | --- |
| **Name** | Required, up to 100 characters. |
| **Profile photo** | Optional. PNG, JPG or WebP, up to 2 MB. Deer crops it to a square. Use **Upload image**, **Change image** or **Remove**. |
| **About me** | Optional, up to 5000 characters. |
| **Location** | Optional, up to 200 characters. |

Your email address is shown in **My account**. You sign in with it and receive invitations at it, and you cannot change it from the profile form.

> [!NOTE]
> Your profile is visible to members of every workspace you join. You can edit only your own profile.

### What others see {#what-others-see}

Open someone's profile from a mention, from **View profile** on a chat message or conversation, or by searching for their name. A profile page shows:

- their photo and name
- **About**, with their bio
- their email address and location
- **Teams** they belong to, if you can read Teams
- **Current tasks** assigned to them that are not done, if you can read Tasks

On someone else's profile, **Send message** opens a direct message with them. See [Chat](/docs/workspace/chat/).

## The People module {#people-module}

People has three views: **Directory**, **Leave** and **Payroll**. **Request leave** is always at the top of the page.

### Who can open it {#who-can-open-it}

Access follows workspace roles. Owners and admins can change these defaults per role or per member in [Roles and permissions](/docs/admin/roles_and_permissions/).

| Role | Default access to People |
| --- | --- |
| Owner | Full access, including payroll. |
| Admin | Full access, including payroll. |
| Member | Read the directory, request leave, decide requests from people they manage. |
| Guest | No access. People does not appear in the sidebar. |

## Employee directory {#employee-directory}

**Directory** lists every member of the workspace. Use **Find an employee…** to filter by name. The table shows each person's **Department**, **Manager**, **Location**, **Contract**, **Status**, **Start date** and **Leave balance**.

A leave balance is visible only to people who can edit employee records, to the employee and to their manager. Everyone else sees a dash.

If you can invite members, **Invite member** appears on this view. See [Members and teams](/docs/admin/members_and_teams/).

### Edit an employee record {#edit-an-employee-record}

People with write access to People (owners and admins by default) see an edit button on each row, **Edit employee record**. It opens **Save employee record** with these fields:

| Field | Values |
| --- | --- |
| **Department** | Free text, up to 100 characters. |
| **Location** | Free text, up to 100 characters. |
| **Manager** | Another workspace member. A person cannot manage themselves, and Deer rejects a manager chain that loops back. |
| **Contract** | **Full-time**, **Part-time** or **Contractor**. |
| **Status** | **Active**, **On leave** or **Probation**. |
| **Start date** | A date. |
| **Leave balance in days** | A whole number from 0 to 366. |

The manager you set here decides that person's leave requests.

> [!IMPORTANT]
> Deer does not update these fields for you. Approving leave does not change **Status** to **On leave** or reduce **Leave balance**. Update the record yourself.

## Leave {#leave}

**Leave** shows two counts at the top: **Awaiting your decision** and **Out today**. Below them are **Requests awaiting approval** and **History**.

You see your own requests and the requests you are allowed to decide. You do not see other people's requests.

### Request leave {#request-leave}

:::steps
#### Choose Request leave
The button is at the top of every People view.

#### Fill in the request
Pick a **Leave type**: **Annual**, **Sick**, **Unpaid** or **Hajj**. Set **From** and **To**, and add an optional **Note** of up to 500 characters.

#### Submit
The request is saved as **Pending** and appears for your manager and for People editors under **Requests awaiting approval**.
:::

Deer counts every calendar day from **From** to **To**, including both ends and weekends. A request can be 1 to 366 days long, and it cannot overlap one of your requests that is pending or approved.

### Decide a request {#decide-a-request}

A request can be decided by the employee's assigned manager, or by anyone with write access to People. Nobody can decide their own request.

Choose **Approve** or **Reject** on the request. The decision is final: a decided request moves to **History** with the status **Approved** or **Rejected** and cannot be decided again.

## Payroll {#payroll}

**Payroll** is a monthly register of amounts you enter. It is available only to owners and admins who also hold admin access to People. Others see **Payroll is available to owners and admins**.

:::steps
#### Pick the month
Set **Payroll month**.

#### Show the register
Choose **Show payroll** to load that month's records. Choose **Hide payroll** to hide the amounts again.

#### Add or edit a record
Choose **Add payroll record**, or the edit button on a row. Pick the **Employee**, a **Currency** (USD, SAR, JOD or AED), and enter **Base pay**, **Allowances** and **Deductions**.
:::

Deer calculates **Net pay** as base pay plus allowances minus deductions. Deductions cannot exceed base pay plus allowances. One person has one record per month, so saving again replaces it.

**Export CSV** downloads the month's register with the employee, currency, base pay, allowances, deductions and net pay.

> [!WARNING]
> Every view and export of payroll is recorded in the [audit log](/docs/admin/audit_log/) under your name. Amounts stay hidden until you choose **Show payroll**.

Payroll in Deer is a record. It does not pay anyone, calculate tax or social insurance, or produce bank files or payslips.

## Actions {#actions}

Everything in People runs through actions, with a permission check and an audit record. See [Actions](/docs/workspace/actions/).

| Action | What it does | Risk |
| --- | --- | --- |
| `profiles.update` | Updates your name, photo, bio and location. | Write |
| `hr.save_employee` | Adds or edits a member's employment details. | Write |
| `hr.request_leave` | Submits a leave request for yourself. | Write |
| `hr.decide_leave` | Approves or rejects a pending leave request. | Write |
| `hr.save_payroll` | Saves the payroll amounts for one person and month. | Write |
| `hr.read_payroll` | Loads or exports a month's payroll and audits it. | Read |

## Limits in the current beta {#limits}

- People actions are done by people in the interface. AI agents and MCP clients cannot be granted access to People records or payroll.
- Leave balances, employee status and payroll amounts are entered by hand. Deer does not calculate entitlements or accruals.
