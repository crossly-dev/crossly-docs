<!-- Synced from https://crossly.net/docs/ref-getanalyticmarketplacebyplatform.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One marketplace in depth: its row, the money series, fee breakdown, days-to-sell and price-realization histograms, categories, top items, at-risk listings, a day-by-hour sales heatmap and offer stats.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticmarketplacebyplatform](https://crossly.net/docs/ref-getanalyticmarketplacebyplatform)**, the always-current version.

## One marketplace in depth: its row, the money series, fee breakdown, days-to-sell and price-realization histograms, categories, top items, at-risk listings, a day-by-hour sales heatmap and offer stats.

**`GET https://crossly.net/api/v1/analytics/marketplaces/{platform}`** — One marketplace in depth: its row, the money series, fee breakdown, days-to-sell and price-realization histograms, categories, top items, at-risk listings, a day-by-hour sales heatmap and offer stats.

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
| `platform` | path | string | yes | A platform id, e.g. ebay, poshmark. |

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
| `data.platform` | string | yes |  |
| `data.row` | object | yes |  |
| `data.row.platform` | string | yes |  |
| `data.row.connected` | boolean | yes |  |
| `data.row.activeListings` | number | yes |  |
| `data.row.staleListings` | number | yes |  |
| `data.row.feesCents` | number | yes |  |
| `data.row.metrics` | object | yes |  |
| `data.row.viewsSemantics` | string | yes | One of: `none` \| `lifetime` \| `rolling7d` \| `rolling30d` \| `clicks`. |
| `data.series` | GetAnalyticMarketplaceByPlatformResponseDataSeries[] | yes |  |
| `data.series.date` | string | yes |  |
| `data.series.netSalesCents` | number | yes |  |
| `data.series.netProfitCents` | number | yes |  |
| `data.series.unitsSold` | number | yes |  |
| `data.series.feesCents` | number | yes |  |
| `data.feeBreakdown` | object | yes |  |
| `data.feeBreakdown.feesCents` | number | yes |  |
| `data.feeBreakdown.shippingCostCents` | number | yes |  |
| `data.feeBreakdown.shippingChargedCents` | number | yes |  |
| `data.feeBreakdown.refundsCents` | number | yes |  |
| `data.feeBreakdown.cogsCents` | number | yes |  |
| `data.daysToSellHistogram` | GetAnalyticMarketplaceByPlatformResponseDataDaysToSellHistogram[] | yes |  |
| `data.daysToSellHistogram.bucket` | string | yes | One of: `0-3` \| `4-7` \| `8-14` \| `15-30` \| `31-60` \| `61-90` \| `90+`. |
| `data.daysToSellHistogram.count` | number | yes |  |
| `data.priceRealization` | GetAnalyticMarketplaceByPlatformResponseDataPriceRealization[] | yes |  |
| `data.priceRealization.bucket` | string | yes | One of: `<70%` \| `70-80%` \| `80-90%` \| `90-100%` \| `>=100%`. |
| `data.priceRealization.count` | number | yes |  |
| `data.categories` | GetAnalyticMarketplaceByPlatformResponseDataCategories[] | yes |  |
| `data.categories.key` | string | yes |  |
| `data.categories.label` | string | yes |  |
| `data.categories.unitsSold` | number | yes |  |
| `data.categories.netSalesCents` | number | yes |  |
| `data.categories.netProfitCents` | number | no |  |
| `data.topItems` | GetAnalyticMarketplaceByPlatformResponseDataTopItems[] | yes |  |
| `data.topItems.listingId` | string | no |  |
| `data.topItems.saleId` | string | yes |  |
| `data.topItems.title` | string | yes |  |
| `data.topItems.imageUrl` | string | no |  |
| `data.topItems.platform` | string | yes |  |
| `data.topItems.netSalesCents` | number | yes |  |
| `data.topItems.netProfitCents` | number | no |  |
| `data.topItems.soldAt` | string | yes |  |
| `data.atRisk` | GetAnalyticMarketplaceByPlatformResponseDataAtRisk[] | yes |  |
| `data.atRisk.listingId` | string | yes |  |
| `data.atRisk.title` | string | yes |  |
| `data.atRisk.daysLive` | number | yes |  |
| `data.atRisk.views` | number | no |  |
| `data.atRisk.favorites` | number | no |  |
| `data.atRisk.priceCents` | number | no |  |
| `data.heatmap` | GetAnalyticMarketplaceByPlatformResponseDataHeatmap[] | yes |  |
| `data.heatmap.hour` | number | yes |  |
| `data.heatmap.sales` | number | yes |  |
| `data.offers` | object | yes |  |
| `data.offers.received` | number | yes |  |
| `data.offers.accepted` | number | yes |  |
| `data.offers.declined` | number | yes |  |
| `data.offers.countered` | number | yes |  |
| `data.offers.avgPctOfAsk` | number | no |  |
| `data.offers.medianResponseMinutes` | number | no |  |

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
    "platform": "string",
    "row": {
      "platform": "string",
      "connected": true,
      "activeListings": 0,
      "staleListings": 0,
      "feesCents": 0,
      "metrics": {
        "netSales": {
          "value": 0,
          "n": 0,
          "delta": {}
        },
        "netProfit": {
          "value": 0,
          "n": 0,
          "delta": {}
        },
        "unitsSold": {
          "value": 0,
          "n": 0,
          "delta": {}
        },
        "asp": {
          "value": 0,
          "n": 0,
          "delta": {}
        },
        "marginRate": {
          "value": 0,
          "n": 0,
          "delta": {}
        },
        "sellThroughRate": {
          "value": 0,
          "n": 0,
          "delta": {}
        },
        "medianDaysToSell": {
          "value": 0,
          "n": 0,
          "delta": {}
        },
        "takeRate": {
          "value": 0,
          "n": 0,
          "delta": {}
        },
        "favoriteRate": {
          "value": 0,
          "n": 0,
          "delta": {}
        },
        "shippingSubsidy": {
          "value": 0,
          "n": 0,
          "delta": {}
        },
        "cancelRate": {
          "value": 0,
          "n": 0,
          "delta": {}
        },
        "returnRate": {
          "value": 0,
          "n": 0,
          "delta": {}
        },
        "offerAcceptRate": {
          "value": 0,
          "n": 0,
          "delta": {}
        },
        "avgOfferPctOfAsk": {
          "value": 0,
          "n": 0,
          "delta": {}
        },
        "viewsPerListingDay": {
          "value": 0,
          "n": 0,
          "delta": {}
        }
      },
      "viewsSemantics": "none"
    },
    "series": [
      {
        "date": "string",
        "netSalesCents": 0,
        "netProfitCents": 0,
        "unitsSold": 0,
        "feesCents": 0
      }
    ],
    "feeBreakdown": {
      "feesCents": 0,
      "shippingCostCents": 0,
      "shippingChargedCents": 0,
      "refundsCents": 0,
      "cogsCents": 0
    },
    "daysToSellHistogram": [
      {
        "bucket": "0-3",
        "count": 0
      }
    ],
    "priceRealization": [
      {
        "bucket": "<70%",
        "count": 0
      }
    ],
    "categories": [
      {
        "key": "string",
        "label": "string",
        "unitsSold": 0,
        "netSalesCents": 0,
        "netProfitCents": 0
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
    "atRisk": [
      {
        "listingId": "string",
        "title": "string",
        "daysLive": 0,
        "views": 0,
        "favorites": 0,
        "priceCents": 0
      }
    ],
    "heatmap": [
      {
        "hour": 0,
        "sales": 0
      }
    ],
    "offers": {
      "received": 0,
      "accepted": 0,
      "declined": 0,
      "countered": 0,
      "avgPctOfAsk": 0,
      "medianResponseMinutes": 0
    }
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
curl -X GET "https://crossly.net/api/v1/analytics/marketplaces/{platform}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/marketplaces/{platform}', {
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
    "https://crossly.net/api/v1/analytics/marketplaces/{platform}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/marketplaces/{platform}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/marketplaces/{platform}');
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

uri = URI('https://crossly.net/api/v1/analytics/marketplaces/{platform}')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/marketplaces/{platform}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticmarketplacebyplatform](https://crossly.net/docs/ref-getanalyticmarketplacebyplatform). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
