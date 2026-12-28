<!-- Synced from https://crossly.net/guides/store-sync.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Store sync

> Read this page on crossly.net: **[crossly.net/guides/store-sync](https://crossly.net/guides/store-sync)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

If you already run your own online store, you may want that store to stay in charge: you add products there, edit them there, and expect every marketplace to follow. **Store sync** does exactly that. New products, edits, stock changes and removals in your store flow into Crossly automatically, and from Crossly out to every channel you sell on.

Store sync works with these stores, once they're connected in **Settings → Platforms**:

| Store | How fast changes arrive |
| --- | --- |
| [Shopify](https://crossly.net/guides/shopify) | **Instant** (your store notifies Crossly) |
| [WooCommerce](https://crossly.net/guides/woocommerce) | **Instant** |
| [BigCommerce](https://crossly.net/guides/bigcommerce) | **Instant** |
| [Wix Stores](https://crossly.net/guides/wix) | **Every 30 min** |
| [Squarespace](https://crossly.net/guides/squarespace) | **Every 30 min** |
| Lightspeed X-Series (in-store POS, beta) | **Instant** |
| Lightspeed R-Series (in-store POS, beta) | **Every 30 min** |

Even "instant" stores are fully re-checked every 30 minutes, so a missed notification is caught.

## Set it up

:::stepper
::step{title="Connect your store"}
Connect the store in **Settings → Platforms** (see its guide).
::
::step{title="Open Store sync"}
On the same page, scroll to **Store sync**. Each connected store has a card showing how many products are linked, when the last change arrived and when Crossly last checked.
::
::step{title="Choose which fields your store owns"}
Under **Your store owns**, tick the fields that should always follow your store: **Title**, **Description**, **Price**, **Photos**, **Stock**, **SKU**, **Brand**, **Tags**. By default title, description, price, photos and stock are ticked.
::
::step{title="Choose what happens to new and removed products"}
Turn on **Import new products**, **Delist everywhere on removal** and, if you want, **Auto-export new products** (see below).
::
::step{title="Run a first sync"}
Click **Sync now** to re-read your whole catalogue and apply every change.
::
:::

## The settings

- **Your store owns.** "Ticked fields follow your store on every change. Unticked fields stay however you set them in Crossly — a sync never overwrites them, and never with a blank." For example, untick **Title** if you write different marketplace titles in Crossly but want price and stock to follow your store.
- **Import new products.** "Create a Crossly listing when a product is added to your store."
- **Delist everywhere on removal.** "When a product is removed or unpublished on your store, end it on every channel too." When it's off, only the store copy is marked removed and your marketplace listings stay up.
- **Auto-export new products.** "Crosslist each newly imported product to the channels below." Pick the marketplaces (only live, connected ones are offered). New store products are then published to them automatically, so adding a product in Shopify can put it on eBay and Poshmark without opening Crossly.
- **Sync now.** "Re-read the whole catalogue and apply every change." Use it after bulk edits in your store.

## In-store registers (Lightspeed)

Lightspeed Retail **R-Series** and **X-Series** connect as in-store point-of-sale systems (both in beta). In **Settings → Platforms**, R-Series connects only through **Connect with Lightspeed** (Lightspeed's own sign-in; if the dialog says Crossly's Lightspeed app isn't switched on yet, there's nothing for you to set up, it appears when it is); X-Series connects with a personal token (in Lightspeed: **Setup → Personal tokens → Add personal token**, which needs an admin on the Plus plan) and your **Store prefix**, the first part of your Lightspeed address, or with **Connect with Lightspeed** where it's offered. A register works like a store with two differences:

- **Pick the location.** Stock is per shop (R-Series) or outlet (X-Series). On the Store sync card, choose one under **Sync stock at**. In-store sales there end the item on your other channels, an online sale lowers its stock there, and stock you receive or count there flows back to Crossly.
- **Stock isn't a field the register owns.** It's kept in step both ways on its own: a sale at the register is recorded as a sale, and stock you receive or count there is added to Crossly as a change. That's why **Stock** isn't offered under **Your store owns** for a register.

## How it fits with sales

Store sync handles _catalogue_ changes. Sales are handled as everywhere else: a sale on any marketplace reduces stock and delists the item elsewhere ([Auto-delist](https://crossly.net/guides/auto-delist)), including your store listing when the item has sold out.

## FAQ

:::expandablegroup
:::expandable{title="I edited a title in Crossly and the sync put it back"}
**Title** is ticked under **Your store owns**, so your store wins. Untick it to keep your Crossly title.
:::

:::expandable{title="Will a blank field in my store wipe my Crossly data?"}
No. A sync never overwrites a field with a blank.
:::

:::expandable{title="Can I use store sync and also create listings in Crossly?"}
Yes. Listings you create in Crossly are unaffected by store sync unless they're linked to a store product.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Shopify" href="/guides/shopify" icon="layout"} Connect a Shopify store.
::card{title="Multi-quantity and channels" href="/guides/multi-quantity-and-channels" icon="layers"} How stock is shared across channels.
:::

---

<sub>Source: [https://crossly.net/guides/store-sync](https://crossly.net/guides/store-sync). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
