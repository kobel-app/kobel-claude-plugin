---
name: kobel-social-post
description: Prepares a social media post from a photo on the user's computer through Kobel, crops it to the right format, suggests a caption and posts it to the chosen platform. Use when the user wants to post a picture to Instagram, Facebook, LinkedIn, TikTok or Telegram via Kobel.
---


# Social media post with Kobel


Goal: from a photo on the computer to a finished post, with the user in control. Always show the user the exact image, text and account and ask for confirmation before posting for the exact image, text and account. Answer in the user's language.


## Steps


1. **Find the photo.** Use `kobel_list_files` or `kobel_search_in_files` (always with `folder`). If several photos fit, show the options and let the user pick.
2. **Check the format.** Call `kobel_bild_info`. Usual formats: Instagram feed 4:5 or 1:1, stories and reels 9:16, LinkedIn and Facebook 1.91:1 or 1:1.
3. **Prepare a copy.** Use `kobel_bild_zuschneiden` with `verhaeltnis` (for example "4:5"). It writes a new file and keeps the original. Use `kobel_bild_anpassen` only if the user asks for edits. Show the result with `kobel_bild_vorschau`.
4. **Write the caption.** Suggest one caption in the user's language and tone, with a few fitting hashtags if the platform uses them. Keep it natural. Ask if the user wants changes.
5. **Show everything before posting:** the prepared image, the final caption, the platform and the account. Wait for a clear yes.
6. **Post** with the matching tool of the connected app (`kobel_app_<app>_..._posten`). Then report the result the tool returned.


## Good to know


- Each platform and each account is a separate connection in Kobel. If the wanted account is not connected or the connection expired, tell the user to connect or reconnect it in Kobel under "My Apps".
- Some posting tools, for example Instagram's, need the image at a public web address and cannot take a file from the computer. If the tool asks for an image URL and the user has none, say so plainly and offer to save the prepared image so the user can post it themselves.
- Never post to an account the user did not name. Never post more than the user approved.

