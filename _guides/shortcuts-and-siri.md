---
title: "Shortcuts, Siri & App Intents"
summary: "Every action Hiyd exposes to the Shortcuts app, Siri and automations."
description: "Reference for Hiyd's App Intents: Create Post, Publish Post, List Files, Get File Content, Search Posts and more, with example Shortcuts automations."
date: 2026-09-10
order: 4
---

Hiyd ships a set of App Intents, so you can drive it from the **Shortcuts** app,
ask **Siri**, or wire it into automations and widgets.

## Built-in phrases

Four actions are registered as App Shortcuts and work with Siri straight away:

| Say | Does |
| --- | --- |
| "Open Hiyd" | Opens the app. |
| "Create a post in Hiyd" | Opens a new post (optionally with a title and body you supply). |
| "Get my Hiyd posts" or "List my Hiyd files" | Returns the posts in your Archive. |
| "Publish a post with Hiyd" | Asks which post and which site, then publishes it. Needs Hiyd Plus. |

"Get my Hiyd notes" and "Create a note in Hiyd" no longer work: say "Get my Hiyd posts" or
"Create a post in Hiyd" instead.

## All available actions

Add these from the Shortcuts app by searching for **Hiyd**:

| Action | Parameters | Returns | Opens app |
| --- | --- | --- | --- |
| **Create Post** | Title, Body (both optional) | — | Yes |
| **Create File** | Filename, Content | The saved post | No |
| **List Files** | Limit (optional) | The posts in your Archive | No |
| **Get File** | Filename | The post (with content and modified date) | No |
| **Get File Content** | Filename | The post's text | No |
| **Search Posts** | Search Query | Matching posts | No |
| **Publish Post** | Post, Site, Replace (off by default). Needs Hiyd Plus | The post's GitHub link | No |
| **Open Page** | Create / Archive / Settings | — | Yes |
| **Open File** | Filename, "Restore to Editor" toggle | — | Yes |

Actions that don't open the app run in the background, so you can chain them with
other Shortcuts actions.

## Example automations

**Daily journal entry.** *Create File* with the filename built from a formatted
**Current Date** (`yyyy-MM-dd`) plus `-journal.md`, and content from an
"Ask for Input" action. Saves straight to your Archive without opening Hiyd.

**Share sheet to draft.** A Shortcut that takes the Safari page as input, formats
a Markdown link, and calls *Create Post* with that as the body.

**Publish from anywhere.** *Create File* to save a post, then *Publish Post* with
that file and your site. Add it to a Home Screen Shortcut for one-tap publishing.

**Read a post back.** *Get File Content* → *Show Result* (or *Speak Text*) to
review a draft hands-free.

**Save an edited copy.** *Get File Content* → transform the text → *Create File*
to save the result as a new post. If you keep the same name, Hiyd adds a number
(`name-1.md`) and leaves the original alone.

## Good to know

- Filenames without a `.md` or `.txt` extension get `.md` added automatically.
- If a filename already exists, **Create File** saves a numbered copy
  (`name-1.md`) and leaves the original alone.
- With iCloud Drive off, background actions read and save posts on your device
  instead.

## Checks before publishing

**Publish Post** runs without you looking at the post first, so Hiyd checks it
and stops with the reason if anything is wrong. It won't publish a post that:

- is empty, or larger than 5 MB
- has no front matter, or no `title` or `date`
- has a `date` Jekyll can't read (use `YYYY-MM-DD`, optionally with a time)
- has a front matter line that isn't valid YAML
- is going into a `_posts` folder without a date at the start of its filename

It also won't replace a post that's already on GitHub unless you turn
**Replace** on. Without Hiyd Plus, it stops and tells you to subscribe in
Settings › Hiyd Plus.
