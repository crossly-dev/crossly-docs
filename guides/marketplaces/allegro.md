<!-- Synced from https://crossly.net/guides/allegro.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Allegro

> Read this page on crossly.net: **[crossly.net/guides/allegro](https://crossly.net/guides/allegro)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Allegro is Poland's largest marketplace, by far. Polish buyers search in Polish, so a listing with an English title earns nothing there, even though Allegro will accept it.

Allegro connects in Crossly with **your own Allegro app** (**Connect with your own app**) until Crossly's Allegro app is registered; then the card turns to a plain **Connect**. Everything below runs on your app. Allegro is in **Beta**: tell us if anything looks off.

## At a glance

|  | Allegro in Crossly |
| --- | --- |
| How it connects | Your own Allegro app, then sign in with Allegro (official authorization) |
| Status | Connect with your own app (Beta) |
| Listings | Create, edit, end, reactivate |
| Sale detection | Crossly checks Allegro for new orders about every 3 minutes |
| Orders | Add tracking, refund |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | Category commission of roughly 4–15% (Crossly assumes 11%); business accounts also pay a monthly fee |

## Connect Allegro

:::stepper
::step{title="Register your own app"}
On apps.developer.allegro.pl (self-serve; your Allegro account needs two-step login on) register an app, and add the redirect URI Crossly shows in the next step.
::
::step{title="Save it and connect"}
**Settings → Platforms → Allegro → Connect with your own app**. Copy the redirect URI into your Allegro app, paste its **Client ID** and **Client Secret**, save, then sign in to Allegro and approve your app.
::
:::

Offers, orders, messages, returns and Ship with Allegro labels all run on your app. Removing it later (**Your own app** on the card) disconnects Allegro.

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
