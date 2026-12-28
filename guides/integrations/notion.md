<!-- Synced from https://crossly.net/guides/notion.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Notion

> Read this page on crossly.net: **[crossly.net/guides/notion](https://crossly.net/guides/notion)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Sync Crossly to Notion keeps your selling data in your own Notion workspace, as ordinary Notion databases. Build a sales board, filter inventory by marketplace, roll up profit by month, or link rows into your own pages and projects.

Each store connects on its own. The databases hold that store's data only.

## Connect Notion

:::stepper
::step{title="Open the Notion page in Crossly"}
In Crossly, go to **Settings → Integrations** and choose **Notion**. Then choose **Connect Notion**. (Pick the store first in the store switcher, if you have more than one.)
::
::step{title="Allow access and share one page"}
Notion asks you to pick a workspace and shows its page picker. Tick **one** page: that is where Crossly puts its databases. A new, empty page called "Crossly" works well. Choose **Allow access**.
::
::step{title="Done"}
Back in Crossly, the databases are made under that page and the first full sync starts. If you shared several pages, Crossly asks which one to use.
::
:::

The first sync copies every sale and every inventory item of the store. Notion accepts about three changes a second, so a large store takes a while the first time (roughly 10,000 rows an hour). After that only changes are sent.

## The databases

Crossly makes these databases under your page. You can rename them, move them, add your own columns, views, filters and formulas: Crossly keeps writing to the same databases by their id and never touches your own columns.

### Crossly Sales

One row per sale (an order with several items is one row per item).

| Column | What it holds |
| --- | --- |
| **Item** | The listing's title |
| **Date** | When the sale was detected |
| **Marketplace** | eBay, Poshmark, Mercari, ... |
| **Sale price** | What the buyer paid for the item, before tax |
| **Fees** | Marketplace fees |
| **Shipping** | What you paid for shipping |
| **Cost** | The item's cost when it sold |
| **Net profit** | Sale price minus fees, cost and shipping, as Crossly's Analytics shows it |
| **Status** | Sold, Cancelled, Refunded, Partly refunded or Details pending |
| **Currency** | The currency of the money columns (USD unless the marketplace sold in another) |
| **Order** | A link to the order in Crossly |
| **Crossly ID** | The sale's id in Crossly |

A sale whose details are still pending (the marketplace has not told Crossly the price yet) shows blank money columns, not $0, until the details arrive.

### Crossly Inventory

One row per inventory item.

| Column | What it holds |
| --- | --- |
| **Title** | The item's title |
| **SKU** | Your SKU |
| **Quantity** | Units on hand |
| **Available** | Units not held for an order |
| **Cost** | Cost per unit |
| **Status** | Active, Sold, Archived, ... |
| **Live on** | Every marketplace the item is listed on right now |
| **Crossly link** | A link to the item in Crossly |
| **Crossly ID** | The item's id in Crossly |

### Crossly Listings (optional)

Turn it on under **Databases** on the Notion page in Crossly. One row per listing: **Title**, **Price**, **Status**, **SKU**, **Live on**, **Crossly link** and **Crossly ID**.

Tip: hide the **Crossly ID** column in your views. Crossly does not need it to find a row; it is there so you can tell which Crossly sale or item a row is.

### What is never synced

Buyer names, addresses, emails and phone numbers are **not** written to Notion. Neither are photos or your private notes.

## How the sync works

- **New sales** arrive within about a minute of Crossly detecting them, whichever marketplace they came from.
- **Stock and listing changes** (a quantity change, a new listing, a delist, a price change) arrive within about a minute too.
- **Every night** Crossly runs a full reconcile: it checks every row, writes the ones that changed (a refund, a cost you edited), and moves rows whose sale or item was deleted in Crossly to Notion's trash.
- **Sync now** on the Notion page in Crossly runs that full reconcile right away.

Crossly writes a row only when something it shows has changed, so an unchanged store costs Notion nothing. It keeps under Notion's limit of about three requests a second per connection and waits whenever Notion asks it to slow down.

### If you change things in Notion

| You | Crossly |
| --- | --- |
| Edit a Crossly column in a row | Writes its own value back the next time that row changes in Crossly, or at the nightly reconcile |
| Delete a row | Makes it again the next time that sale or item changes, or at the nightly reconcile |
| Delete a Crossly column | Adds it back at the next full sync |
| Delete a Crossly database | Makes it again under your page at the next full sync |
| Add your own columns, views or formulas | Leaves them alone |
| Stop sharing the page with Crossly | Stops syncing and asks you to choose a page again |

## Change the page

On the Notion page in Crossly, under **Page**, choose another page shared with Crossly and **Move to this page**. Crossly makes new databases there and syncs into them. The old databases stay where they were.

To share another page with Crossly: in Notion, open the page, choose **•••** at the top right, then **Connections**, and add **Crossly**.

## What Crossly can do in your workspace

Crossly asks Notion for:

- **Read content**: to find the page you shared and the Crossly databases under it.
- **Insert content**: to make the Crossly databases and add a row for each sale, item and listing.
- **Update content**: to keep those rows current.

Crossly asks for **no user information**: it never sees the names or emails of the people in your workspace. It can only see the pages you share with it.

## Disconnect

On the Notion page in Crossly, choose **Disconnect**. Crossly stops syncing that store, tells Notion to revoke its access, and forgets it. The Crossly databases and their rows stay in your workspace; delete them in Notion if you want them gone.

You can also remove Crossly from Notion itself (**Settings → Connections**). Crossly then shows **Access revoked** and asks you to reconnect.

## For developers

Everything on the Notion page is in the API, the SDK and the MCP server, per store (`X-Storefront-Id`):

|  |  |
| --- | --- |
| `GET /api/v1/integrations/notion` | Status: workspace, page, databases, last sync, rows per database, last error |
| `POST /api/v1/integrations/notion/connect-url` | The Notion consent URL to open in a browser |
| `GET /api/v1/integrations/notion/pages` | The pages shared with Crossly |
| `PUT /api/v1/integrations/notion/page` | `{ "pageId": "…" }`: make the databases under this page |
| `PATCH /api/v1/integrations/notion/settings` | `{ "listings": true }`: the Listings database on or off |
| `POST /api/v1/integrations/notion/sync` | Sync now |
| `DELETE /api/v1/integrations/notion` | Disconnect |

SDK: `crossly.notion.status()`, `connectUrl()`, `pages()`, `setPage(pageId)`, `updateSettings({ listings })`, `syncNow()`, `disconnect()`. MCP tools: `get_notion_sync`, `get_notion_connect_url`, `list_notion_pages`, `set_notion_page`, `update_notion_settings`, `sync_notion_now`, `disconnect_notion`. Reads need the `integrations:read` scope, changes `integrations:write`.

## Troubleshooting

**"No pages are shared with Crossly yet."** You allowed access without ticking a page. Choose **Connect Notion** again and tick one, or share a page from Notion (**•••** → **Connections** → **Crossly**).

**"The Notion page Crossly syncs under is no longer shared with Crossly."** The page was deleted or unshared. Share it again, or choose another page.

**"Notion rate-limited the sync."** Notion asked Crossly to slow down, usually during a first sync of a big store or when other tools write to the same workspace. Crossly retries by itself.

**"Access revoked."** Crossly was removed in Notion's settings. Choose **Reconnect Notion** and pick the same workspace: the existing databases are kept.

---

<sub>Source: [https://crossly.net/guides/notion](https://crossly.net/guides/notion). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
