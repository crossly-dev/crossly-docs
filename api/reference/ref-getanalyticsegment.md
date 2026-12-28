<!-- Synced from https://crossly.net/docs/ref-getanalyticsegment.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Niches along one dimension: listed and active counts, units sold, cohort sell-through, median days to sell, net sales and profit, margin, ROI, ASP and discount from ask; rows under minN are flagged lowSample.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticsegment](https://crossly.net/docs/ref-getanalyticsegment)**, the always-current version.

## Niches along one dimension: listed and active counts, units sold, cohort sell-through, median days to sell, net sales and profit, margin, ROI, ASP and discount from ask; rows under minN are flagged lowSample.

**`GET https://crossly.net/api/v1/analytics/segments`** — Niches along one dimension: listed and active counts, units sold, cohort sell-through, median days to sell, net sales and profit, margin, ROI, ASP and discount from ask; rows under minN are flagged lowSample.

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
| `dim` | query | string | no | category = main category; subcategory = main > sub; brand; condition; size; source = where you acquired it (else the vendor of its sourcing-log receipt); department; priceBand = ask in <$10, $10-25, $25-50, $50-100, $100-250, $250+; ageBand = days live at sale or now (<7, 7-30, 30-90, 90+); label = inventory label and tag = listing or item tag (a sale counts under each one it carries); buyer_region = where the sale shipped: US-XX for a US state, US when the state is unknown, else the country code (sales figures and avgShippingCostCents only, no listings or sell-through). |
| `sort` | query | string | no | Default netSales. |
| `dir` | query | string | no | Default desc. |
| `minN` | query | integer | no | Minimum sample for a row to count as a winner or loser. Default 3. |
| `q` | query | string | no | Segment label contains. |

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
| `data.rows` | GetAnalyticSegmentResponseDataRows[] | yes |  |
| `data.rows.key` | string | yes |  |
| `data.rows.label` | string | yes |  |
| `data.rows.listedCount` | number | yes |  |
| `data.rows.activeCount` | number | yes |  |
| `data.rows.unitsSold` | number | yes |  |
| `data.rows.sellThrough` | object | yes |  |
| `data.rows.medianDaysToSell` | number | no |  |
| `data.rows.netSalesCents` | number | yes |  |
| `data.rows.netProfitCents` | number | no |  |
| `data.rows.marginRate` | number | no |  |
| `data.rows.roi` | number | no |  |
| `data.rows.aspCents` | number | no |  |
| `data.rows.avgDiscountFromAskRate` | number | no |  |
| `data.rows.avgShippingCostCents` | number | no | Average seller shipping cost per completed sale (the label), null with no sales. |
| `data.rows.share` | number | yes |  |
| `data.rows.lowSample` | boolean | yes | n < minN: shown greyed, excluded from "best" insights. n = the cohort, or units sold on a sale-only dim (buyer_region: it has no listings, so no cohort). |
| `data.other` | object | no |  |
| `data.other.key` | string | yes |  |
| `data.other.label` | string | yes |  |
| `data.other.listedCount` | number | yes |  |
| `data.other.activeCount` | number | yes |  |
| `data.other.unitsSold` | number | yes |  |
| `data.other.sellThrough` | object | yes |  |
| `data.other.medianDaysToSell` | number | no |  |
| `data.other.netSalesCents` | number | yes |  |
| `data.other.netProfitCents` | number | no |  |
| `data.other.marginRate` | number | no |  |
| `data.other.roi` | number | no |  |
| `data.other.aspCents` | number | no |  |
| `data.other.avgDiscountFromAskRate` | number | no |  |
| `data.other.avgShippingCostCents` | number | no | Average seller shipping cost per completed sale (the label), null with no sales. |
| `data.other.share` | number | yes |  |
| `data.other.lowSample` | boolean | yes | n < minN: shown greyed, excluded from "best" insights. n = the cohort, or units sold on a sale-only dim (buyer_region: it has no listings, so no cohort). |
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
    "rows": [
      {
        "key": "string",
        "label": "string",
        "listedCount": 0,
        "activeCount": 0,
        "unitsSold": 0,
        "sellThrough": {
          "window": {},
          "maturityDays": 0,
          "rate": 0,
          "sold": 0,
          "n": 0,
          "immature": 0,
          "prev": {},
          "delta": {}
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
      }
    ],
    "other": {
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
curl -X GET "https://crossly.net/api/v1/analytics/segments" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/segments', {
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
    "https://crossly.net/api/v1/analytics/segments",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/segments", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/segments');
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

uri = URI('https://crossly.net/api/v1/analytics/segments')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/segments"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticsegment](https://crossly.net/docs/ref-getanalyticsegment). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
