<!-- Synced from https://crossly.net/guides/managing-listings.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Managing listings

> Read this page on crossly.net: **[crossly.net/guides/managing-listings](https://crossly.net/guides/managing-listings)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

The **Listings** page (left rail → **Listings**) is where you see and act on everything you've listed: what's live where, what's a draft, what's sold, and what needs attention. This guide covers finding listings, acting on one, acting on many, and the tools for keeping your catalogue tidy.

## The page at a glance

- **Tabs**: **All**, **Active**, **Draft**, **Sold** and **Archived**.
- **Sort**: **Date Created (Newest)**, **Date Created (Oldest)**, **Price (Highest)**, **Price (Lowest)**.
- **Search**: "Search by Title or SKU".
- **Marketplaces**: show only listings on the marketplaces you pick.
- **Advanced filters**: dates, attributes and issues (below).
- Header buttons: **Sets**, **More** (**Scheduled listings** and **Photo Studio**), **Import** and **New Listing** (with **Magic List**, "Snap a photo — AI fills the form", or **Manual List**, "Fill the form yourself").

Each row shows the photo, title, price, a quality grade, and a badge per marketplace the listing is live on. A listing marked **Auto-detected** was "Auto-created from a sale detected on a listing Crossly didn't have on file" (for example an item you'd listed by hand), so the sale could still be recorded.

## Advanced filters

**Advanced filters** ("Narrow the listings list by date, attribute, or condition") has three groups. Set what you need, then **Apply**; **Clear all** resets.

**Dates**: **Date Created**, **Last Modified Date**, **Date Sold**, **Last Listed Date**.

**Attributes**: **Brand**, **Category**, **Price range** and **Import Origin** (**Any**, **Imported**, **Manual** or **Listing only**).

**Issues to surface**, the ones worth checking weekly:

| Issue | Meaning |
| --- | --- |
| **Sold but Still Live** | "Sold items still buyable on a marketplace — a delist failed, is pending, or never ran." Fix these first. |
| **Missing Sale Details** | "Listings marked sold but with no sale record attached." |
| **Duplicates** | "Listings sharing the same title as another listing of yours." |
| **Listed but Out of Stock** | At least one marketplace listing is still for sale, but available quantity is 0, so a buyer could pay for something you can't ship. |

## Acting on one listing

The row's menu (**Row actions**) offers:

- **Quick edit**: change **Title**, **Price** and **Status** (**Active**, **Paused**, **Draft**, **Archived**) without opening the editor. "For full editing (description, photos, per-platform overrides), open the listing."
- **Open full editor**: the full listing editor ([Creating listings](https://crossly.net/guides/creating-listings)).
- **Crosspost**: publish to more marketplaces ([Crossposting](https://crossly.net/guides/crossposting)).
- **Add to market catalog**: add the item to Crossly's shared product catalog so others can list against it.
- **Delist**: "It will be removed from every platform it's" live on. The listing stays in Crossly and can be relisted.
- **Archive**: delist and move it to the **Archived** tab.
- **Delete**: remove it from Crossly.

To see everything that happened to an item (listings, sales, delists, stock changes), open its inventory item's activity; see [Inventory basics](https://crossly.net/guides/inventory-model).

## Acting on many listings

Tick rows (or select all across pages) and a bulk bar appears:

| Button | What it does |
| --- | --- |
| **Edit** | Opens [Bulk edits](https://crossly.net/guides/bulk-edits) for the selected listings. |
| **Variations** | "Combine these into one product with options." See [Sale modes](https://crossly.net/guides/sale-modes). |
| **Merge** | Merge listings that are the **same item on different marketplaces** into one listing. |
| **Combine** | Combine **duplicates**: several listings of the same item. You choose which to keep; "It keeps its photos, its sales history, and its live marketplace listings." |
| **Move to store** | "Move these listings' Crossly copies into another of your stores" (for sellers with several Crossly stores). |
| **Status** | Re-checks whether each selected listing is still live on each marketplace and updates Crossly. |
| **Refresh** | Relists the selected listings, delisting and republishing, on the marketplaces you choose. See [Relisting and refreshing](https://crossly.net/guides/relisting-and-refreshing). |
| **Delist** | Takes the listings down on the marketplaces you choose. |
| **Archive** | Delists and archives. |
| **Delete** | Deletes from Crossly. |

**Delist**, **Archive** and **Refresh** open a dialog showing each marketplace the selection is live on, so you can untick marketplaces to leave alone. It warns up front about accounts that will fail: "Session expired", with a **Reconnect** button, "Account disconnected — delist will fail." or "Account status unknown — delist may fail."

The same dialog has its own **Advanced filters** to narrow what gets taken down: **Listed more than** … days ago, **No sale in last** … days, **Price**, **Fewer than** … total views or total favorites, **Quantity ≤**, **Crossposted on** (or **Crossposted on ≥**) … marketplaces, **Brand contains**, **Condition is**, and **Has any of labels** / **Has none of labels** (the labels you set on the listing form). A preview updates as you change them.

Merge, Combine, Variations and Move to store aren't offered on the **Sold** tab.

:::hint{style="info" title="Bulk actions and your plan"}
Multi-listing actions that create value (crossposting, relisting, updating, field edits) need a paid plan; on Free they work one listing at a time. Taking listings down is never gated: delist, archive and delete work in bulk on every plan, so you can always stop a problem or clean up.
:::

Bulk actions run in the background. The jobs panel at the corner of the screen shows progress, and its **History** link opens **Background jobs** with a per-marketplace breakdown of each job.

## Sets

**Sets** (header button) are saved groups of listings defined by filters: "A set is a reusable group of listings you can run bulk actions on, or reference from rules and feeds."

:::stepper
::step{title="Create a set"}
Click **Sets → New set**. Give it a **Name** (e.g. "Nike under $50") and filters: **Brand(s)**, **Category(s)**, **Status** (Any status, Active, Draft, Sold).
::
::step{title="It stays current"}
"Filters are evaluated live — the set always reflects matching listings now."
::
::step{title="Run actions on it"}
From **Saved sets**, run **Check status**, **Delist** or **Relist** on everything in the set.
::
:::

Deleting a set ("The set is removed. Your listings are untouched.") never touches the listings.

## Keeping things tidy

- **Check Sold but Still Live weekly.** A failed delist is the main way an item gets sold twice.
- **Merge after importing.** If you imported from several marketplaces, the same item may come in as separate listings. **Merge** turns them into one listing so a sale anywhere delists everywhere.
- **Use labels** on the listing form to group items your way (a haul, a season, a storage bin), then target them with **Has any of labels** in the Delist dialog's filters.

## Related guides

:::cards{columns="2"}
::card{title="Bulk edits" href="/guides/bulk-edits" icon="layers"} Edit many listings in a grid.
::card{title="Relisting and refreshing" href="/guides/relisting-and-refreshing" icon="repeat"} Bring stale listings back to the top.
::card{title="Fixing failed listings" href="/guides/fixing-failed-listings" icon="wrench"} When a marketplace says no.
::card{title="Auto-delist" href="/guides/auto-delist" icon="refresh-cw"} What happens when something sells.
:::

---

<sub>Source: [https://crossly.net/guides/managing-listings](https://crossly.net/guides/managing-listings). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
