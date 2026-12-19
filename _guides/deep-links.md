---
title: "Deep links (the hiyd:// URL scheme)"
summary: "Open pages, pre-fill the editor and jump to a saved post from Shortcuts, other apps or widgets."
description: "Reference for Hiyd's hiyd:// URL scheme: create, archive and settings links, pre-filling a post, and opening a saved post for editing."
date: 2026-09-10
order: 5
---

Hiyd registers the `hiyd://` URL scheme. A deep link opens a page or post in Hiyd
from Shortcuts, other apps, or widgets made in apps like Scriptable — anywhere iOS
makes URLs tappable.

## Navigation links

| Link | Opens |
| --- | --- |
| `hiyd://create` | The Create tab |
| `hiyd://archive` | The Archive tab |
| `hiyd://settings` | The Settings tab |

## Pre-fill a new post

| Link | Result |
| --- | --- |
| `hiyd://create?title=My%20Post` | Create tab with the title filled in |
| `hiyd://create?title=My%20Post&body=Post%20content%20here` | Create tab with title and body filled in |
| `hiyd://create?title=My%20Post&source=https%3A%2F%2Fexample.com` | Create tab with the title, and `source:` added to the post's front matter |

Encode spaces as `%20` and other characters with standard percent-encoding.

## Open a saved post

| Link | Result |
| --- | --- |
| `hiyd://file?filename=example.md` | Opens the Archive at that post |
| `hiyd://file?filename=example.md&restore=true` | Opens that post in the editor, ready to edit |

Replace `example.md` with the exact filename as it appears in your Archive.

## Where to use them

- **Shortcuts:** add an **Open URLs** action with the deep link.
- **Other apps:** paste the link into Notes or Messages and tap it.
- **Widgets:** in a widget made in an app like Scriptable, use the link to jump
  straight to Create or a specific post.
- **Home Screen:** wrap a deep link in a Shortcut and add that Shortcut to your
  Home Screen for a one-tap "new post" button.

Inside Hiyd, **Settings › Advanced › Deep Links** lists every link and copies one
to the clipboard when you tap it.
