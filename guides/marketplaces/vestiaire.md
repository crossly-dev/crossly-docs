<!-- Synced from https://crossly.net/guides/vestiaire.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Vestiaire Collective

> Read this page on crossly.net: **[crossly.net/guides/vestiaire](https://crossly.net/guides/vestiaire)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Vestiaire Collective is a global resale marketplace for designer and luxury fashion, with authentication on many items. Buyers come for specific brands, materials and condition, so the listing fields are stricter than general marketplaces.

Vestiaire is **live** in Crossly and connects through the Crossly browser extension with your Vestiaire login. Listing, edits, delisting and sale checks then run on Crossly's servers.

## At a glance

|  | Vestiaire Collective in Crossly |
| --- | --- |
| How it connects | Browser extension, using your logged-in Vestiaire session |
| Countries | United States, United Kingdom, France, Germany, Italy, Spain, Australia, Hong Kong, Singapore, South Korea, Japan |
| Listings | Create, edit, delist. Relist through **Auto-relist** |
| What you can list | Fashion only: clothing, shoes, bags and accessories |
| Sale detection | Checked about every 30 minutes; other marketplaces are delisted automatically |
| Orders | Buyer address fetched; tracking can be added from Crossly |
| Shipping | Vestiaire's shipping label |
| Inbox | Vestiaire conversations are not synced into Crossly |
| Video | Not sent |
| Vacation mode | Supported |
| Fee estimate | About 12% (Vestiaire's commission varies by price) |

## Connect Vestiaire Collective

:::stepper
::step{title="Get the extension ready"}
Install and sign in to the Crossly browser extension on a desktop Chrome-based browser ([Browser extension](https://crossly.net/guides/browser-extension)).
::
::step{title="Click Connect and pick your country"}
In **Settings → Platforms**, find **Vestiaire Collective**, click **Connect** and choose the country your account is registered in. Crossly connects from that country and lists in its currency.
::
::step{title="Sign in"}
Log in to Vestiaire in the tab the extension opens. The card turns **Connected**.
::
::step{title="Import history"}
Choose how far back to import (**None** to **All time**).
::
:::

Extra accounts: **+ → Add a different Vestiaire Collective account in…**. A second account, or one in another country, needs its own connection address: your plan includes 1 on Free and Starter, 3 on Pro, 5 on Business and 10 on Scale, and each extra is $5/month, confirmed first.

## Listing on Vestiaire

Open the **Vestiaire** tab. Required:

- **Vestiaire category**: choose the department ("Select department") and then the category.
- **Brand**: search Vestiaire's brand list ("Type to search Vestiaire brands…").
- **Condition**: Vestiaire's own condition scale.
- **Material** and **Colour**.
- **Price**.

No package weight is needed: Vestiaire issues its own label after the sale.

Optional: **Purchase year** and the category's other attributes, which help buyers trust the item.

:::hint{style="info" title="Fashion only"}
Vestiaire only accepts fashion. If the listing's category is something else, the Vestiaire tab shows a warning and its fields are locked.
:::

## Sales, orders and shipping

Crossly checks Vestiaire for sales about every 30 minutes. A sale marks the item sold and delists it from your other marketplaces ([Auto-delist](https://crossly.net/guides/auto-delist)). The buyer's address comes onto the order, and you can add tracking from Crossly. Vestiaire provides the shipping label; for authenticated items, follow Vestiaire's instructions for where to send it.

## Offers, messages and vacation

- **Offers** and **messages** are handled in Vestiaire; they aren't synced into the Crossly inbox.
- **Vacation mode** can be set from Crossly ([Vacation mode](https://crossly.net/guides/vacation-mode)).
- **Field rules** (account cog) rewrite titles, descriptions or attributes for Vestiaire only, useful for putting the brand and material first.

## Troubleshooting

:::expandablegroup
:::expandable{title="Vestiaire rejected the listing"}
Check the five required attributes: category, brand, condition, material and colour. Each must be a value from Vestiaire's lists. See [Fixing failed listings](https://crossly.net/guides/fixing-failed-listings).
:::

:::expandable{title="The Vestiaire tab is locked"}
The item isn't in a fashion category. Fix the category if it's wrong, or leave Vestiaire off this listing.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Grailed" href="/guides/grailed" icon="shopping-cart"} Designer menswear and streetwear.
::card{title="Poshmark" href="/guides/poshmark" icon="shopping-cart"} Social fashion resale.
::card{title="Categories and sizes" href="/guides/categories-and-sizes" icon="list"} Category and attribute mapping.
::card{title="Browser-connected marketplaces" href="/guides/cookie-platforms" icon="plug"} How extension connections work.
:::

---

<sub>Source: [https://crossly.net/guides/vestiaire](https://crossly.net/guides/vestiaire). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
