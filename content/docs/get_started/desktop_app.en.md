---
title: Desktop app
description: Install Deer on macOS or Windows, sign in, turn on system notifications and keep the app up to date.
nav: Desktop app
---

The Deer desktop app opens the same workspace as the web app, in its own window. Your screens, actions, permissions and data are the same in both. The desktop app adds system notifications, a sign-in that lasts, and a few native touches.

## What the desktop app adds {#what-it-adds}

- **System notifications** for new messages, even when Deer is hidden. See [Notifications](#notifications).
- **Stay signed in.** The app keeps you signed in until you sign out, end the session or reset your password. Your session is stored in the device's credential vault: Keychain on macOS, Credential Manager on Windows.
- **Separate windows.** Choose **Popover peek** for the side panel and it opens in its own window that you can move anywhere.
- **Refresh page** in the page header.
- **Calls that float.** A call you join floats in a small box outside the Deer window, so it stays visible over other apps. Full screen opens in its own window. See [Calls](/docs/workspace/meetings/#calls).
- **A window that fits.** Deer opens with a window that fills most of the screen height each time you start it.
- **Reconnects by itself.** If Deer's server restarts while you work, the app shows Deer's own screen and reconnects on its own, instead of an error page.
- **A clean title bar on macOS.** The workspace button sits on the same row as the sidebar button, and the window buttons appear when you point at the end of that row.
- **On macOS**, a **Transparent sidebar** with five looks (**Balanced**, **Clear**, **Focus**, **Warm**, **Cool**) and an **App icon color** for the Dock (**Black**, **White** or **Blue**). Find both in **Settings**, under **Appearance & language**.

Deer asks for the microphone, camera or screen only when you turn one on, never at launch.

## Platforms {#platforms}

| Platform | Installer |
| --- | --- |
| macOS on Apple silicon | `.dmg` disk image |
| Windows, 64-bit | Installer for your user account |

A Linux build is not available. On any other device, use Deer in the browser at [app.deerapp.co](https://app.deerapp.co).

## Install {#install}

:::steps
#### Download
Open the [download section](/#download) of the Deer website and choose the build for your device.

#### Install on macOS
Open the `.dmg` and drag Deer into **Applications**, then open it from there.

#### Install on Windows
Run the installer. It installs Deer for your user account and adds the Microsoft WebView2 runtime if your PC needs it.
:::

> [!WARNING]
> The beta installers are not yet signed with an Apple or Microsoft publisher certificate. Your system may warn about an unknown publisher or block the first launch. Only install Deer from the Deer website, and do not turn off your system's security protections.

## Sign in {#sign-in}

When Deer starts, it shows **Connecting to Deer…** and then opens your workspace. The app needs an internet connection. If it cannot connect, check your connection and select **Retry**.

- **With email and password**, sign in inside the app. If you are asked to verify your email, the link in your inbox brings you back to the app.
- **With Google, GitHub or Microsoft**, Deer opens your browser to finish signing in, then returns you to the app.
- **With an invitation**, the invitation email can open the app directly. You still accept the invitation with the invited address.

To see how long you stay signed in, open **Settings**, then **Security & sign-in**.

## Notifications {#notifications}

:::steps
#### Open the settings
Go to **Settings**, then **Notifications**, then **Desktop notifications**.

#### Turn on system notifications
Switch on **System notifications**. Your system may ask you to allow notifications from Deer.

#### Send a test
Select **Send a test**. If nothing appears, select **System settings** and allow Deer there, and check that Focus or Do Not Disturb is off.
:::

Alerts appear when you are in another app, on another page, or when Deer's window is hidden. Your current conversation and muted conversations do not alert. Click an alert to open its conversation.

Message details are hidden by default. Switch on **Message previews in notifications** to show the sender and the text. Your system decides whether alerts show on the lock screen.

> [!NOTE]
> Notifications arrive only while Deer is running. On macOS, closing the window hides Deer and keeps alerts working. Click the Dock icon to bring it back. Quit fully with <kbd>⌘</kbd> <kbd>Q</kbd>, and alerts stop until you open it again.

## Use a coding agent on your Mac {#mac-agent}

If your workspace role allows it and Claude Code or Codex is installed on your Mac, open your private AI chat. In the engine picker, choose **On this Mac** and select the agent and its permissions. Assistant mode uses Deer tools. Full agent mode can work on files in its working folder and attach the result to the reply. Local requests use no Deer AI credits. See [On your Mac](/ai/mac/).

## Updates {#updates}

Deer updates in two ways:

- **Workspace updates** arrive automatically, as they do on the web. They apply between edits and calls without discarding your work.
- **App updates** change the desktop app itself. Deer checks for them while it runs. When one is available, **Update Deer** appears at the bottom of the sidebar.

Select **Update Deer** in the sidebar, or open **Settings**, then **Changelog**. When an update is ready, Changelog shows **Update available:** with the version and one **Update and restart** button. Deer downloads the update with a progress bar, verifies it, installs it and opens again in one step. If a step fails, select **Try again**.

Deer will not restart while you have a draft, an open form or an active call. Save or close your work first.

Older installers need one manual upgrade before in-app updates work. If Deer says **This older installer needs one manual upgrade to enable in-app updates.**, download the current build from the [download section](/#download) and install it over your current app. Your account and workspace data stay in the cloud.

See [Releases](/docs/resources/releases/) for how versions work.
