---
title: "Support"
eyebrow: "Help"
summary: "Guides, answers, and how to reach a human."
description: "Get help with Hiyd: quick start, links to the guides and FAQ, troubleshooting for the iOS app and Chrome extension, and how to report bugs or request features."
---

## Start here

- **New to Hiyd?** Read [Getting started](/guides/getting-started/).
- **Common questions** are answered in the [FAQ](/faq/).
- **All guides:** [Front matter defaults](/guides/front-matter/) ·
  [Publish to GitHub](/guides/publish-to-github/) ·
  [Shortcuts &amp; Siri](/guides/shortcuts-and-siri/) ·
  [Deep links](/guides/deep-links/).

## Quick start

**iOS app** — Install from the [App Store]({{ site.app_store_url }}) (iOS
{{ site.min_ios_version }}+), open the **Create** tab, write a title and body,
then use **••• › Save** to keep the post in iCloud Drive (or on your device)
or **••• › Publish** to commit it to GitHub with Hiyd Plus.

**Chrome extension** — Install from the
[Chrome Web Store]({{ site.chrome_store_url }}), open a page you want to link to,
and use the extension to capture it as a Markdown link post.

## Troubleshooting

### Settings says "Saving on this device"

Hiyd stores posts in iCloud Drive. If Settings says it's **Saving on this device**,
iCloud Drive isn't available and posts are kept on your device until it is. To
turn iCloud on for Hiyd:

1. Check **Settings › [your name] › iCloud › iCloud Drive** is on.
2. Confirm the device has a network connection and enough storage.
3. Make sure Hiyd is allowed to use iCloud Drive.

When iCloud Drive comes back, Hiyd moves the posts saved on your device into it.
A post with the same name as one already in iCloud gets a number added, so
nothing is lost.

### A post didn't publish to GitHub

- "Publish to GitHub" asks you to subscribe — publishing needs Hiyd Plus. If you
  had a repository set up before Hiyd Plus, check the "Free until" date in
  Settings › Hiyd Plus: after it, publishing needs a subscription. If you've
  subscribed already, tap **Restore Purchases** there.
- "Hiyd can't reach this repository with this token" — re-check the owner, the
  repository name on its own (no `owner/` prefix), and that the token's
  **Contents** permission is **Read and write** for that repo.
- "Already on GitHub" — tap **Replace** to replace the post on GitHub, or
  **Cancel** and change the filename.
- "Too large" — the GitHub Contents API path is limited to 5 MB.
- "Rate limit reached" — wait and try again.

See the [publishing guide](/guides/publish-to-github/) for the full setup.

### The app won't open or crashes

Restart the device, update to the latest iOS, then reinstall from the App Store.
If it persists, email <feedback@hiyd.uk> with your device model and iOS
version.

### Chrome extension not appearing

Check it is enabled at `chrome://extensions`, pin it to the toolbar, and restart
the browser.

## Bug reports and feature requests

Report a bug or suggest a feature by
[raising an issue on GitHub](https://github.com/thechelsuk/uk.hiyd/issues/new/choose),
then choose the form for a bug, a feature request, a question or general
feedback. You'll need a free GitHub account.

Or email <feedback@hiyd.uk>. For a bug, include:

- your device or browser and its version
- what you did, what you expected, and what happened
- a screenshot if you have one

## Contact

| Purpose | Address |
| --- | --- |
| General support and feedback | <feedback@hiyd.uk> |
| Security issues | <security@hiyd.uk> |
| Privacy questions | <privacy@hiyd.uk> |
| Business enquiries | <hello@hiyd.uk> |

Typical response times: critical issues within 24 hours, general questions within
2–3 days, feature requests within a week.

## Community

- Bluesky: [@hiyd.uk]({{ site.social.bluesky }})

## Jekyll resources

- [Jekyll documentation](https://jekyllrb.com/docs/)
- [GitHub Pages with Jekyll](https://docs.github.com/en/pages/setting-up-a-github-pages-site-with-jekyll)
- [Markdown Guide](https://www.markdownguide.org/)
