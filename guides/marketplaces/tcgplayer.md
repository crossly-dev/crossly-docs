<!-- Synced from https://crossly.net/guides/tcgplayer.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# TCGplayer

> Read this page on crossly.net: **[crossly.net/guides/tcgplayer](https://crossly.net/guides/tcgplayer)**, the always-current version.

TCGplayer is the largest US marketplace for collectible card games: Pokémon, Magic: The Gathering, Yu-Gi-Oh and more. A TCGplayer listing isn't a free-form listing at all. It's a quantity and a price on a catalog **SKU**: one specific printing of one card, in one condition, language and finish.

TCGplayer is **by request** in Crossly, and for an unusual reason: TCGplayer has stopped granting new API access. If you already hold a TCGplayer API key pair (established sellers and partners from before access closed), request TCGplayer and connect with them. If you don't, TCGplayer won't issue one, and there's nothing Crossly can do to change that.

## At a glance

|  | TCGplayer in Crossly |
| --- | --- |
| How it connects | Your own TCGplayer public and private key |
| What you can list | Collectible trading cards only |
| Listings | Create (set quantity and price on a SKU), edit, end |
| Sale detection | Crossly checks TCGplayer for new orders about every 5 minutes |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | 10.25% commission plus payment processing (Pro subscriptions not included) |

## Connect TCGplayer

:::stepper
::step{title="Request access"}
In **Settings → Platforms**, the TCGplayer card shows **By request**. Click **Request**, then **Request access**, and mention that you hold TCGplayer API keys. The team gets back to you within one business day and opens TCGplayer for your account.
::
::step{title="Open the Connect dialog"}
Once it's open, click **Connect** on the TCGplayer card. **Connect TCGplayer** asks for your keys.
::
::step{title="Paste your keys"}
Paste the **Public key** and **Private key** from your TCGplayer API application. Crossly stores the pair encrypted and uses it to renew your access token, which TCGplayer expires every 14 days, so you won't need to reconnect.
::
:::

## Listing on TCGplayer

The listing's category must be trading cards; otherwise the TCGplayer tab is locked with "TCGplayer only lists collectible trading cards — Pokémon, Magic, Yu-Gi-Oh and the sports-card catalog."

In the **TCGplayer** tab, under **TCGplayer listing**:

1. Choose the **Game**.
2. Search the **Card** by name (e.g. Charizard).
3. Pick the row that matches your copy. Each row is a variant (printing, condition, language, finish). On TCGplayer, condition is part of the SKU, not a separate setting, so pick the row matching the copy you actually have.

The listing then sets your quantity and price on that SKU. TCGplayer shows its own catalog title and images; your Crossly title, description and photos aren't used there.

Things to know:

- **Publishing the same SKU again updates it.** It doesn't create a second listing.
- **Delisting sets the quantity to 0.** TCGplayer has no delete.
- **Price changes always resend your quantity**, so editing a price never accidentally zeroes your stock.

## Sales and orders

TCGplayer orders are picked up about every 5 minutes and run the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). Cancelling isn't available from Crossly; manage cancellations in TCGplayer.

## Related guides

:::cards{columns="2"}
::card{title="Mana Pool" href="/guides/manapool" icon="layers"} Magic: The Gathering singles, reusing your TCGplayer SKU.
::card{title="Cardmarket" href="/guides/cardmarket" icon="layers"} Europe's card marketplace.
::card{title="Card scanners" href="/guides/card-scanners" icon="scan-search"} Scan cards to list in bulk.
:::

---

<sub>Source: [https://crossly.net/guides/tcgplayer](https://crossly.net/guides/tcgplayer). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
