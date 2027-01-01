---
title: Engineering
description: Connect GitHub or GitLab to follow pull requests, issues, repositories and pipelines in Deer, merge with your workspace's rules, and link code to tasks.
nav: Engineering
---

Follow your code from the same place as your tasks. Engineering shows pull requests, issues, pipelines and deployments from GitHub or GitLab, and lets you act on them.

![A pull request passing checks and review, then merged, with its task done](view:engineering "From a pull request to a finished task")

## Connect GitHub or GitLab {#connect}

Engineering shows **Connect GitHub or GitLab to start** until a provider is connected. Nothing appears before that, because Deer reads everything from your Git provider.

:::steps
#### Connect your account
A person allowed by **Connect GitHub or GitLab and configure repositories** (admins by default) connects their own GitHub or GitLab account in [Integrations](/docs/connect/integrations/).

#### Choose the organization and repositories
On the Engineering page, choose **Choose repositories**. Under **Read repositories from**, pick a GitHub organization, a GitLab group or your own account, then tick the repositories workspace members should see, up to 30. Use **Find a repository** to search. Select **Save and sync**. For team work, choose an organization: everyone in the workspace sees the repositories you choose here, and nothing else.

#### Sync
Deer reads the chosen repositories. It refreshes on its own while the page is open, and you can select **Sync now** at any time.
:::

To change the list later, choose **Choose repositories**. Only the person who connected the account can move Engineering to another organization.

Others see **Ask a workspace owner or admin to connect a provider.** Choose **Manage the account in Integrations** to change or disconnect it. Disconnecting can be undone.

## Link your own account {#link-your-account}

One person connects the repositories, but everyone can link their own username. Select **Link your GitHub account** (or GitLab), then **Link my account**. Pull requests and reviews you make there then appear under your name, and your colleagues know whose work it is. Linking does not change anyone's access.

## Find your way around {#pages}

| Page | What it shows |
| --- | --- |
| **Overview** | What needs your review, open pull requests, failing pipelines and how quickly work merges. |
| **Pull requests** | Every pull request, with **My pull requests**, **Needs my review** and **Drafts**. Use **Find a pull request…** to search. |
| **Issues** | The issues in the chosen repositories. Filter by **Open**, **Closed** or **All**, and find the ones **Without a task**. |
| **Repositories** | The chosen repositories, with their branches, languages and visibility. |
| **Pipelines** | Recent pipeline runs with their stages, status and duration. |
| **Deployments** | Each repository's environments, what is **Running now** in each, and the **Deployment history**. |

## Work on a pull request {#pull-requests}

Select a pull request to open it beside the list, with its **Changes**, **Commits**, **Checks**, **Reviewers** and **Activity**.

- **Merge pull request** merges it on GitHub or GitLab. **Merge requirements** shows what must pass first. Your provider still enforces its own reviews, checks and branch protection.
- **Close without merging** and **Reopen pull request** change its state on the provider.
- **Link a task** connects the pull request to a Deer task. Deer also links them on its own when the pull request names the task key, such as `PAY-12`. After a merge, the task moves to **Done** and the team's channel gets a note.
- **Review with AI** and **Explain with AI** open your AI conversation about the change.

## Work on an issue {#issues}

Select an issue to open it beside the list, with its labels, assignees and comments.

- **Close issue** and **Reopen issue** change it on GitHub or GitLab. You can change its assignees too.
- **Create a task for it** starts a Deer task from the issue, and **Link a task** connects it to an existing one. Finishing the task closes the issue, and closing the issue finishes the task.
- **Open at the provider** opens the issue on GitHub or GitLab.
- **Summarize with AI** opens your AI conversation about it.

## Re-run or cancel a pipeline {#pipelines}

On **Pipelines**, **Re-run** starts a run again and **Cancel run** stops one in progress, on the provider.

## Deploy and roll back {#deployments}

**Deployments** reads your repositories' environments and deployments from GitHub or GitLab on every sync. Pick a repository or keep **All repositories**.

- **Deploy** starts a deployment of a version to an environment at the provider. Deer suggests the **Latest commit that passed checks**. A production deployment first warns that it reaches customers.
- **Roll back** deploys an earlier release again. Asking **Roll back this release?** is the only confirmation, because a rollback can only be reversed with a new deployment.
- A deployment waiting for environment review shows **Approve and deploy** and **Reject**. Someone other than the person who requested it decides.
- Each deployment shows who requested it, who approved it and who deployed it, with its status, version and duration.

If you cannot deploy to an environment, Deer shows **You cannot deploy here**.

## Decide who can do what {#rules}

Owners decide how merging and pipelines work in [Roles and permissions](/docs/admin/roles_and_permissions/):

| Rule | Default | What it decides |
| --- | --- | --- |
| **Connect GitHub or GitLab and configure repositories** | Admins | Who can connect a Git provider to Engineering and set repository options. |
| **Merge pull requests** | Members | Who can merge a pull request once its requirements are met. |
| **Authors merge their own pull requests** | On | Lets the author merge their own pull request after reviewers approve. |
| **Merge without meeting requirements** | Owner | Who can merge with failing checks or missing approvals. Deer warns **You are bypassing merge requirements**. |
| **Close and assign issues** | Members | Who can close, reopen and assign issues. |
| **Run and cancel pipelines** | Members | Who can re-run or cancel a pipeline. |
| **Deploy to staging and previews** | Members | Who can deploy outside production. |
| **Deploy to production** | Admins | Who can deploy to production, approve a waiting deployment or roll back. |

An author never reviews their own pull request. Merging, deploying and rolling back are External actions, so AI and MCP clients wait for a person's approval, and none of them can be undone in Deer.

## Know the current limits {#limits}

- Merging, closing, reopening, assigning, re-running, canceling and deploying reach GitHub or GitLab. Reviews, draft changes and required approvals are kept in Deer only and are not sent to the provider yet.
- Only a person can approve or reject a waiting deployment. AI and MCP clients cannot.
- One provider account is the source for the whole workspace.

## Common questions {#questions}

:::questions
#### Why don't I see a repository?
Only the repositories chosen in **Choose repositories** appear. If an organization is missing, its owner must allow Deer on GitHub or GitLab first.

#### Do these issues also appear in Tasks?
Yes, next to your tasks. An owner can turn this off. See [Tasks](/docs/workspace/tasks/#issues).
:::

## Related guides {#related}

:::cards
- [Tasks](/docs/workspace/tasks/) Link code to the work it delivers.
- [Connect a coding agent](/docs/connect/mcp/) Let Claude Code or Codex work with your tasks.
- [Integrations](/docs/connect/integrations/) Connect GitHub or GitLab.
:::
