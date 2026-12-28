<!-- Synced from https://crossly.net/guides/brickowl.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Brick Owl

> Read this page on crossly.net: **[crossly.net/guides/brickowl](https://crossly.net/guides/brickowl)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Brick Owl is a LEGO marketplace with lower fees than BrickLink, which is why many LEGO sellers run both. Like BrickLink, each lot attaches to an item in Brick Owl's catalogue.

Brick Owl is **live** in Crossly and has the lightest connection of any marketplace: one API key from your own account.

## At a glance

|  | Brick Owl in Crossly |
| --- | --- |
| How it connects | One API key from your Brick Owl account |
| What you can list | LEGO sets and minifigures |
| Listings | Create, edit, end, reactivate |
| Sale detection | Crossly checks Brick Owl for new orders about every 5 minutes |
| Orders | Add tracking |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | 2.5% of the order total, no listing fee |

## Connect Brick Owl

:::stepper
::step{title="Create an API key"}
In your Brick Owl API settings (linked from the Connect dialog), create an API key.
::
::step{title="Paste it"}
**Settings → Platforms → Brick Owl → Connect**, paste the **API key** and connect.
::
:::

Brick Owl's API terms are between you and Brick Owl: you create the key on your own account and accept their terms when you do.

## Listing on Brick Owl

The listing's category must be LEGO. In the **Brick Owl** tab, choose **Type** (set or **Minifigure**) and **Condition** (defaults from the item). If you've already entered a BrickLink number in the BrickLink tab, Brick Owl uses it ("Using … from your BrickLink tab"); type a different number to override it.

## Sales and orders

Orders are picked up about every 5 minutes and run the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). Add tracking from the order.

## Related guides

:::cards{columns="2"}
::card{title="BrickLink" href="/guides/bricklink" icon="box"} The largest LEGO marketplace.
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} Every marketplace and how it connects.
:::

---

<sub>Source: [https://crossly.net/guides/brickowl](https://crossly.net/guides/brickowl). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
