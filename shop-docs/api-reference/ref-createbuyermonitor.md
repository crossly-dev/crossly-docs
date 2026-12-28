<!-- Synced from https://crossly.net/shop/docs/ref-createbuyermonitor.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Watch a search, and be told when it matches.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyermonitor](https://crossly.net/shop/docs/ref-createbuyermonitor)**, the always-current version.

## Watch a search, and be told when it matches.

**`POST https://crossly.net/api/v1/buyer/monitors`** — Watch a search, and be told when it matches.

Works immediately — there is no review step. The signing secret is returned ONCE, here; it is never readable again. The first sweep SEEDS without firing: a restock alert created while the item is already in stock has not observed a restock, and a new-listing monitor would otherwise deliver the entire back catalogue.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `kind` | string | yes | One of: `new_listing` \| `price_drop` \| `back_in_stock`. |
| `query` | object | no |  |
| `query.slug` | string | no | Watch ONE listing. Required for back_in_stock — see below. |
| `query.q` | string | no |  |
| `query.brand` | string | no |  |
| `query.category` | string | no |  |
| `query.condition` | string | no |  |
| `query.seller` | string | no |  |
| `query.minPriceCents` | number | no |  |
| `query.maxPriceCents` | number | no |  |
| `delivery` | string | no | One of: `webhook` \| `poll`. |
| `webhookUrl` | string | no |  |

```json
{
  "name": "string",
  "kind": "new_listing",
  "query": {
    "slug": "string",
    "q": "string",
    "brand": "string",
    "category": "string",
    "condition": "string",
    "seller": "string",
    "minPriceCents": 0,
    "maxPriceCents": 0
  },
  "delivery": "webhook",
  "webhookUrl": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `active` | boolean | yes |  |
| `pausedReason` | string | no |  |
| `matchCount` | number | yes |  |
| `lastCheckedAt` | string | no |  |
| `lastMatchAt` | string | no |  |
| `createdAt` | string | yes |  |
| `webhookSecret` | string | no |  |
| `id` | string | yes |  |
| `name` | string | yes |  |
| `kind` | string | yes | One of: `new_listing` \| `price_drop` \| `back_in_stock`. |
| `delivery` | string | yes | One of: `webhook` \| `poll`. |
| `webhookUrl` | string | no |  |

```json
{
  "active": true,
  "pausedReason": "string",
  "matchCount": 0,
  "lastCheckedAt": "string",
  "lastMatchAt": "string",
  "createdAt": "string",
  "webhookSecret": "string",
  "id": "string",
  "name": "string",
  "kind": "new_listing",
  "delivery": "webhook",
  "webhookUrl": "string"
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X POST "https://crossly.net/api/v1/buyer/monitors" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","kind":"new_listing","query":{"slug":"string","q":"string","brand":"string","category":"string","condition":"string","seller":"string","minPriceCents":0,"maxPriceCents":0},"delivery":"webhook","webhookUrl":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/monitors', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","kind":"new_listing","query":{"slug":"string","q":"string","brand":"string","category":"string","condition":"string","seller":"string","minPriceCents":0,"maxPriceCents":0},"delivery":"webhook","webhookUrl":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/buyer/monitors",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "kind": "new_listing", "query": {"slug": "string", "q": "string", "brand": "string", "category": "string", "condition": "string", "seller": "string", "minPriceCents": 0, "maxPriceCents": 0}, "delivery": "webhook", "webhookUrl": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/monitors", strings.NewReader(`{"name":"string","kind":"new_listing","query":{"slug":"string","q":"string","brand":"string","category":"string","condition":"string","seller":"string","minPriceCents":0,"maxPriceCents":0},"delivery":"webhook","webhookUrl":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/monitors');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","kind":"new_listing","query":{"slug":"string","q":"string","brand":"string","category":"string","condition":"string","seller":"string","minPriceCents":0,"maxPriceCents":0},"delivery":"webhook","webhookUrl":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/monitors')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","kind":"new_listing","query":{"slug":"string","q":"string","brand":"string","category":"string","condition":"string","seller":"string","minPriceCents":0,"maxPriceCents":0},"delivery":"webhook","webhookUrl":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/monitors"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"kind\":\"new_listing\",\"query\":{\"slug\":\"string\",\"q\":\"string\",\"brand\":\"string\",\"category\":\"string\",\"condition\":\"string\",\"seller\":\"string\",\"minPriceCents\":0,\"maxPriceCents\":0},\"delivery\":\"webhook\",\"webhookUrl\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyermonitor](https://crossly.net/shop/docs/ref-createbuyermonitor). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
