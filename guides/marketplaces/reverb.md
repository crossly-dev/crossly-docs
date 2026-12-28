<!-- Synced from https://crossly.net/guides/reverb.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Reverb

> Read this page on crossly.net: **[crossly.net/guides/reverb](https://crossly.net/guides/reverb)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Reverb is the marketplace for musical instruments and audio gear: guitars, pedals, synths, recording equipment, and also vinyl. Buyers are specialists, so a correct Reverb category matters.

Reverb is **live** in Crossly. You connect with a personal access token from your Reverb account settings; if the dialog offers **Connect with Reverb**, you can authorize that way instead.

## At a glance

|  | Reverb in Crossly |
| --- | --- |
| How it connects | Paste a personal access token (or sign in with Reverb when offered) |
| Listings | Create, edit, end |
| Sale detection | Crossly checks Reverb for new orders about every 5 minutes |
| Orders | Add tracking, refund |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | 5% selling fee + 2.7% payment processing + $0.25 |

## Connect Reverb

:::stepper
::step{title="Create a token on Reverb"}
Go to reverb.com/my/api_tokens (linked in the Connect dialog) and create a personal access token. This is an ordinary account setting, no developer registration needed.
::
::step{title="Paste it"}
**Settings → Platforms → Reverb → Connect**, paste into **Personal Access Token**, and connect. Crossly checks it against your Reverb account straight away.
::
::step{title="Import history"}
Choose how far back to import (**None** to **All time**).
::
:::

Prefer not to manage a token? If you see **Connect with Reverb**, authorize Crossly on Reverb instead. It gives the same access and you can revoke it from your Reverb account.

## Listing on Reverb

Reverb needs a **Category**. In the **Reverb** tab, **Pick a Reverb category…** from Reverb's live category list ("• live from Reverb"). Everything else (title, description, photos, price, condition, brand) comes from your main listing.

## Sales and orders

Reverb orders are picked up about every 5 minutes and run the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). A Reverb order can include several units of one listing; Crossly records the quantity.

From the order you can add tracking (Reverb doesn't allow changing tracking once it's sent, so double-check it) and refund. Reverb refunds work as seller-initiated refund requests, in your shop's currency; there's no seller cancel, so cancellations happen on Reverb.

## Troubleshooting

:::expandablegroup
:::expandable{title="\"Validation failed. Check the token and try again.\""}
The token was probably copied incompletely or revoked. Create a new one on Reverb and paste it again.
:::

:::expandable{title="The category list won't load"}
Reconnect Reverb; the category list is loaded through your connection.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Discogs" href="/guides/discogs" icon="music"} Records by exact pressing.
::card{title="eBay" href="/guides/ebay" icon="tag"} The other big home for music gear.
:::

---

<sub>Source: [https://crossly.net/guides/reverb](https://crossly.net/guides/reverb). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
