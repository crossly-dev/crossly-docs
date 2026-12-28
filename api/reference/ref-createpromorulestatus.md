<!-- Synced from https://crossly.net/docs/ref-createpromorulestatus.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Pause, resume or archive a store promo rule.

> Read this page on crossly.net: **[crossly.net/docs/ref-createpromorulestatus](https://crossly.net/docs/ref-createpromorulestatus)**, the always-current version.

## Pause, resume or archive a store promo rule.

**`POST https://crossly.net/api/v1/promo-rules/{id}/status`** — Pause, resume or archive a store promo rule.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `status` | string | yes | One of: `active` \| `paused` \| `archived`. |

```json
{
  "status": "active"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/promo-rules`.

```json
{
  "data": {
    "storefrontId": "string",
    "source": "string",
    "createdAt": "string",
    "updatedAt": "string",
    "id": "string",
    "name": "string",
    "kind": "tiered_bundle",
    "conditions": {
      "minItems": 0,
      "minSubtotalCents": 0,
      "eligible": {
        "mode": "all",
        "listingIds": [
          "string"
        ],
        "categories": [
          "string"
        ],
        "tags": [
          "string"
        ],
        "brands": [
          "string"
        ],
        "conditions": [
          "string"
        ],
        "collectionIds": [
          "string"
        ],
        "catalogIds": [
          "string"
        ],
        "priceMinCents": 0,
        "priceMaxCents": 0
      }
    },
    "reward": {
      "pctBps": 0,
      "amountCents": 0,
      "freeListingId": "string",
      "cheapestFreeQty": 0,
      "shippingFree": true,
      "tiers": [
        {
          "minItems": 0,
          "pctBps": 0
        }
      ]
    },
    "startsAt": "string",
    "endsAt": "string",
    "stackable": true,
    "priority": 0,
    "status": "active"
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
curl -X POST "https://crossly.net/api/v1/promo-rules/{id}/status" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"status":"active"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/promo-rules/{id}/status', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"status":"active"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/promo-rules/{id}/status",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"status": "active"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/promo-rules/{id}/status", strings.NewReader(`{"status":"active"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/promo-rules/{id}/status');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"status":"active"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/promo-rules/{id}/status')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"status":"active"}'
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
    .uri(URI.create("https://crossly.net/api/v1/promo-rules/{id}/status"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"status\":\"active\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createpromorulestatus](https://crossly.net/docs/ref-createpromorulestatus). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
