---
name: kobel-security-check
description: Checks what an AI can see and change through Kobel and points out risky permissions. Use when the user asks what Claude or other AIs can access, wants a privacy or security check of their shared folders, or asks which files are exposed.
---

# Kobel security check: "What can my AI see?"

Goal: give the user a short, plain overview of what AI assistants can read and change through Kobel, and point out files whose permission looks too open. Kobel users are often not technical, so use simple words and no jargon. Answer in the user's language.

## Rules for this check

- Look at file and folder **names and permission colors only**. Do not open or read file contents for this check. A check about privacy should not read private files.
- You cannot change permissions yourself. Only the user can, in the Kobel app.
- Do not alarm. Say what is fine, then what to look at.

## Steps

1. Call `kobel_list_root_folders`. Note each shared folder, whether "AI active" is on, and how many files have which color.
2. For each folder with AI active, call `kobel_list_files` with that `folder` to see the files and their colors. For big folders, look at the first pages and say that you sampled.
3. Look for names that suggest sensitive content, for example: contract, Vertrag, tax, Steuer, invoice, Rechnung, salary, Gehalt, bank, Konto, passport, Ausweis, ID, insurance, Versicherung, medical, Arzt, Befund, password, Passwort, private, privat, backup of phones or messengers.
4. Flag these cases:
   - Sensitive-looking file on **green** (AI may change the original directly) or **teal**: suggest **yellow** (read only) or **orange** (AI works on a copy).
   - Whole folders on green that hold many different kinds of files: suggest teal or orange, so there is always a backup or copy.
   - Folders with AI active that the user may not use with AI at all: suggest switching "AI active" off.
5. Mention what is already good, for example files on yellow or red, and that Kobel keeps an activity log the AI cannot change.

## Report format

Keep it short:

1. One sentence: how many folders and files an AI can reach, and how many it may change.
2. "Looks fine:" two or three points.
3. "Worth a look:" a short list. Each line: file or folder, current color, suggested color, one-sentence reason.
4. How to change a color: in Kobel's main list, click the colored square next to the file or folder and pick a level. Setting a folder's color applies it to everything inside.

Color meanings for your answer: red = locked, yellow = read only, orange = edit a copy, teal = edit with automatic backup, green = edit the original.
