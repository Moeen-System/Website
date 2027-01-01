---
title: People
description: Keep your profile current, and run HR in People: employee records, standing pay, time off, payroll runs with payslips, and recruitment.
nav: People
---

Keep your profile current, ask for time off and see your pay. HR staff run employee records, leave, payroll and hiring from the same module.

![The employee directory with department and status](view:people "Every employee, with their department and status")

## Know the two places for people {#overview}

- **Your profile** is how colleagues see you across the workspace: your name, photo, bio and location. Every member has one.
- **People** is the HR module in the sidebar. It holds employee records, pay, time off, payroll runs and recruitment.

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

### Know what others see {#what-others-see}

Open someone's profile from a mention, from **View profile** on a chat message or conversation, or by searching for their name. A profile page shows:

- their photo and name
- **About**, with their bio
- their email address and location
- **Teams** they belong to, if you can read Teams
- **Current tasks** assigned to them that are not done, if you can read Tasks

On someone else's profile, **Send message** opens a direct message with them. See [Chat](/docs/workspace/chat/).

A profile opens in a side sheet beside the page you are on, so you do not lose your place. It shows the person's status, role, department and current tasks.

## Open the People module {#people-module}

People lists its pages in the sidebar: **Overview**, **My employment**, **Employees**, **Time off**, **Payroll** and **Recruitment**. You see the ones you have access to. Employees are workspace members: invite someone and they appear here.

### See your own employment {#my-employment}

**My employment** is yours alone. It shows your details and documents, **Annual leave left**, your **Monthly pay incl. allowances**, **My time off** and **My payslips**. A payslip appears after payday.

### Who can do what {#who-can-open-it}

Owners and admins choose who works in HR by giving a role or a person access to People in [Roles and permissions](/docs/admin/roles_and_permissions/). These rules decide the sensitive parts:

| Rule | Default | What it decides |
| --- | --- | --- |
| **Edit employee records** | Admins | Who can edit department, manager, contract and documents. |
| **See salaries** | Admins | Who can see other people's pay. Everyone always sees their own. |
| **Prepare payroll** | Admins | Who can create a payroll run, change its amounts and send it for review. |
| **Approve and pay payroll** | Owner | Who can approve a run and record it as paid. |
| **A second person approves payroll** | On | Stops the person who prepared a run from approving it themselves. |
| **Decide leave outside own team** | Admins | Who can decide leave for people they do not manage. A direct manager always decides for their team. |
| **Manage job openings** | Admins | Who can open, edit and close jobs. |
| **Move candidates between stages** | Members | Who can add, move and reject candidates. A job's hiring manager and recruiter always can. |
| **See expected salaries of candidates** | Admins | Who can see the salary a candidate asks for. |
| **Export people data** | Admins | Who can download the employee directory and payroll sheets. |

Guests have no access to People by default.

## See what needs attention {#overview-page}

**Overview** collects what needs you today: **Needs your decision** for leave and payroll waiting on you, people **Out today**, probation periods that have ended, **Headcount**, **People by department**, **Contract types**, **Net payroll this month** if you can see pay, and the **Hiring funnel** with **Open jobs** and **Interviews this week**.

## Find an employee {#employee-directory}

**Employees** lists every member as a **Directory** or an **Org chart**. Use **Find an employee…** to filter by name. Select a person to open their record, with **Details**, **Pay**, **Time off**, **Documents** and **History**.

### Edit an employee record {#edit-an-employee-record}

People who pass **Edit employee records** can change these fields on a record:

| Field | Values |
| --- | --- |
| **Title**, **Department**, **Location**, **Grade** | Free text. |
| **Manager** | Another workspace member. A person cannot manage themselves, and Deer rejects a manager chain that loops back. |
| **Contract** | **Full-time**, **Part-time** or **Contractor**. |
| **Status** | **Active**, **On leave** or **Probation**. |
| **Start date** | A date. |
| **Annual leave balance** | A whole number of days from 0 to 366. |
| **Documents** | Employment contract, national ID, passport, residency permit or certificate, each with an expiry date. Expired documents are marked **Expired**. |

Admins can also change a person's **Department** and **Workspace role** from here.

The manager you set here decides that person's leave requests. **Export CSV** downloads the directory for people who pass **Export people data**.

### Set standing pay {#standing-pay}

**Pay** holds a person's monthly pay: base pay and allowances such as housing and transport, in the workspace currency. Choose **Add pay** or **Edit pay**. Standing pay fills every new payroll run, so you enter it once. The person sees their own pay, and others see it only when **See salaries** allows them. Everyone else sees **Pay is hidden from you**.

## Manage time off {#leave}

**Time off** shows **Requests**, **Balances** and the **Team calendar**.

### Request leave {#request-leave}

:::steps
#### Choose Request leave
Select **Request leave** in **My employment** or at the top of the other People pages.

#### Fill in the request
Pick a type: **Annual**, **Sick**, **Unpaid** or **Hajj**. Set the dates, and add an optional note of up to 500 characters.

#### Submit
The request is saved as pending and appears for your manager under **Requests awaiting approval**. You get a notice when it is decided.
:::

Deer counts every calendar day from the first date to the last, including both ends and weekends. A request can be 1 to 366 days long, and it cannot overlap one of your requests that is pending or approved. You can **Cancel request** while it is pending.

### Decide a request {#decide-a-request}

A request is decided by the employee's direct manager, or by people who pass **Decide leave outside own team**. Nobody decides their own request. Choose **Approve** or **Reject**. The decision notifies the employee. A decided request can be reopened, which can be undone.

**Balances** shows each person's annual leave taken and left. The **Team calendar** shows who is out over the coming days, with requests still awaiting approval shown faded.

## Run payroll {#payroll}

Payroll runs prepare each month's pay from standing pay, let a second person check it, and record the payment.

:::steps
#### Create a run
Choose **New payroll run** and pick the **Month** and **Pay date**. Deer fills a payslip for every person on payroll from their standing pay.

#### Adjust payslips
Click any amount to change it, such as overtime, a bonus, social insurance, absence or a loan instalment, and add a **Note on the payslip** to explain why. Highlighted amounts differ from last month.

#### Send for review
Choose **Send for review**. While **A second person approves payroll** is on, someone other than the preparer must approve it. **Back to draft** returns it for changes.

#### Approve and mark as paid
Choose **Approve run**, make the bank transfer, then choose **Mark as paid**. Deer records the payment and does not move money. Marking a run as paid cannot be undone.
:::

A run moves through **Draft**, **In review**, **Approved** and **Paid**. A draft can be deleted with **Delete draft**. **Export CSV** downloads a run's payslips. Everyone can open **My payslips** to see their own.

> [!WARNING]
> Payroll in Deer is a record. It does not pay anyone, calculate tax, or produce bank files. Every view and export of payroll is recorded in the [audit log](/docs/admin/audit_log/).

## Hire people {#recruitment}

**Recruitment** follows candidates from application to hire.

- **Jobs.** Choose **New job**, set its hiring manager and recruiter, then **Publish job** to start taking candidates. A job is **Draft**, **Open**, **Paused** or **Closed**.
- **Candidates.** **Add candidate** to a job with their source, such as a referral, LinkedIn, the careers page or an agency. Move them on the **Board** by dragging, or with **Change stage**: **Applied**, **Screening**, **Interview**, **Offer**, **Hired** or **Rejected**.
- **Interviews.** **Schedule interview** as a phone screen, technical, on-site or final interview. Mark it **Done** or cancel it.
- **Scorecards.** Each interviewer writes one with **Add my scorecard**, from **Strong yes** to **Strong no**.
- **Hire.** When a candidate is hired, **Invite as member** adds them to the workspace with an employee record.

## Use AI in HR {#ai}

Buttons such as **Review the run with AI**, **Rank candidates with AI** and **Summarize the candidate with AI** open your AI conversation with that request. AI works with your own permissions, so it never sees pay or expected salaries that the rules hide from you. An MCP client reaches People only with full access, and only what you can see.

## Know the current limits {#limits}

- Payroll does not calculate tax, social insurance or entitlements. Amounts start from standing pay and are adjusted by hand.
- Leave balances and employee status are entered by hand. Approving leave does not change **Status** or reduce the balance, and Deer does not accrue leave over the year.

## Common questions {#questions}

:::questions
#### Can my colleagues see my salary?
No. Only you and the people allowed by **See salaries** can see it.

#### Does Deer pay salaries?
No. It prepares the payroll and records the payment after you make the bank transfer.

#### Who approves my leave?
Your direct manager, or someone allowed to decide leave for the whole workspace.
:::

## Related guides {#related}

:::cards
- [Members and teams](/docs/admin/members_and_teams/) Invite people to the workspace.
- [Roles and permissions](/docs/admin/roles_and_permissions/) Protect sensitive records.
- [Teams](/docs/workspace/teams/) Bring people together around work.
:::
