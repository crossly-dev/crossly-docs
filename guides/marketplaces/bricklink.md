<!-- Synced from https://crossly.net/guides/bricklink.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# BrickLink

> Read this page on crossly.net: **[crossly.net/guides/bricklink](https://crossly.net/guides/bricklink)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

BrickLink is the LEGO collector's marketplace, now owned by the LEGO Group. Every lot attaches to an item in BrickLink's catalogue, identified by its set number (like 10030-1) or minifigure number (like sw0001).

BrickLink is **live** in Crossly. You connect with a "consumer" you register in your own BrickLink account.

## At a glance

|  | BrickLink in Crossly |
| --- | --- |
| How it connects | Four consumer values plus your store username |
| What you can list | LEGO sets and minifigures (individual parts aren't offered) |
| Listings | Create, edit, end (moved to your stockroom), reactivate |
| Sale detection | Crossly checks BrickLink for new orders about every 5 minutes |
| Orders | Add or correct tracking |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | 3% of the merchandise total (BrickLink caps it at $100 per order; Crossly's estimate doesn't apply the cap) |

## Connect BrickLink

:::stepper
::step{title="Register an access token with IP 0.0.0.0"}
Open BrickLink's API settings (bricklink.com → API, linked from the Connect dialog) and register an access token. When it asks for the allowed IP address, enter **0.0.0.0**, which means any IP. BrickLink locks each token to the addresses you enter and rejects calls from anywhere else exactly as if the keys were wrong. Registering gives you four values.
::
::step{title="Paste the values"}
**Settings → Platforms → BrickLink → Connect**, then paste **Consumer key**, **Consumer secret**, **Token value**, **Token secret** and your **Store username** (BrickLink has no way to tell Crossly which account the keys belong to).
::
:::

If Connect fails and you're sure the values are right, the token's IP setting is almost always the reason. When BrickLink rejects a call for that, Crossly says so, on the Connect dialog or on the BrickLink card in **Settings → Platforms**: "BrickLink rejected Crossly's request because the token is locked to a specific IP. Re-register the token in BrickLink with IP 0.0.0.0." Re-register it with 0.0.0.0, then connect again with the new values.

## Listing on BrickLink

The listing's category must be LEGO. In the **BrickLink** tab:

- **Type**: Set or **Minifigure**, and the catalogue number. Crossly may suggest the number from your listing, so check the digits.
- **Completeness** (sets only): **Complete**, **Incomplete** or **Sealed**. Sealed is worth a large premium and buyers filter on it.
- **Condition**: New or **Used**, defaulting from the item.

Individual parts aren't offered: a parts inventory is thousands of lots by colour and condition and needs a dedicated parts tool.

Delisting moves the lot to your BrickLink **stockroom** (off the storefront, with its history kept), so relisting brings the same lot back.

## Sales and orders

Orders are picked up about every 5 minutes and run the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). You can add tracking from the order and correct it later if a label is voided.

## Related guides

:::cards{columns="2"}
::card{title="Brick Owl" href="/guides/brickowl" icon="box"} The other LEGO marketplace, lower fees.
::card{title="Categories and sizes" href="/guides/categories-and-sizes" icon="list"} Category-restricted marketplaces.
:::

---

<sub>Source: [https://crossly.net/guides/bricklink](https://crossly.net/guides/bricklink). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
