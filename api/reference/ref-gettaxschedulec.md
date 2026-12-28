<!-- Synced from https://crossly.net/docs/ref-gettaxschedulec.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Schedule C JSON for a tax year (default the current year), from the same P&L as GET /v1/books: line 1 gross receipts before refunds, line 2 refunds, COGS in Part III, completed sales only. GET /v1/books has the full P&L by period.

> Read this page on crossly.net: **[crossly.net/docs/ref-gettaxschedulec](https://crossly.net/docs/ref-gettaxschedulec)**, the always-current version.

## Schedule C JSON for a tax year (default the current year), from the same P&L as GET /v1/books: line 1 gross receipts before refunds, line 2 refunds, COGS in Part III, completed sales only. GET /v1/books has the full P&L by period.

**`GET https://crossly.net/api/v1/tax/schedule-c`** — Schedule C JSON for a tax year (default the current year), from the same P&L as GET /v1/books: line 1 gross receipts before refunds, line 2 refunds, COGS in Part III, completed sales only. GET /v1/books has the full P&L by period.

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
| `businessName` | string | no |  |
| `ein` | string | no |  |
| `address` | string | no |  |
| `accountingMethod` | string | yes | Line F, the accounting method the books (and so every line) are kept on. One of: `cash` \| `accrual`. |
| `grossReceipts` | number | yes | Line 1: sales, rental income and tips. |
| `returnsAndAllowances` | number | yes |  |
| `netSales` | number | yes |  |
| `otherIncome` | number | yes | Line 6: rental deposits kept (damage claims recovered, deposits forfeited). |
| `expenses` | object | yes |  |
| `expenses.platformFees` | number | yes |  |
| `expenses.shippingExpenses` | number | yes |  |
| `expenses.costOfGoodsSold` | number | yes |  |
| `expenses.carAndTruckMileage` | number | yes |  |
| `expenses.carAndTruckMiles` | number | yes |  |
| `expenses.otherExpenses` | number | yes | Every manual expense category (EXPENSE_CATEGORIES), deductible amounts. |
| `totalExpenses` | number | yes | Line 28. Part II only: cost of goods is line 4, not an expense. |
| `netProfit` | number | yes | Line 31. |
| `partII` | GetTaxScheduleCResponsePartII[] | yes | Part II, only lines with an amount, in form order. |
| `partII.line` | string | yes |  |
| `partII.label` | string | yes |  |
| `partII.amount` | number | yes |  |
| `partII.parts` | object[] | yes | What makes up the line (e.g. "Marketplace fees", "Postage and shipping labels"). |
| `partIII` | object | yes | Part III: lines 35, 36, 41, 42 (null = unknown, never 0). Line 4 = line42CostOfGoodsSold. |
| `partIII.line35BeginningInventory` | number | no |  |
| `partIII.line36Purchases` | number | yes |  |
| `partIII.line41EndingInventory` | number | no |  |
| `partIII.line42CostOfGoodsSold` | number | yes | What the books deduct, = line 4: accrual Σ cost of the units sold + write-offs; cash the inventory bought. |
| `partIII.derivedCostOfGoodsSold` | number | no | Lines 35 + 36 − 41 when both snapshots exist, for comparison. |
| `partIII.soldWithoutCost` | number | yes |  |
| `partIII.snapshotCoverage` | object | yes |  |
| `partIII.snapshotCoverage.beginning` | string | no |  |
| `partIII.snapshotCoverage.ending` | string | no |  |
| `cents` | object | yes | The same figures in integer cents. |
| `cents.line1` | number | yes |  |
| `cents.line2` | number | yes |  |
| `cents.line3` | number | yes |  |
| `cents.line4` | number | yes |  |
| `cents.line5` | number | yes |  |
| `cents.line6` | number | yes |  |
| `cents.line7` | number | yes | Line 5 + line 6. |
| `cents.line28` | number | yes |  |
| `cents.line31` | number | yes |  |
| `counts` | object | yes |  |
| `counts.sales` | number | yes |  |
| `counts.refunds` | number | yes |  |
| `counts.mileageEntries` | number | yes |  |

```json
{
  "year": 0,
  "businessName": "string",
  "ein": "string",
  "address": "string",
  "accountingMethod": "cash",
  "grossReceipts": 0,
  "returnsAndAllowances": 0,
  "netSales": 0,
  "otherIncome": 0,
  "expenses": {
    "platformFees": 0,
    "shippingExpenses": 0,
    "costOfGoodsSold": 0,
    "carAndTruckMileage": 0,
    "carAndTruckMiles": 0,
    "otherExpenses": 0
  },
  "totalExpenses": 0,
  "netProfit": 0,
  "partII": [
    {
      "line": "string",
      "label": "string",
      "amount": 0,
      "parts": [
        {}
      ]
    }
  ],
  "partIII": {
    "line35BeginningInventory": 0,
    "line36Purchases": 0,
    "line41EndingInventory": 0,
    "line42CostOfGoodsSold": 0,
    "derivedCostOfGoodsSold": 0,
    "soldWithoutCost": 0,
    "snapshotCoverage": {
      "beginning": "string",
      "ending": "string"
    }
  },
  "cents": {
    "line1": 0,
    "line2": 0,
    "line3": 0,
    "line4": 0,
    "line5": 0,
    "line6": 0,
    "line7": 0,
    "line28": 0,
    "line31": 0
  },
  "counts": {
    "sales": 0,
    "refunds": 0,
    "mileageEntries": 0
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
curl -X GET "https://crossly.net/api/v1/tax/schedule-c" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/tax/schedule-c', {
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
    "https://crossly.net/api/v1/tax/schedule-c",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/tax/schedule-c", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/tax/schedule-c');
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

uri = URI('https://crossly.net/api/v1/tax/schedule-c')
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
    .uri(URI.create("https://crossly.net/api/v1/tax/schedule-c"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-gettaxschedulec](https://crossly.net/docs/ref-gettaxschedulec). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
