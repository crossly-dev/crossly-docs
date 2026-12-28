<!-- Synced from https://crossly.net/docs/ref-getanalyticinventory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Unsold stock: aging buckets with cost, listed value and market value, the 20 listings most in need of attention, shelf value over time, cohort sell-through at the chosen maturity, listed vs sold velocity and data health.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticinventory](https://crossly.net/docs/ref-getanalyticinventory)**, the always-current version.

## Unsold stock: aging buckets with cost, listed value and market value, the 20 listings most in need of attention, shelf value over time, cohort sell-through at the chosen maturity, listed vs sold velocity and data health.

**`GET https://crossly.net/api/v1/analytics/inventory`** — Unsold stock: aging buckets with cost, listed value and market value, the 20 listings most in need of attention, shelf value over time, cohort sell-through at the chosen maturity, listed vs sold velocity and data health.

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
| `maturity` | query | integer | no | Days an item has to sell within to count as sold in the cohort. Default 30. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.aging` | object | yes |  |
| `data.aging.buckets` | GetAnalyticInventoryResponseDataAgingBuckets[] | yes |  |
| `data.aging.totals` | object | yes |  |
| `data.aging.over90CostCents` | number | yes |  |
| `data.aging.over90ListedValueCents` | number | yes |  |
| `data.aging.attentionCostCents` | number | yes |  |
| `data.aging.sizeBy` | string | yes | One of: `value` \| `cost` \| `units`. |
| `data.worst` | GetAnalyticInventoryResponseDataWorst[] | yes |  |
| `data.worst.inventoryItemId` | string | yes |  |
| `data.worst.listingId` | string | no |  |
| `data.worst.title` | string | yes |  |
| `data.worst.imageUrl` | string | no |  |
| `data.worst.daysListed` | number | no |  |
| `data.worst.costCents` | number | no |  |
| `data.worst.listedPriceCents` | number | no |  |
| `data.worst.views` | number | no |  |
| `data.worst.favorites` | number | no |  |
| `data.worst.bucket` | string | yes | One of: `unlisted` \| `lt7` \| `d7_30` \| `d30_90` \| `gt90`. |
| `data.shelf` | object | yes |  |
| `data.shelf.points` | GetAnalyticInventoryResponseDataShelfPoints[] | yes |  |
| `data.shelf.since` | string | no |  |
| `data.sellThrough` | object | yes |  |
| `data.sellThrough.window` | object | yes |  |
| `data.sellThrough.maturityDays` | number | yes |  |
| `data.sellThrough.rate` | number | no |  |
| `data.sellThrough.sold` | number | yes |  |
| `data.sellThrough.n` | number | yes |  |
| `data.sellThrough.immature` | number | yes |  |
| `data.sellThrough.prev` | object | no |  |
| `data.sellThrough.delta` | object | yes |  |
| `data.velocity` | object | yes |  |
| `data.velocity.points` | GetAnalyticInventoryResponseDataVelocityPoints[] | yes |  |
| `data.health` | object | yes |  |
| `data.health.detailsPendingSales` | number | yes |  |
| `data.health.costMissingSoldUnits` | number | yes |  |
| `data.health.estimatedFeeSales` | number | yes |  |
| `data.health.nonUsdSales` | number | yes |  |
| `data.health.statsCoverage` | GetAnalyticInventoryResponseDataHealthStatsCoverage[] | yes |  |
| `data.period` | object | yes | The resolved window (its granularity buckets `velocity`). |
| `data.period.from` | string | yes |  |
| `data.period.to` | string | yes |  |
| `data.period.tz` | string | yes |  |
| `data.period.granularity` | string | yes | One of: `day` \| `week` \| `month`. |
| `data.period.compare` | object | no |  |

```json
{
  "data": {
    "aging": {
      "buckets": [
        {
          "key": "unlisted",
          "items": 0,
          "units": 0,
          "costCents": 0,
          "costKnownItems": 0,
          "costUnknownItems": 0,
          "listedValueCents": 0,
          "marketValueCents": 0
        }
      ],
      "totals": {
        "items": 0,
        "units": 0,
        "costCents": 0,
        "costKnownItems": 0,
        "listedValueCents": 0,
        "marketValueCents": 0
      },
      "over90CostCents": 0,
      "over90ListedValueCents": 0,
      "attentionCostCents": 0,
      "sizeBy": "value"
    },
    "worst": [
      {
        "inventoryItemId": "string",
        "listingId": "string",
        "title": "string",
        "imageUrl": "string",
        "daysListed": 0,
        "costCents": 0,
        "listedPriceCents": 0,
        "views": 0,
        "favorites": 0,
        "bucket": "unlisted"
      }
    ],
    "shelf": {
      "points": [
        {
          "date": "string",
          "items": 0,
          "units": 0,
          "costCents": 0,
          "listedValueCents": 0,
          "marketValueCents": 0,
          "costKnownShare": 0,
          "reconstructed": true
        }
      ],
      "since": "string"
    },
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
    "velocity": {
      "points": [
        {
          "date": "string",
          "listed": 0,
          "sold": 0
        }
      ]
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
    },
    "period": {
      "from": "string",
      "to": "string",
      "tz": "string",
      "granularity": "day",
      "compare": {
        "from": "string",
        "to": "string"
      }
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
curl -X GET "https://crossly.net/api/v1/analytics/inventory" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/inventory', {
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
    "https://crossly.net/api/v1/analytics/inventory",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/inventory", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/inventory');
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

uri = URI('https://crossly.net/api/v1/analytics/inventory')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/inventory"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticinventory](https://crossly.net/docs/ref-getanalyticinventory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
