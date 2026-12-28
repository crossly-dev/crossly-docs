<!-- Synced from https://crossly.net/guides/card-scanners.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Card scanners

> Read this page on crossly.net: **[crossly.net/guides/card-scanners](https://crossly.net/guides/card-scanners)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

If you list trading cards in volume, a scanner is the biggest speed-up available. Instead of photographing cards one at a time, you feed a stack through and get a clean, cropped image of every card. Crossly then identifies, prices and drafts them in a [Bulk market listing](https://crossly.net/guides/bulk-market-listing) batch.

There are two kinds of machine, and Crossly handles them differently:

| You own… | Examples | How it gets into Crossly |
| --- | --- | --- |
| A **card-sorting machine** that identifies cards itself | Roca, CardBot, PhyzBatch, or TCGplayer Scan & Identify | Upload its **CSV export**. Crossly takes the machine's identification as-is. |
| A **sheet-fed document scanner** | Epson DS-870, Ricoh fi-8170 and similar | Upload the **image files** it saves. Crossly identifies each card from its photo. |

## Why Crossly can't "connect" to a scanner

Document scanners talk to your computer through the software that came with them (for example Epson ScanSmart or Ricoh PaperStream). A website has no way to drive a scanner, and these machines have no online account to connect to. That's true of every web-based listing tool.

What a scanner does is save one image file per card into a folder on your computer, already cropped and straightened. **Those files are what you give Crossly.** Scan a stack, upload the files, review, create drafts.

## Scanner settings that matter

Your scanner's defaults are close. These are the settings worth checking:

| Setting | Use | Why |
| --- | --- | --- |
| **Auto-crop** | On, one image per card | You get one file per card, tight to the border. Without it, the whole scan bed is one image. |
| **De-skew** | On | Straightens cards that fed in slightly crooked. |
| **Duplex** | Off (fronts only) | Each uploaded image becomes its own item, so back images would turn into extra items. See below. |
| **Resolution** | 300 DPI | Enough for buyers to judge surface and edges, and for Crossly to read the set symbol and collector number. |
| **Colour** | 24-bit colour | Greyscale hides the foil and colour that buyers pay for. |
| **Format** | JPEG (high quality) or PNG | Heavy compression can look like surface damage. |

Most sheet-fed scanners also have a gentle or delicate feed mode. It's a little slower and much kinder to corners.

## Turn scans into listings

:::stepper
::step{title="Scan the fronts"}
Feed the stack with auto-crop and de-skew on. Make sure the set symbol and collector number are sharp. That's what Crossly reads.
::
::step{title="Start a batch"}
Click the **+** (New Listing) button at the bottom of the left rail, choose **Bulk market listing**, and set **What are you listing?** to **Trading cards**.
::
::step{title="Upload the files"}
Click **One photo per item** and select the card images from your scanner's folder. You can add up to 200 images to one batch, so split bigger runs into several batches.
::
::step{title="Review and create drafts"}
Crossly identifies each card, prices it from TCGplayer's market price, and estimates its condition from close-ups of the corners and edges. Fix anything marked **need attention**, then click **Create N drafts**.
::
::step{title="Add backs where they matter"}
For valuable cards, open the draft listing and add the back photo in the form before you publish. For a card, the back is where much of the condition evidence is.
::
:::

### If you scanned in duplex

Each image in a **One photo per item** batch is treated as a separate item. If your folder has front, back, front, back, select **only the front images** when uploading. Many scanner programs name or number the sides so you can sort them. Otherwise every back becomes an extra item that fails to identify or matches the wrong card.

## Importing a card-sorting machine's export

Card-sorting machines do the identification themselves, and do it well. Crossly takes their word for it:

:::stepper
::step{title="Export a CSV from your machine"}
Use your machine's export in TCGplayer-style CSV format. Exports from Roca, CardBot, PhyzBatch and TCGplayer Scan & Identify are supported.
::
::step{title="Import it"}
In **Bulk market listing**, choose **Trading cards**, then click **Import a scanner export** and pick the file.
::
::step{title="Check the summary"}
Crossly shows "**N of M matched**". If any rows couldn't be used, it names the first skipped line and the reason.
::
::step{title="Review and create drafts"}
The batch opens already identified. Check prices, quantities and costs, then click **Create N drafts**.
::
:::

What carries over from the export:

- **TCGplayer ID.** When the file includes one, the match is exact: printing, condition and language in one value.
- **Set and collector number.** Used when there's no TCGplayer ID.
- **Grading.** A grade like "PSA 10" (or a grader column next to a grade), plus the cert number, is kept when Crossly recognises the grading company and grade.

Scanner imports don't use AI or your monthly photo-read allowance.

## No scanner? Use your phone

**Many items per photo** in [Bulk market listing](https://crossly.net/guides/bulk-market-listing) does a similar job with a camera. Lay cards flat on a plain surface with gaps between them, take the photo, and Crossly splits it into one item per card.

## FAQ

:::expandablegroup
:::expandable{title="Do I need an AI key for scanned images?"}
Yes, for image files. Crossly identifies each scanned card with your own AI provider's vision model, connected under **AI providers** in **Settings → Integrations**, and each card uses one photo read from your monthly allowance. CSV exports from card-sorting machines don't need AI.
:::

:::expandable{title="Can Crossly pair my front and back scans automatically?"}
Not from the upload screen today. Upload fronts only, then add back photos to the listings that need them.
:::

:::expandable{title="Which scanner should I buy?"}
Any sheet-fed document scanner that can auto-crop and de-skew to one image per card will work. Crossly only sees the image files, not the scanner.
:::

:::expandable{title="My batch has lots of rows with no match. Why?"}
Usually the collector number or set symbol is too small or blurry to read. Rescan at a higher quality, or check that auto-crop didn't cut off the bottom of the card.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Bulk market listing" href="/guides/bulk-market-listing" icon="layers"} The batch screen your scans go into.
::card{title="TCGplayer" href="/guides/tcgplayer" icon="tag"} Selling cards on TCGplayer through Crossly.
::card{title="Photos" href="/guides/inventory-photos" icon="image"} Adding and editing photos on a listing.
::card{title="AI listing tools" href="/guides/ai-listing-tools" icon="sparkles"} Set up the AI key that identifies your cards.
:::

---

<sub>Source: [https://crossly.net/guides/card-scanners](https://crossly.net/guides/card-scanners). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
