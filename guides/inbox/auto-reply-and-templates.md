<!-- Synced from https://crossly.net/guides/auto-reply-and-templates.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Replies, templates and auto-replies

> Read this page on crossly.net: **[crossly.net/guides/auto-reply-and-templates](https://crossly.net/guides/auto-reply-and-templates)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Most buyer messages are the same handful of questions: is this still available, will you take less, what are the measurements, when does it ship. Crossly gives you four ways to answer them faster, from one-click suggestions to fully automatic replies.

| Tool | You review before sending? | Set up in |
| --- | --- | --- |
| **AI suggested reply** | Yes, one click to send or edit | **Settings → Integrations** (AI providers) |
| **Saved replies** | Yes, inserted into your reply | The **Saved replies** button in the reply box |
| **Automation rules** | No, sent automatically | **Automation → Rules** |
| **Vacation auto-reply** | No, sent automatically while you're away | **Settings → Policies → Vacation** |

## AI suggested replies

When this is on, every new buyer message is read by an AI model that works out what the buyer wants, checks it for scam patterns and writes a reply for you. Open the conversation in the [Inbox](https://crossly.net/guides/unified-inbox) and the draft is waiting above the reply box as **AI suggested reply**:

- **Send** sends it exactly as written;
- **Edit** puts it in the reply box so you can change it first.

### Switching it on

AI suggestions run on **your own AI provider account**, because they run on every incoming message. **Inbox triage + suggested replies** is on by default, but nothing happens until you add a provider key.

:::stepper
::step{title="Add a provider key"}
Go to **Settings → Integrations** and click **Connect AI provider**. Choose your provider, paste your key and click **Test key**. Once the provider accepts it, leave **All AI features** ticked under **Scopes and priority** and click **Save**.
::
::step{title="Check inbox triage is on"}
Under the key rows, open **AI routing**, then the **Support** group, and find **Inbox triage + suggested replies**. It's switched on unless you turned it off. Click it to set its **Provider order**: the keys to try, first to last, if one fails. With no keys of its own, the keys that serve **All AI features** run it.
::
::step{title="Check a conversation"}
The next buyer message that arrives gets an intent label, a scam score and a suggested reply.
::
:::

:::hint{style="warning" title="It uses your AI account continuously"}
Inbox triage makes one AI request for every buyer message, for as long as it's on and you have a key. Busy inboxes add up. Check your AI provider's usage after the first few days, and switch **Inbox triage + suggested replies** off in **AI routing** on **Settings → Integrations** if you don't want it.
:::

### Scam protection

Conversations that score as likely scams (asking to pay off the marketplace, ship to a different address, or hurry) are flagged **⚠ Scam**. Their reply box shows **AI scam alert.** and offers no one-click send, so you always reply to them by hand. To stop seeing them at all, add an automation rule: **When a buyer sends a message** + **Auto-archive AI-flagged scam threads**.

### AI replies to many buyers at once

In the Inbox, select several conversations:

- **AI Draft** writes a suggested reply into each thread. Nothing is sent.
- **AI Send** writes and immediately sends a reply to every selected buyer, with no review step, including threads you've already answered. Crossly asks you to confirm first.

## Saved replies

Saved replies (also called canned responses) are replies you drop into a message with one click. In the reply box, click the **Saved replies** button, search with **Search saved replies** and pick one. The text goes into the reply box, where you can personalise it before you send. They're also in the mobile app's reply box under **Saved replies**.

To create, edit, delete or reorder them, click **Saved replies** at the top of **Inbox** (or **Manage saved replies** at the bottom of the reply box's list). New replies go to the end of the list; use the arrows to move one up or down. The order there is the order the list shows, on the web and in the app.

Automation rules can send a saved reply without you, using **Send a saved canned response** (see below).

Replies worth saving: "Yes, it's still available", your measurements note, your shipping times, a polite answer to lowball offers, and your bundle discount.

## Automatic replies with rules

For messages you always answer the same way, an [automation rule](https://crossly.net/guides/automation-rules) can reply for you.

| Rule | Example |
| --- | --- |
| **When a buyer sends a message** (intent: shipping question) + **Send a saved canned response** | Send your shipping-times reply to every shipping question. |
| **When a listing sells** + **Send a post-sale thank-you** | Thank every buyer. |
| **When an order ships** + **Send a templated message** | "Your order is on its way!" |
| **When an order is delivered** + **Send a templated message** | Ask for a review. |

Templated messages can include `{{buyerName}}`, `{{listingTitle}}`, `{{price}}` and `{{platform}}`, which are filled in for each buyer.

The **Intent** filter on **When a buyer sends a message** (question, offer, spam or shipping question) uses the same AI classification as suggested replies, so it needs inbox triage switched on.

Automatic replies are sent only on marketplaces where Crossly can send messages.

## Vacation auto-reply

While [vacation mode](https://crossly.net/guides/vacation-mode) is on, the **Away message** you set is sent automatically (when **Auto-reply** is on under **When it is on**) to buyers who message you. Leave it blank for no auto-reply.

## FAQ

:::expandablegroup
:::expandable{title="Why don't I see an AI suggested reply?"}
There's no working AI key in **Settings → Integrations**, inbox triage was switched off, or the thread is flagged as a likely scam (those never get a one-click reply). Suggestions are generated as new messages arrive.
:::

:::expandable{title="Can I stop AI Send from replying to threads I've already answered?"}
No. **AI Send** replies to every selected conversation. Select only the threads that still need an answer, or use **AI Draft** and review each one.
:::
:::

## Related

- [Unified inbox](https://crossly.net/guides/unified-inbox)
- [Offers](https://crossly.net/guides/offers)
- [Automation rules](https://crossly.net/guides/automation-rules)

---

<sub>Source: [https://crossly.net/guides/auto-reply-and-templates](https://crossly.net/guides/auto-reply-and-templates). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
