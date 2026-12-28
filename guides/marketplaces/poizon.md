<!-- Synced from https://crossly.net/guides/poizon.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# POIZON

> Read this page on crossly.net: **[crossly.net/guides/poizon](https://crossly.net/guides/poizon)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

POIZON (Dewu) is a major sneaker and streetwear marketplace with a huge buyer base in Asia. Items are authenticated before they reach the buyer, and listings attach to POIZON's own catalog by the brand's article number.

POIZON is **live** in Crossly. You connect with an App Key and App Secret from POIZON's Open Platform.

## At a glance

|  | POIZON in Crossly |
| --- | --- |
| How it connects | App Key + App Secret from the POIZON Open Platform console |
| Listings | Create, edit, end. Four listing types (below) |
| Sale detection | Crossly checks POIZON for paid orders regularly and confirms them for you |
| Orders | Ship on POIZON's label; add or correct tracking |
| Fee estimate | About 10% (tiered by category and seller level, settled by POIZON) |

## Connect POIZON

:::stepper
::step{title="Create an app on POIZON"}
In the **POIZON Open Platform console**, create an app, apply for an API permission package, then copy the **App Key** and **App Secret** from **Application Info**.
::
::step{title="Paste them into Crossly"}
**Settings → Platforms → POIZON → Connect**, paste **App Key** and **App Secret**, and choose **Shipping from**: US, CN, HK, TW, MO, JP, KR, FR, IT, GB, DE, SG, AU or CA. You'll see "POIZON connected — Shipping from …".
::
:::

## Listing on POIZON

In the **POIZON** tab:

- **Article number**: the brand's style code (e.g. FJ4170-004). Crossly looks the product up in POIZON's catalog.
- **POIZON size**: required; pick from the sizes POIZON returns for that product.
- **Listing type**:

  - **Standard**: you hold the item and ship it when it sells.
  - **Ship to verify**: you hold the item; on sale you ship it to POIZON to be authenticated.
  - **Consignment**: stock already sits in POIZON's warehouse and ships without you.
  - **Pre-sale**: you don't have it yet and commit to sourcing it within the window you set. **Pre-sale window** (sourcing days) is then required.

## Sales and orders

Crossly only treats a POIZON order as a sale once it's paid, then records it, delists the item elsewhere ([Auto-delist](https://crossly.net/guides/auto-delist)), and confirms the order on POIZON. Ship on POIZON's label; you can add or correct the tracking number from the order.

## FAQ

:::expandablegroup
:::expandable{title="Why isn't there a buyer address on POIZON orders?"}
POIZON ships everything to its own authentication centre first, so you never ship to the buyer.
:::

:::expandable{title="An order appeared on POIZON but not in Crossly"}
Crossly waits until the order is paid. Unpaid orders aren't sales yet and don't delist your other listings.
:::

:::expandable{title="Which listing type should I use?"}
**Ship to verify** if you hold the item; **Consignment** if your stock already sits in POIZON's warehouse; **Pre-sale** only if you can reliably source the item within your sourcing window.
:::

:::expandable{title="My shipping region is wrong"}
The **Shipping from** region is chosen when you connect. Disconnect and connect again with the right region.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Alias (GOAT & Stadium Goods)" href="/guides/alias" icon="shopping-cart"} Sneakers on GOAT and Stadium Goods.
::card{title="Sale modes" href="/guides/sale-modes" icon="tag"} Pre-order and other modes.
:::

---

<sub>Source: [https://crossly.net/guides/poizon](https://crossly.net/guides/poizon). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
