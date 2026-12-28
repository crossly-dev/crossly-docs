<!-- Synced from https://crossly.net/guides/unified-inbox.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Unified inbox

> Read this page on crossly.net: **[crossly.net/guides/unified-inbox](https://crossly.net/guides/unified-inbox)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Buyers ask questions everywhere: Poshmark offers, Mercari chats, eBay messages, Depop DMs. The **Inbox** brings them into one list, so you can answer everyone from one screen and nobody waits because you forgot to open an app.

Open **Inbox** in the sidebar. Its subtitle says it all: **Buyer messages across every connected marketplace.**

## Which marketplaces come in

| Marketplace | Messages in the inbox | How often |
| --- | --- | --- |
| Poshmark, Mercari, Depop, Grailed, OfferUp, Facebook Marketplace, Whatnot | Buyer conversations | About every 30 minutes |
| Poshmark order chat | Messages on an order | About every 5 minutes |
| eBay, Reverb, Cardmarket | Buyer messages | Hourly (eBay can be faster when eBay notifies Crossly of a new message) |
| Crossly marketplace | Messages from Crossly buyers, marked **On Crossly** | As they arrive |

Click the refresh button at the top (**Pull the latest messages from every connected marketplace now**) to check immediately.

Etsy, Shopify, Amazon and most store platforms don't let outside apps read buyer messages, so those stay in each marketplace's own inbox. Vinted and Curtsy messages aren't brought in yet.

:::hint{style="info" title="Your accounts must stay connected"}
Messages from extension-connected marketplaces stop arriving if that account's session expires. When one does, an amber count appears on **Settings** in the sidebar, and **Settings → Platforms** lists the accounts that need reconnecting at the top, each with a **Reconnect** button.
:::

## Finding conversations

The chips at the top of the list filter what you see. On a narrow screen the row scrolls sideways; the **More filters** menu (the **⋯** button) lists every tab, including the rarer ones.

| Tab | Shows |
| --- | --- |
| **All** | Every conversation except archived ones. |
| **Unread** | Conversations with messages you haven't opened. The one you're reading stays put even after it's marked read. |
| **Needs reply** | Buyers waiting on an answer from you. |
| **Offers** | Offers waiting for an answer. See [Offers](https://crossly.net/guides/offers). |
| **Videos** | Buyers asking to see an item in a video. |
| **Archived** | Conversations you archived. One comes back to All by itself if the buyer writes again. |
| **Spam** | Conversations flagged as spam. |

Use the **Filter by platform** button beside the search box to pick one or more marketplaces, and **Search messages** to find a buyer, item or phrase. If you have more than one account on a marketplace, each conversation shows which account it belongs to.

Each row shows the buyer (with their profile picture when the marketplace shares one), the marketplace, the item, the latest message (**You:** when it was yours) and how long ago it arrived. Unread rows are bold with a dot.

**Keyboard:** <kbd>j</kbd> / <kbd>k</kbd> (or the arrow keys) move through the list, <kbd>Enter</kbd> opens, <kbd>Esc</kbd> closes, and <kbd>/</kbd> jumps to search.

## Reading and replying

Click a conversation to open the thread. On a computer the list stays beside it; on a phone the thread takes the screen and the back arrow returns to the list. From its header you can open the buyer's profile and **Archive** the conversation. The item it's about sits in a card under the header with its photo and its price on that marketplace, plus **View on …** (the listing on the marketplace), **View listing in Crossly** and **Open conversation on …**. A link is hidden when Crossly doesn't know where it goes.

:::stepper
::step{title="Write your reply"}
Type in **Message…**. <kbd>Enter</kbd> sends; <kbd>Shift</kbd>+<kbd>Enter</kbd> starts a new line. The **Saved replies** button inserts one of your saved replies (search them with **Search saved replies**), and the sparkle button asks the AI for a suggestion.
::
::step{title="Or use the AI suggestion"}
If AI suggestions are turned on, an **AI suggested reply** appears above the box. Click **Send** to send it as is, or **Edit** to change it first.
::
::step{title="Send"}
Your message appears in the thread straight away and goes out through the marketplace. While it sends it shows **Sending…**; if it fails it says **Not sent** with the reason. Click **Retry** to send it again, or **Discard**.
::
:::

### Sending an offer from the conversation

On Grailed you can make the buyer an offer without leaving the thread. Click the tag button beside the message box (**Send offer**), enter an amount below the listing price (whole dollars on Grailed) and confirm. The offer appears in the thread as an offer card, and its status updates as the buyer answers: **Pending**, **Accepted**, **Declined**, **Expired** or **Withdrawn**. Offers buyers make on Grailed show up in the thread the same way. The button only appears on marketplaces where Crossly can send an offer.

If you scroll up to read older messages, new ones don't pull you down: a **new messages** button appears instead.

Some marketplaces deliver messages as HTML emails. Crossly shows those as plain text.

## Bulk actions

Click **Select conversations** (the check-box button beside the search), then tick conversations (or **Select all**) to act on several at once:

| Button | What it does |
| --- | --- |
| **Mark read** / **Mark unread** | Changes their read state in Crossly. |
| **Archive** | Moves them to **Archived**, the same as Archive in the phone app. A thread comes back if the buyer writes again. |
| **Delete** | Hides the threads from your inbox. If the buyer writes again, the thread comes back. Nothing on the marketplace is touched. |
| **AI Draft** | Writes a suggested reply into each thread. Nothing is sent. |
| **AI Send** | Writes and **immediately sends** a reply to every selected buyer, with no review step, including threads you've already answered. Use it with care. |

Cardmarket conversations can also be deleted on Cardmarket itself (**Delete on Cardmarket**); Crossly keeps its own copy so the history is still there.

## AI suggestions and scam checks

With **Inbox triage + suggested replies** turned on in **Settings → Integrations → AI routing**, every new buyer message is:

- **classified by intent** (question, offer, shipping question, spam…), shown on the conversation as **AI intent: …**;
- **scored for scam risk**: off-platform payment requests, shipping to a different address, pressure to hurry. Risky conversations show **⚠ Scam**, and their reply box shows an **AI scam alert.** with no one-click send, so you reply by hand;
- given a **suggested reply** you can send or edit.

It's on by default and runs automatically on each new message using the AI provider key you add in **Settings → Integrations**, so the cost is on your own AI account. Without a key nothing is triaged. To stop it, switch **Inbox triage + suggested replies** off in **AI routing** (in its **Support** group) on **Settings → Integrations**. See [Replies, templates and auto-replies](https://crossly.net/guides/auto-reply-and-templates).

## Video requests

On the **Videos** tab, buyers who asked to see an item in a video wait for you. Choose **Answer with a clip**, then **Upload a clip** and add **A note with it (optional)**. The clip goes to the buyer and onto the listing, so it answers the next buyer before they ask. Or click **Decline**. A **Video request** notification is on by default in the phone app.

## On the mobile app

The seller app's **Inbox** has **All**, **Unread** (with a count), **Needs reply** (with a count) and **Archived** tabs, a row of marketplace chips (**All platforms** plus each marketplace you're connected to) and **Search messages, buyers, items**. A thread shows the buyer's picture, the item card, your **Saved replies**, and **Send offer** where the marketplace supports it.

## Automating the inbox

[Automation rules](https://crossly.net/guides/automation-rules) can work on messages too: **When a buyer sends a message** (optionally only for one intent) with **Send a templated message**, **Send a saved canned response** or **Auto-archive AI-flagged scam threads**. While [vacation mode](https://crossly.net/guides/vacation-mode) is on, your away message is sent to new buyer messages automatically.

## FAQ

:::expandablegroup
:::expandable{title="A message I can see on the marketplace isn't in Crossly"}
Check that the marketplace is in the table above, that its account is connected, and click refresh. For marketplaces checked every 30 minutes or hourly, give it time.
:::

:::expandable{title="Does deleting a conversation delete it on the marketplace?"}
No. **Delete** only hides it in Crossly (Cardmarket is the exception, with its own button).
:::
:::

## Related

- [Offers](https://crossly.net/guides/offers)
- [Replies, templates and auto-replies](https://crossly.net/guides/auto-reply-and-templates)
- [Customers](https://crossly.net/guides/customers)
- [Notifications](https://crossly.net/guides/notifications)

---

<sub>Source: [https://crossly.net/guides/unified-inbox](https://crossly.net/guides/unified-inbox). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
