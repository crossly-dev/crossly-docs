<!-- Synced from https://crossly.net/docs/ref-updatebookexpense.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change a logged expense.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatebookexpense](https://crossly.net/docs/ref-updatebookexpense)**, the always-current version.

## Change a logged expense.

**`PATCH https://crossly.net/api/v1/books/expenses/{id}`** — Change a logged expense.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes | The expense id. |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `date` | string | no |  |
| `amountCents` | integer | no |  |
| `category` | string | no |  |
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

Fields: as for `200` of `POST /v1/books/expenses`.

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
curl -X PATCH "https://crossly.net/api/v1/books/expenses/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"date":"string","amountCents":0,"category":"string","vendor":"string","description":"string","receiptUrl":"string","recurring":"monthly","recurringUntil":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/books/expenses/{id}', {
  method: 'PATCH',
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
    "PATCH",
    "https://crossly.net/api/v1/books/expenses/{id}",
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/books/expenses/{id}", strings.NewReader(`{"date":"string","amountCents":0,"category":"string","vendor":"string","description":"string","receiptUrl":"string","recurring":"monthly","recurringUntil":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/books/expenses/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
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

uri = URI('https://crossly.net/api/v1/books/expenses/{id}')
req = Net::HTTP::Patch.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/books/expenses/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"date\":\"string\",\"amountCents\":0,\"category\":\"string\",\"vendor\":\"string\",\"description\":\"string\",\"receiptUrl\":\"string\",\"recurring\":\"monthly\",\"recurringUntil\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatebookexpense](https://crossly.net/docs/ref-updatebookexpense). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
