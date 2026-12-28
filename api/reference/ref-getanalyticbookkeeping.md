<!-- Synced from https://crossly.net/docs/ref-getanalyticbookkeeping.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Monthly P&L + per-platform breakdown for a calendar year.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticbookkeeping](https://crossly.net/docs/ref-getanalyticbookkeeping)**, the always-current version.

## Monthly P&L + per-platform breakdown for a calendar year.

**`GET https://crossly.net/api/v1/analytics/bookkeeping`** — Monthly P&L + per-platform breakdown for a calendar year.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `year` | query | number | no |  |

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
| `monthlyPL.otherExpenses` | number | yes | Mileage and manual expenses. |
| `monthlyPL.netProfit` | number | yes |  |
| `annualTotals` | object | yes |  |
| `annualTotals.grossSales` | number | yes |  |
| `annualTotals.refunds` | number | yes |  |
| `annualTotals.revenue` | number | yes |  |
| `annualTotals.cogs` | number | yes |  |
| `annualTotals.platformFees` | number | yes |  |
| `annualTotals.shippingCosts` | number | yes |  |
| `annualTotals.mileage` | number | yes |  |
| `annualTotals.otherExpenses` | number | yes |  |
| `annualTotals.netProfit` | number | yes |  |
| `platformBreakdown` | GetAnalyticBookkeepingResponsePlatformBreakdown[] | yes |  |
| `platformBreakdown.platform` | string | yes |  |
| `platformBreakdown.revenue` | number | yes |  |
| `platformBreakdown.count` | number | yes |  |
| `platformBreakdown.platformFees` | number | yes |  |
| `platformBreakdown.netProfit` | number | yes |  |
| `platformBreakdown.refunds` | number | yes |  |
| `platformBreakdown.taxCollected` | number | yes |  |
| `pendingDetailsCount` | number | yes | Sales of the year whose price and buyer are not known yet: in no line above. "N sales pending details". |
| `tz` | string | yes | The books timezone the year was cut in. |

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
      "otherExpenses": 0,
      "netProfit": 0
    }
  ],
  "annualTotals": {
    "grossSales": 0,
    "refunds": 0,
    "revenue": 0,
    "cogs": 0,
    "platformFees": 0,
    "shippingCosts": 0,
    "mileage": 0,
    "otherExpenses": 0,
    "netProfit": 0
  },
  "platformBreakdown": [
    {
      "platform": "string",
      "revenue": 0,
      "count": 0,
      "platformFees": 0,
      "netProfit": 0,
      "refunds": 0,
      "taxCollected": 0
    }
  ],
  "pendingDetailsCount": 0,
  "tz": "string"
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

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticbookkeeping](https://crossly.net/docs/ref-getanalyticbookkeeping). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
