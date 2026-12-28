<!-- Synced from https://crossly.net/docs/ref-createcbxaccrualpurchase.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Accrue cashback for an order at the resolved rate.

> Read this page on crossly.net: **[crossly.net/docs/ref-createcbxaccrualpurchase](https://crossly.net/docs/ref-createcbxaccrualpurchase)**, the always-current version.

## Accrue cashback for an order at the resolved rate.

**`POST https://crossly.net/api/v1/cbx/accruals/purchase`** — Accrue cashback for an order at the resolved rate.

Prefer this over POST /accruals when you want us to do the rate maths — it resolves the tier, the boost and the stake boost, charges your boost budget in the same transaction, and records what rate was actually granted. If a matching boost cannot fund the order, the accrual falls back to your un-boosted rate and `boostBudgetExhausted` is true. Idempotent on externalId: a retried webhook neither accrues twice nor charges your budget twice.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `subjectId` | string | yes |  |
| `paidCents` | number | yes |  |
| `externalId` | string | yes |  |
| `tierSlug` | string | no |  |
| `target` | object | no |  |
| `target.category` | string | no |  |
| `target.sku` | string | no |  |
| `target.collection` | string | no |  |

```json
{
  "subjectId": "string",
  "paidCents": 0,
  "externalId": "string",
  "tierSlug": "string",
  "target": {
    "category": "string",
    "sku": "string",
    "collection": "string"
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.accrualId` | string | no |  |
| `data.duplicate` | boolean | yes |  |
| `data.cents` | number | yes |  |
| `data.rateBps` | number | no |  |
| `data.source` | string | no | One of: `boost` \| `tier` \| `base`. |
| `data.maturesAt` | string | no |  |
| `data.boostBudgetExhausted` | boolean | yes |  |

```json
{
  "data": {
    "accrualId": "string",
    "duplicate": true,
    "cents": 0,
    "rateBps": 0,
    "source": "boost",
    "maturesAt": "string",
    "boostBudgetExhausted": true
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
curl -X POST "https://crossly.net/api/v1/cbx/accruals/purchase" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"subjectId":"string","paidCents":0,"externalId":"string","tierSlug":"string","target":{"category":"string","sku":"string","collection":"string"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/cbx/accruals/purchase', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"subjectId":"string","paidCents":0,"externalId":"string","tierSlug":"string","target":{"category":"string","sku":"string","collection":"string"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/cbx/accruals/purchase",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"subjectId": "string", "paidCents": 0, "externalId": "string", "tierSlug": "string", "target": {"category": "string", "sku": "string", "collection": "string"}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/cbx/accruals/purchase", strings.NewReader(`{"subjectId":"string","paidCents":0,"externalId":"string","tierSlug":"string","target":{"category":"string","sku":"string","collection":"string"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/cbx/accruals/purchase');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"subjectId":"string","paidCents":0,"externalId":"string","tierSlug":"string","target":{"category":"string","sku":"string","collection":"string"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/cbx/accruals/purchase')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"subjectId":"string","paidCents":0,"externalId":"string","tierSlug":"string","target":{"category":"string","sku":"string","collection":"string"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/cbx/accruals/purchase"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"subjectId\":\"string\",\"paidCents\":0,\"externalId\":\"string\",\"tierSlug\":\"string\",\"target\":{\"category\":\"string\",\"sku\":\"string\",\"collection\":\"string\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcbxaccrualpurchase](https://crossly.net/docs/ref-createcbxaccrualpurchase). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
