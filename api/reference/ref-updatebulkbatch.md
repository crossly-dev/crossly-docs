<!-- Synced from https://crossly.net/docs/ref-updatebulkbatch.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change batch settings, or set stage "identify" when capture is done.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatebulkbatch](https://crossly.net/docs/ref-updatebulkbatch)**, the always-current version.

## Change batch settings, or set stage "identify" when capture is done.

**`PATCH https://crossly.net/api/v1/bulk-batches/{id}`** — Change batch settings, or set stage "identify" when capture is done.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `preset` | string | no |  |
| `identifyRoute` | string | no | One of: `magic` \| `auto` \| `market`. |
| `destinations` | string[] | no |  |
| `options` | object | no | Merged into the stored options, not replacing them. |
| `options.rows` | number | no |  |
| `options.cols` | number | no |  |
| `options.detailCrops` | boolean | no |  |
| `options.pricingRule` | object | no |  |
| `options.pricingRule.percentOfMarket` | number | no |  |
| `options.pricingRule.floorCents` | number | no |  |
| `options.pricingRule.ceilingCents` | number | no |  |
| `options.pricingRule.roundToCents` | number | no |  |
| `options.pricingRule.bands` | object[] | no |  |
| `options.condition` | string | no |  |
| `options.priceRule` | object | no |  |
| `options.priceRule.kind` | string | yes |  |
| `options.priceRule.pct` | number | no |  |
| `options.templateId` | string | no |  |
| `options.grouping` | string | no | One of: `fixed` \| `manual` \| `pairs`. |
| `options.photosPerItem` | number | no |  |
| `options.magicMode` | string | no | One of: `off` \| `auto` \| `review_all`. |
| `stage` | string | no | 'identify' = capture is done. Going back to 'capture' adds more items. One of: `identify` \| `review` \| `capture`. |

```json
{
  "preset": "string",
  "identifyRoute": "magic",
  "destinations": [
    "string"
  ],
  "options": {
    "rows": 0,
    "cols": 0,
    "detailCrops": true,
    "pricingRule": {
      "percentOfMarket": 0,
      "floorCents": 0,
      "ceilingCents": 0,
      "roundToCents": 0,
      "bands": [
        {}
      ]
    },
    "condition": "string",
    "priceRule": {
      "kind": "string",
      "pct": 0
    },
    "templateId": "string",
    "grouping": "fixed",
    "photosPerItem": 0,
    "magicMode": "off"
  },
  "stage": "identify"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/bulk-batches`.

```json
{
  "status": "string",
  "id": "string",
  "mode": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "userId": "string",
  "startedAt": "2024-01-01T00:00:00Z",
  "lastError": "string",
  "finishedAt": "2024-01-01T00:00:00Z",
  "totalItems": 0,
  "failedItems": 0,
  "backSourceImageUrl": "string",
  "backFlipAxis": "string",
  "vertical": "string",
  "preset": "string",
  "identifyRoute": "string",
  "stage": "string",
  "destinations": [
    "string"
  ],
  "resolvedItems": 0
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
curl -X PATCH "https://crossly.net/api/v1/bulk-batches/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"preset":"string","identifyRoute":"magic","destinations":["string"],"options":{"rows":0,"cols":0,"detailCrops":true,"pricingRule":{"percentOfMarket":0,"floorCents":0,"ceilingCents":0,"roundToCents":0,"bands":[{}]},"condition":"string","priceRule":{"kind":"string","pct":0},"templateId":"string","grouping":"fixed","photosPerItem":0,"magicMode":"off"},"stage":"identify"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/bulk-batches/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"preset":"string","identifyRoute":"magic","destinations":["string"],"options":{"rows":0,"cols":0,"detailCrops":true,"pricingRule":{"percentOfMarket":0,"floorCents":0,"ceilingCents":0,"roundToCents":0,"bands":[{}]},"condition":"string","priceRule":{"kind":"string","pct":0},"templateId":"string","grouping":"fixed","photosPerItem":0,"magicMode":"off"},"stage":"identify"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/bulk-batches/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"preset": "string", "identifyRoute": "magic", "destinations": ["string"], "options": {"rows": 0, "cols": 0, "detailCrops": True, "pricingRule": {"percentOfMarket": 0, "floorCents": 0, "ceilingCents": 0, "roundToCents": 0, "bands": [{}]}, "condition": "string", "priceRule": {"kind": "string", "pct": 0}, "templateId": "string", "grouping": "fixed", "photosPerItem": 0, "magicMode": "off"}, "stage": "identify"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/bulk-batches/{id}", strings.NewReader(`{"preset":"string","identifyRoute":"magic","destinations":["string"],"options":{"rows":0,"cols":0,"detailCrops":true,"pricingRule":{"percentOfMarket":0,"floorCents":0,"ceilingCents":0,"roundToCents":0,"bands":[{}]},"condition":"string","priceRule":{"kind":"string","pct":0},"templateId":"string","grouping":"fixed","photosPerItem":0,"magicMode":"off"},"stage":"identify"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/bulk-batches/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"preset":"string","identifyRoute":"magic","destinations":["string"],"options":{"rows":0,"cols":0,"detailCrops":true,"pricingRule":{"percentOfMarket":0,"floorCents":0,"ceilingCents":0,"roundToCents":0,"bands":[{}]},"condition":"string","priceRule":{"kind":"string","pct":0},"templateId":"string","grouping":"fixed","photosPerItem":0,"magicMode":"off"},"stage":"identify"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/bulk-batches/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"preset":"string","identifyRoute":"magic","destinations":["string"],"options":{"rows":0,"cols":0,"detailCrops":true,"pricingRule":{"percentOfMarket":0,"floorCents":0,"ceilingCents":0,"roundToCents":0,"bands":[{}]},"condition":"string","priceRule":{"kind":"string","pct":0},"templateId":"string","grouping":"fixed","photosPerItem":0,"magicMode":"off"},"stage":"identify"}'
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
    .uri(URI.create("https://crossly.net/api/v1/bulk-batches/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"preset\":\"string\",\"identifyRoute\":\"magic\",\"destinations\":[\"string\"],\"options\":{\"rows\":0,\"cols\":0,\"detailCrops\":true,\"pricingRule\":{\"percentOfMarket\":0,\"floorCents\":0,\"ceilingCents\":0,\"roundToCents\":0,\"bands\":[{}]},\"condition\":\"string\",\"priceRule\":{\"kind\":\"string\",\"pct\":0},\"templateId\":\"string\",\"grouping\":\"fixed\",\"photosPerItem\":0,\"magicMode\":\"off\"},\"stage\":\"identify\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatebulkbatch](https://crossly.net/docs/ref-updatebulkbatch). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
