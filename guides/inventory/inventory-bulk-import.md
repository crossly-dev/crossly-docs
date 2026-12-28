<!-- Synced from https://crossly.net/guides/inventory-bulk-import.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Bulk import

> Read this page on crossly.net: **[crossly.net/guides/inventory-bulk-import](https://crossly.net/guides/inventory-bulk-import)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

The quickest way to start with Crossly is to bring in what you already have. If you have 400 listings live on a marketplace, you don't want to retype them. Crossly gives you two ways in:

- **Import existing listings** pulls what is already live on your connected marketplaces. It creates your inventory and links each item to the listing it came from, so Crossly can spot sales and delist straight away.
- **Spreadsheet** imports and exports your inventory as a CSV file. Use it to move off another tool or a spreadsheet, or to edit lots of items offline and load them back.

## Import existing listings

You can start an import in three places:

- **Listings** or **Inventory** → **Import**.
- On mobile: **More → Import**, then **Start import**.
- The command palette: **Import listings**.

First, connect the marketplace under **Settings → Platforms** (see [Marketplaces overview](https://crossly.net/guides/platform-overview)). If you have no connected marketplaces, the dialog tells you to connect one first.

:::stepper
::step{title="Pick your marketplaces"}
Choose one or more connected marketplaces. If you pick several, Crossly imports each one and merges items that share the same photo into one inventory item. For eBay, you can also choose which eBay sites to import from.
::
::step{title="Choose what to import"}
Under **What do you want to import?**, pick:

- **Both** (default): inventory plus linked listings. Pick this one unless you have a reason not to.
- **Inventory only**: creates inventory items and no listings. Nothing is tracked for sales.
- **Listings only**: tracks what's live, with no inventory items. You can only crosspost these after you link them to inventory.
::
::step{title="Decide on the extras"}
- **Also list on Crossly** is on by default. Imported items are also listed on the Crossly marketplace once their details finish coming over. Untick it if you don't want that.
- **Include sold & delisted** is off by default, so only active listings are pulled. Turn it on to bring in your history too. It's hidden when you pick **Inventory only**, because sold and delisted listings have no stock to add.
::
::step{title="Narrow it down (optional)"}
Open **Advanced filters** to import only listings dated between **Listed after** and **Listed before**, priced between **Min price ($)** and **Max price ($)**, or in a certain **Condition**. You can also set **Max to import**. **Smart dedup** is on by default: it reuses your existing Crossly listings and inventory items when it finds the same photo.
::
::step{title="Start it and keep working"}
Click **Start Import**. Progress appears in the **Background jobs** panel in the bottom-right corner, and you can keep using Crossly while it runs.
::
:::

### What happens to stock on import

Crossly works out each item's stock from the marketplaces that report a real count: eBay, Etsy, Shopify, Poshmark, Whatnot and Depop. If two of them disagree, Crossly takes the **lower** number and flags the conflict rather than quietly picking one, because overselling costs you more than underselling. Marketplaces that only hold one of each (Mercari, Grailed, Vinted and others) always say 1, so they don't get a say. If you have more on the shelf than your listings show, open the item and raise **Available** on the Stock card.

### Importing the same thing twice

Running an import again is safe:

- Listings Crossly already tracks are skipped as already imported, not duplicated.
- With **Smart dedup** on, a listing whose photo matches an item you already have is attached to that item instead of creating a new one.
- New listings you've made on the marketplace since your last import are brought in.

A re-import doesn't overwrite details you've edited in Crossly. To change many items at once, use [Bulk edits](https://crossly.net/guides/bulk-edits) or the spreadsheet round-trip below.

### Duplicates across marketplaces

If you sell the same items on several marketplaces, import them all with **Both** and leave **Smart dedup** on. Items with the same photo merge into one inventory item, so one sale delists everywhere else.

When Crossly isn't sure, it doesn't guess. The import's page shows **Possible duplicates from this import**, and you choose **Same item** or **Different** for each one. Nothing changes until you decide. You can also merge items yourself later: select them on **Inventory** and click **Merge** (see [Inventory basics](https://crossly.net/guides/inventory-model#merging-duplicates)).

### Plan limits

Imports count toward your plan's monthly limit on new inventory items: Free 25, Starter 150, Pro 500, Business 10,000, Scale 100,000. Once you reach it, the import keeps going but skips items it would have had to create, and lists them as skipped. Listings that attach to items you already have don't use up the limit. See [Billing and plans](https://crossly.net/guides/billing-and-plans).

## Tracking imports and other background work

Every import, bulk crosspost, delist and bulk edit runs in the background.

- The **Background jobs** panel in the bottom-right shows **In progress** and **Recently completed** jobs. **Clear done** tidies it up.
- The **Jobs** page (open it from the panel's **History** link, or **More → Jobs** on mobile) lists every bulk action you've started, split into **Active**, **Completed** and **Failed**.
- Open an import to see **Per-platform detail**: how many items were **Imported**, **Skipped** and had **Errors** on each marketplace. For each item there's a link to open its listing editor, its inventory item, or the listing on the marketplace.

## Spreadsheet import and export

On **Inventory**, click **Spreadsheet**. The same dialog handles both directions, because they're designed to be used together: **Export**, edit, **Import** back. There's also a **Blank template** if you'd rather start from scratch.

:::stepper
::step{title="Export or download the template"}
**Export** downloads your items, or only the selected ones if you've ticked any. The columns are exactly the ones the import reads, in the same order.
::
::step{title="Edit in your spreadsheet app"}
Change what you need. Keep the **sku** column if you want rows to update existing items (see below).
::
::step{title="Import and check the preview"}
Click **Import** and pick the file. Crossly reads it first and shows how many rows are **To add**, **To update** and **Skipped**, without saving anything. If the preview looks right, confirm it.
::
:::

### SKU decides add vs update

- A row whose **sku** matches an item you already have **updates that item**.
- A row with no usable SKU is **added as a new item**.

Matching is exact and uses the SKU alone. Crossly won't decide two rows are the same item because the titles match: two shirts both called "Nike Tee" really are two shirts. Placeholder values such as `N/A`, `none` and `-` count as no SKU, so a column full of them won't squash your file into one item. If two of your items already share a SKU, the first one found is the one updated.

:::hint{style="warning" title="Keep these columns when you re-import"}
On an update, a blank **quantity** cell sets stock to 1, not "leave it alone". Blank **images**, **tags** or **color** cells clear those fields on the item. If you trim the file down before re-importing, keep those columns filled in, or delete the rows you aren't changing.
:::

### Columns

| Column | Required | What it sets |
| --- | --- | --- |
| `title` | yes | The item's name |
| `price` | yes | The asking price on a new draft listing |
| `quantity` | no (blank = 1) | Stock. An explicit `0` means none. |
| `condition`, `brand`, `size` | no | Item details |
| `color` | no | Colors, separated by `;` |
| `sku` | no | Your SKU, and the match key for updates |
| `cost_of_goods` | no | What you paid, used for profit figures |
| `description` | no | Description on a new draft listing |
| `images` | no | Photo web addresses, separated by `;` |
| `category_main`, `category_sub` | no | Category on a new draft listing |
| `tags` | no | Tags, separated by `;` |
| `notes` | no | Private notes |
| `warehouse_location`, `storage_bin` | no | Where the item lives |

Header names are matched loosely, so `Cost of Goods`, `cost_of_goods` and `COSTOFGOODS` all work. Use `;` between values in one cell, never `,`. Prices can be written the way spreadsheets write them: `$12.50`, `12,50`, `1,299.00` and `1.299,00` all work.

### Price, description and category make a draft

Price, description and category describe how something is sold, not the item itself. When a **new** row has any of them, Crossly also creates a **draft** listing to hold them. An import never publishes anything to a marketplace; you choose when to publish.

When a row updates an existing item, those three columns are not applied. Change prices on existing listings with [Bulk edits](https://crossly.net/guides/bulk-edits).

`cost_of_goods` is your own cost. It isn't the crossed-out "original price" a marketplace shows next to a discount.

### Photos from links

If **images** contains public web links, for example from another tool that hosts your photos, Crossly copies each photo into your own Crossly storage. That way your photos survive when the other tool's links expire. The links must open for anyone; private share links and links that expire quickly won't work. Leave **images** blank to import without photos and add them later.

### Rows that get skipped

A bad row is skipped and the rest still import. The dialog lists each problem with its line number as your spreadsheet shows it, header row included. Rows are skipped when:

- **title** is missing.
- **price** is missing.
- **price** is there but isn't a number.

Fix those rows and import again. Rows that already landed update rather than duplicate, as long as they have SKUs.

Files are read up to 5,000 rows. Anything past that is reported as skipped, so split big files and import them one at a time.

## FAQ

:::expandablegroup
:::expandable{title="Which import should I use?"}
If the items are already live on a marketplace, use **Import existing listings**. It links each item to its live listing, so sales are detected and the other listings delisted from day one. Use the spreadsheet for stock that isn't listed anywhere, or for bulk edits to item details.
:::

:::expandable{title="Will importing change anything on my marketplaces?"}
No. An import only reads your listings. The one thing it can add is a Crossly marketplace listing, if **Also list on Crossly** is ticked.
:::

:::expandable{title="My import says some items were skipped. Why?"}
Open the import from **Jobs** and look at **Skipped**. The usual reasons are that the listing was already imported, it was attached to an item you already had, or you reached your plan's monthly item limit.
:::

:::expandable{title="I changed prices in my export and re-imported, but the listing prices didn't change."}
That's expected. A spreadsheet update changes item details, not existing listings. Use [Bulk edits](https://crossly.net/guides/bulk-edits) to reprice listings.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Inventory basics" href="/guides/inventory-model" icon="package"} Items, stock, SKUs and tidying up.
::card{title="Multi-quantity and channels" href="/guides/multi-quantity-and-channels" icon="layers"} How stock syncs across marketplaces.
::card{title="Crossposting" href="/guides/crossposting" icon="share-2"} List imported items on more marketplaces.
::card{title="Bulk edits" href="/guides/bulk-edits" icon="edit"} Change many listings at once.
:::

---

<sub>Source: [https://crossly.net/guides/inventory-bulk-import](https://crossly.net/guides/inventory-bulk-import). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
