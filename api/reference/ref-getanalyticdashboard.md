<!-- Synced from https://crossly.net/docs/ref-getanalyticdashboard.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Composite dashboard: KPIs + breakdowns + recent activity.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticdashboard](https://crossly.net/docs/ref-getanalyticdashboard)**, the always-current version.

## Composite dashboard: KPIs + breakdowns + recent activity.

**`GET https://crossly.net/api/v1/analytics/dashboard`** — Composite dashboard: KPIs + breakdowns + recent activity.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `range` | query | string | no |  |
| `startDate` | query | string | no |  |
| `endDate` | query | string | no |  |
| `labels` | query | string | no |  |
| `tz` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `revenue` | object | yes |  |
| `revenue.current` | number | yes |  |
| `revenue.previous` | number | yes |  |
| `revenue.pctChange` | number | no |  |
| `revenue.delta` | object | yes |  |
| `revenue.delta.state` | string | yes | One of: `new` \| `insufficient` \| `flat` \| `up` \| `down` \| `none`. |
| `revenue.delta.pct` | number | no |  |
| `revenue.delta.pp` | number | no |  |
| `revenue.delta.prev` | number | no |  |
| `revenue.delta.good` | boolean | no |  |
| `profit` | object | yes |  |
| `profit.current` | number | yes |  |
| `profit.previous` | number | yes |  |
| `profit.pctChange` | number | no |  |
| `profit.delta` | object | yes |  |
| `profit.delta.state` | string | yes | One of: `new` \| `insufficient` \| `flat` \| `up` \| `down` \| `none`. |
| `profit.delta.pct` | number | no |  |
| `profit.delta.pp` | number | no |  |
| `profit.delta.prev` | number | no |  |
| `profit.delta.good` | boolean | no |  |
| `soldItemsCount` | object | yes |  |
| `soldItemsCount.current` | number | yes |  |
| `soldItemsCount.previous` | number | yes |  |
| `soldItemsCount.pctChange` | number | no |  |
| `soldItemsCount.delta` | object | yes |  |
| `soldItemsCount.delta.state` | string | yes | One of: `new` \| `insufficient` \| `flat` \| `up` \| `down` \| `none`. |
| `soldItemsCount.delta.pct` | number | no |  |
| `soldItemsCount.delta.pp` | number | no |  |
| `soldItemsCount.delta.prev` | number | no |  |
| `soldItemsCount.delta.good` | boolean | no |  |
| `pendingDetailsCount` | number | yes | "N sales pending details": in the period, not in revenue/profit/avg. |
| `cancelledCount` | object | yes |  |
| `cancelledCount.current` | number | yes |  |
| `cancelledCount.previous` | number | yes |  |
| `cancelledCount.pctChange` | number | no |  |
| `cancelledCount.delta` | object | yes |  |
| `cancelledCount.delta.state` | string | yes | One of: `new` \| `insufficient` \| `flat` \| `up` \| `down` \| `none`. |
| `cancelledCount.delta.pct` | number | no |  |
| `cancelledCount.delta.pp` | number | no |  |
| `cancelledCount.delta.prev` | number | no |  |
| `cancelledCount.delta.good` | boolean | no |  |
| `cancelRate` | object | yes |  |
| `cancelRate.current` | number | yes |  |
| `cancelRate.previous` | number | yes |  |
| `refundedAmount` | object | yes |  |
| `refundedAmount.current` | number | yes |  |
| `refundedAmount.previous` | number | yes |  |
| `refundedAmount.pctChange` | number | no |  |
| `refundedAmount.delta` | object | yes |  |
| `refundedAmount.delta.state` | string | yes | One of: `new` \| `insufficient` \| `flat` \| `up` \| `down` \| `none`. |
| `refundedAmount.delta.pct` | number | no |  |
| `refundedAmount.delta.pp` | number | no |  |
| `refundedAmount.delta.prev` | number | no |  |
| `refundedAmount.delta.good` | boolean | no |  |
| `refundedCount` | object | yes |  |
| `refundedCount.current` | number | yes |  |
| `refundedCount.previous` | number | yes |  |
| `refundedCount.pctChange` | number | no |  |
| `refundedCount.delta` | object | yes |  |
| `refundedCount.delta.state` | string | yes | One of: `new` \| `insufficient` \| `flat` \| `up` \| `down` \| `none`. |
| `refundedCount.delta.pct` | number | no |  |
| `refundedCount.delta.pp` | number | no |  |
| `refundedCount.delta.prev` | number | no |  |
| `refundedCount.delta.good` | boolean | no |  |
| `listedItemsCount` | object | yes |  |
| `listedItemsCount.current` | number | yes |  |
| `listedItemsCount.previous` | number | yes |  |
| `listedItemsCount.pctChange` | number | no |  |
| `listedItemsCount.delta` | object | yes |  |
| `listedItemsCount.delta.state` | string | yes | One of: `new` \| `insufficient` \| `flat` \| `up` \| `down` \| `none`. |
| `listedItemsCount.delta.pct` | number | no |  |
| `listedItemsCount.delta.pp` | number | no |  |
| `listedItemsCount.delta.prev` | number | no |  |
| `listedItemsCount.delta.good` | boolean | no |  |
| `avgSalePrice` | object | yes |  |
| `avgSalePrice.current` | number | yes |  |
| `avgSalePrice.previous` | number | yes |  |
| `avgSalePrice.pctChange` | number | no |  |
| `avgSalePrice.delta` | object | yes |  |
| `avgSalePrice.delta.state` | string | yes | One of: `new` \| `insufficient` \| `flat` \| `up` \| `down` \| `none`. |
| `avgSalePrice.delta.pct` | number | no |  |
| `avgSalePrice.delta.pp` | number | no |  |
| `avgSalePrice.delta.prev` | number | no |  |
| `avgSalePrice.delta.good` | boolean | no |  |
| `sellThroughRate` | number | no | 0–100 (legacy unit). The full cohort is `sellThroughCohort`. |
| `sellThrough` | object | yes |  |
| `sellThrough.rate` | number | no |  |
| `sellThrough.cohortSize` | number | yes |  |
| `sellThrough.cohortSold` | number | yes |  |
| `sellThrough.maturityDays` | number | yes |  |
| `sellThrough.tooYoungToJudge` | boolean | yes |  |
| `sellThrough.immature` | number | yes |  |
| `sellThroughCohort` | object | yes |  |
| `sellThroughCohort.window` | object | yes |  |
| `sellThroughCohort.window.from` | string | yes |  |
| `sellThroughCohort.window.to` | string | yes |  |
| `sellThroughCohort.maturityDays` | number | yes |  |
| `sellThroughCohort.rate` | number | no |  |
| `sellThroughCohort.sold` | number | yes |  |
| `sellThroughCohort.n` | number | yes |  |
| `sellThroughCohort.immature` | number | yes |  |
| `sellThroughCohort.prev` | object | no |  |
| `sellThroughCohort.prev.rate` | number | no |  |
| `sellThroughCohort.prev.n` | number | yes |  |
| `sellThroughCohort.delta` | object | yes |  |
| `sellThroughCohort.delta.state` | string | yes | One of: `new` \| `insufficient` \| `flat` \| `up` \| `down` \| `none`. |
| `sellThroughCohort.delta.pct` | number | no |  |
| `sellThroughCohort.delta.pp` | number | no |  |
| `sellThroughCohort.delta.prev` | number | no |  |
| `sellThroughCohort.delta.good` | boolean | no |  |
| `avgDaysToSell` | number | no |  |
| `medianDaysToSell` | number | no |  |
| `salesByPlatform` | GetAnalyticDashboardResponseSalesByPlatform[] | yes |  |
| `salesByPlatform.platform` | string | yes |  |
| `salesByPlatform.count` | number | yes |  |
| `salesByPlatform.revenue` | number | yes |  |
| `avgSalePriceByPlatform` | GetAnalyticDashboardResponseAvgSalePriceByPlatform[] | yes |  |
| `avgSalePriceByPlatform.platform` | string | yes |  |
| `avgSalePriceByPlatform.avgPrice` | number | yes |  |
| `avgSalePriceByPlatform.count` | number | yes |  |
| `revenueByDay` | GetAnalyticDashboardResponseRevenueByDay[] | yes |  |
| `revenueByDay.date` | string | yes |  |
| `revenueByDay.revenue` | number | yes |  |
| `revenueByDay.profit` | number | yes |  |
| `revenueByDay.listings` | number | yes |  |
| `topCategories` | GetAnalyticDashboardResponseTopCategories[] | yes |  |
| `topCategories.name` | string | yes |  |
| `topCategories.count` | number | yes |  |
| `topCategories.revenue` | number | yes |  |
| `topSubcategories` | GetAnalyticDashboardResponseTopCategories[] | yes |  |
| `topSubcategories.name` | string | yes |  |
| `topSubcategories.count` | number | yes |  |
| `topSubcategories.revenue` | number | yes |  |
| `topBrands` | GetAnalyticDashboardResponseTopCategories[] | yes |  |
| `topBrands.name` | string | yes |  |
| `topBrands.count` | number | yes |  |
| `topBrands.revenue` | number | yes |  |
| `top5ItemsByRevenue` | GetAnalyticDashboardResponseTop5ItemsByRevenue[] | yes |  |
| `top5ItemsByRevenue.saleId` | string | yes |  |
| `top5ItemsByRevenue.platform` | string | yes |  |
| `top5ItemsByRevenue.salePrice` | number | no |  |
| `top5ItemsByRevenue.netProfit` | number | no |  |
| `top5ItemsByRevenue.revenue` | number | yes |  |
| `top5ItemsByRevenue.itemTitle` | string | no |  |
| `top5ItemsByRevenue.itemImage` | string | no |  |
| `recentSales` | GetAnalyticDashboardResponseRecentSales[] | yes |  |
| `recentSales.saleId` | string | yes |  |
| `recentSales.platform` | string | yes |  |
| `recentSales.platformOrderId` | string | no |  |
| `recentSales.detailsPending` | boolean | yes |  |
| `recentSales.salePrice` | number | no |  |
| `recentSales.platformFee` | number | no |  |
| `recentSales.shippingCost` | number | no |  |
| `recentSales.costOfGoods` | number | no |  |
| `recentSales.netProfit` | number | no |  |
| `recentSales.itemTitle` | string | no |  |
| `recentSales.itemImage` | string | no |  |
| `availableLabels` | string[] | yes |  |
| `period` | object | yes | The resolved period (new): from/to/tz the numbers above cover. |
| `period.from` | string | yes |  |
| `period.to` | string | yes |  |
| `period.tz` | string | yes |  |
| `period.compare` | object | no |  |
| `period.compare.from` | string | yes |  |
| `period.compare.to` | string | yes |  |

```json
{
  "revenue": {
    "current": 0,
    "previous": 0,
    "pctChange": 0,
    "delta": {
      "state": "new",
      "pct": 0,
      "pp": 0,
      "prev": 0,
      "good": true
    }
  },
  "profit": {
    "current": 0,
    "previous": 0,
    "pctChange": 0,
    "delta": {
      "state": "new",
      "pct": 0,
      "pp": 0,
      "prev": 0,
      "good": true
    }
  },
  "soldItemsCount": {
    "current": 0,
    "previous": 0,
    "pctChange": 0,
    "delta": {
      "state": "new",
      "pct": 0,
      "pp": 0,
      "prev": 0,
      "good": true
    }
  },
  "pendingDetailsCount": 0,
  "cancelledCount": {
    "current": 0,
    "previous": 0,
    "pctChange": 0,
    "delta": {
      "state": "new",
      "pct": 0,
      "pp": 0,
      "prev": 0,
      "good": true
    }
  },
  "cancelRate": {
    "current": 0,
    "previous": 0
  },
  "refundedAmount": {
    "current": 0,
    "previous": 0,
    "pctChange": 0,
    "delta": {
      "state": "new",
      "pct": 0,
      "pp": 0,
      "prev": 0,
      "good": true
    }
  },
  "refundedCount": {
    "current": 0,
    "previous": 0,
    "pctChange": 0,
    "delta": {
      "state": "new",
      "pct": 0,
      "pp": 0,
      "prev": 0,
      "good": true
    }
  },
  "listedItemsCount": {
    "current": 0,
    "previous": 0,
    "pctChange": 0,
    "delta": {
      "state": "new",
      "pct": 0,
      "pp": 0,
      "prev": 0,
      "good": true
    }
  },
  "avgSalePrice": {
    "current": 0,
    "previous": 0,
    "pctChange": 0,
    "delta": {
      "state": "new",
      "pct": 0,
      "pp": 0,
      "prev": 0,
      "good": true
    }
  },
  "sellThroughRate": 0,
  "sellThrough": {
    "rate": 0,
    "cohortSize": 0,
    "cohortSold": 0,
    "maturityDays": 0,
    "tooYoungToJudge": true,
    "immature": 0
  },
  "sellThroughCohort": {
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
  "avgDaysToSell": 0,
  "medianDaysToSell": 0,
  "salesByPlatform": [
    {
      "platform": "string",
      "count": 0,
      "revenue": 0
    }
  ],
  "avgSalePriceByPlatform": [
    {
      "platform": "string",
      "avgPrice": 0,
      "count": 0
    }
  ],
  "revenueByDay": [
    {
      "date": "string",
      "revenue": 0,
      "profit": 0,
      "listings": 0
    }
  ],
  "topCategories": [
    {
      "name": "string",
      "count": 0,
      "revenue": 0
    }
  ],
  "topSubcategories": [
    {
      "name": "string",
      "count": 0,
      "revenue": 0
    }
  ],
  "topBrands": [
    {
      "name": "string",
      "count": 0,
      "revenue": 0
    }
  ],
  "top5ItemsByRevenue": [
    {
      "saleId": "string",
      "platform": "string",
      "salePrice": 0,
      "netProfit": 0,
      "revenue": 0,
      "itemTitle": "string",
      "itemImage": "string"
    }
  ],
  "recentSales": [
    {
      "saleId": "string",
      "platform": "string",
      "platformOrderId": "string",
      "detailsPending": true,
      "salePrice": 0,
      "platformFee": 0,
      "shippingCost": 0,
      "costOfGoods": 0,
      "netProfit": 0,
      "itemTitle": "string",
      "itemImage": "string"
    }
  ],
  "availableLabels": [
    "string"
  ],
  "period": {
    "from": "string",
    "to": "string",
    "tz": "string",
    "compare": {
      "from": "string",
      "to": "string"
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
curl -X GET "https://crossly.net/api/v1/analytics/dashboard" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/dashboard', {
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
    "https://crossly.net/api/v1/analytics/dashboard",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/dashboard", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/dashboard');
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

uri = URI('https://crossly.net/api/v1/analytics/dashboard')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/dashboard"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticdashboard](https://crossly.net/docs/ref-getanalyticdashboard). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
