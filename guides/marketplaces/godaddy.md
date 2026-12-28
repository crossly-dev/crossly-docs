<!-- Synced from https://crossly.net/guides/godaddy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# GoDaddy

> Read this page on crossly.net: **[crossly.net/guides/godaddy](https://crossly.net/guides/godaddy)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

GoDaddy's Websites + Marketing plans include an online store. Connecting it to Crossly lets that store share your inventory with every marketplace you sell on.

GoDaddy is in **beta** in Crossly: you can connect and use it today, but it's newer than the other store connections, so check your first few products and orders on GoDaddy itself.

## At a glance

|  | GoDaddy in Crossly |
| --- | --- |
| How it connects | Paste your store ID and a Personal Access Token |
| Status | Beta |
| Listings | Create, edit, end, reactivate |
| Sale detection | Crossly checks your store for new orders about every 5 minutes |
| Orders | Add tracking, cancel (cancelling doesn't refund; refund in GoDaddy) |
| Shipping labels | Crossly Shipping labels |
| Fee estimate | No platform fee; GoDaddy Payments about 2.3% + $0.30 online (store plan billed separately) |

## Connect GoDaddy

:::stepper
::step{title="Find your store ID"}
On GoDaddy's Commerce API page (linked in the Connect dialog), copy your **store ID**. GoDaddy has no way for Crossly to look it up, so it's half of the connection.
::
::step{title="Create a Personal Access Token"}
On the same page, create a **Personal Access Token** with the Commerce catalog and orders scopes. It starts gd_pat_.
::
::step{title="Paste both into Crossly"}
**Settings → Platforms → GoDaddy → Connect**, fill **Store ID** and **Personal Access Token**, and connect.
::
:::

The token never expires on its own. Delete it in GoDaddy at any time to disconnect.

## Publishing, sales and orders

Select GoDaddy on the listing form to publish a product. Edits sync, delisting archives it and relisting brings it back. Orders are picked up about every 5 minutes and run the sale cascade ([Auto-delist](https://crossly.net/guides/auto-delist)). From the order you can add tracking or cancel.

## Troubleshooting

:::expandablegroup
:::expandable{title="\"GoDaddy rejected those details\""}
Check the store ID matches the store the token belongs to, and that the token has the Commerce scopes.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Connecting marketplaces" href="/guides/platform-overview" icon="plug"} Every marketplace and how it connects.
::card{title="Shopify" href="/guides/shopify" icon="layout"} Connect a Shopify store.
:::

---

<sub>Source: [https://crossly.net/guides/godaddy](https://crossly.net/guides/godaddy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
