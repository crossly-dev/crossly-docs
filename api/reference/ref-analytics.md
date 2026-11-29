<!-- Synced from https://crossly.net/docs/ref-analytics.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Analytics

> Read this page on crossly.net: **[crossly.net/docs/ref-analytics](https://crossly.net/docs/ref-analytics)**, the always-current version.

## Headline KPIs for the last N days.

**`GET https://crossly.net/api/v1/analytics/summary`** — Headline KPIs for the last N days.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `days` | query | integer | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sales` | number | yes |  |
| `revenue` | number | yes |  |
| `fees` | number | yes |  |
| `pendingDetailsCount` | number | yes |  |
| `days` | number | yes |  |

```json
{
  "sales": 0,
  "revenue": 0,
  "fees": 0,
  "pendingDetailsCount": 0,
  "days": 0
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/analytics/summary" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/summary', {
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
    "https://crossly.net/api/v1/analytics/summary",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/summary", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/summary');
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

uri = URI('https://crossly.net/api/v1/analytics/summary')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/summary"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Sales + revenue grouped by platform for the last N days.

**`GET https://crossly.net/api/v1/analytics/by-platform`** — Sales + revenue grouped by platform for the last N days.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `days` | number | yes |  |
| `breakdown` | GetAnalyticByPlatformResponseBreakdown[] | yes |  |
| `breakdown.platform` | string | yes |  |
| `breakdown.sales` | number | yes |  |
| `breakdown.revenue` | number | yes |  |
| `breakdown.fees` | number | yes |  |
| `breakdown.netProfit` | number | yes |  |
| `breakdown.pendingDetailsCount` | number | yes |  |

```json
{
  "days": 0,
  "breakdown": [
    {
      "platform": "string",
      "sales": 0,
      "revenue": 0,
      "fees": 0,
      "netProfit": 0,
      "pendingDetailsCount": 0
    }
  ]
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/analytics/by-platform" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/by-platform', {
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
    "https://crossly.net/api/v1/analytics/by-platform",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/by-platform", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/by-platform');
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

uri = URI('https://crossly.net/api/v1/analytics/by-platform')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/by-platform"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Daily sales + revenue series for the last N days.

**`GET https://crossly.net/api/v1/analytics/timeseries`** — Daily sales + revenue series for the last N days.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `days` | number | yes |  |
| `series` | GetAnalyticTimeseryResponseSeries[] | yes |  |
| `series.day` | string | yes |  |
| `series.sales` | number | yes |  |
| `series.revenue` | number | yes |  |

```json
{
  "days": 0,
  "series": [
    {
      "day": "string",
      "sales": 0,
      "revenue": 0
    }
  ]
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/analytics/timeseries" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/timeseries', {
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
    "https://crossly.net/api/v1/analytics/timeseries",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/timeseries", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/timeseries');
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

uri = URI('https://crossly.net/api/v1/analytics/timeseries')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/timeseries"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Composite dashboard: KPIs + breakdowns + recent activity.

**`GET https://crossly.net/api/v1/analytics/dashboard`** — Composite dashboard: KPIs + breakdowns + recent activity.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `revenue` | object | yes |  |
| `revenue.current` | number | yes |  |
| `revenue.previous` | number | yes |  |
| `revenue.pctChange` | number | no |  |
| `profit` | object | yes |  |
| `profit.current` | number | yes |  |
| `profit.previous` | number | yes |  |
| `profit.pctChange` | number | no |  |
| `soldItemsCount` | object | yes |  |
| `soldItemsCount.current` | number | yes |  |
| `soldItemsCount.previous` | number | yes |  |
| `soldItemsCount.pctChange` | number | no |  |
| `pendingDetailsCount` | number | yes | "N sales pending details": in the period, not in revenue/profit/avg. |
| `cancelledCount` | object | yes |  |
| `cancelledCount.current` | number | yes |  |
| `cancelledCount.previous` | number | yes |  |
| `cancelledCount.pctChange` | number | no |  |
| `cancelRate` | object | yes |  |
| `cancelRate.current` | number | yes |  |
| `cancelRate.previous` | number | yes |  |
| `refundedAmount` | object | yes |  |
| `refundedAmount.current` | number | yes |  |
| `refundedAmount.previous` | number | yes |  |
| `refundedAmount.pctChange` | number | no |  |
| `refundedCount` | object | yes |  |
| `refundedCount.current` | number | yes |  |
| `refundedCount.previous` | number | yes |  |
| `refundedCount.pctChange` | number | no |  |
| `listedItemsCount` | object | yes |  |
| `listedItemsCount.current` | number | yes |  |
| `listedItemsCount.previous` | number | yes |  |
| `listedItemsCount.pctChange` | number | no |  |
| `avgSalePrice` | object | yes |  |
| `avgSalePrice.current` | number | yes |  |
| `avgSalePrice.previous` | number | yes |  |
| `avgSalePrice.pctChange` | number | no |  |
| `sellThroughRate` | number | no |  |
| `sellThrough` | object | yes | The context the bare rate can't carry. `tooYoungToJudge` is the important one: a cohort measured the day its window closed has had no time to sell, and a low number there means "wait", not "bad buys" — a seller acting on it would stop sourcing for no reason. |
| `sellThrough.rate` | number | no |  |
| `sellThrough.cohortSize` | number | yes |  |
| `sellThrough.cohortSold` | number | yes |  |
| `sellThrough.maturityDays` | number | yes |  |
| `sellThrough.tooYoungToJudge` | boolean | yes |  |
| `avgDaysToSell` | number | no |  |
| `salesByPlatform` | GetAnalyticDashboardResponseSalesByPlatform[] | yes |  |
| `salesByPlatform.platform` | string | yes |  |
| `salesByPlatform.count` | string | yes |  |
| `salesByPlatform.revenue` | number | yes |  |
| `avgSalePriceByPlatform` | GetAnalyticDashboardResponseAvgSalePriceByPlatform[] | yes |  |
| `avgSalePriceByPlatform.platform` | string | yes |  |
| `avgSalePriceByPlatform.avgPrice` | number | yes |  |
| `avgSalePriceByPlatform.count` | string | yes |  |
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
| `top5ItemsByRevenue.detectedAt` | string | yes |  |
| `top5ItemsByRevenue.itemTitle` | string | no |  |
| `top5ItemsByRevenue.itemImage` | string | yes |  |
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
| `recentSales.detectedBy` | string | yes |  |
| `recentSales.detectedAt` | string | yes |  |
| `recentSales.itemTitle` | string | no |  |
| `recentSales.itemImage` | string | yes |  |
| `availableLabels` | string[] | yes |  |

```json
{
  "revenue": {
    "current": 0,
    "previous": 0,
    "pctChange": 0
  },
  "profit": {
    "current": 0,
    "previous": 0,
    "pctChange": 0
  },
  "soldItemsCount": {
    "current": 0,
    "previous": 0,
    "pctChange": 0
  },
  "pendingDetailsCount": 0,
  "cancelledCount": {
    "current": 0,
    "previous": 0,
    "pctChange": 0
  },
  "cancelRate": {
    "current": 0,
    "previous": 0
  },
  "refundedAmount": {
    "current": 0,
    "previous": 0,
    "pctChange": 0
  },
  "refundedCount": {
    "current": 0,
    "previous": 0,
    "pctChange": 0
  },
  "listedItemsCount": {
    "current": 0,
    "previous": 0,
    "pctChange": 0
  },
  "avgSalePrice": {
    "current": 0,
    "previous": 0,
    "pctChange": 0
  },
  "sellThroughRate": 0,
  "sellThrough": {
    "rate": 0,
    "cohortSize": 0,
    "cohortSold": 0,
    "maturityDays": 0,
    "tooYoungToJudge": true
  },
  "avgDaysToSell": 0,
  "salesByPlatform": [
    {
      "platform": "string",
      "count": "string",
      "revenue": 0
    }
  ],
  "avgSalePriceByPlatform": [
    {
      "platform": "string",
      "avgPrice": 0,
      "count": "string"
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
      "detectedAt": "2024-01-01T00:00:00Z",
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
      "detectedBy": "string",
      "detectedAt": "2024-01-01T00:00:00Z",
      "itemTitle": "string",
      "itemImage": "string"
    }
  ],
  "availableLabels": [
    "string"
  ]
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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

## Today's checklist + 14-day activity streak.

**`GET https://crossly.net/api/v1/analytics/today`** — Today's checklist + 14-day activity streak.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `checklist` | object | yes |  |
| `checklist.ordersToShip` | number | yes |  |
| `checklist.unreadMessages` | number | yes |  |
| `checklist.listingsStaleEnoughToRelist` | number | yes |  |
| `checklist.draftsWaiting` | number | yes |  |
| `streak` | object | yes |  |
| `streak.current` | number | yes |  |
| `streak.longest` | number | yes |  |
| `streak.lastActiveDate` | string | no |  |
| `activitySparkline` | number[] | yes |  |
| `inbox` | object | yes |  |
| `inbox.unread` | number | yes | Unread conversations + unopened offers — the Unread tab's rows (services/inbox/attention.ts). |
| `inbox.awaitingReply` | number | yes | Threads and offers waiting on the seller — the Needs reply tab's rows. |
| `inbox.medianResponseHours` | number | no | Median hours from a buyer's question to the seller's reply, last 90 days; null below MIN_ANSWERED. |
| `inbox.answered` | number | yes | Questions answered in the window (the median's sample). |

```json
{
  "checklist": {
    "ordersToShip": 0,
    "unreadMessages": 0,
    "listingsStaleEnoughToRelist": 0,
    "draftsWaiting": 0
  },
  "streak": {
    "current": 0,
    "longest": 0,
    "lastActiveDate": "string"
  },
  "activitySparkline": [
    0
  ],
  "inbox": {
    "unread": 0,
    "awaitingReply": 0,
    "medianResponseHours": 0,
    "answered": 0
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/analytics/today" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/today', {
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
    "https://crossly.net/api/v1/analytics/today",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/today", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/today');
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

uri = URI('https://crossly.net/api/v1/analytics/today')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/today"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Per-item P&L for sold inventory.

**`GET https://crossly.net/api/v1/analytics/items`** — Per-item P&L for sold inventory.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | GetAnalyticItemResponseItems[] | yes |  |
| `items.saleId` | string | yes |  |
| `items.platform` | string | yes |  |
| `items.platformOrderId` | string | no |  |
| `items.itemTitle` | string | no |  |
| `items.itemBrand` | string | no |  |
| `items.itemSku` | string | no |  |
| `items.detailsPending` | boolean | yes |  |
| `items.salePrice` | number | no |  |
| `items.platformFee` | number | no |  |
| `items.shippingCost` | number | no |  |
| `items.costOfGoods` | number | no |  |
| `items.netProfit` | number | no |  |
| `items.marginPct` | number | yes |  |
| `items.daysToSell` | number | no |  |
| `items.detectedAt` | string | yes |  |
| `total` | number | yes |  |
| `page` | number | yes |  |
| `limit` | number | yes |  |

```json
{
  "items": [
    {
      "saleId": "string",
      "platform": "string",
      "platformOrderId": "string",
      "itemTitle": "string",
      "itemBrand": "string",
      "itemSku": "string",
      "detailsPending": true,
      "salePrice": 0,
      "platformFee": 0,
      "shippingCost": 0,
      "costOfGoods": 0,
      "netProfit": 0,
      "marginPct": 0,
      "daysToSell": 0,
      "detectedAt": "2024-01-01T00:00:00Z"
    }
  ],
  "total": 0,
  "page": 0,
  "limit": 0
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/analytics/items" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/items', {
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
    "https://crossly.net/api/v1/analytics/items",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/items", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/items');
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

uri = URI('https://crossly.net/api/v1/analytics/items')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/items"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Monthly P&L + per-platform breakdown for a calendar year.

**`GET https://crossly.net/api/v1/analytics/bookkeeping`** — Monthly P&L + per-platform breakdown for a calendar year.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `year` | number | yes |  |
| `monthlyPL` | GetAnalyticBookkeepingResponseMonthlyPL[] | yes |  |
| `monthlyPL.month` | number | yes |  |
| `monthlyPL.revenue` | number | yes |  |
| `monthlyPL.cogs` | number | yes |  |
| `monthlyPL.platformFees` | number | yes |  |
| `monthlyPL.shippingCosts` | number | yes |  |
| `monthlyPL.netProfit` | number | yes |  |
| `annualTotals` | object | yes |  |
| `annualTotals.revenue` | number | yes |  |
| `annualTotals.cogs` | number | yes |  |
| `annualTotals.platformFees` | number | yes |  |
| `annualTotals.shippingCosts` | number | yes |  |
| `annualTotals.netProfit` | number | yes |  |
| `platformBreakdown` | GetAnalyticBookkeepingResponsePlatformBreakdown[] | yes |  |
| `platformBreakdown.platform` | string | yes |  |
| `platformBreakdown.revenue` | number | yes |  |
| `platformBreakdown.count` | number | yes |  |
| `platformBreakdown.platformFees` | number | yes |  |
| `platformBreakdown.netProfit` | number | yes |  |
| `pendingDetailsCount` | number | yes | Sales of the year whose price and buyer are not known yet (migration 1004): in no line above. Shown as "N sales pending details". |

```json
{
  "year": 0,
  "monthlyPL": [
    {
      "month": 0,
      "revenue": 0,
      "cogs": 0,
      "platformFees": 0,
      "shippingCosts": 0,
      "netProfit": 0
    }
  ],
  "annualTotals": {
    "revenue": 0,
    "cogs": 0,
    "platformFees": 0,
    "shippingCosts": 0,
    "netProfit": 0
  },
  "platformBreakdown": [
    {
      "platform": "string",
      "revenue": 0,
      "count": 0,
      "platformFees": 0,
      "netProfit": 0
    }
  ],
  "pendingDetailsCount": 0
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/analytics/bookkeeping" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/bookkeeping', {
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
    "https://crossly.net/api/v1/analytics/bookkeeping",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/bookkeeping", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/bookkeeping');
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

uri = URI('https://crossly.net/api/v1/analytics/bookkeeping')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/bookkeeping"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Platform velocity + margin insight (90-day window).

**`GET https://crossly.net/api/v1/insights/by-platform`** — Platform velocity + margin insight (90-day window).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListInsightByPlatformItem[] | yes | The rows. |
| `data.platform` | string | yes |  |
| `data.sales` | string | yes |  |
| `data.gross_cents` | string | yes |  |
| `data.avg_days_to_sale` | number | yes |  |
| `data.avg_sale_cents` | number | yes |  |
| `data.net_cents` | string | yes |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "platform": "string",
      "sales": "string",
      "gross_cents": "string",
      "avg_days_to_sale": 0,
      "avg_sale_cents": 0,
      "net_cents": "string"
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/insights/by-platform" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/insights/by-platform', {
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
    "https://crossly.net/api/v1/insights/by-platform",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/insights/by-platform", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/insights/by-platform');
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

uri = URI('https://crossly.net/api/v1/insights/by-platform')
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
    .uri(URI.create("https://crossly.net/api/v1/insights/by-platform"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-analytics](https://crossly.net/docs/ref-analytics). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
