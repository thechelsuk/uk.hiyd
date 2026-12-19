---
title: "Publish posts to GitHub"
summary: "Create a fine-grained token, add a repository, and commit posts from your phone."
description: "Create a GitHub fine-grained access token, add a repository to Hiyd, set the folder and commit template, and publish Markdown posts from iOS."
date: 2026-09-10
order: 3
---

Hiyd can commit a finished post straight into your Jekyll repository using the
GitHub Contents API. You configure a repository once; after that, publishing is a
single action from the editor or the Archive.

<div class="callout"><strong>Hiyd Plus:</strong> publishing to GitHub, in the app
and from Shortcuts, needs Hiyd Plus, a yearly subscription at £7.99. Subscribe in
Settings › Hiyd Plus. Writing, previewing, saving, sharing and exporting stay
free.</div>

## Already set up before Hiyd Plus?

If you had a GitHub repository set up in Hiyd before Hiyd Plus arrived, you
get a free year of publishing from the day you first open the new version.
There's nothing to set up: **Settings › Hiyd Plus** shows "Free until" and the
date it ends. The free year doesn't renew and doesn't start a subscription.
When it ends, publishing needs Hiyd Plus. A new install doesn't get a free
year.

## 1. Create a fine-grained personal access token

On GitHub (in a browser):

1. Go to **Settings › Developer settings › Personal access tokens › Fine-grained
   tokens**.
2. **Generate new token**. Give it a name and an expiry.
3. Under **Repository access**, choose **Only select repositories** and pick the
   one repository you will publish to.
4. Under **Permissions › Repository permissions**, set **Contents** to
   **Read and write**. Leave everything else alone.
5. Generate the token and copy it.

<div class="callout"><strong>Why fine-grained:</strong> the token can touch only
the one repository you selected, and only its file contents. If it ever leaks,
the blast radius is a single repo.</div>

## 2. Add the repository in Hiyd

**Settings › Hiyd Plus › Add Repository**. Fill in:

| Field | What to enter |
| --- | --- |
| **Owner** | The GitHub account that owns the repository. |
| **Repository** | The repo name on its own, e.g. `blog`. |
| **Folder** | Where posts are committed. Default is `_posts`. Leave blank for the repository root. |
| **Branch** | Optional. Leave blank to publish to the repository's default branch. If the branch you name doesn't exist yet, Hiyd creates it from the default branch the first time you publish. |
| **Access Token** | Paste the token from step 1. **How to make a token** repeats the steps above. |
| **Label** | A name for this repo in Hiyd, with an icon and colour of your choice. |
| **Commit Message** | Default `Add {filename} via Hiyd`. Placeholders: `{filename}`, `{title}`, `{datetime}`. |

Hiyd checks the token against the repository before saving. Posts are
committed to the **Branch** you set, or to the repository's default branch.

The token is stored in the iOS Keychain, and Hiyd can't show it again. To change
it, tap the repository in Settings › Hiyd Plus and enter a new token. You can add
up to **five** repositories.

## 3. Publish

From the editor's **••• › Publish**, or from a post in the **Archive**:

1. Pick the repository.
2. Hiyd checks whether a post is already at that path on GitHub. If it is, tap
   **Replace** to replace it, or **Cancel**.
3. Hiyd commits the post, with a **View on GitHub** link.

Your most recent publishes are listed under **Recent Activity** in Settings › Hiyd
Plus, so you can see what went where.

## Limits and troubleshooting

- **File size:** GitHub's Contents API is only practical for text, so Hiyd rejects
  posts larger than **5 MB** before sending anything.
- **"Hiyd can't reach this repository with this token":** check the owner, the
  repository name (no owner prefix), and that the token's **Contents**
  permission is **Read and write** for that repo.
- **Rate limited:** GitHub's API has hourly limits; wait and retry.
- **Wrong branch:** check the repository's **Branch** in Hiyd. To change it, tap
  the repository in Settings › Hiyd Plus and change the branch (you'll need to
  paste the token again).
