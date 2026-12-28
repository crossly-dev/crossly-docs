<!-- Synced from https://crossly.net/guides/offers.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Offers

> Read this page on crossly.net: **[crossly.net/guides/offers](https://crossly.net/guides/offers)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Offers are where a lot of resale money is made or lost. Answer too slowly and the offer expires; accept too quickly and a 20% fee plus a shipping label can eat your margin. Crossly collects offers from your marketplaces into one list, shows what each one would really pay you, and can answer them for you within rules you set.

## Where offers appear

Open **Inbox** and click the **Offers** tab. The tab's count shows offers waiting for you. (The old **Offers** page now lives here; old links redirect.)

Offers come from two places:

- **Each marketplace's own offers list**: Poshmark, Mercari, Depop, eBay and the Crossly marketplace. Crossly checks these regularly.
- **Offers made in a chat**, on marketplaces where an offer arrives as a message. On Grailed, offers show inside the conversation as an offer card with the amount and where it stands (**Pending**, **Accepted**, **Declined**, **Expired** or **Withdrawn**).

Etsy and Shopify have no buyer offers, and Whatnot and Vinted don't use them, so nothing appears from those.

Each offer shows its status:

| Status | Meaning |
| --- | --- |
| **Needs your reply** | Open and waiting for you. |
| **Countered — waiting on buyer** | You countered; it's the buyer's move. |
| **Accepted** / **Declined** | Answered. |
| **Expired** | The deadline passed. Expiry is shown on each offer ("Expires …"), and Crossly marks offers expired once their deadline passes, even if the marketplace stops reporting them. |

## Answering an offer

:::stepper
::step{title="Select the offer"}
Click it in the **Offers** list. The detail pane shows the buyer, the amount, your listing and its price, and the deadline.
::
::step{title="Check what you'd keep"}
Type an amount to counter with, and **You keep** shows your earnings after that marketplace's fees. Comparing offers on take-home rather than percentage matters: a 90% offer on one marketplace can pay you less than a 78% offer on another.
::
::step{title="Accept, Counter or Decline"}
Click **Accept**, **Decline**, or **Counter** and enter the **Counter amount**. If the marketplace only accepts counters within a range (Poshmark does), amounts outside it are blocked before sending.
::
:::

If an offer has expired or been withdrawn by the time you counter, Crossly says so: **Couldn't send that counter. It may have expired or been withdrawn.**

### When there are no buttons

Some offers are visible but can't be answered from Crossly yet. You'll see **Crossly can see this offer but can't reply to it on Mercari yet — respond in the Mercari app.** Answer it there.

### Scam warnings

Crossly checks buyer messages for common fraud patterns: paying off the marketplace, shipping to a different address, pressure to hurry. A flagged offer shows **⚠ Likely scam**. Don't accept it without checking.

## Sending offers yourself

### From a conversation (Grailed)

When a Grailed buyer messages you about an item, you can send them an offer right from the thread: click the tag button beside the message box (**Send offer**), enter an amount below the listing price (whole dollars) and confirm. The buyer gets it on Grailed and can accept it there, and the offer card in the thread updates when they answer. The button only appears on marketplaces where Crossly can send offers from a conversation. See [Unified inbox](https://crossly.net/guides/unified-inbox#sending-an-offer-from-the-conversation).

### With automation

Two automation actions send offers proactively. Set them up in **Automation → Rules → Create Rule** (see [Automation rules](https://crossly.net/guides/automation-rules)).

#### Send offer to likers

Sends a private discount to everyone who liked a listing, the way Poshmark's "offer to likers" works. Pair it with **When a buyer likes a listing**, or run it on a schedule.

| Setting | What it does | Default |
| --- | --- | --- |
| **Discount percent** | The discount, 5–90%. Required. |  |
| **Shipping free** | Cover the shipping as well. | off |
| **Min like count** | Only send when the listing has at least this many likes. | 1 |
| **Exclude recent offer days** | Skip likers who got an offer in the last N days. | 7 |

#### eBay: send Best Offer to interested buyers

Sends an offer to eBay buyers who are watching your listing.

| Setting | What it does | Default |
| --- | --- | --- |
| **Discount percent** | 1–50% off. Use this or a fixed discount. |  |
| **Discount fixed cents** | A fixed discount, in cents (500 = $5). |  |
| **Max listings per run** | Cap per run. | 50 |
| **Duration hours** | How long the offer lasts, 1–48 hours. | 24 |
| **Allow counter offer** | Let the buyer counter. | on |
| **Min eligible buyer count** | Skip listings with fewer watchers. | 1 |
| **Message** | Optional note, up to 250 characters. |  |

## Letting Crossly answer offers

### Auto-respond to offers (any platform, on net payout)

The recommended rule. Pair it with **When a buyer sends an offer**. It works on every marketplace where Crossly can answer offers, and measures each offer against what full price would pay you **on that marketplace**, so one rule means the same thing everywhere.

| Setting | What it does |
| --- | --- |
| **Basis** | **net** (default): take-home after fees and any marketplace label. **gross**: the sticker price. |
| **Accept at or above percent** | Accept offers worth at least this share of what full price would pay you. Required. |
| **Decline below percent** | Decline offers worth less than this. Required. |
| **Counter strategy** | For offers in between: **split** (halfway between the offer and your accept line), **fixed_percent** (counter at **Counter percent** of full price), or **none** (leave it for you). |
| **Floor cents** | A hard minimum, in cents. Never accepted below this, whatever the percentages say. |

Example: accept at 85%, decline below 65%, counter with split. An offer worth 75% of your full-price take-home gets a counter halfway between the offer and your 85% line.

### Other offer rules

| Action | When to use it |
| --- | --- |
| **eBay Best Offer auto-respond** | eBay only, with **When an eBay Best Offer arrives**. Set **Accept above** and **Decline below** in dollars, plus an optional **Counter** amount for offers in between (without it they wait for you). |
| **Auto-counter offers in messages (eBay + Poshmark)** | Offers that arrive in a chat. **Accept above** and **Decline below** in dollars; **Counter formula** **split** or **fixed** (with **Counter fixed**). |
| **Auto-decline offers below threshold** | Offers that arrive in a chat, below **Min acceptable percent** of your price. Optional **Counter amount**. Turn on **Use net payout** to measure on take-home. |

:::hint{style="warning" title="Set a floor"}
Always set **Floor cents** or a decline line. Without one, a rule can accept an offer you would never take by hand.
:::

## Offers on the go

- **Mobile app**: the **Offers** screen shows **Open** and **All** offers, with **Counter** and **Decline**, and **Check platforms** to look for new offers now. Counters outside a marketplace's allowed range are blocked (**Outside the range this platform will accept.**).
- **Telegram**: send `/offers` to the Crossly bot to see open offers with Accept and Decline buttons. See [Telegram](https://crossly.net/guides/telegram).
- **Notifications**: **Offer received** is on by default for the phone app. See [Notifications](https://crossly.net/guides/notifications).

## Crossly auctions: Second Chance Offers

If you run auctions on the Crossly marketplace, **Inbox → Offers** also shows **Second Chance Offers**: when a winner didn't pay, or you have another one, offer the item to an under-bidder at their highest bid. Choose how long the offer lasts (**1 day**, **3 days**, **5 days** or **7 days**).

## Related

- [Unified inbox](https://crossly.net/guides/unified-inbox)
- [Automation rules](https://crossly.net/guides/automation-rules)
- [Sharing and relisting](https://crossly.net/guides/sharing-and-relisting)

---

<sub>Source: [https://crossly.net/guides/offers](https://crossly.net/guides/offers). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
