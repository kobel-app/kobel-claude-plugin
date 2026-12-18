---
name: kobel-receipts
description: Reads invoices and receipts in a folder shared through Kobel and builds a clear list with date, sender, amount and currency. Use when the user wants to collect, total or check invoices, receipts or bills, for example for taxes or bookkeeping.
---

# Receipts and invoices with Kobel

Goal: turn a folder of invoices and receipts into one clear list the user can check and use, for example for a tax return. Answer in the user's language.

## Steps

1. Ask or find which folder holds the receipts and which time span counts (for example "2026" or "November").
2. List the files with `kobel_list_files` for that `folder`. PDFs, Office files and images can all be receipts.
3. Read each file with `kobel_read_file`. For PDFs and Office files Kobel returns the text; images come back as images that you can read.
4. For each receipt note: date, sender or shop, short description, net amount if shown, tax if shown, total amount, currency, file name.
5. Do not guess. If a value is not readable, write "not readable" and list the file at the end so the user can check it.
6. Show the result as a table, then totals per currency, and per month if the user asked for it.

## Saving the list

- Only save after the user asks for it or agrees.
- Save as a CSV file (semicolon-separated, so spreadsheet programs in Germany open it correctly) with `kobel_save_file`, in the same folder unless the user names another one.
- Writing needs the target folder on orange or higher. On orange, Kobel saves into a copy; tell the user the file name you got back.

## Care

- Receipts hold personal and financial data. Only read the folder the user named.
- Do not give tax advice. You can say which receipts look business-related if the user asks, and add that a tax advisor decides.
