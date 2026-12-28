<!-- Synced from https://crossly.net/guides/relisting-and-refreshing.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Relisting and refreshing

> Read this page on crossly.net: **[crossly.net/guides/relisting-and-refreshing](https://crossly.net/guides/relisting-and-refreshing)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Many marketplaces show newer listings higher in search and feeds. An item that's been sitting for 60 days can often sell within days of being relisted, with no price change at all. Relisting means taking the listing down and publishing it again as a new listing, which Crossly can do for you on one marketplace, many marketplaces, or a whole catalogue on a schedule.

## When relisting helps

Crossly treats these marketplaces as ones where a fresh listing meaningfully boosts visibility, and suggests relisting stale items there:

- **Poshmark**
- **Mercari**
- **Depop**
- **Vinted**
- **Grailed** (relisting also resets Grailed's one-way price rule; see [Grailed](https://crossly.net/guides/grailed))

On these, the listing editor shows a freshness signal with the oldest days-listed and a **Relist** prompt.

### When to think twice

- **Etsy** charges a listing fee for every new listing, so each relist costs money. Use Etsy's own **Auto-renew on expiry** instead ([Etsy](https://crossly.net/guides/etsy)).
- **eBay** fixed-price listings don't need relisting to stay visible, and a new listing loses its watchers and sales history.
- On every marketplace, a relist creates a **new** listing: likes, watchers, comments and the old URL don't carry over.
- **Whatnot** is different: delisting pauses the listing and relisting unpauses the same one ([Whatnot](https://crossly.net/guides/whatnot)).

## Ways to relist

### One listing

- In the listing editor, use the **Relist** prompt on the freshness signal.
- When saving edits to a live listing, choose **Relist** for a marketplace in **This item is live — push your edits?** (instead of **Update**). Use this when a change can only take effect on a new listing.
- **Re-list to sync** in the action bar pushes saved changes that haven't reached the marketplaces yet.

### Many listings

On the **Listings** page, select listings and click **Refresh** in the bulk bar. A dialog lists every marketplace the selection is live on; untick any you want to leave alone. It warns about accounts whose session has expired before anything runs. Bulk relisting needs a paid plan ([Managing listings](https://crossly.net/guides/managing-listings)).

### A saved set

Create a **Set** (for example "Mercari, listed 45+ days") and run **Relist** on it from **Saved sets**. The set always reflects matching listings at the moment you run it.

### Automatically

In [Automation rules](https://crossly.net/guides/automation-rules), the **Auto-relist (delist + republish to refresh)** action ("Most platforms boost newly-published listings — relist when stale") has these settings:

| Setting | Default | What it does |
| --- | --- | --- |
| Platforms | All currently-live | Which marketplaces to refresh. |
| Only relist listings older than N days | 30 | How stale a listing must be. |
| Re-upload photos | On | Uploads the photos again rather than reusing them. |

Pair it with a schedule trigger (for example every morning) for a hands-off relisting routine. Related actions: **Archive stale listings** (listings older than N days with fewer than a set number of views, default 5) and **Cross-post to more platforms** (fills in marketplaces a listing isn't on yet).

### Listing duration

The **Listing duration** setting on the Crosslister form (3, 5, 7, 10 or 30 days) lets Crossly "auto-relist / end everywhere it applies" when the duration runs out. See [Sale modes](https://crossly.net/guides/sale-modes).

## Bumps and shares (without relisting)

Some marketplaces have their own lighter-weight refresh:

- **Poshmark** sharing pushes your listing to the top of feeds. Crossly runs closet and party sharing as automation rules (**Share your closet (Poshmark)**, **Share to a Posh Party / community**); see [Poshmark](https://crossly.net/guides/poshmark).

## Tips

- **Relist a few at a time, often**, rather than everything at once. A steady flow of fresh listings looks natural and keeps you in the feeds all week.
- **Relist before you drop the price.** Visibility is often the problem, not price. If a relisted item still doesn't move, then try [Pricing tools](https://crossly.net/guides/pricing-tools).
- **Check connections first.** A relist delists and republishes; if a session has expired, the republish can't happen. The Refresh dialog warns you, so reconnect before confirming.

## Related guides

:::cards{columns="2"}
::card{title="Managing listings" href="/guides/managing-listings" icon="list-checks"} Bulk actions and sets.
::card{title="Automation rules" href="/guides/automation-rules" icon="zap"} Schedule relisting.
::card{title="Pricing tools" href="/guides/pricing-tools" icon="dollar-sign"} When to change the price instead.
:::

---

<sub>Source: [https://crossly.net/guides/relisting-and-refreshing](https://crossly.net/guides/relisting-and-refreshing). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
