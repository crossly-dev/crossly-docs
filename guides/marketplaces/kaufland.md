<!-- Synced from https://crossly.net/guides/kaufland.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Kaufland

> Read this page on crossly.net: **[crossly.net/guides/kaufland](https://crossly.net/guides/kaufland)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Kaufland's online marketplace is one of Germany's largest, with storefronts across Central and Western Europe. Offers attach to products by **EAN** barcode.

Kaufland is in **beta** in Crossly: connectable and self-serve, but newer than most integrations, so check your first listings and orders on Kaufland.

## At a glance

|  | Kaufland in Crossly |
| --- | --- |
| How it connects | Client Key + Secret Key from your Kaufland Seller Portal |
| Status | Beta |
| Storefronts | Germany (EUR), Austria (EUR), Czechia (CZK), Slovakia (EUR), Poland (PLN), France (EUR), Italy (EUR), Spain (EUR), Netherlands (EUR) |
| Listings | Create, edit, end, reactivate |
| Sale detection | Crossly checks Kaufland for new orders about every 5 minutes |
| Orders | Add tracking, cancel (per item), refund |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | Category commission of roughly 6.5–15% (Crossly assumes 12%) plus a monthly seller plan |

## Connect Kaufland

:::stepper
::step{title="Get your keys"}
In your Kaufland Seller Portal, create API keys. You'll get a **Client Key** and a **Secret Key**.
::
::step{title="Paste and pick your storefront"}
**Settings → Platforms → Kaufland → Connect**. Paste both keys and choose the **Storefront**: "Which Kaufland country site you sell on. This decides the currency your prices are sent in, so it is worth getting right." The secret is stored encrypted and only used to sign requests; it's never sent to Kaufland.
::
:::

## Listing on Kaufland

The **Kaufland** tab shows which storefront you're listing to and asks for:

- **EAN (barcode)**: Kaufland matches products by EAN. Crossly checks it ("Looks like a valid EAN").
- **Condition**: **Inherit from the item** or a Kaufland condition.
- **Dispatch within**: your handling time; falls back to the item's.

## Sales and orders

Kaufland orders are picked up about every 5 minutes and run the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). You can add tracking, refund, and cancel. Kaufland cancels per item, so a multi-item order is cancelled line by line, and cancelling is separate from refunding.

## Related guides

:::cards{columns="2"}
::card{title="OnBuy" href="/guides/onbuy" icon="globe"} UK and European storefronts.
::card{title="Allegro" href="/guides/allegro" icon="globe"} Poland's biggest marketplace.
:::

---

<sub>Source: [https://crossly.net/guides/kaufland](https://crossly.net/guides/kaufland). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
