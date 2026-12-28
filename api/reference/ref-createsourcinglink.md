<!-- Synced from https://crossly.net/docs/ref-createsourcinglink.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Price a retail product link: the product, its resale comps and the profit per marketplace.

> Read this page on crossly.net: **[crossly.net/docs/ref-createsourcinglink](https://crossly.net/docs/ref-createsourcinglink)**, the always-current version.

## Price a retail product link: the product, its resale comps and the profit per marketplace.

**`POST https://crossly.net/api/v1/sourcing/link`** — Price a retail product link: the product, its resale comps and the profit per marketplace.

Reads the product behind a store link (Amazon, Walmart, Target, Best Buy, any Shopify store, and ~190 more; other sites through their own product tags), searches the resale marketplaces for it, and returns per marketplace the median resale price, its selling fees, what you keep, and the profit against the store price. Errors use the standard envelope with error.code one of invalid_link, not_a_product_page, unsupported_store, product_not_found, store_unavailable.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `url` | string | yes |  |

```json
{
  "url": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `product` | object | yes |  |
| `product.source` | string | yes | RetailSource.id, or `'page'`. |
| `product.sourceName` | string | yes | The store's display name ("Target"; for a page read, the site's own name or its hostname). |
| `product.productId` | string | no |  |
| `product.url` | string | yes |  |
| `product.title` | string | yes |  |
| `product.brand` | string | no |  |
| `product.images` | string[] | yes | Product photos, primary first, as the store serves them (the api rehosts before any listing uses them). |
| `product.priceCents` | number | no | The store's current selling price. |
| `product.listPriceCents` | number | no | List / regular price when the store shows one above the selling price. |
| `product.currency` | string | no |  |
| `product.gtin` | string | no | UPC / EAN / GTIN when the store states one. |
| `product.sku` | string | no |  |
| `product.mpn` | string | no |  |
| `product.model` | string | no |  |
| `product.color` | string | no |  |
| `product.size` | string | no |  |
| `product.category` | string[] | no | The store's category path, root first. |
| `product.description` | string | no | Plain text, no markup. |
| `product.inStock` | boolean | no | In stock at the store right now, when the store says. |
| `product.via` | string | yes | How it was read: Scrapely's product endpoint, or the page's own schema.org / OpenGraph tags. One of: `page` \| `scrapely`. |
| `lookup` | object | yes | Exactly the GET /sourcing/lookup reply for the query the product resolved to. |
| `lookup.query` | string | yes |  |
| `lookup.hits` | CreateSourcingLinkResponseLookupHits[] | yes |  |
| `lookup.hits.itemId` | string | yes |  |
| `lookup.hits.title` | string | yes |  |
| `lookup.hits.priceCents` | number | yes |  |
| `lookup.hits.currency` | string | yes |  |
| `lookup.hits.thumbnailUrl` | string | no |  |
| `lookup.hits.itemUrl` | string | yes |  |
| `lookup.hits.condition` | string | no |  |
| `lookup.hits.conditionClass` | string | no | `condition` classed; 'unknown' when the platform stated none. One of: `new` \| `used` \| `unknown`. |
| `lookup.hits.conditionLabel` | string | no | `condition` as a seller reads it ("Pre-owned", "New with tags"); absent when none was stated. |
| `lookup.hits.conditionMatch` | boolean | no | True when the comp's class equals the item's. Only when the lookup was given a condition, and never on a comp of 'unknown' class. |
| `lookup.hits.platform` | string | yes |  |
| `lookup.hits.state` | string | yes | One of: `active` \| `sold`. |
| `lookup.hits.shippingCents` | number | no |  |
| `lookup.hits.format` | string | no |  |
| `lookup.hits.acceptsOffers` | boolean | no |  |
| `lookup.hits.soldAt` | string | no | A sold comp's sale date, when the source gives one (ISO, or the source's own local date-time). |
| `lookup.hits.soldVia` | string | no | How a sold comp sold, when the source says. One of: `auction` \| `buy_it_now` \| `best_offer`. |
| `lookup.hits.bids` | number | no | Bids an auction drew, when the source reports it. |
| `lookup.hits.source` | string | no | What the source is, when it is not a plain marketplace row (an auction house, a price guide). One of: `marketplace` \| `auction` \| `price_guide`. |
| `lookup.hits.saleCount` | number | no | Set only on a price-guide AGGREGATE: how many sales `priceCents` averages (BrickLink, last 6 months). It is listed beside the median, never counted in it or in `count` / `soldCount`. |
| `lookup.medianPriceCents` | number | yes |  |
| `lookup.medianBasis` | string | yes | One of: `active` \| `none` \| `sold`. |
| `lookup.medianCondition` | string | no | The condition class the median was drawn from: set when the lookup was given a condition and at least three comps of that class exist; null = the median is over every comp. One of: `new` \| `used`. |
| `lookup.conditionMatchCount` | number | no | How many priced comps share the item's condition class (0 when no condition was given). |
| `lookup.count` | number | yes |  |
| `lookup.soldCount` | number | yes |  |
| `lookup.activeCount` | number | yes |  |
| `lookup.platforms` | string[] | yes |  |
| `estimates` | CreateSourcingLinkResponseEstimates[] | yes | Best first (highest net). |
| `estimates.platform` | string | yes |  |
| `estimates.medianCents` | number | yes | Median of the comps the estimate uses (sold when there are sold comps, else active asks). |
| `estimates.basis` | string | yes | One of: `active` \| `sold`. |
| `estimates.count` | number | yes | How many comps it is the median of. |
| `estimates.feeCents` | number | yes | That platform's selling fees on the median (shared fee schedules), cents. |
| `estimates.netCents` | number | yes | medianCents − feeCents. |
| `estimates.profitCents` | number | no | netCents − the retail price; absent when the retail price is unknown. |
| `bestProfitCents` | number | no | The best estimate's profit, when the retail price is known. |
| `source` | string | no | Where `estimates` / `bestProfitCents` came from: `'price-bank'` = pooled cross-store price history (preferred, from the identifier-resolved product's `economicsCore`), `'live'` = this request's own marketplace comp lookup (`resaleEstimates`, the fallback when the bank has no resale data for the product). Absent on older clients / replies; treat a missing value as `'live'`. One of: `live` \| `price-bank`. |
| `productId` | string | no | The price-history product the retail link's identifiers resolved to, when they linked one. |
| `economics` | object | no | The full pooled economics for `productId` (per-platform net / profit / ROI / margin, sell-through, verdict, max buy) when `source` is `'price-bank'`. Additive: absent on a bank miss, so `estimates` stays the contract. |
| `economics.condition` | string | yes | One of: `new` \| `open_box` \| `refurb` \| `used` \| `graded` \| `unknown` \| `any`. |
| `economics.active` | object | yes |  |
| `economics.active.count` | number | yes |  |
| `economics.active.medianCents` | number | no |  |
| `economics.target` | object | yes | Echo of the request (defaults: 500 cents / null). |
| `economics.target.profitCents` | number | no |  |
| `economics.target.roiPct` | number | no |  |
| `economics.verdict` | string | no | One of: `great` \| `fair` \| `high`. |
| `economics.platforms` | CreateSourcingLinkResponseEconomicsPlatforms[] | yes | Sorted by netCents desc, then count desc; only platforms with count >= 1. |
| `economics.platforms.platform` | string | yes | A resale platform id with a fee schedule. |
| `economics.platforms.basis` | string | yes | One of: `active` \| `sold`. |
| `economics.platforms.count` | number | yes | Distinct sales (sold) or asks (active) the median is over. |
| `economics.platforms.medianCents` | number | yes |  |
| `economics.platforms.feeCents` | number | yes | sellingFeeCents(platform, medianCents) |
| `economics.platforms.shippingCents` | number | yes | From the request, else 0. |
| `economics.platforms.netCents` | number | yes | median - fee - shipping |
| `economics.platforms.profitCents` | number | no | net - cost; null without cost. |
| `economics.platforms.roiPct` | number | no | profit / cost |
| `economics.platforms.marginPct` | number | no | profit / median |
| `economics.platforms.breakEvenSaleCents` | number | no | grossToNet(platform, cost, shipping); null without cost. |
| `economics.platforms.soldCount30` | number | yes |  |
| `economics.platforms.lastSoldAt` | string | no |  |
| `economics.cost` | object | yes |  |
| `economics.cost.cents` | number | no |  |
| `economics.cost.source` | string | yes | One of: `request` \| `none` \| `retail_current`. |
| `economics.confidence` | string | yes | ok >= THIN_SOLD_SAMPLE (10) sales, thin >= 3, else insufficient. One of: `ok` \| `thin` \| `insufficient`. |
| `economics.sold` | object | yes |  |
| `economics.sold.count` | number | yes |  |
| `economics.sold.medianCents` | number | no |  |
| `economics.sold.p25Cents` | number | no |  |
| `economics.sold.p75Cents` | number | no |  |
| `economics.sold.lowCents` | number | no |  |
| `economics.sold.highCents` | number | no |  |
| `economics.sold.perWeek` | number | no |  |
| `economics.sold.count30` | number | yes |  |
| `economics.best` | object | no | platforms[0] among basis 'sold' with count >= MIN_SOLD_SAMPLE, else null. |
| `economics.best.platform` | string | yes | A resale platform id with a fee schedule. |
| `economics.best.basis` | string | yes | One of: `active` \| `sold`. |
| `economics.best.count` | number | yes | Distinct sales (sold) or asks (active) the median is over. |
| `economics.best.medianCents` | number | yes |  |
| `economics.best.feeCents` | number | yes | sellingFeeCents(platform, medianCents) |
| `economics.best.shippingCents` | number | yes | From the request, else 0. |
| `economics.best.netCents` | number | yes | median - fee - shipping |
| `economics.best.profitCents` | number | no | net - cost; null without cost. |
| `economics.best.roiPct` | number | no | profit / cost |
| `economics.best.marginPct` | number | no | profit / median |
| `economics.best.breakEvenSaleCents` | number | no | grossToNet(platform, cost, shipping); null without cost. |
| `economics.best.soldCount30` | number | yes |  |
| `economics.best.lastSoldAt` | string | no |  |
| `economics.assumptions` | object | yes |  |
| `economics.assumptions.shippingCents` | number | yes |  |
| `economics.assumptions.shippingIncluded` | boolean | yes |  |
| `economics.assumptions.feeSource` | string | yes |  |
| `economics.sellThrough` | object | yes |  |
| `economics.sellThrough.pct` | number | no |  |
| `economics.sellThrough.definition` | string | yes |  |
| `economics.sellThrough.windowDays` | number | yes |  |
| `economics.sellThrough.sampleSold` | number | yes |  |
| `economics.sellThrough.sampleActive` | number | yes |  |
| `economics.maxBuyCents` | number | no |  |
| `economics.premiumVsRetail` | number | no |  |
| `economics.askToSoldGap` | number | no |  |

```json
{
  "product": {
    "source": "string",
    "sourceName": "string",
    "productId": "string",
    "url": "string",
    "title": "string",
    "brand": "string",
    "images": [
      "string"
    ],
    "priceCents": 0,
    "listPriceCents": 0,
    "currency": "string",
    "gtin": "string",
    "sku": "string",
    "mpn": "string",
    "model": "string",
    "color": "string",
    "size": "string",
    "category": [
      "string"
    ],
    "description": "string",
    "inStock": true,
    "via": "page"
  },
  "lookup": {
    "query": "string",
    "hits": [
      {
        "itemId": "string",
        "title": "string",
        "priceCents": 0,
        "currency": "string",
        "thumbnailUrl": "string",
        "itemUrl": "string",
        "condition": "string",
        "conditionClass": "new",
        "conditionLabel": "string",
        "conditionMatch": true,
        "platform": "string",
        "state": "active",
        "shippingCents": 0,
        "format": "string",
        "acceptsOffers": true,
        "soldAt": "string",
        "soldVia": "auction",
        "bids": 0,
        "source": "marketplace",
        "saleCount": 0
      }
    ],
    "medianPriceCents": 0,
    "medianBasis": "active",
    "medianCondition": "new",
    "conditionMatchCount": 0,
    "count": 0,
    "soldCount": 0,
    "activeCount": 0,
    "platforms": [
      "string"
    ]
  },
  "estimates": [
    {
      "platform": "string",
      "medianCents": 0,
      "basis": "active",
      "count": 0,
      "feeCents": 0,
      "netCents": 0,
      "profitCents": 0
    }
  ],
  "bestProfitCents": 0,
  "source": "live",
  "productId": "string",
  "economics": {
    "condition": "new",
    "active": {
      "count": 0,
      "medianCents": 0
    },
    "target": {
      "profitCents": 0,
      "roiPct": 0
    },
    "verdict": "great",
    "platforms": [
      {
        "platform": "string",
        "basis": "active",
        "count": 0,
        "medianCents": 0,
        "feeCents": 0,
        "shippingCents": 0,
        "netCents": 0,
        "profitCents": 0,
        "roiPct": 0,
        "marginPct": 0,
        "breakEvenSaleCents": 0,
        "soldCount30": 0,
        "lastSoldAt": "string"
      }
    ],
    "cost": {
      "cents": 0,
      "source": "request"
    },
    "confidence": "ok",
    "sold": {
      "count": 0,
      "medianCents": 0,
      "p25Cents": 0,
      "p75Cents": 0,
      "lowCents": 0,
      "highCents": 0,
      "perWeek": 0,
      "count30": 0
    },
    "best": {
      "platform": "string",
      "basis": "active",
      "count": 0,
      "medianCents": 0,
      "feeCents": 0,
      "shippingCents": 0,
      "netCents": 0,
      "profitCents": 0,
      "roiPct": 0,
      "marginPct": 0,
      "breakEvenSaleCents": 0,
      "soldCount30": 0,
      "lastSoldAt": "string"
    },
    "assumptions": {
      "shippingCents": 0,
      "shippingIncluded": true,
      "feeSource": "string"
    },
    "sellThrough": {
      "pct": 0,
      "definition": "string",
      "windowDays": 0,
      "sampleSold": 0,
      "sampleActive": 0
    },
    "maxBuyCents": 0,
    "premiumVsRetail": 0,
    "askToSoldGap": 0
  }
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**401** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**403** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**404** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**429** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

**500** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
    "retryable": true,
    "docsUrl": "string",
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/sourcing/link" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"url":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sourcing/link', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"url":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/sourcing/link",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"url": "string"},
)
data = res.json()
```

**Go**

```go
package main

import (
	"fmt"
	"io"
	"net/http"
	"strings"
)

func main() {
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/sourcing/link", strings.NewReader(`{"url":"string"}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
	res, _ := http.DefaultClient.Do(req)
	defer res.Body.Close()
	body, _ := io.ReadAll(res.Body)
	fmt.Println(string(body))
}
```

**PHP**

```php
<?php
$ch = curl_init();
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sourcing/link');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"url":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/sourcing/link')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"url":"string"}'
res = Net::HTTP.start(uri.hostname, uri.port, use_ssl: uri.scheme == 'https') do |http|
  http.request(req)
end
puts res.body
```

**Java**

```java
import java.net.URI;
import java.net.http.*;
import java.net.http.HttpRequest.BodyPublishers;

HttpClient client = HttpClient.newHttpClient();
HttpRequest request = HttpRequest.newBuilder()
    .uri(URI.create("https://crossly.net/api/v1/sourcing/link"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"url\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createsourcinglink](https://crossly.net/docs/ref-createsourcinglink). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
