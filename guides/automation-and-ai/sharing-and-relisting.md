<!-- Synced from https://crossly.net/guides/sharing-and-relisting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sharing and relisting

> Read this page on crossly.net: **[crossly.net/guides/sharing-and-relisting](https://crossly.net/guides/sharing-and-relisting)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

On social marketplaces such as Poshmark, Mercari, Depop and Vinted, a listing nobody has seen lately slides down the feed. Sellers fight that by sharing their closet every day, joining Posh Parties, relisting stale items and following back. Crossly does all of it with [automation rules](https://crossly.net/guides/automation-rules), from its own servers, so you don't need a browser open.

Every action in this guide is set up the same way: **Automation → Rules → Create Rule**, pick a trigger (usually a schedule), pick the action below, fill in its settings and choose the marketplaces.

:::hint{style="info" title="Your accounts must stay connected"}
These actions run on your marketplace accounts through the session your browser extension shares with Crossly. If a session expires, the actions fail until you reconnect in **Settings → Platforms**. Add a **When a platform disconnects (cookies expire)** rule with a notification so you hear about it straight away.
:::

## Sharing

### Share your closet (Poshmark)

Shares every active listing in your Poshmark closet to your followers, newest first by default.

| Setting | What it does | Range | Default |
| --- | --- | --- | --- |
| **Max items** | How many listings to share per run | 1–500 | 50 |
| **Delay ms** | Pause between shares, in milliseconds (3000 = 3 seconds) | 500–30000 | 3000 |
| **Order** | Which listings go first: newest, oldest or random |  | newest |

A typical setup is **Daily at a specific UTC hour** plus **Share your closet**. Remember the hour is UTC. Keep a sensible delay: sharing hundreds of items seconds apart is exactly the pattern marketplaces watch for.

### Share to a Posh Party / community

Submits your listings to a matching Posh Party.

| Setting | What it does | Range | Default |
| --- | --- | --- | --- |
| **Count** | How many listings to share | 1–200 | 30 |
| **Target parties** | Specific party names. Leave empty to let Crossly pick the matching party. |  | empty |

### Share a single listing

Shares one listing using each marketplace's own share or refresh. Use it with listing triggers, for example **When a listing crosses an age threshold** or **When a listing metric crosses a threshold**. **Platforms** limits where it shares; empty means every eligible marketplace.

## Relisting stale listings

### Auto-relist (delist + republish to refresh)

Many marketplaces show newly published listings more prominently. Auto-relist ends a stale listing and publishes it again as a fresh listing.

| Setting | What it does | Default |
| --- | --- | --- |
| **Platforms** | Marketplaces to refresh. Empty means every marketplace the listing is live on. | empty |
| **Min days listed** | Only relist listings older than this. | 30 |
| **Copy photos** | Upload the photos again with the new listing. | on |

Relisting helps most on **Poshmark, Mercari, Depop, Vinted and Grailed**, where fresh listings get a visibility boost.

:::hint{style="warning" title="What you lose when you relist"}
A relisted item is a new listing on the marketplace: new link, new listing ID, and its likes, watchers and age start again. Don't relist something that has many likes you plan to send offers to. Send the offer first. On Grailed, relisting is also the only way to undo a price drop, because Grailed never lets a dropped price go back up.
:::

### Archive stale listings

The opposite of a relist: delists listings older than **Older than days** with total views under **Views below** (default 5), and archives them in Crossly. Pair with **On a cron schedule** for a monthly clean-up.

## Social

| Action | What it does | Key settings |
| --- | --- | --- |
| **Follow back new followers** | Follows anyone who follows you (Poshmark, Depop, Mercari). | **Max per run** (default 50) |
| **Follow users who post a brand (Poshmark)** | Searches Poshmark for a brand and follows people who post it, skipping anyone you already follow. | **Brand**, **Platform** (Poshmark only), **Max follows per run** (required) |
| **Like back people who liked your listing** | Likes one of each recent liker's listings. | **Max per listing** (1–25, default 5), **Cooldown days** (default 14) |
| **Share listings of people who shared yours** | Shares a listing from anyone who shared yours (mostly Poshmark). | **Max per run** (default 20), **Cooldown days** (default 7) |
| **Follow the buyer post-sale** | After a sale, follows the buyer. |  |

The cooldowns stop Crossly engaging the same person over and over.

## The Crossly Network pool

The Crossly Network is an opt-in pool of Crossly sellers who share, follow and like each other's listings from their own accounts. You give engagement and you get it back.

:::stepper
::step{title="Join"}
The Network moved out of Settings: go to **Automation → Settings → Crossly Network** and click **Join**. Joining is free and you can leave at any time.
::
::step{title="Choose what others may do"}
Switch on **Let other members share my listings**, **Let other members follow me** and **Let other members like my listings**.
::
::step{title="Give back with a rule"}
Create a scheduled rule with one of the pool actions:

- **Share pool — promote other Crossly sellers**: shares one listing each from **Max shares per run** members (1–50, default 10).
- **Follow pool — connect with other Crossly sellers**: follows **Max follows per run** members (1–50, default 10).
- **Like pool — heart other Crossly sellers' listings**: likes **Max likes per run** listings (1–100, default 20).
::
:::

There is a daily quota on pool engagement, so a run that hits it is recorded as such in **History**. If you **Leave** the pool, your pool actions stop doing anything and other members stop engaging with your listings.

## Pausing it all

[Vacation mode](https://crossly.net/guides/vacation-mode) pauses every automation rule and the share scheduler. Turn a single rule off with its switch on **Automation → Rules**.

## FAQ

:::expandablegroup
:::expandable{title="How often should I share?"}
Once or twice a day is the common pattern. Add a second rule at a different hour rather than raising **Max items** very high.
:::

:::expandable{title="Can I share on marketplaces other than Poshmark?"}
**Share a single listing** uses whatever share or refresh a marketplace offers. Closet sharing and Posh Parties are Poshmark features.
:::
:::

## Related

- [Automation rules](https://crossly.net/guides/automation-rules)
- [Offers](https://crossly.net/guides/offers): sending offers to likers
- [Browser extension](https://crossly.net/guides/browser-extension)

---

<sub>Source: [https://crossly.net/guides/sharing-and-relisting](https://crossly.net/guides/sharing-and-relisting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
