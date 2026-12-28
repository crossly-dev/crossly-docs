<!-- Synced from https://crossly.net/docs/ref-getpricehistorydepth.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Typed price series, metric series and Keepa-style stats for one product.

> Read this page on crossly.net: **[crossly.net/docs/ref-getpricehistorydepth](https://crossly.net/docs/ref-getpricehistorydepth)**, the always-current version.

## Typed price series, metric series and Keepa-style stats for one product.

**`GET https://crossly.net/api/v1/price-history/depth`** — Typed price series, metric series and Keepa-style stats for one product.

typed = one series per price type (amazon, new_3p, new_fba, buybox, used grades...) per source, points are change-only (priceCents integer cents). metrics = sales rank (per category), rating x10, review and offer counts, coupon, deal flag. stats = lowest / highest / time-weighted average per type, estimated monthly sales from sales-rank improvements (a heuristic), out-of-stock percent, offer-count and rating trend. Unknown product = 404.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `productId` | query | string | yes | Crossly price product id (from price-products / price-deals). |
| `days` | query | integer | no | Window in days (1095 = all). Default 90. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `productId` | string | yes |  |
| `windowDays` | number | yes |  |
| `generatedAt` | string | yes |  |
| `typed` | GetPriceHistoryDepthResponseTyped[] | yes |  |
| `typed.type` | string | yes | One of: `open_box` \| `used` \| `business` \| `rental` \| `warehouse` \| `member` \| `amazon` \| `new_3p` \| `new_fba` \| `new_fbm` \| `buybox` \| `used_like_new` \| `used_very_good` \| `used_good` \| `used_acceptable` \| `refurbished` \| `collectible` \| `lightning` \| `prime_exclusive` \| `trade_in` \| `subscribe_save`. |
| `typed.source` | string | yes |  |
| `typed.points` | object[] | yes |  |
| `typed.currentCents` | number | no |  |
| `typed.lowestCents` | number | no |  |
| `typed.highestCents` | number | no |  |
| `typed.averageCents` | number | no | Time-weighted average over the window, integer cents. |
| `typed.lowestAt` | string | no |  |
| `typed.highestAt` | string | no |  |
| `metrics` | GetPriceHistoryDepthResponseMetrics[] | yes |  |
| `metrics.metric` | string | yes | One of: `rating_x10` \| `review_count` \| `sales_rank` \| `question_count` \| `offer_count_total` \| `offer_count_new` \| `offer_count_used` \| `offer_count_fba` \| `offer_count_fbm` \| `coupon_pct` \| `coupon_cents` \| `deal_active` \| `bought_past_month` \| `stock_count` \| `subscribe_save_pct`. |
| `metrics.source` | string | yes |  |
| `metrics.scope` | string | yes |  |
| `metrics.points` | object[] | yes |  |
| `metrics.current` | number | no |  |
| `metrics.min` | number | no |  |
| `metrics.max` | number | no |  |
| `metrics.average` | number | no | Time-weighted average. |
| `stats` | object | yes |  |
| `stats.windowDays` | number | yes |  |
| `stats.prices` | GetPriceHistoryDepthResponseStatsPrices[] | yes |  |
| `stats.prices.type` | string | yes | One of: `open_box` \| `used` \| `business` \| `rental` \| `warehouse` \| `member` \| `amazon` \| `new_3p` \| `new_fba` \| `new_fbm` \| `buybox` \| `used_like_new` \| `used_very_good` \| `used_good` \| `used_acceptable` \| `refurbished` \| `collectible` \| `lightning` \| `prime_exclusive` \| `trade_in` \| `subscribe_save`. |
| `stats.prices.source` | string | yes |  |
| `stats.prices.lowestCents` | number | no |  |
| `stats.prices.highestCents` | number | no |  |
| `stats.prices.averageCents` | number | no |  |
| `stats.sales` | object | yes |  |
| `stats.sales.monthlyUnits` | number | no | Estimated units sold per month, from sales-rank improvements (a heuristic: see depth/stats.ts). null = no rank data. |
| `stats.sales.rankDropsPer30d` | number | no | Rank improvements counted per 30 days over the window. |
| `stats.sales.boughtPastMonth` | number | no | Lower bound from a "bought in past month" badge when present. |
| `stats.sales.basis` | object | no | The sales_rank series used (source + scope). |
| `stats.outOfStockPct` | number | no | Percent (0-100) of the window the product was out of stock at its best-known price type, null without stock data. |
| `stats.offerCountTrend` | object | no | Offer count (total) first vs last in the window, and the change. |
| `stats.offerCountTrend.first` | number | no |  |
| `stats.offerCountTrend.last` | number | no |  |
| `stats.offerCountTrend.change` | number | no |  |
| `stats.ratingTrend` | object | no | Rating (x10) first vs last in the window. |
| `stats.ratingTrend.firstX10` | number | no |  |
| `stats.ratingTrend.lastX10` | number | no |  |
| `stats.ratingTrend.changeX10` | number | no |  |

```json
{
  "productId": "string",
  "windowDays": 0,
  "generatedAt": "string",
  "typed": [
    {
      "type": "open_box",
      "source": "string",
      "points": [
        {}
      ],
      "currentCents": 0,
      "lowestCents": 0,
      "highestCents": 0,
      "averageCents": 0,
      "lowestAt": "string",
      "highestAt": "string"
    }
  ],
  "metrics": [
    {
      "metric": "rating_x10",
      "source": "string",
      "scope": "string",
      "points": [
        {}
      ],
      "current": 0,
      "min": 0,
      "max": 0,
      "average": 0
    }
  ],
  "stats": {
    "windowDays": 0,
    "prices": [
      {
        "type": "open_box",
        "source": "string",
        "lowestCents": 0,
        "highestCents": 0,
        "averageCents": 0
      }
    ],
    "sales": {
      "monthlyUnits": 0,
      "rankDropsPer30d": 0,
      "boughtPastMonth": 0,
      "basis": {
        "source": "string",
        "scope": "string"
      }
    },
    "outOfStockPct": 0,
    "offerCountTrend": {
      "first": 0,
      "last": 0,
      "change": 0
    },
    "ratingTrend": {
      "firstX10": 0,
      "lastX10": 0,
      "changeX10": 0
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
curl -X GET "https://crossly.net/api/v1/price-history/depth?productId=<productId>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-history/depth?productId=<productId>', {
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
    "https://crossly.net/api/v1/price-history/depth?productId=<productId>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/price-history/depth?productId=<productId>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-history/depth?productId=<productId>');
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

uri = URI('https://crossly.net/api/v1/price-history/depth?productId=<productId>')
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
    .uri(URI.create("https://crossly.net/api/v1/price-history/depth?productId=<productId>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpricehistorydepth](https://crossly.net/docs/ref-getpricehistorydepth). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
