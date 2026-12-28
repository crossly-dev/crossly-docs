<!-- Synced from https://crossly.net/guides/vinted.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Vinted

> Read this page on crossly.net: **[crossly.net/guides/vinted](https://crossly.net/guides/vinted)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

Vinted is Europe's largest second-hand fashion marketplace, now also in the US and UK. Sellers pay no selling fee (buyers pay a protection fee instead), and Vinted provides the shipping label. That makes it one of the most profitable places to crosspost clothing.

Vinted is **live** in Crossly. It connects through the Crossly browser extension with your Vinted login, and runs on Crossly's servers from then on: publishing, edits, delisting, sale checks and messages.

## At a glance

|  | Vinted in Crossly |
| --- | --- |
| How it connects | Browser extension, using your logged-in Vinted session |
| Countries | United States, United Kingdom, Ireland, Germany, France, Italy, Spain, Netherlands, Belgium, Austria, Portugal, Luxembourg, Poland, Lithuania, Czechia, Slovakia, Sweden, Denmark, Finland, Romania, Hungary, Greece, Croatia |
| Listings | Create, edit, delist. Relist through **Auto-relist** |
| Sale detection | Checked about every 30 minutes; other marketplaces are delisted automatically |
| Orders | Buyer address fetched; tracking and order messages from Crossly |
| Offers | Handled in Vinted (offers arrive in conversations) |
| Inbox | Vinted conversations sync into your Crossly inbox, and you can reply |
| Shipping | Vinted's own label |
| Video | Not sent |
| Vacation mode | Supported |
| Fee estimate | 0% seller fee (the buyer pays Vinted's fees) |

## Connect Vinted

:::stepper
::step{title="Get the extension ready"}
Install the Crossly browser extension on a desktop Chrome-based browser and sign in to it ([Browser extension](https://crossly.net/guides/browser-extension)).
::
::step{title="Click Connect and pick your country"}
Go to **Settings → Platforms**, find **Vinted**, click **Connect** and choose the country your Vinted account belongs to. Vinted runs a separate site per country, and Crossly connects from that country and prices in its currency (euros, pounds, złoty, koruna and so on).
::
::step{title="Sign in to Vinted"}
Log in to Vinted in the tab the extension opens. The card turns **Connected**.
::
::step{title="Import history"}
Choose how far back to import (**None** to **All time**).
::
:::

If a country in the menu shows **no IPs yet**, Crossly can't connect from that country at the moment; try again later or contact support.

Additional Vinted accounts use **+ → Add a different Vinted account in…**. A second account, or an account in another country, needs its own connection address: your plan includes 1 on Free and Starter, 3 on Pro, 5 on Business and 10 on Scale, and each extra is $5/month. Crossly asks before charging (**Continue for $5/mo**, or **Upgrade plan**).

:::hint{style="info" title="Signing in to Vinted on your own browser"}
Vinted's session is kept fresh by Crossly on its servers. You can still use Vinted normally in your browser; Crossly keeps its own session so the two don't sign each other out.
:::

## Listing on Vinted

Open the **Vinted** tab. Required:

- **Vinted catalog**: Vinted's category for the item.
- **Vinted brand**: matched from your brand. Not needed when the brand is blank or generic ("Other", "Unbranded", "No brand").
- **Vinted condition**: Vinted's own condition scale.
- **Vinted size**: sizes depend on the catalog you picked. If that catalog has no sizes (bags, for example), the size isn't required.
- **Price**.
- A package **Weight**, or a **Package size**. Vinted only ships on its own prepaid label, priced by package size. Leave **Package size** on **Auto from weight** and Crossly picks Small (up to 0.5 kg), Medium (up to 1 kg) or Large from the weight, or pick the size yourself and no weight is needed. With neither, Crossly won't publish, because Vinted would default to Small and a heavier parcel would get the wrong label.

Optional: **List as unisex**, the item's **Length (cm)** and **Width (cm)**, and **Shipment prices** for domestic and international shipping.

Write titles and descriptions in the language of your Vinted country; Vinted buyers search in their own language.

## Sales, orders and shipping

Crossly checks Vinted for sales about every 30 minutes, then marks the item sold and delists it everywhere else ([Auto-delist](https://crossly.net/guides/auto-delist)). The buyer's details come onto the order, and you can add tracking and message the buyer in the order chat from Crossly. Vinted generates the shipping label; print it from Vinted.

## Account restrictions

Vinted sometimes restricts an account (for example, temporarily blocking new listings) while your session is otherwise fine. When that happens Crossly shows the restriction on the Vinted card in **Settings → Platforms**, so you know new Vinted listings will fail before you try. Resolve it with Vinted; Crossly can't lift it.

## Messages and more

- **Offers** are made and answered in Vinted; buyers' offer messages show up in your synced conversations.
- **Messages** sync into the [Unified inbox](https://crossly.net/guides/unified-inbox).
- **Relisting** helps on Vinted, where newer listings rank higher ([Relisting and refreshing](https://crossly.net/guides/relisting-and-refreshing)).
- **Vacation mode** works on Vinted ([Vacation mode](https://crossly.net/guides/vacation-mode)).
- **Field rules** (account cog) can, for example, append your country's shipping note to every Vinted description.

## Troubleshooting

:::expandablegroup
:::expandable{title="Vinted won't accept my size"}
Sizes belong to Vinted catalogs. Pick the catalog first, then the size from its list. If you change the catalog, re-pick the size.
:::

:::expandable{title="New listings fail but the card says Connected"}
Check the card for a restriction message. If there is none, open the failed listing to see Vinted's reason ([Fixing failed listings](https://crossly.net/guides/fixing-failed-listings)).
:::

:::expandable{title="Why does my profit show no fee for Vinted?"}
Vinted charges the buyer, not the seller, so Crossly's estimate is 0%.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Depop" href="/guides/depop" icon="shopping-cart"} Fashion resale in the US, UK, Australia and Europe.
::card{title="Vestiaire Collective" href="/guides/vestiaire" icon="shopping-cart"} Luxury resale across Europe and Asia.
::card{title="Browser-connected marketplaces" href="/guides/cookie-platforms" icon="plug"} How extension connections work.
::card{title="Categories and sizes" href="/guides/categories-and-sizes" icon="list"} Mapping categories, sizes and conditions.
:::

---

<sub>Source: [https://crossly.net/guides/vinted](https://crossly.net/guides/vinted). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
