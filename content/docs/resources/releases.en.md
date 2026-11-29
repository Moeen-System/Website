---
title: Releases
description: How Deer numbers its versions, what beta means today, where to read what changed and how updates reach the web and desktop apps.
nav: Releases
---

Deer ships often. This page explains how to read a version number, what to expect from the beta and how new versions reach you.

## Beta status {#beta-status}

Deer is in a **cloud beta**. That means:

- Your account, workspaces and work are saved in the cloud and shared with the people you work with.
- Features change and improve from one release to the next.
- Some areas are still being built. They are listed on the [roadmap](/roadmap/) and marked {{badge:Soon}} in these docs.
- A screen that is not connected yet is labeled as a **Preview**, and changes you make there are not saved.

The sidebar shows a **Beta** badge with the version you are running.

## Version numbers {#version-numbers}

Deer uses `0.x` versions until its first stable release, 1.0.0. A version looks like this:

```bash
0.43.2-beta.1
```

| Part | Example | When it changes |
| --- | --- | --- |
| Major | `0` | Stays at 0 until the stable 1.0.0 release. |
| Minor | `43` | A release that adds features. |
| Patch | `2` | A release that only fixes problems. |
| Pre-release | `beta.1` | Marks a beta build. |

So a jump from `0.43.2` to `0.44.0` brings new features, and a jump from `0.43.1` to `0.43.2` brings fixes.

## Find your version {#find-your-version}

Look at the badge near the bottom of the sidebar, just above **Upgrade** or **Settings**. Select it to open **Settings**, then **Changelog**. The **Deer version** card there shows the version you are running.

When you report a problem, include this version. See [Support](/docs/resources/support/#report-a-bug).

## What changed and what is next {#changelog-and-roadmap}

- **Changelog** lists new features, improvements and fixes in each release. Read it on the [changelog page](/changelog/) or inside Deer in **Settings**, under **Changelog**.
- **Roadmap** shows what is being built now, what is next and what is done. Read it on the [roadmap page](/roadmap/) or in **Settings**, under **Roadmap**.

## How updates reach you {#how-updates-reach-you}

### On the web {#web-updates}

The web app updates itself. When a new version is published, Deer applies it between your edits and calls, so a draft or an active call is not interrupted. You do not need to install anything.

### In the desktop app {#desktop-updates}

The desktop app receives the same workspace updates automatically. Changes to the app itself, such as new system features, come as an app update:

1. Deer checks for app updates while it runs. When one is available, **Update Deer** appears at the bottom of the sidebar.
2. Select it to download and verify the update.
3. Select **Restart to update**. Deer installs it and opens again.

You can also check manually in **Settings**, under **Changelog**, with **Check desktop updates**. Older installers need one manual upgrade first. See [Desktop app](/docs/get_started/desktop_app/#updates).

> [!NOTE]
> A version only changes when you update. An open window or an installed app keeps showing its own version until the update is applied.
