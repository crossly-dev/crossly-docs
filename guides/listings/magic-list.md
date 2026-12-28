<!-- Synced from https://crossly.net/guides/magic-list.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Magic List

> Read this page on crossly.net: **[crossly.net/guides/magic-list](https://crossly.net/guides/magic-list)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

**Magic List** turns a photo into a listing draft. You take a picture of the item (plus a close-up of the tag if it has one), Crossly searches for matching listings on eBay and your connected marketplaces, you confirm which matches are really your item, and Crossly builds the listing form from them, with a price suggestion based on what those matches sell for.

It suits one-off items you don't want to type up from scratch: clothing, shoes, collectibles, homeware. If the item is already in Crossly's catalogue, [Market listing](https://crossly.net/guides/market-listing) is faster. If you have a pile of items, use [Bulk market listing](https://crossly.net/guides/bulk-market-listing).

## Where to find it

- **Web:** click the **+** (New Listing) button at the bottom of the left rail and choose **Magic listing** ("Snap a photo, we fill it in").
- **Mobile seller app:** open **Listings** and tap **✨ Magic**.

## How it works

The page sums it up in three steps: **Snap** (product + tag), **Scan** (your connected platforms), **Fill** (AI drafts your listing).

:::stepper
::step{title="Add your photos"}
Click **Upload Photo** or **Take Photo** (on a phone). You can add up to 4 photos (JPG, PNG or WEBP, up to 10 MB each). The first photo is the **Main** shot; the others are extras. The best extra is a close-up of the size tag or material label: "our AI reads it to fill Size, Brand, and Material fields the online matches often can't."
::
::step{title="Add a hint (optional)"}
Under **Add a hint (optional)**, type anything that helps tell your exact version apart, such as a year, edition, colourway or "graded PSA 9". A photo alone can't always tell a rare or chase variant from the base version.
::
::step{title="Choose how matches are picked"}
Next to **Scan**, **Matching** sets how Crossly treats this scan's matches: **Suggest, I confirm** (Crossly pre-marks the matches it would pick and you confirm each one), **Automatic** (Crossly picks the matches it is sure of and saves a draft, never published and always undoable) or **Off** (you swipe every match yourself). Your last choice is remembered for the next scan.
::
::step{title="Scan"}
Click **Scan**. Crossly searches eBay by image and your connected marketplaces by text, then shows what it found. If you already have something similar in Crossly, you'll see **You may already have this listed**, with **View listing**, **View inventory** or **Continue with Magic List anyway**.
::
::step{title="Confirm the matches"}
Swipe through the matches: **Same item** (or swipe right) keeps a match, **Not the same item** (or swipe left) drops it, and **Undo last swipe** takes back a mistake. Only the matches you keep are used to build your listing. If none of them are right, choose **Continue without matches**.
::
::step{title="Set price, stock and shipping"}
Crossly fills **Your listing price** with the median price of the matches it showed you. Adjust it, choose a **Condition**, and fill in anything else you know (see the next section). Then click **Create Draft from N matches**.
::
::step{title="Choose how to fill the draft"}
In **How should we fill this draft?**, tick the marketplaces under **List this on** (pick at least one), then choose **Use AI** or **Basic fill**. Crossly opens the regular listing form with everything filled in. Review it, then publish as normal. See [Crossposting](https://crossly.net/guides/crossposting).
::
:::

## Start from a store link

Bought something new from a store? Instead of photographing it, paste the product's link from the retailer (Target, Walmart, Amazon, Best Buy, LEGO, Sephora, any Shopify brand store and hundreds more). Crossly drafts a ready-to-crosslist listing from the store's photos and details, which you review, add your own photos to and post to every connected marketplace. See [Reverse sourcing](https://crossly.net/guides/reverse-sourcing), which also shows how to check the resale price before you buy.

## The results form, field by field

| Field | What it does |
| --- | --- |
| **Your listing price** | Starts at the median price of the matches shown. A sold-price distribution chart helps you see the spread. |
| **Condition** | Your item's condition. It feeds every marketplace's condition field. |
| **Anything we got wrong?** (optional) | "Passed to the AI that writes your title and description. It takes your word over the matches above." Use it for flaws, missing accessories or the correct variant. |
| **Create an inventory item** | On by default. "Track this as real stock so sales sync across every platform." Untick it for a one-off listing with no stock record. |
| **Inventory quantity** | Units you physically have. |
| **Units per listing** | Items bundled in each listing (for example, a pack of 4). |
| **Cost per unit** | What you paid, used for profit figures. |
| **Stock count** | How many of this listing to sell. Normally worked out from the two fields above; tick the override to set it yourself. |
| **Package size** and **Weight** | Leave **Package size** on **Let AI estimate** and the weight blank, or pick a size and enter a weight. "Anything you leave blank, the AI estimates." A weight only has to be right where a label is priced from the package (calculated shipping, or a marketplace prepaid label such as Whatnot, Vinted, Mercari or Depop), so check the estimate before you publish there. |

**Change matches** takes you back to the swipe deck if you want to rethink which matches count.

## Use AI or Basic fill

|  | **Use AI** (recommended) | **Basic fill** (no AI) |
| --- | --- | --- |
| Title | SEO-rewritten | Copied from the cleanest matches by majority |
| Description | Buyer-friendly and structured | Plain |
| Brand, colour, size, condition, category | Worked out for each marketplace | Taken from the matches |
| Per-marketplace tailoring | Hashtags, keywords, item specifics | None |

**Use AI** needs an AI provider: click **Connect AI provider** in **Settings → Integrations**. Crossly's AI features run on your own AI provider key, so the cost of each call goes to your provider account. Without a key you'll see "No AI provider configured — set one up to enable the AI option," and **Basic fill** still works. See [AI listing tools](https://crossly.net/guides/ai-listing-tools) for setup.

Only tick the marketplaces you'll really list on. Each one adds a category lookup and, with AI on, more AI usage.

## Photo reading and the monthly allowance

When you scan **more than one photo**, Crossly also reads the photos themselves (tags, labels, packaging) with your AI provider's vision model. That's how it picks up size, brand and material that online matches miss. On the staging screen you'll see "Vision AI will analyze all N photos", with how many photo reads you have left this month.

- A **single-photo** scan doesn't use photo reading and costs nothing against your allowance. The one exception: if your hint says the item is a graded slab, Crossly reads that one photo, because the grade label is most of the value.
- Each photo read counts as one call, so a 4-photo scan uses 4.
- Scanning the same photos again reuses the earlier read and doesn't count twice.
- When you run out, extra photos are still added to the draft but aren't read. Your allowance resets on the 1st of each month.

| Plan | Photo reads per month |
| --- | --- |
| Free | 10 |
| Starter | 100 |
| Pro | 500 |
| Business | 10,000 |
| Scale | 100,000 |

The same allowance is used by [Bulk market listing](https://crossly.net/guides/bulk-market-listing). If photo reading isn't set up you'll see "No vision provider configured — extra photos will be uploaded to the draft, but aspects won't be extracted," with a **Set up vision AI** link.

If you leave **Create an inventory item** on, the new item counts toward your plan's monthly item limit. See [Billing and plans](https://crossly.net/guides/billing-and-plans).

## When the match is wrong

- **No matches found.** Try a clearer photo, or add a hint and click **Retry scan**. **Add another photo** keeps what you've already uploaded.
- **Right item, wrong variant.** After the scan, **Wrong variant? Search again with AI vision** opens **Search again with AI vision**. Instead of matching your photo against eBay pictures, it asks your AI to read the item itself (tags, boxes, stamps) and searches for what it finds. You can add **Tell it what to look for**, and it shows what it searched for.
- **Start over** clears the scan and photos.

## Coming back to a scan

Your last scans appear under **Recent scans** on the Magic List page. Opening one shows the photos, **Read from your photos** (what Crossly read off them), the matches, and any drafts you created from it. If you never finished, **Resume the scan** takes you back to pick matches and create the draft.

## Tips for better results

- Shoot the item on a plain background in good light, filling the frame.
- Always add the tag or label close-up for clothing and shoes.
- For cards, coins and other items where the variant matters, put the set, year or edition in the hint.
- Keep only matches that really are your item. One wrong match can pull in the wrong category or price.

## FAQ

:::expandablegroup
:::expandable{title="Do I need an AI key to use Magic List?"}
No. The scan, matches, price suggestion and **Basic fill** work without one. **Use AI**, photo reading and **Search again with AI vision** need an AI provider under **AI providers** in **Settings → Integrations**.
:::

:::expandable{title="Does Magic List publish anything automatically?"}
No. It builds a draft in the listing form. Nothing goes live until you publish from the form.
:::

:::expandable{title="Why is my price suggestion so different from what I expected?"}
The starting price is the median of the matches shown. If your kept matches are a different size, condition or variant, the price will be off. Drop the bad matches with **Change matches**, or just type your own price.
:::

:::expandable{title="Which marketplaces does it search?"}
eBay by image, plus your connected marketplaces by text. Connect more marketplaces in **Settings → Platforms** to widen the search.
:::

:::expandable{title="I ran out of photo reads. Can I still list?"}
Yes. Scans with one photo don't use the allowance, and drafts still build from your matches. Photo reading comes back on the 1st of the month, or upgrade your plan.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Market listing" href="/guides/market-listing" icon="zap"} List catalogue items in one keystroke, no photos needed.
::card{title="Bulk market listing" href="/guides/bulk-market-listing" icon="layers"} Identify and price a whole pile of items at once.
::card{title="AI listing tools" href="/guides/ai-listing-tools" icon="sparkles"} Set up your AI key and use Magic Fill, rewrites and AI photos.
::card{title="Creating listings" href="/guides/creating-listings" icon="pencil"} The listing form Magic List fills in for you.
:::

---

<sub>Source: [https://crossly.net/guides/magic-list](https://crossly.net/guides/magic-list). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
