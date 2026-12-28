<!-- Synced from https://crossly.net/guides/listing-templates.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Listing templates

> Read this page on crossly.net: **[crossly.net/guides/listing-templates](https://crossly.net/guides/listing-templates)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

If you list similar items again and again (vintage tees, sneakers, graded cards), you're retyping the same structure every time: the same title pattern, the same description boilerplate, the same condition notes and shipping line. **Templates** save that work. A template can fill a whole listing or drop a snippet into the description, and placeholders like `{brand}` and `{size}` fill in from the item you're listing.

Templates live in the listing editor, in the **Templates** drawer.

## Two kinds of template

- **Listing templates** bootstrap a whole listing: title, description, brand, condition, colour, material, size, category, weight, dimensions and tags. Applying one fills those fields on the form.
- **Description snippets** are blocks of text (a measurements block, a "ships from a smoke-free home" line, your returns note) that you insert into the description where your cursor is: "Snippet inserted".

## Placeholders

Write `{token}` in a template's title or description and Crossly replaces it with the item's value when you apply it:

| Token | Fills with |
| --- | --- |
| `{item_name}` | The item's name |
| `{brand}` | Brand |
| `{model}` | Model |
| `{category}` | Category |
| `{condition}` | Condition |
| `{color}` | Colour |
| `{size}` | Size |
| `{material}` | Material |
| `{style}` | Style |
| `{price}` | Price, as $42 or $42.50 |
| `{sku}` | SKU |
| `{year}` | Year |
| `{month}`, `{date}` | Today's month and date |

Your SKU template uses many of the same tokens (`{brand}`, `{size}`, `{color}` and so on), so if you've written one, most of these will look familiar.

**Missing values disappear cleanly.** If an item has no year, `{year} {brand} {model}` renders "Nike Air Max", not " Nike Air Max", and `{brand} - {model}` with no model renders "Nike", not "Nike -". When you apply a template whose tokens have no value yet, Crossly warns "Some template fields are empty" and lists them ("No value yet for: …"), so you can fill them in.

Example title template:

```
{brand} {model} {color} Size {size} {condition}
```

Example description template:

```
{brand} {item_name} in {color}, size {size}.
Condition: {condition}. See photos for details.

Measurements (laid flat):
- Pit to pit:
- Length:

Bundle for a discount. Ships within 1 business day.
```

## Create a template

:::stepper
::step{title="Fill a listing the way you like it"}
Build a listing you'd want to reuse, using tokens where values change from item to item.
::
::step{title="Save current"}
In the **Templates** drawer, click **Save current** and give it a **Template name**.
::
::step{title="Optionally make it the category default"}
Choose **Default for category (optional)** and tick **Auto-suggest this when I pick this category**.
::
:::

## Apply a template

Open **Templates** in the listing editor, search ("Search templates..."), and click the one you want. Each shows which fields it fills. "Template applied" confirms it; any fields with missing values are listed.

**Category defaults:** when you pick a category that has a default template, a banner says "You have a default template for …" with **Apply**.

## A/B variants

A template can hold alternative titles and descriptions to test which sells better. Open **A/B variants** ("Edit title and description variants") on a template and add **Title variants** and **Description variants**. Each time you apply the template, Crossly picks one of the versions (the base or a variant) at random, so over many listings you can compare how each performs. If a variant is empty, the base text is used rather than leaving the title blank.

## Share, import and export

- **Copy share link** creates a public, read-only link to a template. Anyone with it sees a **Shared Crossly template** page with its title, description and fields, and Crossly users can **Sign in to import** it. Deleting the template makes the link stop working.
- **Export** downloads all your templates as a JSON file; **Import** loads a file ("Imported … templates"), for example from another account or a teammate.
- **Delete template** removes one.

## Templates vs field rules vs bulk edit

| Use | When |
| --- | --- |
| **Templates** | Starting new listings faster, with consistent structure. |
| **Field rules** (**Settings → Platforms → [marketplace] → cog**) | Automatically changing what one marketplace receives on every listing, e.g. adding the brand to every Poshmark title. |
| **Bulk edits** | Changing many existing listings once. See [Bulk edits](https://crossly.net/guides/bulk-edits). |

## Related guides

:::cards{columns="2"}
::card{title="Creating listings" href="/guides/creating-listings" icon="pencil"} The listing form.
::card{title="AI listing tools" href="/guides/ai-listing-tools" icon="sparkles"} Generate and polish titles and descriptions.
::card{title="Bulk edits" href="/guides/bulk-edits" icon="layers"} Change many listings at once.
:::

---

<sub>Source: [https://crossly.net/guides/listing-templates](https://crossly.net/guides/listing-templates). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
