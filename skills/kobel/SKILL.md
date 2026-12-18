---
name: kobel
description: How to work well with the Kobel desktop app and its tools (kobel_*). Use when a task touches the user's local files, folders, projects, or apps connected through Kobel (email, Instagram, Facebook, LinkedIn, Telegram, TikTok), or when the user asks how Kobel works.
---

# Working with Kobel

Kobel is a desktop app on the user's computer. It decides, file by file, what Claude may do with the user's local files and with the apps the user has connected. All Kobel tools start with `kobel_`. Kobel enforces its rules itself, and every action lands in Kobel's activity log, which Claude cannot change.

Answer in the user's language. Many Kobel users are not technical, so explain in plain words.

## Permission levels

Every file and folder has a color. The color decides what Claude may do:

| Color | Name in the app | What Claude may do |
|---|---|---|
| Red | Locked | Nothing. The name is visible, the content is not. |
| Yellow | Read only | Read, not change. This is the default. |
| Orange | Edit a copy | Changes go into a copy. The original stays untouched. |
| Teal | Backup | Change the original. Kobel makes a backup first. |
| Green | Edit | Change the original directly. |

Some files are always locked, whatever their color, for example `.env`, keys and password files. The user manages this list in Kobel under protected files.

When a tool answers with "Blocked" because of a permission, do not look for another way to reach the file. Tell the user which file it is and that they can change its color in Kobel: in the main list, click the colored square next to the file. Writing needs at least orange.

## Finding and reading files

- Start with `kobel_list_root_folders` to see which folders the user shared.
- Always pass `folder` to `kobel_search_in_files`. Without it, Kobel searches everything and stops after eight seconds with an incomplete result. An incomplete result does not mean "nothing found".
- `name_only=true` searches file names and is much faster.
- For long files, read parts with `kobel_read_file_lines` instead of the whole file.

## Changing files

- Before changing a file, say what you will change.
- On orange files, Kobel writes into a copy. Tell the user the name of the copy afterwards.
- Deleting a file needs the user's confirmation in a Kobel window on their computer. Tell the user to look for it.
- Kobel never lets Claude change backup files. To restore an original, the user right-clicks the file in Kobel and chooses "Restore original".

## Connected apps

Tools for connected apps are named `kobel_app_<app>_<action>`, for example email, Instagram or LinkedIn. One app can have several accounts.

- Reading (messages, comments, posts) is safe to do when the task needs it.
- Before anything leaves the computer (a post, a comment, an email, a reply), show the user the exact text, the account and the recipient, and wait for a clear yes.
- If a connection has expired, the user reconnects it in Kobel under "My Apps".

## Questions about Kobel itself

For questions about how Kobel works, where a setting is, or what a Kobel error message means, use `kobel_hilfe`. It returns the official help text from the app. Do not guess. If the help text has no answer, say so and point to hello@kobel.app.

## Limits of the free plan

On the free Basis plan, Kobel allows one AI, two folders, 50 files and 500 MB. If a tool answers with a Basis limit message, explain this in one sentence and mention that Pro removes the limit. Do not push the upgrade beyond that.
