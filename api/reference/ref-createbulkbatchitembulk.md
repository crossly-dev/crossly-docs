<!-- Synced from https://crossly.net/docs/ref-createbulkbatchitembulk.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set price/quantity/condition/status on many items.

> Read this page on crossly.net: **[crossly.net/docs/ref-createbulkbatchitembulk](https://crossly.net/docs/ref-createbulkbatchitembulk)**, the always-current version.

## Set price/quantity/condition/status on many items.

**`POST https://crossly.net/api/v1/bulk-batches/{id}/items/bulk`** — Set price/quantity/condition/status on many items.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `itemIds` | string[] | yes |  |
| `patch` | object | yes |  |
| `patch.priceCents` | number | no |  |
| `patch.quantity` | number | no |  |
| `patch.costBasisCents` | number | no |  |
| `patch.condition` | string | no |  |
| `patch.status` | string | no | One of: `skipped` \| `resolved`. |
| `patch.identifyRoute` | string | no | One of: `magic` \| `auto` \| `market`. |

```json
{
  "itemIds": [
    "string"
  ],
  "patch": {
    "priceCents": 0,
    "quantity": 0,
    "costBasisCents": 0,
    "condition": "string",
    "status": "skipped",
    "identifyRoute": "magic"
  }
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/inventory/labels/rename`.

```json
{
  "updated": 0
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
curl -X POST "https://crossly.net/api/v1/bulk-batches/{id}/items/bulk" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"itemIds":["string"],"patch":{"priceCents":0,"quantity":0,"costBasisCents":0,"condition":"string","status":"skipped","identifyRoute":"magic"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/bulk-batches/{id}/items/bulk', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"itemIds":["string"],"patch":{"priceCents":0,"quantity":0,"costBasisCents":0,"condition":"string","status":"skipped","identifyRoute":"magic"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/bulk-batches/{id}/items/bulk",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"itemIds": ["string"], "patch": {"priceCents": 0, "quantity": 0, "costBasisCents": 0, "condition": "string", "status": "skipped", "identifyRoute": "magic"}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/bulk-batches/{id}/items/bulk", strings.NewReader(`{"itemIds":["string"],"patch":{"priceCents":0,"quantity":0,"costBasisCents":0,"condition":"string","status":"skipped","identifyRoute":"magic"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/bulk-batches/{id}/items/bulk');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"itemIds":["string"],"patch":{"priceCents":0,"quantity":0,"costBasisCents":0,"condition":"string","status":"skipped","identifyRoute":"magic"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/bulk-batches/{id}/items/bulk')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"itemIds":["string"],"patch":{"priceCents":0,"quantity":0,"costBasisCents":0,"condition":"string","status":"skipped","identifyRoute":"magic"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/bulk-batches/{id}/items/bulk"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"itemIds\":[\"string\"],\"patch\":{\"priceCents\":0,\"quantity\":0,\"costBasisCents\":0,\"condition\":\"string\",\"status\":\"skipped\",\"identifyRoute\":\"magic\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createbulkbatchitembulk](https://crossly.net/docs/ref-createbulkbatchitembulk). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
