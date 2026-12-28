<!-- Synced from https://crossly.net/docs/ref-getanalyticmarketplace.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Every marketplace side by side: net sales and profit, units, ASP, take rate, margin, shipping subsidy, days to sell, sell-through, cancel and return rates, offers and engagement; with vs=2-3 platforms, a head-to-head over listings live on all of them.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticmarketplace](https://crossly.net/docs/ref-getanalyticmarketplace)**, the always-current version.

## Every marketplace side by side: net sales and profit, units, ASP, take rate, margin, shipping subsidy, days to sell, sell-through, cancel and return rates, offers and engagement; with vs=2-3 platforms, a head-to-head over listings live on all of them.

**`GET https://crossly.net/api/v1/analytics/marketplaces`** — Every marketplace side by side: net sales and profit, units, ASP, take rate, margin, shipping subsidy, days to sell, sell-through, cancel and return rates, offers and engagement; with vs=2-3 platforms, a head-to-head over listings live on all of them.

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
| `vs` | query | string | no | Comma-separated 2-3 platform ids for the head-to-head. |
| `sort` | query | string | no | Default netSales. |
| `dir` | query | string | no | Default desc. |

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
| `data.rows` | GetAnalyticMarketplaceResponseDataRows[] | yes |  |
| `data.rows.platform` | string | yes |  |
| `data.rows.connected` | boolean | yes |  |
| `data.rows.activeListings` | number | yes |  |
| `data.rows.staleListings` | number | yes |  |
| `data.rows.feesCents` | number | yes |  |
| `data.rows.metrics` | object | yes |  |
| `data.rows.viewsSemantics` | string | yes | One of: `none` \| `lifetime` \| `rolling7d` \| `rolling30d` \| `clicks`. |
| `data.headToHead` | object | no |  |
| `data.headToHead.platforms` | string[] | yes |  |
| `data.headToHead.sharedListings` | number | yes |  |
| `data.headToHead.soldOn` | object | yes |  |
| `data.headToHead.realizedVsAsk` | object | yes |  |
| `data.headToHead.medianDaysToSell` | object | yes |  |
| `data.headToHead.netPerSaleCents` | object | yes |  |
| `data.health` | object | yes |  |
| `data.health.detailsPendingSales` | number | yes |  |
| `data.health.costMissingSoldUnits` | number | yes |  |
| `data.health.estimatedFeeSales` | number | yes |  |
| `data.health.nonUsdSales` | number | yes |  |
| `data.health.statsCoverage` | GetAnalyticInventoryResponseDataHealthStatsCoverage[] | yes |  |
| `data.insights` | GetAnalyticMarketplaceResponseDataInsights[] | yes |  |
| `data.insights.id` | string | yes |  |
| `data.insights.severity` | string | yes | One of: `warn` \| `info` \| `opportunity`. |
| `data.insights.title` | string | yes |  |
| `data.insights.body` | string | yes |  |
| `data.insights.metricId` | string | no | One of: `orders` \| `netSales` \| `netProfit` \| `unitsSold` \| `asp` \| `marginRate` \| `sellThroughRate` \| `medianDaysToSell` \| `activeListings` \| `takeRate` \| `favoriteRate` \| `viewToOfferRate` \| `shippingSubsidy` \| `cancelRate` \| `returnRate` \| `offerAcceptRate` \| `avgOfferPctOfAsk` \| `viewsPerListingDay` \| `grossSales` \| `refunds` \| `fees` \| `shippingCost` \| `shippingCharged` \| `cogs` \| `roi` \| `listedCount` \| `p75DaysToSell` \| `offers` \| `offersSent` \| `offerConvertRate` \| `offerGrossSales` \| `offerNetProfit` \| `offerDiscountGiven` \| `views` \| `favorites` \| `crosspostCoverage` \| `staleShare` \| `costCoverage`. |
| `data.insights.action` | object | no |  |
| `data.insights.subject` | object | no | What the rule fired about, for the "Fix it" that turns it into an automation (analytics/insight-actions.ts): the marketplace (fees.platform-high, channel.uncovered, offers.leaving-money), the category (channel.uncovered) and the listing age it counted from (stock.stale); the window a listing should go live in (timing.best-window); the listing and the price a markdown aims at (item.markdown-suggested); the listing, its age and the relist-rewarding marketplace it is live on (item.low-probability). Absent when the rule names none. |
| `data.returnReasons` | GetAnalyticMarketplaceResponseDataReturnReasons[] | yes | Why things came back: the period's returns (returns_records by requested_at, the same rows the returnRate reads) grouped by their order's platform, the sold listing's main category and the return's reason, most returns first (top 50). A marketplace-reported return carries the platform's reason in words (api-orders returns/platform-return.ts); a return with none is `reason: null`. |
| `data.returnReasons.platform` | string | yes |  |
| `data.returnReasons.category` | string | no |  |
| `data.returnReasons.reason` | string | no |  |
| `data.returnReasons.returns` | number | yes |  |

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
        "platform": "string",
        "connected": true,
        "activeListings": 0,
        "staleListings": 0,
        "feesCents": 0,
        "metrics": {
          "netSales": {},
          "netProfit": {},
          "unitsSold": {},
          "asp": {},
          "marginRate": {},
          "sellThroughRate": {},
          "medianDaysToSell": {},
          "takeRate": {},
          "favoriteRate": {},
          "shippingSubsidy": {},
          "cancelRate": {},
          "returnRate": {},
          "offerAcceptRate": {},
          "avgOfferPctOfAsk": {},
          "viewsPerListingDay": {}
        },
        "viewsSemantics": "none"
      }
    ],
    "headToHead": {
      "platforms": [
        "string"
      ],
      "sharedListings": 0,
      "soldOn": {},
      "realizedVsAsk": {},
      "medianDaysToSell": {},
      "netPerSaleCents": {}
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
    "insights": [
      {
        "id": "string",
        "severity": "warn",
        "title": "string",
        "body": "string",
        "metricId": "orders",
        "action": {
          "label": "string",
          "href": "string"
        },
        "subject": {
          "platform": "string",
          "category": "string",
          "ageDays": 0,
          "listingId": "string",
          "title": "string",
          "weekday": 0,
          "hour": 0,
          "priceCents": 0,
          "pctOff": 0
        }
      }
    ],
    "returnReasons": [
      {
        "platform": "string",
        "category": "string",
        "reason": "string",
        "returns": 0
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
curl -X GET "https://crossly.net/api/v1/analytics/marketplaces" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/marketplaces', {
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
    "https://crossly.net/api/v1/analytics/marketplaces",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/marketplaces", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/marketplaces');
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

uri = URI('https://crossly.net/api/v1/analytics/marketplaces')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/marketplaces"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticmarketplace](https://crossly.net/docs/ref-getanalyticmarketplace). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
