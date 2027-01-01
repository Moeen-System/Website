---
title: Security
description: Sign in safely, turn on two-step verification, manage your sessions, reset your password, and see how Deer protects your workspace.
nav: Security
---

Protect your account with a strong password and a second step, and see every device where you are signed in.

## Sign in {#sign-in-methods}

You can sign in to Deer at https://app.deerapp.co in two ways:

- **Email and password.** Choose **Continue with email**, then enter your email and password.
- **A Google, Apple, GitHub or Microsoft account.** Choose **Continue with** and the provider. The sign-in screen shows only the providers that are turned on.

If provider sign-in cannot finish, Deer returns you to the sign-in or sign-up screen with an explanation. Try again there or choose another sign-in method.

Signing in with Google or Microsoft does not give Deer access to your mail, files or calendar. Connecting those is a separate step in **Integrations**, with its own permission request. See [Integrations](/docs/connect/integrations/).

Single sign-on with SAML and automatic provisioning with SCIM are not available in the beta.

### Passwords {#passwords}

A Deer password has 12 to 128 characters and at least five different ones. A long phrase you can remember works well.

### Confirm your email {#email-verification}

A new account must confirm its email address before it can sign in. Deer emails you a code and a link when you sign up. Enter the code or open the link. If nothing arrives, select **Resend code and link**. Accepting a workspace invitation from its email link also confirms your address.

## Reset your password {#reset-your-password}

:::steps
#### Choose Forgot your password?
On the sign-in screen, select **Forgot your password?**

#### Enter your email
Enter your email address and select **Send reset link**. For privacy, Deer gives the same answer whether or not the address has an account.

#### Open the link
Open the link in the email. It works once.

#### Choose a new password
Enter your **New password**, confirm it and select **Save password**.
:::

After a reset, Deer signs you out on every device, including the desktop app. Sign in again with the new password.

If you signed up with another provider, you can use the same steps to create a Deer password for your account.

## Turn on two-step verification {#two-step-verification}

Add a second step after your password, so a stolen password alone cannot open your account. You can use one method or more:

| Method | How it works |
| --- | --- |
| **Code by email** | Deer emails you a code each time you sign in. It works for 10 minutes. The easiest to set up. |
| **Authenticator app** | An app such as Google Authenticator or 1Password shows a code, even offline. |
| **Phone with Face ID or fingerprint** | The Deer app confirms sign-in on that phone without a code. |

:::steps
#### Open the setting
Open **Settings**, then **Security & sign-in**. Under **Two-step verification**, select **Turn on**.

#### Confirm and choose
Enter your **Current password**, choose a **Verification method** and select **Continue**.

#### Finish the method
For email, your codes go to your account's address. For an app, scan the QR code, or select **Copy key** and enter the key by hand. Then enter the **Code from the app**.

#### Save your backup codes
Select **Copy** or **Download** and keep the codes somewhere safe. Each code works once, and they are not shown again.
:::

To add Face ID or fingerprint, open the Deer app on your phone, then **Settings**, then **Security**.

When you sign in on a device you trust, tick **Remember this device for 30 days**. If you cannot reach your email or phone, choose **Use a backup code**. For a fresh set, select **New codes**.

> [!NOTE]
> This protects password sign-in. If you sign in only with Google, Apple, GitHub or Microsoft, that account's own settings protect you. To use two-step verification in Deer, create a password first with **Forgot your password?**

### Require it for everyone {#require-two-step-verification}

Owners and admins can require it for the whole workspace. Turn it on for your own account first, then open **Settings**, **Security & sign-in** and turn on **Require two-step verification**.

Members who have not set it up cannot open the workspace until they do. AI and MCP clients cannot change this policy.

## See where you are signed in {#sessions}

| Where | How long you stay signed in |
| --- | --- |
| Browser | 30 days, renewed while you use Deer. |
| Desktop app | Until you sign out, end the session or reset your password. The app keeps its session in your computer's credential vault. |

To see where you are signed in, open **Settings**, then **Security & sign-in**. **Your active sessions** lists each browser and desktop app with the date it signed in, and marks the one you are using with **This session**. Select **Sign out session** to end any other session at once. Select **Refresh** to update the list.

To sign out of the device you are using, open the menu under your name in the sidebar and choose **Sign out**.

> [!TIP]
> If you think someone else has your password, reset it. A reset ends every session on every device.

## How Deer protects your workspace {#how-deer-protects-your-workspace}

- **One path for every change.** Every change, whether a person, AI, an MCP client or an automation makes it, runs through an action on the server. The server checks the person's role and permissions, validates the input strictly and writes an audit event. The browser is never trusted to say who you are or what role you hold.
- **Same-origin requests.** Deer accepts sign-in and data changes only from its own app, and session cookies cannot be read by page scripts.
- **Rate limits.** Sign-in, verification emails, password resets and two-step codes are rate limited to slow down guessing.
- **Invitations.** Invitation links are random, stored only in hashed form, expire after five days and can be used once, only by the invited address.
- **Files.** Files download through signed-in, permission-checked requests, and access is checked again on every download.
- **MCP tokens.** An MCP access token is shown once when you create the connection and can be revoked at any time.
- **Removal takes effect at once.** Removing a member or taking away their Chat access also disconnects them from calls.

## Report a security issue {#report-a-security-issue}

If you find a security problem in Deer, email team@deerapp.co. Include what you found, the steps to reproduce it and the address of the affected page. Please do not access or change other people's data while testing, and give us time to fix the problem before you share it publicly.

## Common questions {#questions}

:::questions
#### I lost my phone. How do I sign in?
Choose **Use a backup code** and enter one of the codes you saved, or ask for a code by email if you turned that method on.

#### I think someone knows my password. What should I do?
Reset it. A reset signs you out of every device.

#### Does Deer support SAML or SCIM?
Not yet. See the [roadmap](/roadmap/).
:::

## Related guides {#related}

:::cards
- [Data and privacy](/docs/admin/data_and_privacy/) Who can see your data.
- [Members and teams](/docs/admin/members_and_teams/) Remove access when someone leaves.
- [Audit log](/docs/admin/audit_log/) See who did what.
:::
