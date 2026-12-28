<!-- Synced from https://crossly.net/guides/cardmarket.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Cardmarket

> Read this page on crossly.net: **[crossly.net/guides/cardmarket](https://crossly.net/guides/cardmarket)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Cardmarket is Europe's biggest marketplace for trading card singles (Magic, Pokémon, Yu-Gi-Oh and more). Stock on Cardmarket attaches to a product in Cardmarket's own catalogue, and everything is priced in **euros**.

Cardmarket is **live** in Crossly. You connect with the four values from a "Dedicated App" you create in your own Cardmarket account; nobody needs to approve Crossly.

## At a glance

|  | Cardmarket in Crossly |
| --- | --- |
| How it connects | Four keys from your own Cardmarket Dedicated App |
| What you can list | Collectible trading cards that exist in Cardmarket's catalogue |
| Currency | Euros |
| Listings | Create, edit, end |
| Sale detection | Crossly checks Cardmarket for new orders about every 5 minutes |
| Orders | Add tracking, cancel (Cardmarket's rules apply), message the buyer |
| Inbox | Cardmarket messages are read into Crossly |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | 5% commission, in euros (Trustee and payout service fees not included) |

Because Cardmarket's figures are in euros and most other marketplaces' are in dollars, don't add Cardmarket's fee estimate to others without converting.

## Connect Cardmarket

:::stepper
::step{title="Create a Dedicated App"}
In your Cardmarket API settings (linked from the Connect dialog), create a **Dedicated App**. Cardmarket gives you four values straight away.
::
::step{title="Paste all four"}
**Settings → Platforms → Cardmarket → Connect**, then paste **App token**, **App secret**, **Access token** and **Access token secret**.
::
:::

If any one of the four is wrong, Cardmarket rejects the connection with the same error whichever it is, so if it fails, re-copy all four carefully.

## Listing on Cardmarket

The listing's category must be trading cards. In the **Cardmarket** tab:

- **Cardmarket product ID**: the card's product number on Cardmarket (e.g. 265342). A card that can't be matched to a Cardmarket product can't be listed. Crossly refuses rather than guess, because a wrong product could list a valuable card as a cheap reprint. A TCGplayer SKU can't be reused here; Cardmarket is a separate catalogue.
- **Condition**: MT — Mint, NM — Near Mint, EX — Excellent, GD — Good, LP — Light Played, PL — Played, PO — Poor. Left blank, Crossly grades down from the listing's condition rather than up.
- **Language**: English, French, German, Spanish, Italian, Simplified Chinese, Japanese, Portuguese, Russian, Korean, Traditional Chinese.
- **Attributes**: Foil, Signed, Altered art, First edition.
- **Comments**: shown to buyers on the listing (e.g. "light edge wear on the back").

Prices on Cardmarket are in euros.

## Sales and orders

Orders are picked up about every 5 minutes and run the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). You can add tracking and message the buyer. **Cancel** is available, but Cardmarket only allows it on paid orders more than 7 days old; an early attempt comes back as a refusal.

## Related guides

:::cards{columns="2"}
::card{title="TCGplayer" href="/guides/tcgplayer" icon="layers"} The US card marketplace.
::card{title="Mana Pool" href="/guides/manapool" icon="layers"} Magic singles in the US.
::card{title="Card scanners" href="/guides/card-scanners" icon="scan-search"} Scan cards to list in bulk.
:::

---

<sub>Source: [https://crossly.net/guides/cardmarket](https://crossly.net/guides/cardmarket). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
