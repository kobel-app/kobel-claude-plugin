# Kobel for Claude

Kobel is a desktop app for Windows and macOS. It sits between Claude and your computer. You decide, for each file, what Claude may do: edit it, edit it with a backup, edit a copy, only read it, or not see it at all. You can also connect apps like email, Instagram, Facebook, LinkedIn, Telegram and TikTok, each with its own permissions. Every action is written to a local activity log that Claude cannot change.

This plugin connects Claude to the Kobel app on your computer and teaches Claude how to use it well.

## Requirements

- The Kobel desktop app, installed on the same computer.
  - Windows: [Microsoft Store](https://apps.microsoft.com/detail/xpfm44jjv5v00k)
  - macOS: Mac App Store (search for "Kobel")
- Kobel has a free plan (Basis: one AI, two folders, 50 files, 500 MB). The paid Pro plan removes these limits. See [kobel.app](https://kobel.app/en/).
- Node.js, which starts the small launcher in this plugin.

## What this plugin contains

- **A launcher** (`server/start.js`). It finds the Kobel app and starts Kobel's local MCP server (`kobel --mcp`). It reads one file to do that: `kobel-start.json` in Kobel's settings folder, which tells it where Kobel is installed. If Kobel is not installed, it offers one read-only tool, `kobel_status`, that explains how to get Kobel. The launcher has no dependencies, opens no network connections and writes no files.
- **Skills.** They also work in regular chats:
  - `kobel`: the basics. Permission levels, how to search and read efficiently, and that Claude asks before anything is posted or sent.
  - `kobel-security-check`: "What can my AI see?" Goes through your shared folders by name and color only, and points out sensitive files with permissions that look too open.
  - `kobel-tidy-folder`: sorts a messy folder by date, type or topic. Always shows a preview first and never deletes anything.
  - `kobel-receipts`: reads invoices and receipts in a folder and builds a list with date, sender and amount, for example for your tax return.
  - `kobel-social-post`: prepares a photo for Instagram, Facebook, LinkedIn or TikTok, suggests a caption and posts only after you approve.

## Where it works

The launcher runs in Cowork (when the session runs on your computer) and in Claude Code. The skill also works in regular chats. If you connected Kobel to the Claude desktop app from inside Kobel, Kobel already works in regular chats on that computer.

## Data and privacy

- The plugin itself sends nothing anywhere.
- Kobel runs on your computer. Claude only receives the content of a file when it reads that file through a Kobel tool, and only if the file's permission allows it.
- When you ask Claude to post, comment or send a message, Kobel sends that content to the service you connected (for example Instagram or your email provider), using your own account.
- The Kobel app checks its license and updates with kobel.app.
- Privacy policy: https://kobel.app/privacy.html

## Examples

1. "Look through my Invoices folder and list all invoices from November with their amounts."
2. "Read the draft in Projects/Offer.docx and fix spelling mistakes. The file is on Backup, so the original is saved first."
3. "Check what my AI can see and tell me which files are too open."
4. "Sort the photos in my Wedding 2026 folder into subfolders by date."
5. "Read the latest comments on my Instagram account and suggest friendly replies. Show me each reply before you post it."
6. "Find the email from my tax advisor and save the attachment into my Taxes 2026 folder."

## Troubleshooting

- **Claude only sees `kobel_status`:** Kobel is not installed or was never opened. Install Kobel, open it once, then start a new Claude session.
- **Claude says a file is blocked:** The file is read only or locked. In Kobel, click the colored square next to the file and choose a higher level.
- **Search results are incomplete:** Ask Claude to search inside a specific folder.
- **A connected app stopped working:** Open Kobel, go to "My Apps" and reconnect the account.
- **Kobel tools appear twice:** You connected Kobel inside the Kobel app and also installed this plugin. Both work. You can remove one of them.

## Support

- Email: hello@kobel.app
- Website: https://kobel.app/en/
- Documentation: https://github.com/kobel-app/kobel-mcp

## License

The files in this plugin are under the MIT License (see `LICENSE`). The Kobel app is separate, proprietary software.
