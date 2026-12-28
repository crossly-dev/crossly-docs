<!-- Synced from https://crossly.net/docs/ref-getbooktransaction.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The sale rows behind any P&L line, newest first: gross, refunded, fee and fee source, shipping, COGS, tax collected and net, in cents.

> Read this page on crossly.net: **[crossly.net/docs/ref-getbooktransaction](https://crossly.net/docs/ref-getbooktransaction)**, the always-current version.

## The sale rows behind any P&L line, newest first: gross, refunded, fee and fee source, shipping, COGS, tax collected and net, in cents.

**`GET https://crossly.net/api/v1/books/transactions`** — The sale rows behind any P&L line, newest first: gross, refunded, fee and fee source, shipping, COGS, tax collected and net, in cents.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `year` | query | integer | no | Tax year. Default the current year. |
| `period` | query | string | no | fy = full year (default), ytd, q1-q4, m01-m12. Boundaries are in your tax-profile time zone. |
| `tz` | query | string | no | IANA zone; default your tax profile zone. |
| `platform` | query | string | no | One platform id. |
| `status` | query | string | no | completed = counted in income; pending = details not in yet (no money); default all. |
| `page` | query | integer | no | 1-indexed page. Default 1. |
| `size` | query | integer | no | Rows per page, at most 100. Default 50. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.page` | object | yes |  |
| `data.page.page` | number | yes |  |
| `data.page.size` | number | yes |  |
| `data.page.total` | number | yes |  |
| `data.range` | object | yes |  |
| `data.range.from` | string | yes |  |
| `data.range.to` | string | yes |  |
| `data.range.tz` | string | yes |  |
| `data.totals` | object | yes | Sums over every matching row, not just this page. |
| `data.totals.grossCents` | number | yes |  |
| `data.totals.refundedCents` | number | yes |  |
| `data.totals.feeCents` | number | yes |  |
| `data.totals.cogsCents` | number | yes |  |
| `data.totals.netCents` | number | yes |  |
| `data.rows` | GetBookTransactionResponseDataRows[] | yes |  |
| `data.rows.id` | string | yes |  |
| `data.rows.date` | string | yes | The day this entry is booked on (the method's recognition date). |
| `data.rows.saleDate` | string | yes | The day the sale happened (local), whatever the method. |
| `data.rows.entry` | string | yes | One of: `sale` \| `refund`. |
| `data.rows.platform` | string | yes |  |
| `data.rows.orderId` | string | no |  |
| `data.rows.title` | string | no |  |
| `data.rows.status` | string | yes | One of: `pending` \| `completed` \| `cancelled` \| `refunded`. |
| `data.rows.money` | boolean | yes | True when the row carries money (completed or refunded). |
| `data.rows.grossCents` | number | yes |  |
| `data.rows.refundedCents` | number | yes |  |
| `data.rows.keptCents` | number | yes |  |
| `data.rows.feeCents` | number | yes |  |
| `data.rows.feeSource` | string | no |  |
| `data.rows.shippingCostCents` | number | yes |  |
| `data.rows.shippingChargedCents` | number | yes |  |
| `data.rows.cogsCents` | number | yes |  |
| `data.rows.cogsKnown` | boolean | yes | cost_of_goods was recorded (null means unknown, not 0). |
| `data.rows.fullyRefunded` | boolean | yes |  |
| `data.rows.appShareCents` | number | yes |  |
| `data.rows.taxCollectedCents` | number | yes |  |
| `data.rows.currency` | string | yes |  |
| `data.rows.netCents` | number | yes |  |
| `data.rows.storeId` | string | no | The store it sold in; null/absent = the default store (books/stores.ts storeIdOfSale). |

```json
{
  "data": {
    "page": {
      "page": 0,
      "size": 0,
      "total": 0
    },
    "range": {
      "from": "string",
      "to": "string",
      "tz": "string"
    },
    "totals": {
      "grossCents": 0,
      "refundedCents": 0,
      "feeCents": 0,
      "cogsCents": 0,
      "netCents": 0
    },
    "rows": [
      {
        "id": "string",
        "date": "string",
        "saleDate": "string",
        "entry": "sale",
        "platform": "string",
        "orderId": "string",
        "title": "string",
        "status": "pending",
        "money": true,
        "grossCents": 0,
        "refundedCents": 0,
        "keptCents": 0,
        "feeCents": 0,
        "feeSource": "string",
        "shippingCostCents": 0,
        "shippingChargedCents": 0,
        "cogsCents": 0,
        "cogsKnown": true,
        "fullyRefunded": true,
        "appShareCents": 0,
        "taxCollectedCents": 0,
        "currency": "string",
        "netCents": 0,
        "storeId": "string"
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
curl -X GET "https://crossly.net/api/v1/books/transactions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/books/transactions', {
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
    "https://crossly.net/api/v1/books/transactions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/books/transactions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/books/transactions');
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

uri = URI('https://crossly.net/api/v1/books/transactions')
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
    .uri(URI.create("https://crossly.net/api/v1/books/transactions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getbooktransaction](https://crossly.net/docs/ref-getbooktransaction). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
