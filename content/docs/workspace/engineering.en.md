---
title: Engineering
description: Connect GitHub or GitLab to follow pull requests, repositories and pipelines in Deer, merge with your workspace's rules, and link code to tasks.
nav: Engineering
---

Engineering brings your Git work into the workspace. It reads repositories, pull requests, checks and pipelines from GitHub or GitLab, so engineers can review and merge next to the tasks and chats the work belongs to.

## Connect GitHub or GitLab {#connect}

Engineering shows **Connect GitHub or GitLab to start** until a provider is connected. Nothing appears before that, because Deer reads everything from your Git provider.

:::steps
#### Connect your account
A person allowed by **Connect GitHub or GitLab and configure repositories** (admins by default) connects their own GitHub or GitLab account in [Integrations](/docs/connect/integrations/).

#### Use it for Engineering
On the Engineering page, choose **Use for Engineering**. The connected account becomes the workspace's source.

#### Sync
Deer reads the repositories, pull requests and pipelines that account can access. Select **Sync now** at any time. The page shows when the last sync failed.
:::

Others see **Ask a workspace owner or admin to connect a provider.** Choose **Manage the account in Integrations** to change or disconnect it. Disconnecting can be undone.

## The Engineering pages {#pages}

| Page | What it shows |
| --- | --- |
| **Overview** | What needs your review, open pull requests, failing pipelines and how quickly work merges. |
| **Pull requests** | Every pull request, with **My pull requests**, **Needs my review** and **Drafts**. Use **Find a pull request…** to search. |
| **Repositories** | The repositories the connected account can access, with their branches, languages and visibility. |
| **Pipelines** | Recent pipeline runs with their stages, status and duration. |
| **Deployments** | Environments and deployment history {{badge:Soon}}. |

## Work on a pull request {#pull-requests}

Select a pull request to open it beside the list, with its **Changes**, **Commits**, **Checks**, **Reviewers** and **Activity**.

- **Merge pull request** merges it on GitHub or GitLab. **Merge requirements** shows what must pass first. Your provider still enforces its own reviews, checks and branch protection.
- **Close without merging** and **Reopen pull request** change its state on the provider.
- **Link a task** connects the pull request to a Deer task, so the task shows its code and the pull request shows its task.
- **Review with AI** and **Explain with AI** open your AI conversation about the change.

On **Pipelines**, **Re-run** starts a run again and **Cancel run** stops one in progress, on the provider.

## Owner rules {#rules}

Owners decide how merging and pipelines work in [Roles and permissions](/docs/admin/roles_and_permissions/):

| Rule | Default | What it decides |
| --- | --- | --- |
| **Connect GitHub or GitLab and configure repositories** | Admins | Who can connect a Git provider to Engineering and set repository options. |
| **Merge pull requests** | Members | Who can merge a pull request once its requirements are met. |
| **Authors merge their own pull requests** | On | Lets the author merge their own pull request after reviewers approve. |
| **Merge without meeting requirements** | Owner | Who can merge with failing checks or missing approvals. Deer warns **You are bypassing merge requirements**. |
| **Run and cancel pipelines** | Members | Who can re-run or cancel a pipeline. |
| **Deploy to staging and previews** | Members | Who can deploy outside production. |
| **Deploy to production** | Admins | Who can deploy to production, approve a waiting deployment or roll back. |

An author never reviews their own pull request. Merging, deploying and rolling back are External actions, so an AI agent or an MCP client that asks for one stops for a person's approval, and none of them can be undone in Deer.

## Limits in the current beta {#limits}

- Merging, closing, reopening, re-running and cancelling go to GitHub or GitLab. Reviews, draft changes, required approvals and deployments are kept in Deer only and are not sent to the provider yet.
- One provider account is the source for the whole workspace.

## Actions {#actions}

| Action | What it does | Risk |
| --- | --- | --- |
| `engineering.connect_source` | Connects a GitHub or GitLab account as the workspace source. | External |
| `engineering.disconnect_source` | Disconnects the Git provider from Engineering. | Write |
| `engineering.sync` | Reads repositories, pull requests and pipelines from the provider. | Read |
| `engineering.merge_pull` | Merges a pull request on the provider. | External |
| `engineering.close_pull`, `engineering.reopen_pull` | Closes or reopens a pull request on the provider. | Write |
| `engineering.link_task` | Links a pull request to a task. | Write |
| `engineering.rerun_pipeline`, `engineering.cancel_pipeline` | Re-runs or cancels a pipeline on the provider. | Write |

:::cards
- [Tasks](/docs/workspace/tasks/) Link pull requests to the work they deliver.
- [Integrations](/docs/connect/integrations/) Connect GitHub or GitLab.
- [Roles and permissions](/docs/admin/roles_and_permissions/) Decide who merges and deploys.
:::
