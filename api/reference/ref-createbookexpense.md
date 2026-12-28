<!-- Synced from https://crossly.net/docs/ref-createbookexpense.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Log a business expense: date, amountCents, a Schedule C category, vendor, description, receipt link, optionally recurring monthly or yearly.

> Read this page on crossly.net: **[crossly.net/docs/ref-createbookexpense](https://crossly.net/docs/ref-createbookexpense)**, the always-current version.

## Log a business expense: date, amountCents, a Schedule C category, vendor, description, receipt link, optionally recurring monthly or yearly.

**`POST https://crossly.net/api/v1/books/expenses`** — Log a business expense: date, amountCents, a Schedule C category, vendor, description, receipt link, optionally recurring monthly or yearly.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `date` | string | yes |  |
| `amountCents` | integer | yes |  |
| `category` | string | yes |  |
| `vendor` | string | no |  |
| `description` | string | no |  |
| `receiptUrl` | string | no |  |
| `recurring` | string | no | One of: `monthly` \| `yearly`. |
| `recurringUntil` | string | no |  |

```json
{
  "date": "string",
  "amountCents": 0,
  "category": "string",
  "vendor": "string",
  "description": "string",
  "receiptUrl": "string",
  "recurring": "monthly",
  "recurringUntil": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.date` | string | yes |  |
| `data.amountCents` | number | yes |  |
| `data.category` | string | yes |  |
| `data.categoryLabel` | string | yes |  |
| `data.scheduleCLine` | string | yes |  |
| `data.vendor` | string | no |  |
| `data.description` | string | no |  |
| `data.receiptUrl` | string | no |  |
| `data.recurring` | string | no | One of: `monthly` \| `yearly`. |
| `data.recurringUntil` | string | no |  |
| `data.source` | string | yes |  |
| `data.sourceRef` | string | no | The charge it came from (a billing charge, an interest movement, a grading order); null for manual rows. |
| `data.sourceLabel` | string | yes | Where it came from in words ("Crossly ads", "Entered by you"). |
| `data.crossly` | boolean | yes | Posted by Crossly for its own charge (audit4 D4): read-only, shown with a Crossly badge. |
| `data.possibleDuplicateOf` | object | no | On a new manual expense: a Crossly-posted row it may duplicate (same amount within 3 days). |
| `data.possibleDuplicateOf.id` | string | yes |  |
| `data.possibleDuplicateOf.date` | string | yes |  |
| `data.possibleDuplicateOf.sourceLabel` | string | yes |  |
| `data.possibleDuplicateOf.description` | string | no |  |
| `data.createdAt` | string | no |  |
| `data.updatedAt` | string | no |  |
| `data.occurrences` | number | no | In a listed window: how many times it occurs there and what that totals. |
| `data.amountInRangeCents` | number | no |  |

```json
{
  "data": {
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
    "updatedAt": "string",
    "occurrences": 0,
    "amountInRangeCents": 0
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
curl -X POST "https://crossly.net/api/v1/books/expenses" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"date":"string","amountCents":0,"category":"string","vendor":"string","description":"string","receiptUrl":"string","recurring":"monthly","recurringUntil":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/books/expenses', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"date":"string","amountCents":0,"category":"string","vendor":"string","description":"string","receiptUrl":"string","recurring":"monthly","recurringUntil":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/books/expenses",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"date": "string", "amountCents": 0, "category": "string", "vendor": "string", "description": "string", "receiptUrl": "string", "recurring": "monthly", "recurringUntil": "string"},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/books/expenses", strings.NewReader(`{"date":"string","amountCents":0,"category":"string","vendor":"string","description":"string","receiptUrl":"string","recurring":"monthly","recurringUntil":"string"}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"date":"string","amountCents":0,"category":"string","vendor":"string","description":"string","receiptUrl":"string","recurring":"monthly","recurringUntil":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/books/expenses')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"date":"string","amountCents":0,"category":"string","vendor":"string","description":"string","receiptUrl":"string","recurring":"monthly","recurringUntil":"string"}'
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
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"date\":\"string\",\"amountCents\":0,\"category\":\"string\",\"vendor\":\"string\",\"description\":\"string\",\"receiptUrl\":\"string\",\"recurring\":\"monthly\",\"recurringUntil\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createbookexpense](https://crossly.net/docs/ref-createbookexpense). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
