<!-- Synced from https://crossly.net/docs/ref-createsandboxreset.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Restore the sandbox seller to its seed. Your grant and webhook subscriptions are kept.

> Read this page on crossly.net: **[crossly.net/docs/ref-createsandboxreset](https://crossly.net/docs/ref-createsandboxreset)**, the always-current version.

## Restore the sandbox seller to its seed. Your grant and webhook subscriptions are kept.

**`POST https://crossly.net/api/v1/sandbox/reset`** — Restore the sandbox seller to its seed. Your grant and webhook subscriptions are kept.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `seller` | object | yes |  |
| `seller.id` | string | yes |  |
| `seller.label` | string | yes |  |
| `seller.email` | string | yes |  |
| `seller.seedVersion` | number | yes |  |
| `seller.seededAt` | string | no |  |
| `seller.lastResetAt` | string | no |  |
| `seller.lastActiveAt` | string | yes |  |
| `seller.createdAt` | string | yes |  |
| `seed` | object | yes |  |
| `seed.items` | CreateSandboxResetResponseSeedItems[] | yes |  |
| `seed.items.key` | string | yes |  |
| `seed.items.sku` | string | yes |  |
| `seed.items.inventoryItemId` | string | yes |  |
| `seed.items.listingId` | string | yes |  |
| `seed.items.channels` | object | yes | platform → the simulated marketplace's listing id |
| `seed.variationGroupListingId` | string | no |  |
| `seed.orders` | CreateSandboxResetResponseSeedOrders[] | yes |  |
| `seed.orders.key` | string | yes |  |
| `seed.orders.platform` | string | yes |  |
| `seed.orders.platformOrderId` | string | yes |  |
| `seed.orders.orderId` | string | no |  |

```json
{
  "seller": {
    "id": "string",
    "label": "string",
    "email": "string",
    "seedVersion": 0,
    "seededAt": "2024-01-01T00:00:00Z",
    "lastResetAt": "2024-01-01T00:00:00Z",
    "lastActiveAt": "2024-01-01T00:00:00Z",
    "createdAt": "2024-01-01T00:00:00Z"
  },
  "seed": {
    "items": [
      {
        "key": "string",
        "sku": "string",
        "inventoryItemId": "string",
        "listingId": "string",
        "channels": {}
      }
    ],
    "variationGroupListingId": "string",
    "orders": [
      {
        "key": "string",
        "platform": "string",
        "platformOrderId": "string",
        "orderId": "string"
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
curl -X POST "https://crossly.net/api/v1/sandbox/reset" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/sandbox/reset', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/sandbox/reset",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/sandbox/reset", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/sandbox/reset');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/sandbox/reset')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/sandbox/reset"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createsandboxreset](https://crossly.net/docs/ref-createsandboxreset). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
