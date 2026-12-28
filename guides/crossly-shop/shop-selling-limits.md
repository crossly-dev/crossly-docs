<!-- Synced from https://crossly.net/guides/shop-selling-limits.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Selling limits

> Read this page on crossly.net: **[crossly.net/guides/shop-selling-limits](https://crossly.net/guides/shop-selling-limits)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Crossly Shop has a selling limit. It is a ceiling on how much you can have for sale on Crossly's own marketplace at one time, so a new shop grows alongside the orders it ships. Other marketplaces are unaffected: eBay, Poshmark and the rest keep their own rules.

Your limit covers everything live or scheduled on Crossly Shop across all your stores. Selling frees space right away. It grows as you sell and ship on time.

You can see where you stand any time in **Crossly Hub → Payouts → Selling limit**.

## What the limit measures

Two numbers, shared by all your stores:

- **Live listings**: how many Crossly Shop listings are live or scheduled. Each listing counts once.
- **Listed value**: what those listings add up to, in US dollars. A listing counts its Crossly price times its quantity. An auction counts the highest of its start price, reserve and buy-now price. A break counts its spot price times its spots.

Drafts, sold, ended and archived listings don't count, and neither do Trade Block posts. It is a live count, not a monthly one: when something sells or ends, the space comes straight back.

The card shows a **By store** breakdown so you can see which store is using the space. Stores are never limited separately; it is one limit for your account.

Apps you've connected that Crossly has marked as trusted for Shop space have their own allowance. Listings made through them show under **Through trusted apps (on top of your limit)** and don't use up yours.

## The four levels

Every seller starts at a level, and each level has a starting limit:

| Level | Live listings | Listed value |
| --- | --- | --- |
| New seller | 50 | $2,500 |
| Building | 250 | $15,000 |
| Established | 1,000 | $75,000 |
| Trusted | 10,000 | $1,000,000 |

The card shows your current **Level** and where each number came from: earned from your selling history, kept from before limits started, raised on your request, or set by Crossly support.

## How to earn a higher limit

Your limit is the highest of what you've earned, what you were already allowed before limits started, and anything we've approved for you.

- **Sell and ship on time.** On top of your level's starting limit, your limit grows by three times what you settled in Crossly Shop sales over the last 90 days, up to the starting limit of the next level.
- **Verify your identity and finish payout setup.** Doing both moves you up one level.
- **Bring your track record.** A new account with proven sales on other marketplaces starts one level higher.
- **Keep it clean.** Orders cancelled automatically, disputes lost and chargebacks lost shrink the growth you've earned. Shipping on time and resolving problems keeps it.

The card also tells you the single next step that would raise your limit.

## Asking for a higher limit

Choose **Ask for a higher limit** on the card and say how many live listings and how much listed value you need, and what you're planning to list. A few things help us say yes: a link to the shop or inventory you're moving from, and what's already selling.

Sellers with a clean last 90 days asking for up to twice their current limit are approved right away. Anything bigger is reviewed by our team, usually within one business day, and you'll be told either way, with a note. You can have one request open at a time, and you can withdraw it while it is pending.

## If a publish doesn't fit

If publishing would go over your limit, Crossly stops it and tells you where you stand: how many of your live listings and how much value you have used, what raises the limit next, and a link to ask for more. Nothing you already have live is switched off.

Publishing several listings at once is handled one by one. Whatever fits goes live, and the rest are named so you know which to publish later. The same message appears whether you publish from the website, the mobile app, the API or an AI tool.

You'll also hear from Crossly as you get close to the limit, and when it goes up.

## For developers

`GET /api/v1/shop-limits` returns a seller's limit, usage and next step, and `POST /api/v1/shop-limits/requests` asks for more. A publish past the limit is refused with HTTP 409 and `error.code` of `shop_selling_limit_reached`, not a 402: there is nothing to buy. See [API errors](https://crossly.net/docs/api-errors).

---

<sub>Source: [https://crossly.net/guides/shop-selling-limits](https://crossly.net/guides/shop-selling-limits). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
