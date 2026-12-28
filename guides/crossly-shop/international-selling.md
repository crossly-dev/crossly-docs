<!-- Synced from https://crossly.net/guides/international-selling.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Selling internationally

> Read this page on crossly.net: **[crossly.net/guides/international-selling](https://crossly.net/guides/international-selling)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossly's own marketplace takes buyers from almost anywhere, and sellers from a growing list of countries. Whether a particular buyer can check out one of your items comes down to two settings you control: **where you ship**, and any **per-item exclusions**.

This page covers Crossly's own marketplace. Each other marketplace (eBay, Vinted, Depop…) has its own international settings, covered in [Platform overview](https://crossly.net/guides/platform-overview).

## Who can buy from you

A buyer can check out your item when **all** of these are true:

1. Their country is inside your shipping policy's **Where you ship** setting.
2. Their country isn't on the item's **Don't ship this item to** list.
3. The country isn't under sanctions. Crossly never offers embargoed destinations, whatever your settings say.

If a buyer is outside your scope, they can still see the item, but checkout refuses it and names the reason. Buyers in Crossly search can also filter to items that ship to them.

## Where you ship

Set this on your shipping policy: **Settings → Policies**, open the shipping policy, then the international part of the editor.

**Where you ship** has three choices:

| Choice | Who can check out |
| --- | --- |
| **Domestic only** | Only buyers in your own country |
| **Selected countries** | Only the countries you pick (**Countries you ship to**) |
| **Worldwide except…** | Everywhere, minus the countries you pick (**Countries you don't ship to**) |

The country picker is searchable and has region shortcuts (EU-27, North America and others) so you don't tick 27 boxes one at a time.

Under it:

- **International services**: the shipping services you'll use abroad.
- **Tell buyers import duties and taxes may be charged on delivery**: shows buyers an import-charges notice before they pay. Turn this on if you ship abroad. A surprise customs bill on the doorstep is a common cause of refused parcels and unhappy buyers.

Your shipping policy is shared by all your stores, so **Where you ship** applies to every store. See [Your storefront](https://crossly.net/guides/storefront).

## Excluding a country for one item

Some items can't go to some places: batteries, liquids, certain materials, or things a particular country restricts. Instead of narrowing your whole policy, exclude the countries on the item.

In the listing form, on the **Crossly** tab:

- **Don't ship this item to**: pick countries. Left empty, it _ships wherever your storefront ships_.
- **HS code (optional)**: the item's customs tariff code, 6 to 10 digits (for example 6109.10). It goes on customs paperwork for international labels, and getting it right speeds parcels through customs.

Both follow the usual listing rule: leave them untouched and the item inherits your defaults. Emptying the country list clears the restriction. A blank HS code keeps whatever was set before.

## Getting paid when you're outside the US

Where you can **sell from** and where Crossly can **pay you** are not quite the same list.

| Your payout bank is in | Can be paid | Paid in |
| --- | --- | --- |
| United States | Yes | US dollars |
| United Kingdom, the EU, Norway, Liechtenstein, Canada, Switzerland | Yes | Your bank's local currency, converted from US dollars when Stripe pays you |
| Anywhere else | Not yet | — |

Prices and Crossly's fees are worked out in US dollars. Stripe converts when it sends your payout. Instant payouts are US-dollar only. See [Payouts](https://crossly.net/guides/payouts).

## Gotchas

- **Your policy is the ceiling.** A per-item list can only remove countries. To add a country, change **Where you ship** on the policy.
- **Taxes on imports.** Duties and import taxes can fall due on delivery. Turn on the import-charges notice so the buyer knows before paying.
- **Returns from abroad cost more.** Check that your return policy is one you're happy to honour on an international order.

## FAQ

**Can a buyer in a country I don't ship to message me?** Yes. Messaging isn't restricted. They just can't check out.

**Do I need an HS code?** It's optional, but customs moves faster with one.

**I'm in Australia. Can I sell on Crossly?** You can list and crosspost to other marketplaces. Crossly can't pay out to Australian bank accounts yet, so Crossly-marketplace sales need a payout account in a supported country.

## Related

- [Selling on Crossly](https://crossly.net/guides/crossly-shop)
- [Payouts](https://crossly.net/guides/payouts)
- [Your storefront](https://crossly.net/guides/storefront)
- [Orders and shipping](https://crossly.net/guides/orders-and-shipping)

---

<sub>Source: [https://crossly.net/guides/international-selling](https://crossly.net/guides/international-selling). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
