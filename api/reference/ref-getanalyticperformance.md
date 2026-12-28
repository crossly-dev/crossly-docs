<!-- Synced from https://crossly.net/docs/ref-getanalyticperformance.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Per-listing performance: channels, views, favorites, offers and conversations in the period, units sold, net sales and profit, margin, days to sell and a 0-100 health score, paged and sortable.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticperformance](https://crossly.net/docs/ref-getanalyticperformance)**, the always-current version.

## Per-listing performance: channels, views, favorites, offers and conversations in the period, units sold, net sales and profit, margin, days to sell and a 0-100 health score, paged and sortable.

**`GET https://crossly.net/api/v1/analytics/performance`** — Per-listing performance: channels, views, favorites, offers and conversations in the period, units sold, net sales and profit, margin, days to sell and a 0-100 health score, paged and sortable.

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
| `status` | query | string | no | unsold = listed at least minDays with no completed sale. |
| `q` | query | string | no | Title, SKU or brand contains. |
| `sort` | query | string | no | Default lastActivity. |
| `dir` | query | string | no | Default desc. |
| `page` | query | integer | no | 1-indexed page. Default 1. |
| `size` | query | integer | no | Rows per page. Default 50. |
| `minDays` | query | integer | no | Minimum days listed (for status=unsold). Default 0. |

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
| `data.rows` | GetAnalyticPerformanceResponseDataRows[] | yes |  |
| `data.rows.listingId` | string | yes |  |
| `data.rows.inventoryItemIds` | string[] | yes |  |
| `data.rows.title` | string | yes |  |
| `data.rows.imageUrl` | string | no |  |
| `data.rows.brand` | string | no |  |
| `data.rows.categoryMain` | string | no |  |
| `data.rows.condition` | string | no |  |
| `data.rows.size` | string | no |  |
| `data.rows.status` | string | yes |  |
| `data.rows.priceCents` | number | no |  |
| `data.rows.firstListedAt` | string | no |  |
| `data.rows.daysListed` | number | no |  |
| `data.rows.channels` | object[] | yes |  |
| `data.rows.views` | number | no |  |
| `data.rows.favorites` | number | no |  |
| `data.rows.offers` | number | yes |  |
| `data.rows.conversations` | number | yes |  |
| `data.rows.unitsSold` | number | yes |  |
| `data.rows.netSalesCents` | number | yes |  |
| `data.rows.netProfitCents` | number | no |  |
| `data.rows.marginRate` | number | no |  |
| `data.rows.daysToSell` | number | no |  |
| `data.rows.costKnown` | boolean | yes |  |
| `data.rows.detailsPending` | boolean | yes |  |
| `data.rows.lastActivityAt` | string | no |  |
| `data.rows.healthScore` | number | yes |  |
| `data.rows.sellProbability` | number | no | P(sells in the next 30 days), 0..1 (api-engage analytics/predictive/sell-probability.ts): null when the row has nothing left to sell (sold, ended) or is not live anywhere. |
| `data.page` | object | yes |  |
| `data.page.page` | number | yes |  |
| `data.page.size` | number | yes |  |
| `data.page.total` | number | yes |  |
| `data.totals` | object | yes |  |
| `data.totals.listings` | number | yes |  |
| `data.totals.sold` | number | yes |  |
| `data.totals.unitsSold` | number | yes |  |
| `data.totals.netSalesCents` | number | yes |  |
| `data.totals.netProfitCents` | number | no |  |
| `data.unlinkedSales` | object | yes |  |
| `data.unlinkedSales.count` | number | yes |  |
| `data.unlinkedSales.netSalesCents` | number | yes |  |
| `data.health` | object | yes |  |
| `data.health.detailsPendingSales` | number | yes |  |
| `data.health.costMissingSoldUnits` | number | yes |  |
| `data.health.estimatedFeeSales` | number | yes |  |
| `data.health.nonUsdSales` | number | yes |  |
| `data.health.statsCoverage` | GetAnalyticInventoryResponseDataHealthStatsCoverage[] | yes |  |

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
    "rows": [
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
    ],
    "page": {
      "page": 0,
      "size": 0,
      "total": 0
    },
    "totals": {
      "listings": 0,
      "sold": 0,
      "unitsSold": 0,
      "netSalesCents": 0,
      "netProfitCents": 0
    },
    "unlinkedSales": {
      "count": 0,
      "netSalesCents": 0
    },
    "health": {
      "detailsPendingSales": 0,
      "costMissingSoldUnits": 0,
      "estimatedFeeSales": 0,
      "nonUsdSales": 0,
      "statsCoverage": [
        {
          "platform": "string",
          "semantics": "none",
          "listings": 0
        }
      ]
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
curl -X GET "https://crossly.net/api/v1/analytics/performance" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/performance', {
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
    "https://crossly.net/api/v1/analytics/performance",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/performance", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/performance');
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

uri = URI('https://crossly.net/api/v1/analytics/performance')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/performance"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticperformance](https://crossly.net/docs/ref-getanalyticperformance). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
