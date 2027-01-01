---
title: Files
description: Upload and organize files in folders, choose who can see them and preview them without leaving Deer.
nav: Files
---

Keep your own files, team files and everything shared in chat in one place. Open **Files** from the sidebar, or from the **Files** tab inside any team.

![A folder with files of different types rising out of it](view:files "Every kind of file, in your team’s folders")

## Find your way around {#find-your-way-around}

Choose a view at the top. **Grid** is the default, and Deer remembers your choice on each device.

| View | What it shows |
| --- | --- |
| **Explorer** | A file tree beside the list, with **All files**, **Private files** and **Shared with me**, then **Folders**. |
| **List** | A table with name, owner, sharing, size and **Modified**. |
| **Grid** | Cards with a thumbnail or excerpt of each file. A folder card shows the first items inside it. |
| **Trash** | Files and folders deleted in the last 30 days. |

**Search files…** matches names in the current folder and its subfolders. Sort by **Newest first**, **Name** or **Oldest first**. The folder path shows where you are; select any part of it to go back.

### Browse connected apps {#connected-apps}

When you connect Google Drive or a similar app, you can browse and search its content from the Files page. Only you see it, and Deer does not store it. Open an item to go to it in its own app. See [Integrations](/docs/connect/integrations/).

## Choose who sees a file {#sharing-levels}

Every file and folder has one sharing level:

| Sharing | Who can see it |
| --- | --- |
| **Private** | Only you. |
| **Workspace** | Everyone in the workspace with permission to read files. |
| **Team** | Only members of the linked team. |

A team file appears both in the team's **Files** tab and in **All files**. It is one file, not two copies. When someone leaves a team, they lose access to its files.

A folder has one sharing level, and everything inside it follows that level. When you upload a file into a folder or move a file there, it takes the folder's sharing.

### Files from chat and CRM {#channel-files}

Files you share in chat are saved for you in two folders: **Direct messages** and **Channels**, with a folder for each conversation. Only people who can open the conversation can see them.

Files added to a CRM record are kept in a folder for its table and record. See [CRM](/docs/workspace/crm/#record-panel).

## Upload files {#upload-files}

:::steps
#### Choose the place
Open **All files**, a folder or a team's **Files** tab. Everything you upload takes the sharing of that place.

#### Set sharing at the top level
In **All files**, outside any folder, choose **Private** or **Workspace** from **Upload visibility**. It starts on **Private**.

#### Upload
Select **Upload files** and pick one or more files, or drag files onto the page or onto a specific folder. To upload a whole folder with its subfolders, select **Upload folder** or drag the folder in.
:::

A folder keeps its structure as it is. If a folder with the same name already exists in that place, the upload adds to it. While a folder or large files upload, a spinner shows how many files are in.

Files accepts any file type. It keeps the file exactly as you uploaded it and returns the same file when you download it.

Video and other files larger than 50 MB upload from Deer in your browser only.

### Scan a document with your phone {#scan}

In the [mobile app](/docs/get_started/mobile_app/), open Files and scan a paper document with the camera. Deer saves the pages as one file.

> [!NOTE]
> You can upload to a team only if you are a member and the team is active. Archived teams are read only.

## Create folders and text documents {#create-folders}

Select **New folder** to create a folder in the current place. A new folder inherits its parent folder's sharing. Its name can be up to 100 characters, cannot contain a slash and must be unique in that place.

To write a quick note, right-click an empty area of the page and choose **New text document**. Enter a name and the text, and Deer saves it as a plain text file with the sharing of the place where you created it. This option is not available inside channel folders.

> [!IMPORTANT]
> Deer does not edit file contents in place. To change a file, download it, edit it in your own app, then upload the new version.

## Open and preview a file {#preview}

Select any file to open it in a side panel. The panel shows its sharing, folder, size and a preview of the content, with a **Download file** button.

| Type | Preview |
| --- | --- |
| Images | The full image. |
| Audio and video | A built-in player. |
| PDF | Page by page, with **Previous** and **Next**. |
| DOCX | The document's text. |
| XLSX, CSV and TSV | The first 100 rows and 30 columns, with a switch between sheets. |
| Text (TXT, MD, JSON, LOG) | The text as it is. |

Previews are read only. Macros, formulas, external links and embedded objects never run, and HTML and Markdown show as plain text. If a format has no preview, download the file to open it.

## Organize several items {#organize}

Select files and folders with their checkboxes, or choose **Select all**, then use the buttons that appear:

- **Group into folder**: creates a new folder and puts the selected items in it. The items must be in the same folder with the same sharing.
- **Duplicate**: copies the items, including everything inside selected folders. A copied folder gets a number after its name, such as “Reports (2)”.
- **Share**: changes sharing to **Private**, **Workspace** or **Team**, including everything inside selected folders.
- **Delete**: moves the items and everything inside them to Trash.

An item inside a folder follows that folder's sharing. To change the sharing of one item inside a folder, move it out of the folder first.

To move a single file, open its options and choose **Move to folder**, then pick a **Destination folder**. The file inherits the sharing of the folder you choose. Choose **All files · retain sharing** to move it to the top level and keep its sharing. You can also drag the file onto a folder.

## Who can change what {#access}

- Each person sees only the files their sharing allows. Private files are hidden from everyone except their owner, including admins.
- A file's owner can rename, move, share and delete it. Workspace owners and admins can do the same for files they can see.
- Only the owner of a private folder can add to it.
- Role permissions decide who can open Files and who can change files. By default, members can change files and guests can only read them. See how they are set in [Roles and permissions](/docs/admin/roles_and_permissions/).

## Restore a deleted file {#trash}

A deleted file or folder stays in **Trash** for 30 days, then it is deleted for good. Each item shows who deleted it and when.

- **Restore** brings back the item and everything deleted with it at the same time, including its folders.
- **Delete forever** erases the item and everything deleted with it immediately. This cannot be undone.

## Check your storage {#storage-limits}

Your plan sets the largest file you can upload and the storage everyone shares.

| Plan | Maximum file size | Workspace storage |
| --- | --- | --- |
| Free | 10 MB | 5 GB |
| Plus | 25 MB | 250 GB |
| Pro | 2 GB | 1 TB |

**Settings**, **Storage** shows how much of the plan's storage is used and how much you uploaded. Owners and admins also see usage **By member** and **By kind**, and the **Largest files** with a way to delete them. Storage shows **Storage is almost full.** at 80 percent. When it is full, new uploads stop until you delete files or get more space.

If the workspace reaches its storage limit, you can permanently delete unneeded files from Trash to make room. Deleted files count until they are deleted for good. See [Plans and billing](/docs/admin/billing/#file-storage).

Files over 50 MB cannot be previewed. Download them to open them.

## Use AI with your files {#ai-and-approvals}

AI sees only the files you can open. It waits for your [approval](/docs/ai/approvals/) before it deletes, moves, shares or groups files. On Pro, it can also answer from what is inside them. See [Workspace knowledge](/docs/ai/knowledge_base/).

## Common questions {#questions}

:::questions
#### Can an admin see my private files?
No. Only you see them.

#### Can I edit a file inside Deer?
Not the file itself. Download it, edit it in your own app, then upload the new version. To write together in Deer, use [Docs](/docs/workspace/docs/).

#### Storage is full. What should I do?
Delete files you no longer need, then empty them from **Trash**. Files in Trash still count until they are deleted for good.
:::

## Related guides {#related}

:::cards
- [Docs](/docs/workspace/docs/) Write and edit together in Deer.
- [Chat](/docs/workspace/chat/) Share files in conversations.
- [Plans and billing](/docs/admin/billing/) Compare storage and file limits.
:::
