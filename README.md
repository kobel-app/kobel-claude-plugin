# Kobel – Claude Plugin

Five ready-made skills that let Claude work with your local files and connected apps through the [Kobel](https://kobel.app) desktop app.

## What you need

| Requirement | Why |
|---|---|
| **Kobel desktop app** | Runs on your computer and gives Claude controlled access to your files and connected apps. Download it free from [kobel.app](https://kobel.app). |
| **Claude Pro, Team, or Enterprise plan** | Required to install plugins from the Claude directory. |

## What this plugin can do

Once installed, Claude can use these skills through Kobel:

| Skill | What it does |
|---|---|
| **kobel** | Teaches Claude what Kobel is and how to use it: read, write, create, delete, move, rename, and copy files; list and search folders; and interact with connected apps (e.g. email, social media). |
| **kobel-security-check** | Runs automatically before every file operation to make sure Claude stays inside the folders you allowed. |
| **kobel-tidy-folder** | Sorts, renames, and moves files in a folder based on rules you describe in plain language. |
| **kobel-receipts** | Reads receipts and invoices (photos or PDFs), pulls out the key data, and writes a clean summary file next to the original. |
| **kobel-social-post** | Creates a ready-to-post social-media image file with text overlay, sized for the platform you choose. |

### Full list of capabilities

Through Kobel, Claude can:

- **Read** files and folders on your computer
- **Write and create** new files
- **Delete, move, rename, and copy** existing files
- **Search** inside files and folders
- **Send emails** via connected email accounts in Kobel
- **Post to social media** via connected accounts in Kobel (Facebook, Instagram, LinkedIn, TikTok, Telegram)
- **Create and edit images and videos** (resize, crop, overlay text, combine)

Every action requires your prior approval inside the Kobel app. Claude cannot access folders or apps you have not explicitly allowed.

## How your data is handled

- **Kobel runs on your computer.** The app itself does not upload your files to any external server.
- **File content shared with Claude is sent to Anthropic.** When Claude reads a file through Kobel, the content is sent to Anthropic’s servers for processing, like any other message in your Claude conversation. Anthropic’s [privacy policy](https://www.anthropic.com/privacy) applies.
- **Connected apps send data to their services.** When Claude sends an email or posts to social media through Kobel, that data is sent to the respective service (e.g. Meta, LinkedIn, GMX).
- **You choose which folders and apps Claude can access.** Kobel only opens what you explicitly allow.
- **No extra tracking or analytics.** Kobel does not collect usage data beyond what the connected services themselves collect.

## Examples

> "Tidy up my Downloads folder and sort everything from the last week into subfolders by type."

> "Read the receipt on my desktop and save a summary next to it."

> "Create an Instagram post image from the photo in my Projects folder."

## License

MIT. See [LICENSE](LICENSE) for details.
