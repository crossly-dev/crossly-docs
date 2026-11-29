<!-- Synced from https://crossly.net/guides/allegro.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Allegro

> Read this page on crossly.net: **[crossly.net/guides/allegro](https://crossly.net/guides/allegro)**, the always-current version.

Allegro is Poland's largest marketplace, by far. Polish buyers search in Polish, so a listing with an English title earns nothing there, even though Allegro will accept it.

Allegro is in **beta** in Crossly. You connect by signing in to Allegro and approving Crossly.

## At a glance

|  | Allegro in Crossly |
| --- | --- |
| How it connects | Sign in with Allegro (official authorization) |
| Status | Beta |
| Listings | Create, edit, end, reactivate |
| Sale detection | Crossly checks Allegro for new orders about every 3 minutes |
| Orders | Add tracking, refund |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | Category commission of roughly 4–15% (Crossly assumes 11%); business accounts also pay a monthly fee |

## Connect Allegro

**Settings → Platforms → Allegro → Connect**, sign in to Allegro and approve Crossly. If connecting fails with a message that Allegro isn't configured, it hasn't been switched on for this Crossly server yet; contact support.

## Listing on Allegro

The **Allegro** tab starts with a reminder: "Allegro listings need to be in Polish." Then:

- **Allegro title (Polish)**: 12–75 characters, at least 3 words. Leave blank to inherit the main title (not recommended unless it's already Polish). A Polish description here overrides the main one too.
- **Category**: search Allegro's categories.
- **Category details**: Allegro's required parameters for that category. Some categories ask for none.
- **Dispatch location**: **City**, **Post code**, **Country** and **Province** your parcels go out from. It's saved on the Allegro connection and reused for every listing.
- **Dispatch within**: your handling time.

## Sales and orders

Allegro orders are picked up about every 3 minutes and run the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). You can add tracking and refund the buyer's payment; an order paid outside Allegro (such as cash on delivery) has no payment to refund, and Crossly tells you so.

## Related guides

:::cards{columns="2"}
::card{title="Kaufland" href="/guides/kaufland" icon="globe"} Includes a Polish storefront.
::card{title="OnBuy" href="/guides/onbuy" icon="globe"} UK and European storefronts.
:::

---

<sub>Source: [https://crossly.net/guides/allegro](https://crossly.net/guides/allegro). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
