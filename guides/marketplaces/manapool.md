<!-- Synced from https://crossly.net/guides/manapool.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Mana Pool

> Read this page on crossly.net: **[crossly.net/guides/manapool](https://crossly.net/guides/manapool)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Mana Pool is a marketplace for Magic: The Gathering singles with low fees. Every listing must resolve to a card in Mana Pool's catalog, so, like TCGplayer, you pick the exact card rather than writing a free-form listing.

Mana Pool is **live** in Crossly. You connect with an access token you create in your own Mana Pool account.

## At a glance

|  | Mana Pool in Crossly |
| --- | --- |
| How it connects | Your account email plus an access token |
| What you can list | Magic: The Gathering cards only |
| Listings | Create, edit, end |
| Sale detection | Crossly checks Mana Pool for new orders about every 5 minutes |
| Orders | Add tracking |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | 5% marketplace fee (capped at $50 per item) plus 2.9% + $0.30 processing |

## Connect Mana Pool

:::stepper
::step{title="Create an access token"}
In your Mana Pool API integration settings (linked from the Connect dialog), create an access token. It starts mpat_.
::
::step{title="Paste it with your email"}
**Settings → Platforms → Mana Pool → Connect**. Enter the **Account email** on that Mana Pool account and the **Access token**. Mana Pool signs every request with the email, so it has to match exactly.
::
:::

## Listing on Mana Pool

The listing's category must be trading cards, and in practice Magic only: a Pokémon card fails at publish because it isn't in Mana Pool's catalog.

The **Mana Pool** tab:

- **Card**: if you already picked a TCGplayer SKU for this card, Crossly reuses it automatically, with no second lookup. Otherwise click **Use a Scryfall ID instead** and paste the card's **Scryfall ID**; Crossly checks it ("Checking…").
- **Condition**, **Finish** and **Language**.

Price and quantity come from the main form.

## Sales and orders

When a Mana Pool order arrives, the item is marked sold and delisted elsewhere ([Auto-delist](https://crossly.net/guides/auto-delist)), and you can add tracking from the order.

## Related guides

:::cards{columns="2"}
::card{title="TCGplayer" href="/guides/tcgplayer" icon="layers"} The largest US card marketplace.
::card{title="Cardmarket" href="/guides/cardmarket" icon="layers"} Europe's card marketplace.
:::

---

<sub>Source: [https://crossly.net/guides/manapool](https://crossly.net/guides/manapool). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
