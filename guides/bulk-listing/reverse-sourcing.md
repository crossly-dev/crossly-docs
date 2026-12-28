<!-- Synced from https://crossly.net/guides/reverse-sourcing.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Reverse sourcing

> Read this page on crossly.net: **[crossly.net/guides/reverse-sourcing](https://crossly.net/guides/reverse-sourcing)**, the always-current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/guides/llms.txt](https://crossly.net/guides/llms.txt).

**Reverse sourcing** starts from the store instead of the marketplace. You find a product at a retailer, such as a clearance toy at Target, a sneaker on a brand's own site or a palette at Ulta, and ask one question: is it worth reselling? Paste the product's link into Crossly and it pulls the product's photos, title, brand, UPC and retail price from the store, then shows what that product resells for on each marketplace, what each marketplace charges, what you keep and your profit against the store's price.

The same link also works in [Magic List](https://crossly.net/guides/magic-list): Crossly drafts a ready-to-crosslist listing from it, using the store's photos and details as the starting point.

It suits retail arbitrage and clearance hunting, where the item is new, has a barcode and a store page, and the only question is the spread between the shelf price and the resale price. For thrift and estate finds with no store page, use the barcode scanner or a name search in [Sourcing](https://crossly.net/guides/sourcing) instead.

## Check a product in Sourcing

:::stepper
::step{title="Copy the product link"}
Open the product on the store's website and copy the link of the product page itself, not a search results or category page.
::
::step{title="Paste it into Sourcing"}
Open **Sourcing** and paste the link. Crossly reads the store's page and shows the product it found: photos, title, brand, UPC and the store's price. Check that this is the product you meant, in the size or variant you meant.
::
::step{title="Read the resale prices"}
Crossly searches the resale marketplaces for that product and shows one row per marketplace: what it resells for there, that marketplace's selling fees, what you would keep, and your profit against the store's price.
::
::step{title="Decide"}
Buy it if the profit is worth your time and money, on the marketplaces where you sell. If you buy it, [Magic List](#list-it-with-magic-list) turns the same link into a listing draft.
::
:::

## Reading the results

### Sold prices and asking prices

Each marketplace's price is labelled with what it is, because not every marketplace shows the same thing:

| Marketplace | What Crossly can read there |
| --- | --- |
| Poshmark | Sold prices, with the date of sale |
| Grailed | Sold prices, with the date of sale |
| Mercari | Sold prices, without the date of sale |
| StockX | The lowest ask and the last sale |
| eBay | Active listings only (eBay doesn't make its sold prices available to us) |
| Depop, Vinted, Etsy | Active listings only (they have no public record of sold items) |
| Whatnot | Buy-it-now prices (auction bids aren't prices) |

**Sold beats asking.** A sold price is what a buyer really paid. An asking price is what a seller hopes to get, and the cheapest active listing is often the one that hasn't sold. Where a marketplace shows only asks, treat its row as a ceiling, not a forecast.

**Dates matter.** A sold price from last week tells you more than one from last year. Mercari sold prices carry no date, so a Mercari figure can include old sales from before a product was discounted or restocked.

### Fees and what you keep

Each row takes off that marketplace's selling fees (commission, payment processing and any per-order fee) for a standard US seller, and assumes the shipping the buyer pays covers your label. Fees differ a lot: as of December 2026, Vinted charges US sellers no selling fee, Depop charges payment processing only, Mercari takes 10%, and eBay and Poshmark take more. The fee section of each marketplace guide has the details, for example [eBay](https://crossly.net/guides/ebay), [Poshmark](https://crossly.net/guides/poshmark) and [Mercari](https://crossly.net/guides/mercari).

### Profit

Profit is what you keep minus the store's price. It doesn't include sales tax you pay at the register, packaging, the trip to the store or your time, so leave yourself room for those. A thin profit on a marketplace that shows only asking prices is no profit at all until something sells.

## List it with Magic List

Once you own the item, paste the same link into [Magic List](https://crossly.net/guides/magic-list). Crossly drafts a listing from the store's product: its photos, title, brand, UPC and details as the starting point.

:::stepper
::step{title="Paste the link into Magic List"}
Start a Magic List and paste the product link. Crossly pulls the product from the store and drafts the listing.
::
::step{title="Review the draft"}
Check the title, condition, price and the details for each marketplace. Add photos of the item you actually have: buyers trust real photos, and they show the condition of your unit (sealed box, tags on, any shelf wear).
::
::step{title="Post it everywhere"}
Choose the connected marketplaces to list on and publish. Nothing goes live until you publish. See [Crossposting](https://crossly.net/guides/crossposting).
::
:::

:::hint{style="info" title="Buy it before you list it"}
Reverse sourcing is for items you buy and hold. Listing a store's product and ordering it only after it sells is dropshipping, which many marketplaces don't allow from retail stores. See [eBay](https://crossly.net/guides/ebay) for eBay's rule.
:::

## From the API, SDK, MCP and CLI

Reverse sourcing is also available from Crossly's public API, the SDK, the MCP server and the `crossly` command line, so a script or an AI assistant can check a product link or draft a listing from it. Start with the [API quickstart](https://crossly.net/docs/api-quickstart), the [MCP servers](https://crossly.net/docs/mcp-agent) guide or the [command line](https://crossly.net/docs/api-cli) guide.

## Supported stores

Crossly reads product links from hundreds of stores, including:

- **Big-box and clearance:** Target, Walmart, Amazon, Best Buy, Costco, Five Below
- **Off-price and department stores:** TJ Maxx, Macy's
- **Toys, games and collectibles:** LEGO, GameStop, Funko
- **Beauty:** Sephora, Ulta
- **Shoes and sportswear:** Zappos, Adidas, Dick's
- **Brand stores:** any store that runs on Shopify, which covers a large share of brands' own websites

### When a store isn't supported

If Crossly can't read a link, you'll still get there another way:

- **Scan the barcode.** In [Sourcing](https://crossly.net/guides/sourcing), scan the UPC on the box or shelf tag. It's the most exact search there is.
- **Search by name.** Type the brand and model (or the brand, style name and size for clothing) into Sourcing.
- **Use a photo.** In [Magic List](https://crossly.net/guides/magic-list), photograph the item and its tag as usual.

## Tips

- **Clearance is where the spread is.** A product at full retail rarely resells for much more. The same product at a clearance or markdown price often does, and the store's page usually shows the reduced price, so check the price Crossly read matches what you'll pay.
- **Check the UPC match.** Make sure the resale listings are the same product: same UPC, same edition, same colourway, same set number. A bundle, a different region's version or last year's model can sell for very different money.
- **New in box is the point.** Most retail-sourced items sell best sealed or with tags on. Keep the packaging intact and say so in the listing.
- **Mind the size run.** For shoes and clothing, resale prices differ by size. The common sizes are usually the first to sell out at the store and the most plentiful on the resale market, so a profit that only holds in one or two sizes is only worth buying in those.
- **Compare across marketplaces.** The best price might be somewhere you don't sell yet. Connect that marketplace in **Settings → Platforms** before you buy for it.
- **Check categories before you buy.** Some marketplaces don't take some products: Depop doesn't allow electronics, and Etsy only takes handmade, vintage and craft supplies.

## FAQ

:::expandablegroup
:::expandable{title="What is reverse sourcing?"}
Starting from a product you can buy in a store, then checking what it resells for before you buy it. Crossly does the checking from the product's link: resale prices per marketplace, fees, what you keep and your profit against the store's price.
:::

:::expandable{title="Why do some marketplaces show an asking price instead of a sold price?"}
Because that's all the marketplace makes public. eBay, Depop, Vinted and Etsy show active listings only, and Whatnot shows buy-it-now prices. Crossly labels each price as sold or asking so you know which you're looking at.
:::

:::expandable{title="Does it need a connected marketplace?"}
Not to check prices: the resale prices come from public listings. To post the Magic List draft, you need the marketplaces you want to list on connected.
:::

:::expandable{title="The store's price is wrong. What happened?"}
Crossly reads the price the store's page shows. Prices in store, member prices, coupons and regional prices can differ from the web price. Work out your profit from what you'll really pay.
:::

:::expandable{title="Can I use the store's photos in my listing?"}
They're the starting point of the Magic List draft. Add photos of your own item before you publish, so buyers see the unit they'll receive.
:::

:::expandable{title="The link doesn't work. What now?"}
The store may not be supported, or the link may be to a search or category page rather than one product. Copy the link of the product page itself, or scan the barcode or search by name in Sourcing.
:::
:::

## Related guides

:::cards{columns="2"}
::card{title="Sourcing" href="/guides/sourcing" icon="compass"} Scan a barcode or search a name for sold and active prices.
::card{title="Magic List" href="/guides/magic-list" icon="wand"} Turn a photo or a product link into a listing draft.
::card{title="Crossposting" href="/guides/crossposting" icon="share-2"} Publish one listing to every marketplace you sell on.
::card{title="Pricing tools" href="/guides/pricing-tools" icon="dollar-sign"} Set and adjust prices once you list.
:::

---

<sub>Source: [https://crossly.net/guides/reverse-sourcing](https://crossly.net/guides/reverse-sourcing). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
