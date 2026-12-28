<!-- Synced from https://crossly.net/guides/bulk-edits.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Bulk edits

> Read this page on crossly.net: **[crossly.net/guides/bulk-edits](https://crossly.net/guides/bulk-edits)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

When you need to change dozens or hundreds of listings (knock 10% off everything over 60 days old, add "Free shipping" to every title, fix a brand spelling), editing one by one isn't realistic. **Bulk edit** lets you change titles, descriptions and prices across a selection, preview the result on every row, and push the changes to every marketplace each listing is live on.

## Open bulk edit

:::stepper
::step{title="Select listings"}
On the **Listings** page, tick the listings you want. Filters help: for example open **Advanced filters** and set **Last Listed Date** to end 60 days ago, then select all. You can select across pages.
::
::step{title="Click Edit"}
In the bulk bar, click **Edit**. The bulk edit page opens with the selection in a table ("YOU'RE EDITING … ITEMS"), showing each listing's **Image**, **Title**, **Description**, **Price**, SKU, **Brand** and **Condition**.
::
::step{title="Click a column to edit it"}
Click the **Title**, **Description** or **Price** column header (or any cell in it) to open that column's editor.
::
:::

## Editing text (title or description)

Choose an **Action**:

| Action | What it does |
| --- | --- |
| **Insert at Beginning** | Adds your text to the start, e.g. "NWT " before every title. |
| **Insert at End** | Adds your text to the end, e.g. " — ships same day" on every description. |
| **Find and Replace** | Replaces **Find** with **Replace with** everywhere it appears, e.g. "Addidas" → "Adidas". |
| **Remove Text** | Deletes the text wherever it appears. |

**Preview** shows the result on a sample ("Originally:" / "New:") before you apply it.

## Editing prices

Choose an **Action**: **Drop Price by %**, **Drop Price by $**, **Raise Price by %**, **Raise Price by $** or **Set Price**. Then choose **Rounding**: **Don't Round**, **Round Up** or **Round Down** (handy for .99 or whole-dollar pricing). **Preview** shows the new prices.

## Review and save

After applying an edit, each changed row shows the new value with the old one underneath ("was: …"), and the bar at the bottom lists **Pending changes**. You can combine several edits (a title prefix and a price drop) before saving. Nothing is sent until you click **Save Changes**.

When you save:

- The changes are applied to your listings in Crossly.
- Crossly then pushes **only the fields you changed** to every marketplace each listing is live on. A price-only bulk edit never overwrites a title you've customised for one marketplace.
- The push runs as a background job. Follow it in the jobs panel and its **History** link (**Background jobs**), where each marketplace's result is listed. See [Fixing failed listings](https://crossly.net/guides/fixing-failed-listings) for anything that fails.

:::hint{style="warning" title="Marketplace price rules still apply"}
Bulk price changes follow each marketplace's rules: Poshmark rounds to whole dollars (minimum $3), and Grailed won't accept a price increase on a listing that's had a price drop. Those marketplaces may need a relist for the change to stick. See [Pricing tools](https://crossly.net/guides/pricing-tools).
:::

## Grid: a different value on every listing

The **Ops** tab applies one change to the whole selection. The **Grid** tab is a spreadsheet for when every listing needs its own value: one row per listing, with columns for **Title**, **Price**, **Qty**, **SKU**, **COGS**, **Condition**, **Brand**, **Size**, a price column for each marketplace the selection is on, and **Tags**.

- Click a cell and type (or press **Enter**) to edit it; **Enter** moves down, **Tab** moves right, **Escape** cancels.
- Copy a column (or a block) from Google Sheets or Excel and paste it with **Ctrl+V** at the first cell. One copied value pasted over a selected range fills every selected row.
- **Ctrl+D** (**Cmd+D** on a Mac) copies the top cell of a selection down to the rows below. **Shift+click** or **Shift+arrow** extends the selection; drag a column edge to resize it.
- Edited cells turn amber. A red marker means the value can't be saved yet (a price that isn't a number, an unknown condition); an amber marker means a marketplace the listing is on would refuse it (a title over eBay's 80 characters, a $0 price). Hover the marker for the reason.
- Leave a marketplace's price empty to drop its own price, so your price rule (or your main price) prices it again.

**Save** sends every edited listing in one go. Each listing's change is logged in its Activity and pushed only to its marketplaces, and the toast's **Undo** reverts the whole save. A listing that couldn't be saved keeps its edits and shows why.

## Plans

Bulk editing more than one listing at a time needs a paid plan (Starter, Pro, Business or Scale). On Free, edit listings one at a time. Taking listings down in bulk (delist, archive, delete) works on every plan. See [Billing and plans](https://crossly.net/guides/billing-and-plans).

## Other bulk actions

The Listings bulk bar also has **Variations**, **Merge**, **Combine**, **Move to store**, **Status**, **Refresh**, **Delist**, **Archive** and **Delete**; see [Managing listings](https://crossly.net/guides/managing-listings). For recurring changes (a weekly price drop, say) use an automation instead of a manual bulk edit: [Automation rules](https://crossly.net/guides/automation-rules).

## FAQ

:::expandablegroup
:::expandable{title="Can I bulk edit brand, condition or other fields?"}
The bulk edit table shows SKU, brand and condition for reference, but edits title, description and price. For a field on every listing for one marketplace, use **Field rules** (**Settings → Platforms → [marketplace] → cog**). For others, use **Quick edit** or the full editor.
:::

:::expandable{title="I saved but a marketplace still shows the old price"}
Check **Background jobs** for that job's per-marketplace result. A session may have expired, or the marketplace may have rejected the change.
:::

:::expandable{title="Can I undo a bulk edit?"}
There's no one-click undo. Apply the reverse edit (for example **Raise Price by %** after a drop). For temporary sales, the **Timed sitewide discount** automation takes a snapshot and reverts automatically.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Managing listings" href="/guides/managing-listings" icon="list-checks"} Selecting, filtering and bulk actions.
::card{title="Pricing tools" href="/guides/pricing-tools" icon="dollar-sign"} Repricing and automation.
::card{title="Listing templates" href="/guides/listing-templates" icon="file-text"} Reusable titles and descriptions.
:::

---

<sub>Source: [https://crossly.net/guides/bulk-edits](https://crossly.net/guides/bulk-edits). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
