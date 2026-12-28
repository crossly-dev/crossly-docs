<!-- Synced from https://crossly.net/guides/squarespace.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Squarespace

> Read this page on crossly.net: **[crossly.net/guides/squarespace](https://crossly.net/guides/squarespace)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Squarespace Commerce is the store built into Squarespace websites. Connecting it to Crossly puts your website on the same inventory as your marketplaces.

Squarespace is **live** in Crossly. You connect by pasting a Developer API key from your site's settings; if the dialog offers **Connect with Squarespace**, you can authorize that way instead.

## At a glance

|  | Squarespace in Crossly |
| --- | --- |
| How it connects | Paste a Developer API key (or sign in with Squarespace when offered) |
| Listings | Create, edit, end, reactivate |
| Sale detection | Crossly checks your store for new orders about every 5 minutes |
| Orders | Add tracking |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | No platform fee (you pay your Squarespace plan and 2.9% + $0.30 processing) |

## Connect Squarespace

:::stepper
::step{title="Create a Developer API key"}
In your Squarespace site, go to **Settings → Advanced → Developer API Keys** and create a key with **read/write** permissions for products, inventory and orders.
::
::step{title="Copy it straight away"}
Squarespace shows the key **once only**. Copy the whole thing. A truncated key is the most common reason a connection fails.
::
::step{title="Paste it into Crossly"}
**Settings → Platforms → Squarespace Commerce → Connect**, paste the key into **API key**, and connect.
::
::step{title="Import history"}
Choose how far back to import (**None** to **All time**).
::
:::

## Publishing, sales and orders

Select Squarespace on the listing form to publish a product. Edits sync, delisting ends it and relisting reactivates it. New orders are picked up about every 5 minutes and trigger the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). You can add tracking from the order; Squarespace has no seller cancel or refund that Crossly can call, so do those in Squarespace.

## Troubleshooting

:::expandablegroup
:::expandable{title="\"Squarespace rejected that key\""}
The key was probably truncated or created without read/write access. Create a new key, copy it in full, and paste again.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Wix Stores" href="/guides/wix" icon="layout"} Another website builder with a store.
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} Every marketplace and how it connects.
:::

---

<sub>Source: [https://crossly.net/guides/squarespace](https://crossly.net/guides/squarespace). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
