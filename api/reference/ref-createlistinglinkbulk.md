<!-- Synced from https://crossly.net/docs/ref-createlistinglinkbulk.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Link up to 100 live marketplace listings. Each item succeeds or fails on its own; re-sending is safe.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistinglinkbulk](https://crossly.net/docs/ref-createlistinglinkbulk)**, the always-current version.

## Link up to 100 live marketplace listings. Each item succeeds or fails on its own; re-sending is safe.

**`POST https://crossly.net/api/v1/listings/link/bulk`** — Link up to 100 live marketplace listings. Each item succeeds or fails on its own; re-sending is safe.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | CreateListingLinkRequest[] | yes |  |
| `items.platform` | string | yes |  |
| `items.externalId` | string | yes |  |
| `items.crosslyListingId` | string | no |  |
| `items.snapshot` | object | no |  |
| `items.snapshot.title` | string | yes |  |
| `items.snapshot.price` | number | yes |  |
| `items.snapshot.quantity` | number | yes |  |
| `items.snapshot.status` | string | yes | One of: `active` \| `sold` \| `ended`. |
| `items.snapshot.currency` | string | no |  |
| `items.snapshot.url` | string | no |  |
| `items.snapshot.images` | string[] | no |  |
| `items.snapshot.description` | string | no |  |
| `items.snapshot.sku` | string | no |  |
| `items.snapshot.identifiers` | object | no |  |
| `items.snapshot.condition` | string | no |  |
| `items.snapshot.brand` | string | no |  |
| `items.snapshot.categoryId` | string | no |  |
| `items.sequence` | number | no |  |

```json
{
  "items": [
    {
      "platform": "string",
      "externalId": "string",
      "crosslyListingId": "string",
      "snapshot": {
        "title": "string",
        "price": 0,
        "quantity": 0,
        "status": "active",
        "currency": "string",
        "url": "string",
        "images": [
          "string"
        ],
        "description": "string",
        "sku": "string",
        "identifiers": {},
        "condition": "string",
        "brand": "string",
        "categoryId": "string"
      },
      "sequence": 0
    }
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object[] | yes |  |
| `meta` | object | yes |  |
| `meta.linked` | number | yes |  |
| `meta.alreadyLinked` | number | yes |  |
| `meta.failed` | number | yes |  |

```json
{
  "data": [
    {}
  ],
  "meta": {
    "linked": 0,
    "alreadyLinked": 0,
    "failed": 0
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
curl -X POST "https://crossly.net/api/v1/listings/link/bulk" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"items":[{"platform":"string","externalId":"string","crosslyListingId":"string","snapshot":{"title":"string","price":0,"quantity":0,"status":"active","currency":"string","url":"string","images":["string"],"description":"string","sku":"string","identifiers":{},"condition":"string","brand":"string","categoryId":"string"},"sequence":0}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/link/bulk', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"items":[{"platform":"string","externalId":"string","crosslyListingId":"string","snapshot":{"title":"string","price":0,"quantity":0,"status":"active","currency":"string","url":"string","images":["string"],"description":"string","sku":"string","identifiers":{},"condition":"string","brand":"string","categoryId":"string"},"sequence":0}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/link/bulk",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"items": [{"platform": "string", "externalId": "string", "crosslyListingId": "string", "snapshot": {"title": "string", "price": 0, "quantity": 0, "status": "active", "currency": "string", "url": "string", "images": ["string"], "description": "string", "sku": "string", "identifiers": {}, "condition": "string", "brand": "string", "categoryId": "string"}, "sequence": 0}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/link/bulk", strings.NewReader(`{"items":[{"platform":"string","externalId":"string","crosslyListingId":"string","snapshot":{"title":"string","price":0,"quantity":0,"status":"active","currency":"string","url":"string","images":["string"],"description":"string","sku":"string","identifiers":{},"condition":"string","brand":"string","categoryId":"string"},"sequence":0}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/link/bulk');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"items":[{"platform":"string","externalId":"string","crosslyListingId":"string","snapshot":{"title":"string","price":0,"quantity":0,"status":"active","currency":"string","url":"string","images":["string"],"description":"string","sku":"string","identifiers":{},"condition":"string","brand":"string","categoryId":"string"},"sequence":0}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/link/bulk')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"items":[{"platform":"string","externalId":"string","crosslyListingId":"string","snapshot":{"title":"string","price":0,"quantity":0,"status":"active","currency":"string","url":"string","images":["string"],"description":"string","sku":"string","identifiers":{},"condition":"string","brand":"string","categoryId":"string"},"sequence":0}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/link/bulk"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"items\":[{\"platform\":\"string\",\"externalId\":\"string\",\"crosslyListingId\":\"string\",\"snapshot\":{\"title\":\"string\",\"price\":0,\"quantity\":0,\"status\":\"active\",\"currency\":\"string\",\"url\":\"string\",\"images\":[\"string\"],\"description\":\"string\",\"sku\":\"string\",\"identifiers\":{},\"condition\":\"string\",\"brand\":\"string\",\"categoryId\":\"string\"},\"sequence\":0}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistinglinkbulk](https://crossly.net/docs/ref-createlistinglinkbulk). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
