---
title: MCP
description: Connect Claude Code, Codex, Claude Desktop, Cursor or another MCP client to your Deer workspace so it can work in Deer under your identity and permissions.
nav: MCP
---

Use Deer from Claude Code, Codex, Cursor or another AI client. It can read your tasks and docs, or do almost everything you can do in Deer if you give it full access. MCP works on every plan and uses no Deer AI credits.

![MCP settings with the server endpoint and client configuration](view:mcp "Copy the endpoint and configuration into your client")

## How it works {#what-mcp-is}

The Model Context Protocol (MCP) is an open standard that lets an AI client use tools in another product. Each workspace has its own MCP server.

Every MCP tool is a Deer action. The client goes through the same permission check as the interface, its changes carry the client's mark, and each call is recorded in the [audit log](/docs/admin/audit_log/). Destructive requests stop until you approve them in Deer.

A connection always acts as the person who created it. It can never do more than that person can do in the workspace, and it can do less: you choose its access when you create it.

## Before you start {#before-you-start}

- **Who can create a connection.** Workspace owners, and admins unless an owner has restricted their MCP access. Members and guests cannot open MCP settings.
- **Task access.** You need permission to read tasks. To let a client change tasks, you need permission to change tasks yourself.
- **A compatible client.** The client must support remote MCP servers over Streamable HTTP and let you set an `Authorization` header with a bearer token.
- **A limit.** A workspace can have up to 30 active connections at a time.

## Connect a coding agent {#coding-agent}

To work in Deer from Claude Code, Codex or another agent, give it full access in one step:

:::steps
#### Open Connect a coding agent
Choose **Connect a coding agent** from the title menu of the AI side sheet, or on the MCP settings page.

#### Choose the agent
Pick **Claude Code**, **Codex** or **Other MCP client**, and give the **Connection name** you will recognise later.

#### Create the connection
Select **Create connection**. Deer shows the setup for that agent once: a `claude mcp add` command for Claude Code, or a `codex mcp add` command and a `DEER_MCP_TOKEN` variable for Codex. Copy it into your terminal. **Save the access token now. It is shown once.**
:::

The agent reaches the same actions as Deer AI, as you and within your permissions. It waits for your approval in **Activity** before it sends, deletes, or changes settings or access, and the audit log labels its work as MCP. Revoke the connection at any time in MCP settings. Creating one needs MCP settings access, like any connection.

## Create a connection {#create-a-connection}

:::steps
#### Open MCP settings
Open **Settings**, then select **MCP** under **Workspace**. The **Connections** tab shows the **Server endpoint** for this workspace.

#### Start a new connection
Select **New connection**.

#### Name the client
Enter a **Client name** you will recognise later, for example the app and the device: `Cursor - work laptop`. Up to 80 characters.

#### Choose the access
Under **Access**, choose **Full Deer access** to let the client do anything you can do in Deer, within the same limits as Deer AI. For less, choose **Read tasks** to let the client list tasks, or **Read and write tasks** to let it create, edit, assign, comment on and delete tasks too.

#### Choose the docs access
Under **Docs access**, keep **No access**, or choose **Read** or **Read & write**. The client reads and writes only the docs you can open.

#### Create it
Select **Create connection**. Deer shows the **Client configuration** with a new access token.

#### Save the configuration now
Select **Copy configuration** and paste it into your client. The token is shown once. Deer keeps only a fingerprint of it and cannot show it again. Select **Done** when you have saved it.
:::

> [!IMPORTANT]
> If you lose the token, revoke the connection and create a new one. There is no way to recover a token.

## Understand the configuration {#client-configuration}

The configuration Deer gives you has this shape:

```json
{
  "mcpServers": {
    "moeen": {
      "url": "<workspace-mcp-url>",
      "headers": {
        "Authorization": "Bearer <token>"
      }
    }
  }
}
```

- `<workspace-mcp-url>` is the **Server endpoint** shown in MCP settings. It has the form `https://app.deerapp.co/api/mcp/<workspace-id>`. Select **Copy URL** to copy it.
- `<token>` is the access token from the dialog. Tokens start with `mn_mcp_`.
- `moeen` is only the name your client shows for the server. You can rename it.

The **Client configuration** card on the **Connections** tab shows the same shape with a hidden token, so you can copy the structure again later. Insert your saved token into it.

## Add Deer to your client {#add-to-your-client}

Each client stores MCP servers in its own settings file. Use the tab for your client.

:::tabs
@@ Claude Desktop
Claude Desktop starts MCP servers from its configuration file. To reach a remote server with a bearer header, it can use the open source `mcp-remote` bridge, which needs Node.js on your computer.

Open Claude Desktop, go to **Settings**, then **Developer**, and select **Edit Config**. Add Deer under `mcpServers`:

```json title="claude_desktop_config.json"
{
  "mcpServers": {
    "moeen": {
      "command": "npx",
      "args": [
        "-y",
        "mcp-remote",
        "<workspace-mcp-url>",
        "--header",
        "Authorization:${DEER_AUTH_HEADER}"
      ],
      "env": {
        "DEER_AUTH_HEADER": "Bearer <token>"
      }
    }
  }
}
```

Save the file and restart Claude Desktop. The Deer tools appear in the tools menu of a new chat.
@@ Cursor
Cursor connects to remote servers directly. Add Deer to `~/.cursor/mcp.json` for all projects, or to `.cursor/mcp.json` in one project:

```json title="mcp.json"
{
  "mcpServers": {
    "moeen": {
      "url": "<workspace-mcp-url>",
      "headers": {
        "Authorization": "Bearer <token>"
      }
    }
  }
}
```

Open Cursor's MCP settings and check that the server shows its tools. Do not commit a project `mcp.json` that contains a token.
@@ Streamable HTTP
Any client that speaks MCP over Streamable HTTP can connect. Send JSON-RPC messages with `POST` to the workspace URL with these headers:

```http
POST /api/mcp/<workspace-id> HTTP/1.1
Host: app.deerapp.co
Authorization: Bearer <token>
Content-Type: application/json
Accept: application/json, text/event-stream
```

Clients normally start with `initialize`. Deer keeps no session between requests, so you can also call `tools/list` directly:

```bash
curl -s <workspace-mcp-url> \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list"}'
```

Deer answers each request with a single JSON response. Protocol details are in the [API page](/docs/developers/api/#mcp-endpoint).
:::

> [!NOTE]
> Client settings screens change often. If a client does not show Deer's tools, check that it supports Streamable HTTP and custom headers, and that the token and URL were pasted in full.

## Choose what it can do {#what-it-can-do}

| Access | Tools the client sees |
| --- | --- |
| **Read tasks** | `tasks.list` |
| **Read and write tasks** | `tasks.list`, `tasks.create`, `tasks.update`, `tasks.set_status`, `tasks.assign`, `tasks.add_comment`, `tasks.set_subtask`, `tasks.delete` |

| Docs access | Tools the client sees |
| --- | --- |
| **No access** | None |
| **Read** | `knowledge_search`, `read_document`, `docs.list`, `docs.get`, `docs.versions`, `docs.version`, `docs.comments`, `docs.comment` |
| **Read & write** | The read tools, plus `docs.create`, `docs.update` and `docs.restore_version` |

`knowledge_search` searches your docs, and your files too on Pro {{badge:Pro}}. Adding a comment needs commenter access to the doc, and editing needs editor access. Moving, sharing and archiving docs are not available to a tasks and docs connection.

A **Full Deer access** connection sees every action Deer AI may run, with the same limits: it never changes passwords, sessions, billing or MCP connections, and anything that sends, deletes or changes settings or access waits for your approval.

The client sees only the tasks you can see, including private teams you belong to. If your own permission changes, the tool list changes with it. Tasks a client creates or edits show its mark, so everyone can tell the change came from MCP.

`tasks.delete` always stops for your approval. The full tool reference and the approval flow are in [MCP tools](/docs/connect/mcp_tools/).

## Approve a request {#approve-a-request}

When a client asks to delete a task, an **Approval requests** section appears on the **Connections** tab of the person who created the connection. Each request shows **Delete task**, the task title and the client name.

Select **Approve deletion** or **Reject**. After you approve, the request shows **Approved. The client can retry the call.** The client then repeats the same call. A request expires 15 minutes after the client made it.

Requests from a full access connection, such as sending a message, also wait in **Activity**, under **Approvals**.

## Monitor and revoke a connection {#revoke}

The **Connections** table lists every connection in the workspace with its **Client**, who it **Acts as**, its **Scopes**, the number of **Calls**, when it was **Last used** and its **Status**: **Active** or **Revoked**.

To stop a client, select **Revoke** on its row and confirm. Any owner or admin with MCP access can revoke any connection in the workspace.

- The token stops working immediately, and the client's next call is refused.
- Pending approval requests from that connection are deleted.
- A revoked connection cannot be turned back on. Create a new connection if you need access again.

Every connection created, every revocation and every tool call is recorded in the [audit log](/docs/admin/audit_log/), with the client shown as the actor acting for its owner.

## Keep connections safe {#security}

- **Treat the token like a password.** Anyone who has it can act as you within the connection's access. Never paste it into chat, tickets or shared documents, and never commit it to a repository.
- **One connection per client.** Create a separate connection for each app and device, so you can revoke one without breaking the others.
- **Choose the least access.** Use **Read tasks** unless the client really needs to change tasks.
- **Access follows you.** A connection stops working if you leave the workspace, if your MCP access is removed, or if the workspace requires two-step verification and you have not set it up.
- **Browser pages cannot borrow it.** Deer refuses MCP requests sent by web pages on other sites.
- **Limits.** The MCP endpoint accepts up to 120 requests a minute from one network address, and each request body can be up to 15,029,592 bytes.

## Common questions {#questions}

:::questions
#### Does MCP use our AI credits?
No. Your client uses its own AI account.

#### I lost the token. Can I see it again?
No. Revoke the connection and create a new one.

#### Is this the same as Claude Code on my Mac?
No. Here you work in the client and it reaches Deer. To talk to Claude Code from inside Deer, see [Claude Code and Codex on your Mac](/docs/ai/on_your_mac/).
:::

## Related guides {#related}

:::cards
- [MCP tools](/docs/connect/mcp_tools/) Every tool, its input and the approval retry.
- [On your Mac](/docs/ai/on_your_mac/) Use Claude Code or Codex from Deer.
- [Audit log](/docs/admin/audit_log/) See what each client did.
- [API](/docs/developers/api/) The MCP endpoint for developers.
:::
