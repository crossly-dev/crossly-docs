<!-- Synced from https://crossly.net/guides/bulk-market-listing.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Bulk market listing

> Read this page on crossly.net: **[crossly.net/guides/bulk-market-listing](https://crossly.net/guides/bulk-market-listing)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

**Bulk market listing** is for when you have a pile of items, not one. Photograph them (one per photo, or many laid out in one photo), or drop in the export file from a card-sorting machine. Crossly identifies each item against its catalogue, prices it from market data, and shows you a review screen. Nothing is listed until you've checked the batch and clicked **Create drafts**.

The page puts it like this: "Photograph a pile of items, or drop in a scanner export. We identify each one against the catalog, price it, and you review before anything is listed."

## Where to find it

On the web, click the **+** (New Listing) button at the bottom of the left rail and choose **Bulk market listing** ("Many photos or scans at once"). The page is titled **Bulk market list**.

## What it can identify

Pick the kind of item under **What are you listing?**. Crossly tells you exactly what it reads from each photo, so shoot that part clearly:

| Choose | Crossly reads the… |
| --- | --- |
| **Trading cards** | set symbol + collector number |
| **Sneakers** | style code on the box label |
| **Apparel** | style code on the care tag |
| **Vinyl** | barcode on the sleeve |
| **LEGO** | set number on the box |

If you photograph the shoe instead of the box label, or the record instead of the barcode, Crossly has nothing to read. Shoot the label.

## Three ways to start a batch

| Button | Best for | How it works |
| --- | --- | --- |
| **One photo per item** | Sneakers, records, LEGO sets, apparel | Select many photos at once. Each photo becomes one item. |
| **Many items per photo** | Cards laid out on a table | Each photo is split into the separate items in it. Lay items flat on a plain surface with gaps between them. |
| **Import a scanner export** | Trading cards only | Upload the CSV from a card-sorting machine. See below. |

You can add up to 200 photos to one batch. If a few photos fail to upload, Crossly tells you how many and carries on with the rest.

## Run a batch

:::stepper
::step{title="Choose the item type"}
Pick **Trading cards**, **Sneakers**, **Apparel**, **Vinyl** or **LEGO** under **What are you listing?**.
::
::step{title="Add your photos or file"}
Click **One photo per item**, **Many items per photo** or (for cards) **Import a scanner export**, and choose your files. Crossly uploads them and opens the batch.
::
::step{title="Let it identify"}
While it works you'll see "Identifying items — rows fill in as they finish." You can leave the page. The batch stays under **Recent batches**.
::
::step{title="Review"}
Items that need you are sorted to the top, and the header shows how many **need attention**. Fix those rows, and check prices on the rest (see "The review screen" below).
::
::step{title="Create drafts"}
Click **Create N drafts**. The button only counts rows that are matched and priced. Crossly creates the listings as drafts and tells you if any rows were skipped and why. "Find them under Listings → Drafts."
::
::step{title="Publish"}
From **Listings**, filtered to drafts, select the new listings and crosspost them like any other listing. See [Crossposting](https://crossly.net/guides/crossposting).

Each draft keeps the catalogue match, so catalogue marketplaces get the exact product: the TCGplayer SKU (printing, condition and language), the Cardmarket product, and the CardNexus card (matched through its TCGplayer ID when there's no CardNexus ID). The same goes for StockX, Alias, POIZON, BrickLink and Brick Owl where the match carries their IDs.
::
:::

## The review screen

Every row shows the photo, the catalogue match, and the fields Crossly can't know on its own.

- **Read:** what Crossly read off the photo, for example the collector number or style code.
- **Confidence.** When Crossly isn't sure, the row shows a percentage and "We are not certain this is the right match — check it before publishing." If there are **other matches**, open the list and pick the right one.
- **No catalog match.** Crossly read something but couldn't find the product. Choose another match if one is offered, or click **Add it to the catalog** to submit it.
- **Price.** Filled from market data. You can type over it. Rows with no price need attention, because they can't become listings.
- **Cost.** What you paid. It feeds your profit figures.
- **Qty.** How many you have.
- **Skip.** The **X** button drops a row from the batch. Click it again to include the row again.

Fixes save as you make them, and the **need attention** count drops straight away.

### How items are priced

Each item type uses the best market source for it, and completed sales always come before asking prices:

| Item type | Price source |
| --- | --- |
| Trading cards | TCGplayer's market price, a rolling average of completed sales |
| Sneakers | Alias last sale, otherwise lowest ask, plus POIZON's suggested price |
| Vinyl | Discogs' suggested price for the grade, then its lowest ask, then sold listings |
| LEGO | BrickLink's price guide from six months of completed sales, then sold listings |

If there's no market signal at all, the price is left blank for you to fill in.

### Card condition read

For trading cards, Crossly takes close-ups of each card's corners and edges and estimates its condition. The row shows a chip with an overall score and the facet to "check". Hover it to see **Corners**, **Edges**, **Surface** and **Centering**. Centering is measured from the border, while the others are estimates, and any facet Crossly couldn't judge says "not assessed" or "low confidence". Treat it as a guide for describing condition, not a professional grade.

## Importing a card scanner export

If you own a card-sorting machine, it has already identified your cards. **Import a scanner export** (shown when **Trading cards** is selected) takes that file and skips Crossly's own identification:

- Supported: exports from **Roca**, **CardBot**, **PhyzBatch** and **TCGplayer Scan & Identify** (CSV).
- When the file includes a TCGplayer ID, the match is exact: printing, condition and language in one.
- Rows without one are matched by set and collector number.
- Grading columns (for example "PSA 10" with a cert number) come through when the grader and grade are recognised.

After import you'll see "**N of M matched**", plus the first skipped line and the reason if any rows couldn't be read. The batch then opens for review and pricing like any other. Scanner imports don't use AI or your photo-read allowance.

For sheet-fed document scanners, see [Card scanners](https://crossly.net/guides/card-scanners).

## AI key and monthly allowance

Photo batches are identified by your own AI provider's vision model, so you need a vision-capable key under **AI providers** in **Settings → Integrations**. See [AI listing tools](https://crossly.net/guides/ai-listing-tools).

Every item Crossly identifies uses one photo read from your monthly allowance, which is shared with [Magic List](https://crossly.net/guides/magic-list): Free 10, Starter 100, Pro 500, Business 10,000, Scale 100,000. With **Many items per photo**, each item found in the photo counts.

If a batch is bigger than what you have left, Crossly identifies as many as your allowance covers and shows a note at the top of the batch (for example "vision quota allowed 10 of 40 items"). The rest wait in the batch rather than failing, so they can be finished once your allowance resets on the 1st of the month.

New inventory items created when you click **Create drafts** count toward your plan's monthly item limit. See [Billing and plans](https://crossly.net/guides/billing-and-plans).

## Managing batches

**Recent batches** lists every batch with its item type, item count, status, and how many **need attention**. Click a batch to reopen its review screen, or use the trash icon (**Delete batch**) to remove it.

## FAQ

:::expandablegroup
:::expandable{title="Does Bulk market listing publish straight to marketplaces?"}
No. **Create drafts** makes draft listings. You publish them from **Listings** when you're ready.
:::

:::expandable{title="Why does a row say no catalog match?"}
Usually the label wasn't readable, or the product isn't in Crossly's catalogue yet. Check what Crossly **Read:**, pick another match, retake the photo in a new batch, or submit the product with **Add it to the catalog**.
:::

:::expandable{title="Every photo failed. What went wrong?"}
"Nothing in this batch" means no photo could be processed. Check that you have a vision-capable AI key in **Settings → Integrations** (and that **Bulk card identify** is on in **AI routing**) and photo reads left this month, and that the photos are sharp and show the label.
:::

:::expandable{title="Can I use it for items that aren't cards, sneakers, apparel, vinyl or LEGO?"}
Not as a batch. Use [Magic List](https://crossly.net/guides/magic-list) for one-off items, or [Market listing](https://crossly.net/guides/market-listing) if the item is in the catalogue.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Card scanners" href="/guides/card-scanners" icon="scan-search"} Scanner settings and how to get scans into a batch.
::card{title="Magic List" href="/guides/magic-list" icon="wand"} List a single item from a photo.
::card{title="Market listing" href="/guides/market-listing" icon="zap"} List catalogue items one keystroke at a time.
::card{title="Bulk edits" href="/guides/bulk-edits" icon="edit"} Change many listings at once after they're created.
:::

---

<sub>Source: [https://crossly.net/guides/bulk-market-listing](https://crossly.net/guides/bulk-market-listing). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
