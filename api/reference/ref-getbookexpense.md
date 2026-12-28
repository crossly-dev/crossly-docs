<!-- Synced from https://crossly.net/docs/ref-getbookexpense.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your logged business expenses in a year and period (recurring ones expanded), with their Schedule C category. Amounts in cents.

> Read this page on crossly.net: **[crossly.net/docs/ref-getbookexpense](https://crossly.net/docs/ref-getbookexpense)**, the always-current version.

## Your logged business expenses in a year and period (recurring ones expanded), with their Schedule C category. Amounts in cents.

**`GET https://crossly.net/api/v1/books/expenses`** — Your logged business expenses in a year and period (recurring ones expanded), with their Schedule C category. Amounts in cents.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `year` | query | integer | no | Tax year. Default the current year. |
| `period` | query | string | no | fy = full year (default), ytd, q1-q4, m01-m12. Boundaries are in your tax-profile time zone. |
| `category` | query | string | no | An expense category id, e.g. supplies, postage, software_subscriptions. |
| `page` | query | integer | no | 1-indexed page. Default 1. |
| `size` | query | integer | no | Rows per page, at most 100. Default 25. |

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
| `data.totalCents` | number | yes |  |
| `data.rows` | GetBookExpenseResponseDataRows[] | yes |  |
| `data.rows.occurrences` | number | yes |  |
| `data.rows.amountInRangeCents` | number | yes |  |
| `data.rows.id` | string | yes |  |
| `data.rows.date` | string | yes |  |
| `data.rows.amountCents` | number | yes |  |
| `data.rows.category` | string | yes |  |
| `data.rows.categoryLabel` | string | yes |  |
| `data.rows.scheduleCLine` | string | yes |  |
| `data.rows.vendor` | string | no |  |
| `data.rows.description` | string | no |  |
| `data.rows.receiptUrl` | string | no |  |
| `data.rows.recurring` | string | no | One of: `monthly` \| `yearly`. |
| `data.rows.recurringUntil` | string | no |  |
| `data.rows.source` | string | yes |  |
| `data.rows.sourceRef` | string | no | The charge it came from (a billing charge, an interest movement, a grading order); null for manual rows. |
| `data.rows.sourceLabel` | string | yes | Where it came from in words ("Crossly ads", "Entered by you"). |
| `data.rows.crossly` | boolean | yes | Posted by Crossly for its own charge (audit4 D4): read-only, shown with a Crossly badge. |
| `data.rows.possibleDuplicateOf` | object | no | On a new manual expense: a Crossly-posted row it may duplicate (same amount within 3 days). |
| `data.rows.createdAt` | string | no |  |
| `data.rows.updatedAt` | string | no |  |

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
    "totalCents": 0,
    "rows": [
      {
        "occurrences": 0,
        "amountInRangeCents": 0,
        "id": "string",
        "date": "string",
        "amountCents": 0,
        "category": "string",
        "categoryLabel": "string",
        "scheduleCLine": "string",
        "vendor": "string",
        "description": "string",
        "receiptUrl": "string",
        "recurring": "monthly",
        "recurringUntil": "string",
        "source": "string",
        "sourceRef": "string",
        "sourceLabel": "string",
        "crossly": true,
        "possibleDuplicateOf": {
          "id": "string",
          "date": "string",
          "sourceLabel": "string",
          "description": "string"
        },
        "createdAt": "string",
        "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/books/expenses" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/books/expenses', {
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
    "https://crossly.net/api/v1/books/expenses",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/books/expenses", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/books/expenses');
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

uri = URI('https://crossly.net/api/v1/books/expenses')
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
    .uri(URI.create("https://crossly.net/api/v1/books/expenses"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getbookexpense](https://crossly.net/docs/ref-getbookexpense). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
