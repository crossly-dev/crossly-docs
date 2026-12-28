<!-- Synced from https://crossly.net/guides/crossly-nfts.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Wallets and Crossly NFTs

> Read this page on crossly.net: **[crossly.net/guides/crossly-nfts](https://crossly.net/guides/crossly-nfts)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

One address can be your personal wallet, linked to two of your stores, and the wallet you shop with, all at once. Crossly never asks a wallet "what are you?". It asks **what this wallet is for**, and every job belongs to exactly one of three places.

| Where | Find it | What it is for |
| --- | --- | --- |
| **Personal** | Hub › Personal › Crypto wallets | Creator and crypto work: royalties, deploying collections, where drops and game rewards land, staking, CBX withdrawals |
| **Store** | Settings › Connections › Store wallets (below RSS / product feeds) | The store's wallets: selling NFTs, proceeds, World property, vault receipt tokens, importing NFTs into inventory |
| **Buyer** | Your account › Wallets & NFTs | Buying NFTs, holding Crossly card NFTs, and the holder perks your wallets unlock at checkout |

Linking a wallet always takes one signature, so it happens on crossly.net. The apps hand you off there and bring you back.

## Personal: a default wallet per job

Crypto wallets lists every wallet you've linked (chain, address, label, verification, and which jobs it does) plus your Crossly wallet, with its status and key export. Below it is a table with one row per job and a wallet picker in each:

- **Creator royalties**: where royalties from collections you launch are paid. The wallet is fixed when the collection's contract is deployed, so set it before you deploy.
- **Collection deploys**: the wallet a new collection deploys from.
- **Drop receipts**: where NFTs you mint or are airdropped land. You can override it per collection. When a creator airdrops to an address of yours, it goes to the wallet you picked here instead.
- **Game rewards**: where a game's reward NFTs land. You can override it per game.
- **Staking**: shown with your stake. The stake belongs to your Crossly account, not to a wallet.
- **CBX withdrawals**: the wallet withdrawals pay out to.

If you have exactly one wallet that fits a job, Crossly uses it. If you have two and haven't picked one, Crossly asks you to pick rather than guessing. Drop receipts and game rewards fall back to your Crossly wallet when you have no wallet of your own on that network.

## Store: the store's wallets and its Crossly NFTs

A store's wallets are its own. The owner and admins manage them, and teammates without payout access don't see them. Each store can have a default wallet per network. The store wallet is used for:

- **Listing NFTs.** You sign with a store wallet; the default is picked for you.
- **Inventory › Import NFTs.** Pick a store wallet, preview what it holds, and import. Each NFT becomes an inventory item named by its chain, contract and token id, ready to list from the listing form. Each store wallet has an auto-import switch, so new NFTs that arrive are added for you.
- **World property.** A plot or street is bought into the store's wallet, and buying one needs a store wallet.
- **Vault receipt tokens.** The on-chain receipt for a vaulted unit is minted to a store wallet.

Store wallets › **This store's Crossly NFTs** lists the seller-side NFTs Crossly issues, each linking to the page that manages it:

- **Plots**: the deed to an address on a street, where your boutique sits. You can lease it or sell the deed, with weekly upkeep. Managed from the property page.
- **Streets**: a street you founded, with admissions, decor and stall rent. Managed from the street's page.
- **Vault receipt tokens**: the warehouse receipt for a vaulted unit. Managed from the vault holding.

A wallet that a store still uses can't be unlinked from your personal list. Remove it from the store first. Crossly tells you which stores use it.

## Buyer: what you buy and hold

Your buyer account's wallets are the ones you buy NFTs with. They are also where **Crossly card NFTs** live, including the ones in your Crossly wallet. Pick **where purchases land** if you have more than one.

**Perks your wallets unlock** lists every holder deal and collection perk your wallets qualify for right now. At checkout, Crossly checks every verified wallet you have. Holding in any of them counts.

## Holder perks

Two kinds, both checked against the buyer's wallets at checkout. The best one on a line wins. Holder perks never stack with each other.

- **Set at mint.** A creator decides what holding their collection gets you when they launch it: a percent off in their own shop, early access to drops, a World item, a loyalty tier, early entry to live shows, or an event ticket. These stay with the collection.
- **A store's deal.** Discounts › **Collection holders** is a deal a shopkeeper creates for holders of **any** collection. You pick the collection by search or by pasting its address on its chain. You set a percent off (up to 50%), what it applies to, where and when it runs, and limits per buyer, in total, or as a budget. Limits hold even when many buyers check out at the same moment. A cart that is never paid gives its use back. **Combines with › Discount codes** decides whether a code can also apply to the same items. When it's off, the buyer keeps the holder discount and is told why the code didn't apply.

You fund the discount, and Crossly's fee is on the discounted price.

## Staking and the DAO

Staking locks CBX for a tier. **Staking earns no yield.** A tier gets you a lower withdrawal fee, a boost on future cashback, DAO voting weight, and any perks the tier lists. The tier ladder shows each tier's requirement and benefits, and your progress to the next one. Stake and Unstake are pages with a review step, and your history exports to CSV.

**DAO** (Hub › Personal › DAO) has the open and past proposals, with votes, results and quorum. It also shows your voting power (your stake, weighted by how long you've held it) and your level and tier. Who may propose follows the same staking threshold as before. Delegating your vote to someone else is not supported.

## For developers

- Personal defaults: `GET/PUT/DELETE /api/v1/wallet/defaults` (SDK `walletContexts`, MCP `list_wallet_defaults` / `set_wallet_default`).
- Store wallets, sync, holdings and import: `/api/v1/web3/store-wallets/*` (MCP `sync_store_wallet`, `store_wallet_holdings`, `import_store_wallet_nfts`).
- Collection holders deals: `/api/v1/discounts/holders[/:id]` (MCP `list_holder_deals`, `create_holder_deal`, `update_holder_deal`). Mint-time perks: `/api/v1/web3/launches/:id/perks` (MCP `get_collection_perks` / `set_collection_perks`).
- Buyers: `GET /api/v1/buyer/wallet/perks` (scope `buyer:wallet:read`, buyer SDK `wallets.perks()`, buyer MCP `list_my_wallet_perks`).

---

<sub>Source: [https://crossly.net/guides/crossly-nfts](https://crossly.net/guides/crossly-nfts). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
