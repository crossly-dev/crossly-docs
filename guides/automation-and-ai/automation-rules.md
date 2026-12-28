<!-- Synced from https://crossly.net/guides/automation-rules.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Automation rules

> Read this page on crossly.net: **[crossly.net/guides/automation-rules](https://crossly.net/guides/automation-rules)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Automation rules do the chores you would otherwise do by hand every day: sharing your Poshmark closet, dropping the price of stale listings, sending offers to people who liked an item, thanking buyers, answering lowball offers, alerting you when an order is about to ship late. You set a rule up once and Crossly runs it for you, on every marketplace you choose.

Open **Automation** in the sidebar. The page has four tabs:

- **Rules** (single-step): one trigger, one action. This guide.
- **Workflows** (multi-step): a trigger followed by a chain of actions and waits. See [Workflows and scheduled sales](https://crossly.net/guides/workflows-and-scheduled-sales).
- **Sales** (timed markdowns): a percentage off for a set window. Same guide.
- **History** (recent fires): what ran, when, and whether it worked.

## How a rule works

Every rule is a sentence: **when** something happens (the _trigger_), **if** something is true (an optional _condition_), **do** something (the _action_), **on** these marketplaces.

> When a listing is 30 days old, if its price is above $20, lower the price by 10% on Poshmark, Mercari and Depop.

## Creating a rule

:::stepper
::step{title="Click Create Rule"}
On **Automation → Rules**, click **Create Rule**. If you have no rules yet, you can start from one of the suggestions instead: **Share to followers daily**, **Price drops for stale items** or **Send offers to likers**.
::
::step{title="Name it"}
Give it a **Rule Name** you'll recognise, for example "Share closet every morning".
::
::step{title="Pick the trigger"}
Under **Trigger** ("When should this rule fire?"), choose from the list. Each trigger shows a description, and its settings appear underneath.
::
::step{title="Add a condition (optional)"}
Under **Condition (optional)**, leave **No condition — fire on every match**, or narrow it down, for example to listings in a price range.
::
::step{title="Pick the action"}
Under **Action** ("What should happen when the trigger fires?"), choose what Crossly should do and fill in its settings.
::
::step{title="Choose marketplaces"}
Under **Platforms**, tick at least one marketplace the rule applies to.
::
::step{title="Save"}
The rule is active straight away. You'll see it on the **Rules** tab.
::
:::

### Managing rules

Each rule on the **Rules** tab shows when it last ran, when it runs next (for scheduled rules), and how many times it has run. From there you can:

- turn it on or off with the switch (**Active - click to disable**);
- click **Run Now** to fire it immediately;
- open it to edit it, **Export** it as a file, or **Delete** it.

**Export all** downloads every rule as one file. **Import** brings rules in from a file or pasted text, for example a recipe shared by another seller. Imported rules arrive paused unless you tick **Activate immediately**, so you can review them first. If some recipes in a file are invalid, the rest still import and the dialog tells you which failed and why. Exported files end in `.crossly-recipe.json` (one rule) or `.crossly-recipes.json` (several); keep that ending when you share a recipe, and code editors will check the file for you.

## Triggers

### On a schedule

| Trigger | What it does |
| --- | --- |
| **Daily at a specific UTC hour** | Runs once a day at the hour you set (**Hour utc**, 0–23). The hour is in UTC, not your local time: 14 UTC is 10 AM Eastern in summer. |
| **On a cron schedule** | Runs on any schedule you can write as a cron expression, for example `0 9 * * *` for 9 AM every day. Set **Timezone**; it defaults to America/New_York. |
| **Every N minutes** | Runs repeatedly. The minimum is 15 minutes. |
| **Between two timestamps (start + end)** | Fires once when the window opens and again when it closes. Use it for weekend sales or a temporary vacation. |

### Listings

| Trigger | What it does |
| --- | --- |
| **When a listing is created** | A new listing publishes anywhere. |
| **When a listing sells** | A sale is detected. Good for thank-you messages. |
| **When a buyer likes a listing** | A new like (mostly Poshmark, Depop and Etsy). Pair with **Send offer to likers**. |
| **When a buyer comments on a listing** | A new comment, on marketplaces where Crossly reads comment counts. |
| **When another platform drops the price** | The same item is repriced elsewhere. |
| **When a listing crosses an age threshold** | Fires once, the first time a listing reaches **Age days**. |
| **Listing has no views after N days** | Listings older than **Age days** with no more than **Max views**. |
| **When a listing metric crosses a threshold** | Views, favorites, days listed or price crosses a value you set. Shopify doesn't report views, so use days listed there. |
| **When a competitor undercuts your price** | The cheapest comparable listing drops below yours by **Min delta percent** (default 5%). |

### Orders

| Trigger | What it does |
| --- | --- |
| **When an order ships** | Tracking is sent to the marketplace. |
| **When an order is due to ship within 24h** | An unshipped order's ship-by deadline is less than a day away. |
| **When an order is past its ship-by date** | An unshipped order missed its deadline. |
| **Order unshipped after N days** | Paid but unshipped for **Days overdue** days. |
| **When an order is delivered** | The carrier marks it delivered. Good for review requests. |
| **When a buyer opens a dispute** | A payment dispute or case opens (eBay payment disputes today). |
| **When an order is returned**, **refunded** or **cancelled** | The order changes accordingly. |

### Inventory, messages and accounts

| Trigger | What it does |
| --- | --- |
| **Inventory drops below a threshold** | Stock falls to or below **Threshold**. |
| **Item is fully sold out** | Stock reaches zero. |
| **A return is restocked** | A return goes back on the shelf. Pair with **Cross-post to more platforms** to republish it. |
| **When a buyer sends a message** | Any new buyer message. Optionally only for a classified **Intent**: question, offer, spam or shipping question. |
| **When a buyer sends an offer** | Any offer, from chat or from the marketplace's offers list. |
| **When an eBay Best Offer arrives** | eBay Best Offers specifically. |
| **When a platform disconnects (cookies expire)** | A marketplace session expires. Pair with a notification so sales keep syncing. |

## Conditions

| Condition | What it checks |
| --- | --- |
| **Listing is on a specific platform** | Only listings on the marketplaces you name. |
| **Listing price is in a range**, **above** or **below** | The listing price against your bounds. |
| **Listing age is in a range** | Days listed between a minimum and maximum. |
| **Listing has tags** | The listing carries the tags you name (any of them, or all with **Match all**). |
| **Listing has label** | The inventory item has the label you name. |

## Actions

### Pricing

| Action | What it does |
| --- | --- |
| **Lower the listing price** | By a percent (5–90) or a fixed amount, never below **Floor**, optionally only for listings older than **Min days listed**. The new price goes to every connected marketplace. |
| **Raise the listing price** | The mirror image, capped by a ceiling. |
| **Reprice against the market** | Prices against comparable listings: undercut the lowest, match a percentage of the median, step down each run, climb back when the undercutter is gone, or follow what the same product actually sold for. Set floors, a ceiling and minimum changes. Turn on **Require approval** to have every change wait for your **Apply** or **Skip**. |
| **Sync price to the lowest active platform** | Brings all your marketplaces down to your own lowest price there, never below the floor. |
| **Timed sitewide discount** | Takes a percentage off for a window and puts prices back exactly when it ends. |
| **Apply a bundle discount banner** | Sets a "bundle 2+ for 15% off" style promotion (Poshmark bundle discount, Mercari shop coupon). |

### Sharing, relisting and social

See [Sharing and relisting](https://crossly.net/guides/sharing-and-relisting) for the detail on **Share your closet (Poshmark)**, **Share to a Posh Party / community**, **Share a single listing**, **Auto-relist**, **Follow back new followers**, **Like back people who liked your listing**, **Share listings of people who shared yours** and the Crossly Network pool actions.

### Offers and messages

See [Offers](https://crossly.net/guides/offers) for **Send offer to likers**, **eBay: send Best Offer to interested buyers**, **Auto-respond to offers**, **Auto-decline offers below threshold**, **Auto-counter offers in messages** and **eBay Best Offer auto-respond**.

| Action | What it does |
| --- | --- |
| **Send a templated message** | Messages the buyer. Use `{{buyerName}}`, `{{listingTitle}}`, `{{price}}` and `{{platform}}` in the text. |
| **Send a post-sale thank-you** | With **When a listing sells**, thanks the buyer. |
| **Send a saved canned response** | Sends one of your saved replies, for example to answer shipping questions. |
| **Auto-archive AI-flagged scam threads** | Archives conversations that score above the scam threshold (default 70). Nothing is sent. |

### Listings and orders

| Action | What it does |
| --- | --- |
| **Delist the listing** | Ends it everywhere. |
| **Archive stale listings** | Delists listings older than a number of days with views below a number, and archives them. |
| **Cross-post to more platforms** | Lists on the **Target platforms** it isn't on yet. |
| **Update a listing field** | Sets one field (title, description, condition, brand, size, color, category…) on every matching listing. |
| **Add a tag to the listing** / **Remove a tag from the listing** | Tags in Crossly. |
| **Cancel the order** | Cancels an unshipped order. Where the marketplace lets Crossly cancel (the rule builder lists them) it cancels there too; elsewhere, including Mercari, only in Crossly, and the run history tells you to cancel on the marketplace yourself. |
| **Toggle vacation mode on / off** | See [Vacation mode](https://crossly.net/guides/vacation-mode). |

### Alerts and other tools

**Email yourself**, **Send a Telegram message**, **Send a Slack message**, **Send a Discord message** and **POST to a custom webhook** alert you or your tools (see [Notifications](https://crossly.net/guides/notifications)). **Push buyer to CRM** sends the buyer to a connected CRM (see [Customers](https://crossly.net/guides/customers)), and **Follow the buyer post-sale** follows them on the marketplace.

## Plan limits

| Plan | Automation rules |
| --- | --- |
| Free | 1 |
| Starter | 5 |
| Pro | 20 |
| Business | Unlimited |
| Scale | Unlimited |

Rules that publish (**Auto-relist** and **Expand to more marketplaces**) use your monthly crossposts like any other publish. When a listing needs more crossposts than you have left, the rule leaves it alone, so an auto-relist never takes a listing down that it can't put back up. The run shows as **Skipped**, not **Failure**, you get one notification for the month, and the rule carries on by itself after the reset.

## Good habits

- **Test first.** Save, click **Run Now** once, check **History**, then leave it running.
- **Always set a floor** on price drops and repricing, and **mind the UTC hour** on daily rules.
- **Don't stack sharing rules** on overlapping schedules; it only doubles the activity marketplaces watch for.
- **Watch History.** Each run is marked **Success**, **Partial**, **Failure** or **Skipped**. If a rule stops working you also get an **Automation failed** notification. [Vacation mode](https://crossly.net/guides/vacation-mode) pauses every rule until you turn it off.

## Related

- [Workflows and scheduled sales](https://crossly.net/guides/workflows-and-scheduled-sales)
- [Sharing and relisting](https://crossly.net/guides/sharing-and-relisting)
- [Offers](https://crossly.net/guides/offers)
- [Smart actions](https://crossly.net/guides/smart-actions)

---

<sub>Source: [https://crossly.net/guides/automation-rules](https://crossly.net/guides/automation-rules). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
