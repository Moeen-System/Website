---
title: Security
description: Sign in safely, turn on two-step verification, manage your sessions, reset your password, and see how Deer protects your workspace.
nav: Security
---

## Sign-in methods {#sign-in-methods}

You can sign in to Deer at https://app.deerapp.co in two ways:

- **Email and password.** Choose **Continue with email**, then enter your email and password.
- **A Google, GitHub or Microsoft account.** Choose **Continue with Google**, **Continue with GitHub** or **Continue with Microsoft**. The sign-in screen shows only the providers that are turned on.

If provider sign-in cannot finish, Deer returns you to the sign-in or sign-up screen with an explanation. Try again there or choose another sign-in method.

Signing in with Google or Microsoft does not give Deer access to your mail, files or calendar. Connecting those is a separate step in **Integrations**, with its own permission request. See [Integrations](/docs/connect/integrations/).

Single sign-on with SAML and automatic provisioning with SCIM are not available in the beta.

### Passwords {#passwords}

A Deer password must be 12 to 128 characters long and include an uppercase letter, a lowercase letter, a number and a symbol.

### Email verification {#email-verification}

A new account must confirm its email address before it can sign in. Deer emails a verification link when you sign up. If it does not arrive, request another with **Send verification link**. Accepting a workspace invitation from its email link also confirms your address.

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

If you signed up with Google, GitHub or Microsoft, you can use the same steps to create a Deer password for your account.

## Two-step verification {#two-step-verification}

Two-step verification asks for a code from an authenticator app on your phone after your password, so a password alone cannot open your account. You need an app such as Google Authenticator, Microsoft Authenticator or 1Password.

:::steps
#### Open Security & sign-in
Open **Settings**, then **Security & sign-in**. Under **Two-step verification**, select **Set up**.

#### Confirm your password
Enter your **Current password** and select **Continue**.

#### Scan the code
Scan the QR code with your authenticator app. If you cannot scan it, select **Copy key** and enter the key in the app by hand. Then enter the **Code from the app** and select **Turn on**.

#### Save your backup codes
Deer shows a set of backup codes. **Copy** or **Download** them and keep them somewhere safe. Each code works once if you lose your phone, and they are not shown again.
:::

From now on, Deer asks for a code when you sign in with your password. On a device you trust, tick **Remember this device for 30 days**. If you do not have your phone, choose **Use a backup code**.

To get a fresh set of backup codes, choose **New backup codes**, enter your password and select **Create new codes**. Your old codes stop working at once. To turn the feature off, choose **Turn off** and confirm with your password. Once it is off, workspaces that require two-step verification close to you until you turn it back on.

> [!NOTE]
> Two-step verification in Deer protects password sign-in. If you only sign in with Google, GitHub or Microsoft, that account's own verification protects you. To use an authenticator app in Deer, create a Deer password first through **Forgot your password?**

### Require it for everyone {#require-two-step-verification}

Owners and admins can require two-step verification for every member of the workspace.

:::steps
#### Turn it on for yourself
Set up two-step verification on your own account first, so the workspace does not close to you.

#### Turn on the requirement
Open **Settings**, then **Security & sign-in**, and turn on **Require two-step verification**.
:::

Once it is on, members who have not set up an authenticator app cannot open the workspace. Deer asks them to turn it on to continue. Only a person can change this policy: AI and MCP clients cannot.

## Sessions and signing out {#sessions}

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
