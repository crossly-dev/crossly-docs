<!-- Synced from https://crossly.net/guides/telegram.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Telegram

> Read this page on crossly.net: **[crossly.net/guides/telegram](https://crossly.net/guides/telegram)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

The Crossly bot sends your alerts to Telegram and lets you act on the ones that are on a clock, mainly offers, which expire.

It's deliberately not a second copy of Crossly. You won't edit a listing from Telegram. What you will do is accept a $42 offer while you're standing in a queue, and hear the moment a marketplace connection drops.

## Connect Telegram

:::stepper
::step{title="Get a code"}
In Crossly, go to **Settings → Account & notifications → Where alerts reach you**, find **Telegram**, and choose **Connect Telegram**. Crossly shows an eight-character code under **Send this code to the bot**, with a copy button.
::
::step{title="Send it to the bot"}
On a phone, **Open Telegram** does it in one tap: it opens the bot with the code already filled in. On a computer, open the Crossly bot in Telegram and send the code.
::
::step{title="Done"}
The settings page says _Waiting for you to send it — this page will update on its own_, and it does. You're connected.
::
:::

The code **expires in 10 minutes and works once**. If it runs out, choose **Connect Telegram** again for a new one.

### Why a code instead of typing your chat ID

A chat ID is a short number. Anyone who typed the wrong one would start receiving that account's sale alerts, offer notifications, buyer names and order details, with nothing to show it had happened. Sending a code from your own chat proves you control that chat. The code is single-use and short-lived because it will sit in your chat history afterwards.

### One chat per account

Connecting from a different chat **replaces** the old one rather than adding a second. Switching phones doesn't leave your order details going to a chat you no longer read.

## What the bot does

| Command | What it does |
| --- | --- |
| `/offers` | Your open offers, each with **Accept** and **Decline** buttons |
| `/sales` | What sold today, and the total |
| `/status` | Which marketplace connections need reconnecting |
| `/help` | The list above |
| `/unlink` | Stop sending anything to this chat |

**Accepting or declining from Telegram is the real thing.** It goes to the marketplace, and the offer only changes in Crossly once the marketplace confirms. If a marketplace's offers can be read but not answered from outside its own app (Mercari, today), the bot says so rather than failing in a way that looks like a bug.

## What it sends you

The bot sends the same alerts as phone notifications, and they share one set of switches. Find them in **Settings → Account & notifications → Alerts**, in each event's **Push** switch. Turning an alert off there turns it off everywhere, so you're never stuck silencing the bot and losing the offers you did want.

| Alert | On by default |
| --- | --- |
| **Item sold** (on any marketplace) | Yes |
| **Ship-by reminder** | Yes |
| **Dispute opened** | Yes |
| **Offer received** | Yes |
| **Marketplace disconnected** | Yes |
| **Price change to approve** (a reprice rule set to ask first) | Yes |
| **Automation failed** | Yes |
| **Video request** (a buyer asked for a video of an item) | Yes |
| **Buyer message** | No. A busy inbox fires this every few minutes. |
| **Listing came down** | No |

See [Notifications](https://crossly.net/guides/notifications) for more on each.

## In automations

**Send a Telegram message** is available as an automation action, alongside Slack and Discord. It takes no destination, because there's only one linked chat per account. If no chat is linked, the automation run says so rather than quietly doing nothing. See [Automation rules](https://crossly.net/guides/automation-rules).

## Disconnect

**Settings → Account & notifications → Where alerts reach you → Telegram → Disconnect** (confirm with **Disconnect**), or send `/unlink` to the bot. Either way the bot stops sending to that chat immediately, and the buttons on old messages stop working. That makes it safe to do from another device if you've lost the phone.

## Troubleshooting

**The settings page never updates after I send the code.** Check the code hasn't expired (10 minutes) and that you sent it to the Crossly bot, not to another chat. Get a fresh code and try again.

**The bot stopped messaging me.** Check **Settings → Account & notifications → Where alerts reach you → Telegram** still shows **Connected**. If you connected from another chat, that one replaced this one. Then check the alert's **Push** switch is on in **Settings → Account & notifications → Alerts**.

**Accept did nothing.** The bot waits for the marketplace to confirm. If the marketplace refuses (the offer expired, the item sold, or the connection needs reconnecting), the bot tells you. Run `/status` to check your connections.

## FAQ

**Can two people get the alerts?** No. It's one chat per account, and connecting another chat replaces the first.

**Does it cost anything?** No.

## Related

- [Notifications](https://crossly.net/guides/notifications)
- [Automation rules](https://crossly.net/guides/automation-rules)
- [Unified inbox](https://crossly.net/guides/unified-inbox)

---

<sub>Source: [https://crossly.net/guides/telegram](https://crossly.net/guides/telegram). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
