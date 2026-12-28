<!-- Synced from https://crossly.net/guides/inventory-model.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Inventory basics

> Read this page on crossly.net: **[crossly.net/guides/inventory-model](https://crossly.net/guides/inventory-model)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Your inventory is the record of what you physically own. A listing is one way of selling something; the inventory item is the thing itself. The same pair of sneakers stays one inventory item whether it is live on three marketplaces, sitting in a draft, or waiting on a shelf.

Keeping that split matters because it is how Crossly keeps your stock honest. When one marketplace sells the last unit, Crossly knows every other listing for that item is now selling something you no longer have, and takes them down. When you restock, it knows which listings to bring back.

For selling the same stock on several marketplaces at once, see [Multi-quantity and channels](https://crossly.net/guides/multi-quantity-and-channels).

## Where to find it

- **Web:** **Inventory** in the left rail. The page shows your item count and these buttons: **Spreadsheet**, **Import**, **Add Inventory** and **Vault**. When you have items selected, **Vault** becomes **Send to vault**.
- **Mobile seller app:** **More → Inventory**. The top of the screen has **Bulk**, **Matches** and **+ New**.

A **Physical | Web3** switch at the top of the web page separates physical goods from NFTs. Everything in this guide is about **Physical**.

## Adding an item

Items are usually created for you when you list, import or upload a spreadsheet (see [Bulk import](https://crossly.net/guides/inventory-bulk-import)). Add one by hand to record stock before you list it.

:::stepper
::step{title="Open the form"}
Go to **Inventory** and click **Add Inventory**. On mobile, tap **+ New**.
::
::step{title="Add photos"}
Under **Photo**, click **Upload Photos** or drop images onto the box. You can add up to 5 photos here, and the first one is the cover. You get more photo slots and the photo editor once you make a listing. See [Photos](https://crossly.net/guides/inventory-photos).
::
::step{title="Fill in the item details"}
**Name** is the only required field. You can also set **Quantity in Stock** (defaults to 1), **SKU**, **Warehouse Location** (for example "Shelf A3, Garage") and **Bin**.
::
::step{title="Add package size"}
Under **Package & Dimensions**, enter **Weight** in lb and oz and **Dimensions (L × W × H)**. Both are optional. A weight is only needed to publish when the listing's shipping is priced from the package: a calculated shipping policy, or a marketplace whose own prepaid label is priced by weight (Whatnot, Vinted, and Mercari or Depop unless you pick their size option). Flat-rate, free-shipping and ship-on-your-own-label listings publish without one, and Crossly asks for the weight when you buy the label.
::
::step{title="Record what you paid (optional)"}
Open **Invoices** to add one or more purchase invoices. Each one has **Units**, **Subtotal**, **Shipping Cost**, **Tax Paid** and attached **Files**. Crossly adds them up into **Cost of Goods (Landed)**. Tick **Include tax in landed cost** if the tax you paid should count as part of your cost.
::
::step{title="Save"}
Click **Add to Inventory**. When you're editing an existing item, the button is **Save Changes**.
::
:::

The mobile form asks for **Title**, **SKU (optional)**, **Brand (optional)**, **Quantity**, **Cost / original price ($)**, **Storage location**, **Bin (optional)** and **Notes**, then **Create item**.

:::hint{style="info" title="Price, description and category live on the listing"}
The inventory item holds the physical facts: stock, cost, location, weight and photos. Price, title wording, description and category belong to listings, because the same item can be priced differently on each marketplace. To sell an item, open it and click **Crosspost**. See [Creating listings](https://crossly.net/guides/creating-listings).
:::

## The item page

Click any item to open its page. From top to bottom:

- **Record Sale**, **Edit** and **Crosspost** buttons. **Record Sale** logs a sale that happened outside Crossly (see [Sale detection](https://crossly.net/guides/sale-detection)).
- **Stock** card, covered in detail below.
- **Serials & unit identity**, where you record a **Serial number**, **IMEI**, **Licence key**, **GTIN / barcode** or **Other** for the unit. Recording a serial before the item sells is what later lets you prove a returned unit isn't the one you shipped. Each record is marked by when it was made: **Recorded before the sale**, **Recorded at packing** or **Recorded after it shipped**.
- **Catalog match**, covered below.
- **Activity**, a timeline of what happened to the item: **Item Created**, **Sale**, **Manual Sale**, **Quantity Adjusted**, **Listed**, **Delisted**, **Edited**, **Archived**, **Returned** and restock prompts. **View All Activity** opens the full history page.
- **Listings**, every listing linked to this item and where each one is live. If an item has no listings yet, click **Crosspost Now**.

### The Stock card

The Stock card shows three numbers:

| Number | Meaning |
| --- | --- |
| **Available** | Units you can still sell. This is what your marketplaces advertise. |
| **Reserved** | Units sold but not shipped yet. |
| **Sold** | Units sold and shipped. |

Use **−** and **+** to change **Available**. Nothing is saved until you click **Save stock**, and **Cancel** puts the number back. If the item is live on any marketplace, Crossly asks once whether to update those listings too. See [Multi-quantity and channels](https://crossly.net/guides/multi-quantity-and-channels#changing-stock-by-hand).

**Recount** recalculates Reserved and Sold from the item's orders. Use it if those numbers look wrong after cancellations or returns.

If a marketplace ends up showing a different stock count from Crossly, a **Quantity** warning appears on that marketplace's row in **Listings**. Click **Retry sync** to push Crossly's number again, or **Dismiss** to hide the warning until the count changes again.

## SKUs

You don't need SKUs, but they help:

- Search and the **Missing SKU** filter find items by SKU.
- A spreadsheet re-import matches rows to existing items by SKU (see [Bulk import](https://crossly.net/guides/inventory-bulk-import)).
- If you have three of the same shoe in three sizes, SKUs tell them apart at a glance.

### Automatic SKUs

Next to the **SKU** field in the listing form, open the **SKU presets** menu. Pick a saved preset to generate a SKU, or choose **New preset…** to build one: click a variable to add it, then put any separators you like between variables, name it and save it. Mark one preset as the store's default (**Default for new listings**) and Crossly fills in a SKU for every new listing in that store that doesn't already have one. The variables are **Item name**, **Brand**, **Category**, **Condition**, **Color**, **Size**, **Price**, **Source**, **List date**, **Year**, **Month**, **Sequence** and **Random**. The **Preview** shows a sample SKU. Empty variables are left out, so you won't get dangling separators. With no default preset, you keep typing SKUs yourself. A template you set before presets existed is now your store's **Default** preset. A SKU you type always takes priority over the template.

## Finding items

The web Inventory page includes:

- **Status tabs:** **Listed**, **Unlisted**, **Sold Out**, **Archived** and **All**, each with a count.
- **Search** across your items.
- **Marketplaces:** show items **Listed on** or **Not listed on** the marketplaces you pick.
- **Tags**, with **Manage tags** to rename, recolor or delete a tag across every item that has it.
- **Sort** by date created, last updated, quantity, total value, price or title.
- **Advanced filters:** **Date Added**, **Last Modified**, **Brand**, **Category**, **Condition**, **Source**, **Asking price range** and **Cost range (what you paid)**. There are also quick filters: **Out of stock**, **Low stock**, **Not yet listed anywhere**, **Listed on only one platform**, **Listed on multiple platforms**, **Never sold**, **Missing photos**, **Missing price** and **Missing SKU**.
- **Saved views:** save the current filters under a name and use **Make default** to open Inventory that way every time.
- A row or grid layout, and **Rows per page**.

:::hint{style="success" kind="tip" title="Find your crosspost queue"}
**Not yet listed anywhere** shows stock that isn't for sale anywhere. **Listed on only one platform** shows items you could crosspost to more marketplaces. Pair **Never sold** with an old **Date Added** to find stale stock.
:::

## Working on many items at once

Select items with the checkboxes and a toolbar appears:

- **Crosspost** the selection.
- **Merge** two or more items that are really the same physical thing (see below).
- **Apply Labels**, to add tags, or create a new one.
- **Stock**: **Set to**, **Add** or **Subtract** a number. Live listings update to match, and anything that drops to 0 is delisted.
- **Shelf**: **Assign** a location and optional bin to every selected item, or **Clear** it.
- **Archive** or **Delete**.

On mobile, **Bulk** offers **Add label**, **Remove label**, **Archive** and **Delete**.

### Merging duplicates

Importing the same stock from two marketplaces can leave you with two items for one physical thing. That means the stock counts twice, and a sale on one marketplace doesn't reach the other. Select both items and click **Merge**, then choose which one to keep. The kept item gets every listing and the full sales history. The others are archived, not deleted. Stock isn't added together, because one item listed twice is still one item.

## Catalog matches

Crossly compares your items against its product catalog. When an item looks like a known product, a banner on Inventory says how many items may match. Click it, or go to **Matches** on mobile, to open **Catalog matches**. For each suggestion, choose **Yes, same product** or **Not this**. Nothing is linked until you say yes. Once an item is linked, sold comps and market prices for that product apply to it. The item page shows the current link, and **Review all suggestions** takes you back to the list.

## Archive vs delete

- **Archive** hides items from your active inventory but keeps them, with their history and costs. Linked listings are left as they are. Archived items are listed under the **Archived** tab.
- **Delete** can't be undone. If the items are linked to listings, Crossly asks what to do with them:

  - **Delete, keep listings live** removes the items from Crossly only. The listings stay up, but Crossly stops syncing their stock, restock prompts and cross-marketplace delists.
  - **Delete and end N listings** also ends those listings. Crossly then asks you to confirm, naming each marketplace and how many listings will end there.

By default, **Delete, keep listings live** is the first choice. To make ending listings the first choice instead, turn on **Settings → Detected events → Delete listings with their inventory item**. Crossly still asks every time.

:::hint{style="warning" title="Ending listings can't be undone from Crossly"}
Once a listing is ended on a marketplace, Crossly can't bring it back. To clean up duplicates, **Merge** is usually the safer choice.
:::

## Plan limits

Each plan can add a set number of new inventory items per calendar month: Free 25, Starter 150, Pro 500, Business 10,000, Scale 100,000. This covers items you add with **Add Inventory**, items created by Magic List, Quick list and Bulk market listing, and items created by a marketplace import. When you hit the limit, Crossly asks you to upgrade, and imports skip new items until the next month. Items Crossly creates to record a sale it detected never count. See [Billing and plans](https://crossly.net/guides/billing-and-plans).

## FAQ

:::expandablegroup
:::expandable{title="Do I need to create an inventory item before I list?"}
No. Creating a listing creates or links the inventory item for you. Add items by hand only when you want to record stock before listing it.
:::

:::expandable{title="Why is my item under Sold Out when it's still on a shelf?"}
Its **Available** count is 0. Open the item, raise **Available** on the Stock card and click **Save stock**. Crossly then offers to update or republish your marketplaces.
:::

:::expandable{title="Can I get a deleted item back?"}
No. Delete is permanent. Archive instead if you might need the item, its history or its cost records later.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Multi-quantity and channels" href="/guides/multi-quantity-and-channels" icon="layers"} How stock is shared across your marketplaces.
::card{title="Bulk import" href="/guides/inventory-bulk-import" icon="upload"} Bring in existing listings or a spreadsheet.
::card{title="Photos" href="/guides/inventory-photos" icon="camera"} Upload, edit and generate item photos.
::card{title="Auto-delist" href="/guides/auto-delist" icon="refresh-cw"} What happens to other listings when something sells.
:::

---

<sub>Source: [https://crossly.net/guides/inventory-model](https://crossly.net/guides/inventory-model). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
