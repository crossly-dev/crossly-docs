<!-- Synced from https://crossly.net/docs/ref-getanalyticoverview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# KPIs with deltas (net sales, net profit, units, ASP, margin, sell-through, median days to sell, active listings, take rate), the trend series, by-marketplace split, top categories, brands and items, sell-through cohort, data health and insights.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticoverview](https://crossly.net/docs/ref-getanalyticoverview)**, the always-current version.

## KPIs with deltas (net sales, net profit, units, ASP, margin, sell-through, median days to sell, active listings, take rate), the trend series, by-marketplace split, top categories, brands and items, sell-through cohort, data health and insights.

**`GET https://crossly.net/api/v1/analytics/overview`** — KPIs with deltas (net sales, net profit, units, ASP, margin, sell-through, median days to sell, active listings, take rate), the trend series, by-marketplace split, top categories, brands and items, sell-through cohort, data health and insights.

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
| `stores` | query | string | no | Comma-separated store ids. |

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
| `data.kpis` | object | yes |  |
| `data.kpis.netSales` | object | yes |  |
| `data.kpis.netProfit` | object | yes |  |
| `data.kpis.unitsSold` | object | yes |  |
| `data.kpis.asp` | object | yes |  |
| `data.kpis.marginRate` | object | yes |  |
| `data.kpis.sellThroughRate` | object | yes |  |
| `data.kpis.medianDaysToSell` | object | yes |  |
| `data.kpis.activeListings` | object | yes |  |
| `data.kpis.takeRate` | object | yes |  |
| `data.series` | object | yes |  |
| `data.series.points` | GetAnalyticOverviewResponseDataSeriesPoints[] | yes |  |
| `data.series.compare` | GetAnalyticOverviewResponseDataSeriesCompare[] | no |  |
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
| `data.feesCents` | number | yes |  |
| `data.cancelledCount` | number | yes | Sales cancelled in the period: with kpis.unitsSold, the cancel rate's inputs (cancelled / (sold + cancelled)). |
| `data.topCategories` | GetAnalyticMarketplaceByPlatformResponseDataCategories[] | yes |  |
| `data.topCategories.key` | string | yes |  |
| `data.topCategories.label` | string | yes |  |
| `data.topCategories.unitsSold` | number | yes |  |
| `data.topCategories.netSalesCents` | number | yes |  |
| `data.topCategories.netProfitCents` | number | no |  |
| `data.topBrands` | GetAnalyticMarketplaceByPlatformResponseDataCategories[] | yes |  |
| `data.topBrands.key` | string | yes |  |
| `data.topBrands.label` | string | yes |  |
| `data.topBrands.unitsSold` | number | yes |  |
| `data.topBrands.netSalesCents` | number | yes |  |
| `data.topBrands.netProfitCents` | number | no |  |
| `data.topItems` | GetAnalyticMarketplaceByPlatformResponseDataTopItems[] | yes |  |
| `data.topItems.listingId` | string | no |  |
| `data.topItems.saleId` | string | yes |  |
| `data.topItems.title` | string | yes |  |
| `data.topItems.imageUrl` | string | no |  |
| `data.topItems.platform` | string | yes |  |
| `data.topItems.netSalesCents` | number | yes |  |
| `data.topItems.netProfitCents` | number | no |  |
| `data.topItems.soldAt` | string | yes |  |
| `data.byStore` | GetAnalyticOverviewResponseDataByStore[] | no |  |
| `data.byStore.storeId` | string | yes |  |
| `data.byStore.name` | string | yes |  |
| `data.byStore.orders` | number | yes |  |
| `data.byStore.netSalesCents` | number | yes |  |
| `data.byStore.netProfitCents` | number | yes |  |
| `data.sellThrough` | object | yes |  |
| `data.sellThrough.window` | object | yes |  |
| `data.sellThrough.maturityDays` | number | yes |  |
| `data.sellThrough.rate` | number | no |  |
| `data.sellThrough.sold` | number | yes |  |
| `data.sellThrough.n` | number | yes |  |
| `data.sellThrough.immature` | number | yes |  |
| `data.sellThrough.prev` | object | no |  |
| `data.sellThrough.delta` | object | yes |  |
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
    "kpis": {
      "netSales": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "netProfit": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "unitsSold": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "asp": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "marginRate": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "sellThroughRate": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "medianDaysToSell": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "activeListings": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      },
      "takeRate": {
        "value": 0,
        "n": 0,
        "delta": {
          "state": "new",
          "pct": 0,
          "pp": 0,
          "prev": 0,
          "good": true
        }
      }
    },
    "series": {
      "points": [
        {
          "date": "string",
          "netSalesCents": 0,
          "netProfitCents": 0,
          "unitsSold": 0,
          "listedCount": 0
        }
      ],
      "compare": [
        {
          "date": "string",
          "netSalesCents": 0,
          "netProfitCents": 0
        }
      ]
    },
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
    "feesCents": 0,
    "cancelledCount": 0,
    "topCategories": [
      {
        "key": "string",
        "label": "string",
        "unitsSold": 0,
        "netSalesCents": 0,
        "netProfitCents": 0
      }
    ],
    "topBrands": [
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
    "byStore": [
      {
        "storeId": "string",
        "name": "string",
        "orders": 0,
        "netSalesCents": 0,
        "netProfitCents": 0
      }
    ],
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
curl -X GET "https://crossly.net/api/v1/analytics/overview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/overview', {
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
    "https://crossly.net/api/v1/analytics/overview",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/overview", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/overview');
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

uri = URI('https://crossly.net/api/v1/analytics/overview')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/overview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticoverview](https://crossly.net/docs/ref-getanalyticoverview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
