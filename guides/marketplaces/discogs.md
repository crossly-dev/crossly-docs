<!-- Synced from https://crossly.net/guides/discogs.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Discogs

> Read this page on crossly.net: **[crossly.net/guides/discogs](https://crossly.net/guides/discogs)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Discogs is the record collector's database and marketplace. Every listing points at a specific **release** (an exact pressing) already in the Discogs database, which is why buyers trust it and why listing there works differently from anywhere else: you don't describe the item, you pick the pressing and grade your copy.

Discogs is **live** in Crossly and connects through Discogs' official API.

## At a glance

|  | Discogs in Crossly |
| --- | --- |
| How it connects | **Connect with Discogs** (authorization), or paste a personal access token |
| What you can list | Recorded music only: vinyl, CDs and cassettes that exist as a Discogs release |
| Listings | Create, edit, end |
| Sale detection | Crossly checks Discogs for new orders about every 5 minutes |
| Orders | Add tracking, message the buyer on the order |
| Shipping labels | Crossly Shipping labels (Discogs has no label programme) |
| Fee estimate | 8% final sale fee (min $0.10) plus payment processing |

## Connect Discogs

:::stepper
::step{title="Open the Connect dialog"}
**Settings → Platforms → Discogs → Connect**.
::
::step{title="Authorize, or paste a token"}
Click **Connect with Discogs** and approve Crossly on Discogs. You can revoke it any time from Authorized Applications in your Discogs settings. Or generate a personal access token in Discogs under **Settings → Developers** and paste it under **or paste a token**. Both give the same access.
::
:::

Crossly tracks Discogs orders from the moment you connect; past orders aren't imported. If Crossly asks **How far back should we import?**, any answer is fine.

## Listing on Discogs

Discogs only accepts recorded music. If the listing's category is anything else, the Discogs tab shows "Discogs only lists recorded music — vinyl, CDs and cassettes that exist as a release in its database." and is locked.

In the **Discogs** tab:

1. **Discogs release**: search by artist and title (e.g. "Aphex Twin Selected Ambient Works") or, better, by the catalogue number printed on the record. Pick **the exact pressing you own**. Buyers choose on catalogue number, and a wrong pressing is the classic reason for a return. Click **Change** to pick again.
2. **Media condition** and **Sleeve condition**: Discogs grades the record and the sleeve separately on the Goldmine scale (for example Very Good Plus (VG+)). The sleeve also allows Generic, Not Graded and No Cover. If you leave them blank, Crossly derives a conservative grade from the listing's condition, never a generous one.
3. Price and comments come from the main form.

The release supplies the title, artist and format, so there's nothing else to map.

## Sales and orders

New Discogs orders are picked up about every 5 minutes and run the usual sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). From the order you can add tracking and message the buyer (Discogs messages live on the order). Cancelling a Discogs order isn't available from Crossly; do it on Discogs.

## Troubleshooting

:::expandablegroup
:::expandable{title="\"No vinyl releases matched\""}
Try the catalogue number, or a shorter search (artist only, or title only).
:::

:::expandable{title="The Discogs tab is locked"}
The item isn't in a music category. Fix the category if it's wrong.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Reverb" href="/guides/reverb" icon="music"} Music gear and also records.
::card{title="Categories and sizes" href="/guides/categories-and-sizes" icon="list"} Why some marketplaces only take some categories.
:::

---

<sub>Source: [https://crossly.net/guides/discogs](https://crossly.net/guides/discogs). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
