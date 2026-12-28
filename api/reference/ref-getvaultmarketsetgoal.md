<!-- Synced from https://crossly.net/docs/ref-getvaultmarketsetgoal.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One set goal: every piece in the set order, held (with the vault unit) or missing (with the cheapest marked book key that meets the target and its mark), the conditions and grades seen, and the working basket bid with its legs.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketsetgoal](https://crossly.net/docs/ref-getvaultmarketsetgoal)**, the always-current version.

## One set goal: every piece in the set order, held (with the vault unit) or missing (with the cheapest marked book key that meets the target and its mark), the conditions and grades seen, and the working basket bid with its legs.

**`GET https://crossly.net/api/v1/vault-markets/set-goals/{id}`** — One set goal: every piece in the set order, held (with the vault unit) or missing (with the cheapest marked book key that meets the target and its mark), the conditions and grades seen, and the working basket bid with its legs.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/vault-markets/set-goals`.

```json
{
  "options": {
    "conditions": [
      "string"
    ],
    "grades": [
      "string"
    ]
  },
  "status": "active",
  "id": "string",
  "createdAt": "string",
  "category": "string",
  "title": "string",
  "target": {
    "text": "string",
    "condition": "string",
    "gradeMode": "any",
    "gradeKey": "string"
  },
  "completedAt": "string",
  "total": 0,
  "href": "string",
  "brandSlug": "string",
  "progress": "string",
  "missing": 0,
  "held": 0,
  "modelSlug": "string",
  "basket": {
    "id": "string",
    "goalId": "string",
    "clientBasketId": "string",
    "status": "completed",
    "endReason": "string",
    "budgetCents": 0,
    "maxBpsOverMark": 0,
    "feeBoundBps": 0,
    "funding": "card",
    "source": "string",
    "committedCents": 0,
    "spentCents": 0,
    "leftCents": 0,
    "counts": {
      "working": 0,
      "filled": 0,
      "cancelled": 0,
      "rejected": 0
    },
    "createdAt": "string",
    "endedAt": "string",
    "legs": [
      {
        "id": "string",
        "skuId": "string",
        "title": "string",
        "bookKey": "string",
        "markCents": 0,
        "limitCents": 0,
        "orderId": "string",
        "status": "pending",
        "error": "string",
        "filledCents": 0
      }
    ]
  },
  "pieces": [
    {
      "number": 0,
      "held": true,
      "units": 0,
      "onShelf": true,
      "vaultItemId": "string",
      "bid": {
        "bookKey": "string",
        "markCents": 0,
        "quality": "string"
      },
      "skuId": "string",
      "title": "string",
      "imageUrl": "string"
    }
  ],
  "complete": true,
  "setFound": true,
  "priced": 0,
  "missingMarkCents": 0,
  "tooBig": true,
  "cardSetHref": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/set-goals/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/set-goals/{id}', {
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
    "https://crossly.net/api/v1/vault-markets/set-goals/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/set-goals/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/set-goals/{id}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/set-goals/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/set-goals/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketsetgoal](https://crossly.net/docs/ref-getvaultmarketsetgoal). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
