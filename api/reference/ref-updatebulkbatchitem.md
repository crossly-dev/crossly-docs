<!-- Synced from https://crossly.net/docs/ref-updatebulkbatchitem.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Correct one item (match, title, price, photos…).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatebulkbatchitem](https://crossly.net/docs/ref-updatebulkbatchitem)**, the always-current version.

## Correct one item (match, title, price, photos…).

**`PATCH https://crossly.net/api/v1/bulk-batches/items/{id}`** — Correct one item (match, title, price, photos…).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `skuId` | string | no |  |
| `variantId` | string | no |  |
| `priceCents` | number | no |  |
| `quantity` | number | no |  |
| `costBasisCents` | number | no |  |
| `condition` | string | no |  |
| `status` | string | no | 'skipped' drops a row; 'resolved' re-includes one. One of: `skipped` \| `resolved`. |
| `imageUrls` | string[] | no | Reorder / move photos between items (primary first). |
| `backImageUrl` | string | no |  |
| `title` | string | no |  |
| `identifyRoute` | string | no | One of: `magic` \| `auto` \| `market`. |
| `magicDraftId` | string | no | The Magic draft the seller made for this item from the swipe deck. |
| `scanCaptureId` | string | no |  |
| `position` | number | no |  |

```json
{
  "skuId": "string",
  "variantId": "string",
  "priceCents": 0,
  "quantity": 0,
  "costBasisCents": 0,
  "condition": "string",
  "status": "skipped",
  "imageUrls": [
    "string"
  ],
  "backImageUrl": "string",
  "title": "string",
  "identifyRoute": "magic",
  "magicDraftId": "string",
  "scanCaptureId": "string",
  "position": 0
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/bulk-batches/{id}/items`.

```json
{
  "condition": "string",
  "error": "string",
  "status": "string",
  "id": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "title": "string",
  "quantity": 0,
  "grading": {
    "graderSlug": "string",
    "grade": "string",
    "qualifier": "string",
    "sealGrade": "string",
    "certNumber": "string",
    "gradeKey": "string",
    "verifiedAt": "string"
  },
  "costBasisCents": 0,
  "listingId": "string",
  "variantId": "string",
  "batchId": "string",
  "position": 0,
  "identifyRoute": "string",
  "sourceImageUrl": "string",
  "imageUrls": [
    "string"
  ],
  "cellRegion": {
    "left": 0,
    "top": 0,
    "width": 0,
    "height": 0
  },
  "cropUrl": "string",
  "backImageUrl": "string",
  "backCropUrl": "string",
  "anchorKind": "string",
  "anchorValue": "string",
  "skuId": "string",
  "confidence": 0,
  "priceSuggestedCents": 0,
  "priceCents": 0,
  "priceBasis": "string",
  "priceSampleSize": 0,
  "matchSource": "string",
  "magicRunId": "string",
  "magicDraftId": "string",
  "scanCaptureId": "string"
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
curl -X PATCH "https://crossly.net/api/v1/bulk-batches/items/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"skuId":"string","variantId":"string","priceCents":0,"quantity":0,"costBasisCents":0,"condition":"string","status":"skipped","imageUrls":["string"],"backImageUrl":"string","title":"string","identifyRoute":"magic","magicDraftId":"string","scanCaptureId":"string","position":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/bulk-batches/items/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"skuId":"string","variantId":"string","priceCents":0,"quantity":0,"costBasisCents":0,"condition":"string","status":"skipped","imageUrls":["string"],"backImageUrl":"string","title":"string","identifyRoute":"magic","magicDraftId":"string","scanCaptureId":"string","position":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/bulk-batches/items/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"skuId": "string", "variantId": "string", "priceCents": 0, "quantity": 0, "costBasisCents": 0, "condition": "string", "status": "skipped", "imageUrls": ["string"], "backImageUrl": "string", "title": "string", "identifyRoute": "magic", "magicDraftId": "string", "scanCaptureId": "string", "position": 0},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/bulk-batches/items/{id}", strings.NewReader(`{"skuId":"string","variantId":"string","priceCents":0,"quantity":0,"costBasisCents":0,"condition":"string","status":"skipped","imageUrls":["string"],"backImageUrl":"string","title":"string","identifyRoute":"magic","magicDraftId":"string","scanCaptureId":"string","position":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/bulk-batches/items/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"skuId":"string","variantId":"string","priceCents":0,"quantity":0,"costBasisCents":0,"condition":"string","status":"skipped","imageUrls":["string"],"backImageUrl":"string","title":"string","identifyRoute":"magic","magicDraftId":"string","scanCaptureId":"string","position":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/bulk-batches/items/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"skuId":"string","variantId":"string","priceCents":0,"quantity":0,"costBasisCents":0,"condition":"string","status":"skipped","imageUrls":["string"],"backImageUrl":"string","title":"string","identifyRoute":"magic","magicDraftId":"string","scanCaptureId":"string","position":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/bulk-batches/items/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"skuId\":\"string\",\"variantId\":\"string\",\"priceCents\":0,\"quantity\":0,\"costBasisCents\":0,\"condition\":\"string\",\"status\":\"skipped\",\"imageUrls\":[\"string\"],\"backImageUrl\":\"string\",\"title\":\"string\",\"identifyRoute\":\"magic\",\"magicDraftId\":\"string\",\"scanCaptureId\":\"string\",\"position\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatebulkbatchitem](https://crossly.net/docs/ref-updatebulkbatchitem). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
