<!-- Synced from https://crossly.net/docs/ref-getanalyticsegmentbykey.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One niche in depth: its row, series, by-marketplace split, days-to-sell histogram, price bands, top items and the 10 oldest unsold listings in it.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticsegmentbykey](https://crossly.net/docs/ref-getanalyticsegmentbykey)**, the always-current version.

## One niche in depth: its row, series, by-marketplace split, days-to-sell histogram, price bands, top items and the 10 oldest unsold listings in it.

**`GET https://crossly.net/api/v1/analytics/segments/{dim}/{key}`** — One niche in depth: its row, series, by-marketplace split, days-to-sell histogram, price bands, top items and the 10 oldest unsold listings in it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `range` | query | string | no | Reporting window. Default 30d. custom needs from and to. |
| `from` | query | string | no | YYYY-MM-DD, inclusive, in tz. Only with range=custom. |
| `to` | query | string | no | YYYY-MM-DD, inclusive, in tz. Only with range=custom. |
| `compare` | query | string | no | Comparison window for deltas: prev (same length just before), yoy, none, custom (cmpFrom/cmpTo). |
| `cmpFrom` | query | string | no | YYYY-MM-DD. Only with compare=custom. |
| `cmpTo` | query | string | no | YYYY-MM-DD. Only with compare=custom. |
| `labels` | query | string | no | Comma-separated inventory labels (any of them). |
| `platforms` | query | string | no | Comma-separated platform ids. |
| `category` | query | string | no | Canonical main-category key. |
| `brand` | query | string | no | Brand name. |
| `tz` | query | string | no | IANA time zone for day boundaries. Default UTC. An invalid name is a 400. |
| `dim` | path | string | yes | One of category, subcategory, brand, condition, size, source, department, priceBand, ageBand, label, tag, buyer_region. category = main category; subcategory = main > sub; brand; condition; size; source = where you acquired it (else the vendor of its sourcing-log receipt); department; priceBand = ask in <$10, $10-25, $25-50, $50-100, $100-250, $250+; ageBand = days live at sale or now (<7, 7-30, 30-90, 90+); label = inventory label and tag = listing or item tag (a sale counts under each one it carries); buyer_region = where the sale shipped: US-XX for a US state, US when the state is unknown, else the country code (sales figures and avgShippingCostCents only, no listings or sell-through). |
| `key` | path | string | yes | The segment key from a segments row (URL-encoded). A key with no data in scope is a 404. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.period` | object | yes | The resolved window (its granularity buckets `velocity`). |
| `data.period.from` | string | yes |  |
| `data.period.to` | string | yes |  |
| `data.period.tz` | string | yes |  |
| `data.period.granularity` | string | yes | One of: `day` \| `week` \| `month`. |
| `data.period.compare` | object | no |  |
| `data.dim` | string | yes | One of: `condition` \| `brand` \| `label` \| `category` \| `source` \| `size` \| `subcategory` \| `department` \| `priceBand` \| `ageBand` \| `tag` \| `buyer_region`. |
| `data.key` | string | yes |  |
| `data.label` | string | yes |  |
| `data.row` | object | yes |  |
| `data.row.key` | string | yes |  |
| `data.row.label` | string | yes |  |
| `data.row.listedCount` | number | yes |  |
| `data.row.activeCount` | number | yes |  |
| `data.row.unitsSold` | number | yes |  |
| `data.row.sellThrough` | object | yes |  |
| `data.row.medianDaysToSell` | number | no |  |
| `data.row.netSalesCents` | number | yes |  |
| `data.row.netProfitCents` | number | no |  |
| `data.row.marginRate` | number | no |  |
| `data.row.roi` | number | no |  |
| `data.row.aspCents` | number | no |  |
| `data.row.avgDiscountFromAskRate` | number | no |  |
| `data.row.avgShippingCostCents` | number | no | Average seller shipping cost per completed sale (the label), null with no sales. |
| `data.row.share` | number | yes |  |
| `data.row.lowSample` | boolean | yes | n < minN: shown greyed, excluded from "best" insights. n = the cohort, or units sold on a sale-only dim (buyer_region: it has no listings, so no cohort). |
| `data.series` | GetAnalyticSegmentByKeyResponseDataSeries[] | yes |  |
| `data.series.date` | string | yes |  |
| `data.series.netSalesCents` | number | yes |  |
| `data.series.unitsSold` | number | yes |  |
| `data.series.listedCount` | number | yes |  |
| `data.byPlatform` | GetAnalyticOverviewResponseDataByPlatform[] | yes |  |
| `data.byPlatform.platform` | string | yes |  |
| `data.byPlatform.netSalesCents` | number | yes |  |
| `data.byPlatform.netProfitCents` | number | yes |  |
| `data.byPlatform.unitsSold` | number | yes |  |
| `data.byPlatform.aspCents` | number | no |  |
| `data.byPlatform.takeRate` | number | no |  |
| `data.byPlatform.medianDaysToSell` | number | no |  |
| `data.byPlatform.share` | number | yes |  |
| `data.byPlatform.feesCents` | number | yes | The platform's marketplace fees on completed sales, in cents: the real sum, not netSales x takeRate. |
| `data.byPlatform.pendingDetailsCount` | number | yes | Sales on this platform still waiting on details (excluded from the money above, never shown as $0). |
| `data.daysToSellHistogram` | GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogram[] | yes |  |
| `data.daysToSellHistogram.bucket` | string | yes | One of: `0-3` \| `4-7` \| `8-14` \| `15-30` \| `31-60` \| `61-90` \| `90+`. |
| `data.daysToSellHistogram.count` | number | yes |  |
| `data.priceBands` | GetAnalyticSegmentByKeyResponseDataPriceBands[] | yes |  |
| `data.priceBands.band` | string | yes |  |
| `data.priceBands.unitsSold` | number | yes |  |
| `data.priceBands.sellThroughRate` | number | no |  |
| `data.priceBands.n` | number | yes |  |
| `data.topItems` | GetAnalyticMarketplaceByPlatformResponseDataTopItems[] | yes |  |
| `data.topItems.listingId` | string | no |  |
| `data.topItems.saleId` | string | yes |  |
| `data.topItems.title` | string | yes |  |
| `data.topItems.imageUrl` | string | no |  |
| `data.topItems.platform` | string | yes |  |
| `data.topItems.netSalesCents` | number | yes |  |
| `data.topItems.netProfitCents` | number | no |  |
| `data.topItems.soldAt` | string | yes |  |
| `data.unsold` | GetAnalyticPerformanceResponseDataRows[] | yes |  |
| `data.unsold.listingId` | string | yes |  |
| `data.unsold.inventoryItemIds` | string[] | yes |  |
| `data.unsold.title` | string | yes |  |
| `data.unsold.imageUrl` | string | no |  |
| `data.unsold.brand` | string | no |  |
| `data.unsold.categoryMain` | string | no |  |
| `data.unsold.condition` | string | no |  |
| `data.unsold.size` | string | no |  |
| `data.unsold.status` | string | yes |  |
| `data.unsold.priceCents` | number | no |  |
| `data.unsold.firstListedAt` | string | no |  |
| `data.unsold.daysListed` | number | no |  |
| `data.unsold.channels` | object[] | yes |  |
| `data.unsold.views` | number | no |  |
| `data.unsold.favorites` | number | no |  |
| `data.unsold.offers` | number | yes |  |
| `data.unsold.conversations` | number | yes |  |
| `data.unsold.unitsSold` | number | yes |  |
| `data.unsold.netSalesCents` | number | yes |  |
| `data.unsold.netProfitCents` | number | no |  |
| `data.unsold.marginRate` | number | no |  |
| `data.unsold.daysToSell` | number | no |  |
| `data.unsold.costKnown` | boolean | yes |  |
| `data.unsold.detailsPending` | boolean | yes |  |
| `data.unsold.lastActivityAt` | string | no |  |
| `data.unsold.healthScore` | number | yes |  |
| `data.unsold.sellProbability` | number | no | P(sells in the next 30 days), 0..1 (api-engage analytics/predictive/sell-probability.ts): null when the row has nothing left to sell (sold, ended) or is not live anywhere. |

```json
{
  "data": {
    "period": {
      "from": "string",
      "to": "string",
      "tz": "string",
      "granularity": "day",
      "compare": {
        "from": "string",
        "to": "string"
      }
    },
    "dim": "condition",
    "key": "string",
    "label": "string",
    "row": {
      "key": "string",
      "label": "string",
      "listedCount": 0,
      "activeCount": 0,
      "unitsSold": 0,
      "sellThrough": {
        "window": {
          "from": "string",
          "to": "string"
        },
        "maturityDays": 0,
        "rate": 0,
        "sold": 0,
        "n": 0,
        "immature": 0,
        "prev": {
          "rate": 0,
          "n": 0
        },
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "medianDaysToSell": 0,
      "netSalesCents": 0,
      "netProfitCents": 0,
      "marginRate": 0,
      "roi": 0,
      "aspCents": 0,
      "avgDiscountFromAskRate": 0,
      "avgShippingCostCents": 0,
      "share": 0,
      "lowSample": true
    },
    "series": [
      {
        "date": "string",
        "netSalesCents": 0,
        "unitsSold": 0,
        "listedCount": 0
      }
    ],
    "byPlatform": [
      {
        "platform": "string",
        "netSalesCents": 0,
        "netProfitCents": 0,
        "unitsSold": 0,
        "aspCents": 0,
        "takeRate": 0,
        "medianDaysToSell": 0,
        "share": 0,
        "feesCents": 0,
        "pendingDetailsCount": 0
      }
    ],
    "daysToSellHistogram": [
      {
        "bucket": "0-3",
        "count": 0
      }
    ],
    "priceBands": [
      {
        "band": "string",
        "unitsSold": 0,
        "sellThroughRate": 0,
        "n": 0
      }
    ],
    "topItems": [
      {
        "listingId": "string",
        "saleId": "string",
        "title": "string",
        "imageUrl": "string",
        "platform": "string",
        "netSalesCents": 0,
        "netProfitCents": 0,
        "soldAt": "string"
      }
    ],
    "unsold": [
      {
        "listingId": "string",
        "inventoryItemIds": [
          "string"
        ],
        "title": "string",
        "imageUrl": "string",
        "brand": "string",
        "categoryMain": "string",
        "condition": "string",
        "size": "string",
        "status": "string",
        "priceCents": 0,
        "firstListedAt": "string",
        "daysListed": 0,
        "channels": [
          {}
        ],
        "views": 0,
        "favorites": 0,
        "offers": 0,
        "conversations": 0,
        "unitsSold": 0,
        "netSalesCents": 0,
        "netProfitCents": 0,
        "marginRate": 0,
        "daysToSell": 0,
        "costKnown": true,
        "detailsPending": true,
        "lastActivityAt": "string",
        "healthScore": 0,
        "sellProbability": 0
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/analytics/segments/{dim}/{key}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/segments/{dim}/{key}', {
  method: 'GET',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
  },
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "GET",
    "https://crossly.net/api/v1/analytics/segments/{dim}/{key}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    },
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
)

func main() {
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/segments/{dim}/{key}", nil)
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/segments/{dim}/{key}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'GET');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY']);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/analytics/segments/{dim}/{key}')
req = Net::HTTP::Get.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/segments/{dim}/{key}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticsegmentbykey](https://crossly.net/docs/ref-getanalyticsegmentbykey). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
