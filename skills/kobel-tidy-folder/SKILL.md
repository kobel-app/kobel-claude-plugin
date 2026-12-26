---
name: kobel-tidy-folder
description: Tidies up a messy folder through Kobel, for example Downloads or a photo folder, by sorting files into subfolders by date, type or topic, always with a preview first. Use when the user asks to sort, clean up, organize or tidy a folder.
---


# Tidy up a folder with Kobel


Goal: bring order into one folder without losing anything. Show the user a preview of what will change and ask for confirmation before moving files. Do not delete files. Answer in the user's language.


## Before you start


- Find the folder with `kobel_list_root_folders` and `kobel_list_files`. If more than one folder could be meant, ask which one.
- Moving files needs the folder on **green** or **teal**. If it is yellow or orange, tell the user and explain how to change it: in Kobel, click the colored square next to the folder. Do not look for a way around it.


## Simple sorting (date, type or size)


1. Call `kobel_dateien_sortieren` with `ordner` and `nach` set to `datum`, `typ` or `groesse`, **without** `ausfuehren`. This only shows the preview.
2. Show the user the preview in a short form: which subfolders will be created and how many files go into each.
3. Only after a clear yes, call it again with `ausfuehren: true`.
4. Report what was moved. Kobel never overwrites files, leaves existing subfolders alone and logs every move.


## Sorting by topic or name


When the user wants their own categories (for example "invoices", "photos of the kids", "work"):


1. List the files and propose a plan as a short table: file, target subfolder.
2. Mark files you are unsure about as "stays where it is" instead of guessing.
3. Wait for a clear yes. Accept changes to the plan.
4. Create the subfolders with `kobel_create_directory`, then move each file with `kobel_move_file`.
5. Report what was moved and what stayed.


## Never


- Never delete files, not even obvious duplicates or empty files. List them and let the user decide.
- Never move files out of the folder the user named.
- Never rename files unless the user asked for it.

