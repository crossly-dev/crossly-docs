<!-- Synced from https://crossly.net/guides/how-crossly-verifies-stats.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# How Crossly verifies profile stats

> Read this page on crossly.net: **[crossly.net/guides/how-crossly-verifies-stats](https://crossly.net/guides/how-crossly-verifies-stats)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Your public profile at **crossly.net/seller/your-handle** can show numbers: items sold, sales, best sale, sell-through, streaks, vault value and more. A number with the **Verified by Crossly** mark was computed by Crossly from sales that Crossly itself recorded from the marketplace. You can't type it in, and nobody can edit it.

## Which sales count as verified

A sale counts toward a verified number only when **all** of these are true:

- **Crossly recorded it from the marketplace.** It came in through the marketplace's own notification, Crossly's order sync for your connected account, the sales history Crossly pulls when you first connect an account, or a confirmed on-chain sale.
- **It's on a marketplace or store you show.** In the profile editor's **Sources** tab you choose which connected marketplaces and which Crossly stores count. A hidden source counts toward nothing.
- **It's a real, completed sale.** Deleted, cancelled and "details pending" sales don't count. Refunds are subtracted: refunding $5 of a $25 sale leaves $20.
- **It isn't a sale to yourself.** A Crossly checkout bought by you or by someone on your team, or shipped to one of your own ship-from addresses, never counts.
- **It's a real account.** A developer's sandbox seller, with its simulated marketplaces, never earns verified numbers.

Some sales count toward item numbers but not money. When Crossly sees that a listing sold on the marketplace but never sees the order (for example, from a listing health check), the item counts as sold, but it adds nothing to your sales total because there's no price to verify.

## What is never verified

- Sales you add by hand.
- Sales found in a forwarded email.
- Sales another app reports on your behalf.
- Spreadsheet or CSV imports.
- **Net profit.** It depends on costs you enter yourself, so it can be shown, but it never carries the mark.
- Declared values in the vault. **Vault value** uses public market prices only. If any unit you hold has no public price, the total is shown without the mark.

You can choose to show numbers from **all** your sales, including ones Crossly can't verify, in the editor's **Privacy** settings. Those numbers are shown without the mark, and they never appear on a share card's "Verified" line.

## As of

Every number says when it was computed ("as of Nov 26, 10:04"). Crossly recomputes your numbers in the background, every 15 minutes when you have new sales and at least once a day, so your page loads quickly and your stats stay current. To recompute right away, select **Refresh stats** in the editor. You can do this once every five minutes.

## Timeframes

Each stat can cover a rolling window or a fixed range:

| Timeframe | Covers |
| --- | --- |
| Last 7 / 30 / 90 days | The last 7, 30 or 90 days, including today |
| Last 6 / 12 months | The last 6 or 12 months, including today |
| Year to date | January 1 to today |
| All time | Everything since your first sale |
| Custom | Any start and end date, up to 10 years |

Days are counted in your time zone (**Settings → Account**). A rolling window moves forward each day, so "Last 30 days" always means the 30 days up to the "as of" date.

## Exact, rounded and tiers

You choose how precisely each money or count stat is shown:

- **Exact**: the full number, like **$212,480** or **1,284**.
- **Rounded**: rounded _down_ to two significant figures, like **$210k+** or **1.2k+**. Rounding never goes up, so a seller at $99,900 never reads "$100k+".
- **Tier**: only the band you're in, like **$100k+**. The bands are $1k, $10k, $50k, $100k, $250k, $500k, $1M, $5M and $10M for money, and 100, 500, 1k, 5k, 10k, 50k and 100k for counts.

When you choose rounded or a tier, the exact number never leaves Crossly. It isn't on the page, in the page's data, in share links or in the share image. Rates, durations, ratings and dates are always shown exactly.

Charts follow the same rule: a sales chart shown as rounded or as a tier shows the shape of your sales without the amounts. A split by marketplace, category or brand shows percentages only.

## Money and currencies

Money is shown in US dollars. Sales made in another currency are converted at today's reference rate, so a sale in pounds or euros can move slightly from day to day. Crossly doesn't keep historical exchange rates.

## Team accounts

If you work on someone else's team, you can show that account's marketplaces and numbers on your own profile only when the account owner allows it. Owners turn this on with **Profile — showcase this account**, under **Analytics, books & tax** in the teammate's access settings (**Settings → Team**). Those numbers are credited to the owner's account, never shown as yours, and they disappear from your profile as soon as the owner turns access off.

## Milestones

Milestones, such as **$100k club**, **1,000 sold** or **1-year streak**, are earned from verified numbers on your own account only: a team account you show never earns you a milestone. A milestone is public only while your profile shows a milestones block that includes it. Each one records the date you first reached it. A later refund doesn't remove a milestone you've already earned. You can hide any milestone from your profile, and each one has its own share page and card.

## What other people can see

- Only the stats you add to your profile, and only over the timeframes you chose. A link to a stat you don't show leads to a "not found" page.
- Never a buyer's name or address. Recent sales show the item, marketplace, day and, if you allow it, the price.
- A stat's coverage is shown only as "1+" or "10+" sales, never the exact count.

See [Profile and preferences](https://crossly.net/guides/profile-and-preferences) for the rest of your profile settings.

---

<sub>Source: [https://crossly.net/guides/how-crossly-verifies-stats](https://crossly.net/guides/how-crossly-verifies-stats). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
