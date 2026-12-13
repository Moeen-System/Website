---
title: Engineering
description: Connect GitHub or GitLab to follow pull requests, issues, repositories and pipelines in Deer, merge with your workspace's rules, and link code to tasks.
nav: Engineering
---

Engineering brings your Git work into the workspace. It reads repositories, pull requests, issues, checks and pipelines from GitHub or GitLab, so engineers can review and merge next to the tasks and chats the work belongs to.

## Connect GitHub or GitLab {#connect}

Engineering shows **Connect GitHub or GitLab to start** until a provider is connected. Nothing appears before that, because Deer reads everything from your Git provider.

:::steps
#### Connect your account
A person allowed by **Connect GitHub or GitLab and configure repositories** (admins by default) connects their own GitHub or GitLab account in [Integrations](/docs/connect/integrations/).

#### Choose the organization and repositories
On the Engineering page, choose **Choose repositories**. Under **Read repositories from**, pick a GitHub organization, a GitLab group or your own account, then tick the repositories workspace members should see, up to 30. Use **Find a repository** to search. Select **Save and sync**. For team work, choose an organization: everyone in the workspace sees the repositories you choose here, and nothing else.

#### Sync
Deer reads the chosen repositories with their pull requests, issues and pipelines. Select **Sync now** at any time. The page shows when the last sync failed.
:::

To change the list later, choose **Choose repositories**. Only the person who connected the account can move Engineering to another organization.

Others see **Ask a workspace owner or admin to connect a provider.** Choose **Manage the account in Integrations** to change or disconnect it. Disconnecting can be undone.

## The Engineering pages {#pages}

| Page | What it shows |
| --- | --- |
| **Overview** | What needs your review, open pull requests, failing pipelines and how quickly work merges. |
| **Pull requests** | Every pull request, with **My pull requests**, **Needs my review** and **Drafts**. Use **Find a pull request…** to search. |
| **Issues** | The issues in the chosen repositories. Filter by **Open**, **Closed** or **All**, and find the ones **Without a task**. |
| **Repositories** | The chosen repositories, with their branches, languages and visibility. |
| **Pipelines** | Recent pipeline runs with their stages, status and duration. |
| **Deployments** | Each repository's environments, what is **Running now** in each, and the **Deployment history**. |

## Work on a pull request {#pull-requests}

Open a pull request to read its Markdown description with headings, checklists, images and code blocks. The side panel also shows changes, commits, checks, reviewers and activity.

- **Merge pull request** merges it on GitHub or GitLab. **Merge requirements** shows what must pass first. Your provider still enforces its own reviews, checks and branch protection.
- **Close without merging** and **Reopen pull request** change its state on the provider.
- **Link a task** connects the pull request to a Deer task, so the task shows its code and the pull request shows its task.
- **Review with AI** and **Explain with AI** open your AI conversation about the change.

## Work on an issue {#issues}

Select an issue to open it beside the list, with its labels, assignees and comments.

- **Create a task for it** starts a Deer task from the issue, and **Link a task** connects it to an existing one. The task panel then shows the issue, and **Unlink task** removes the link.
- Close or reopen an issue in Deer with permission to edit issues. **Open at the provider** takes you to its original record. In [Tasks](/docs/workspace/tasks/#repository-issues) you can also change the provider assignees.
- **Summarize with AI** opens your AI conversation about it.

## Pipelines {#pipelines}

On **Pipelines**, **Re-run** starts a run again and **Cancel run** stops one in progress, on the provider.

## Deployments {#deployments}

**Deployments** reads your repositories' environments and deployments from GitHub or GitLab on every sync. Pick a repository or keep **All repositories**.

- **Deploy** starts a deployment of a version to an environment at the provider. Deer suggests the **Latest commit that passed checks**. A production deployment first warns that it reaches customers.
- **Roll back** deploys an earlier release again. Asking **Roll back this release?** is the only confirmation, because a rollback can only be reversed with a new deployment.
- A deployment waiting for environment review shows **Approve and deploy** and **Reject**. Someone other than the person who requested it decides.
- Each deployment shows who requested it, who approved it and who deployed it, with its status, version and duration.

If you cannot deploy to an environment, Deer shows **You cannot deploy here**.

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

- Merging, closing, reopening, re-running, cancelling and deployments go to GitHub or GitLab. Reviews, draft changes and required approvals are kept in Deer only and are not sent to the provider yet.
- Only a person can approve or reject a waiting deployment. AI and MCP clients cannot.
- One provider account is the source for the whole workspace.

## Actions {#actions}

| Action | What it does | Risk |
| --- | --- | --- |
| `engineering.connect_source` | Connects a GitHub or GitLab account as the workspace source. | External |
| `engineering.disconnect_source` | Disconnects the Git provider from Engineering. | Write |
| `engineering.sync` | Reads the chosen repositories with their pull requests, issues and pipelines. | Read |
| `engineering.merge_pull` | Merges a pull request on the provider. | External |
| `engineering.close_pull`, `engineering.reopen_pull` | Closes or reopens a pull request on the provider. | Write |
| `engineering.browse_source` | Lists your account, its organizations or groups, and an owner's repositories. | Read |
| `engineering.choose_repos` | Changes the organization and repositories Engineering reads. | Write |
| `engineering.link_task` | Links a pull request to a task. | Write |
| `engineering.set_issue_state` | Closes or reopens the issue at the provider. | Write |
| `engineering.set_issue_assignees` | Updates assignees at the provider. | Write |
| `engineering.link_issue` | Links an issue to a task. | Write |
| `engineering.rerun_pipeline`, `engineering.cancel_pipeline` | Re-runs or cancels a pipeline on the provider. | Write |
| `engineering.deploy` | Deploys a version to an environment on the provider. | External |
| `engineering.rollback` | Deploys an earlier release again. | External |
| `engineering.decide_deployment` | Approves or rejects a deployment waiting for review, on the provider. | External |

:::cards
- [Tasks](/docs/workspace/tasks/) Link pull requests to the work they deliver.
- [Integrations](/docs/connect/integrations/) Connect GitHub or GitLab.
- [Roles and permissions](/docs/admin/roles_and_permissions/) Decide who merges and deploys.
:::
