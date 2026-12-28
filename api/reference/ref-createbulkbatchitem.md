<!-- Synced from https://crossly.net/docs/ref-createbulkbatchitem.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Append one item (every photo of it, primary first).

> Read this page on crossly.net: **[crossly.net/docs/ref-createbulkbatchitem](https://crossly.net/docs/ref-createbulkbatchitem)**, the always-current version.

## Append one item (every photo of it, primary first).

**`POST https://crossly.net/api/v1/bulk-batches/{id}/items`** — Append one item (every photo of it, primary first).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `imageUrls` | string[] | yes | Already uploaded (presign); primary first. |
| `backImageUrl` | string | no |  |
| `scanCaptureId` | string | no | A guided /scan capture this item came from. |
| `identifyRoute` | string | no | One of: `magic` \| `auto` \| `market`. |
| `title` | string | no |  |
| `position` | number | no | Omit to append at the end. |

```json
{
  "imageUrls": [
    "string"
  ],
  "backImageUrl": "string",
  "scanCaptureId": "string",
  "identifyRoute": "magic",
  "title": "string",
  "position": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `condition` | string | no |  |
| `error` | string | no |  |
| `status` | string | yes |  |
| `id` | string | yes |  |
| `createdAt` | string | yes |  |
| `title` | string | no |  |
| `quantity` | number | yes |  |
| `grading` | object | no |  |
| `grading.graderSlug` | string | yes |  |
| `grading.grade` | string | yes | As the grader writes it: '10', '9.8', 'MS-65'. |
| `grading.qualifier` | string | no |  |
| `grading.sealGrade` | string | no | Second axis on a `dual` scale — WATA's seal grade. |
| `grading.certNumber` | string | no |  |
| `grading.gradeKey` | string | yes | Derived. Never assign by hand — call `gradeKey()`. |
| `grading.verifiedAt` | string | no |  |
| `costBasisCents` | number | no |  |
| `listingId` | string | no |  |
| `variantId` | string | no |  |
| `batchId` | string | yes |  |
| `position` | number | yes |  |
| `identifyRoute` | string | no |  |
| `sourceImageUrl` | string | yes |  |
| `imageUrls` | string[] | yes |  |
| `cellRegion` | object | no |  |
| `cellRegion.left` | number | yes |  |
| `cellRegion.top` | number | yes |  |
| `cellRegion.width` | number | yes |  |
| `cellRegion.height` | number | yes |  |
| `cropUrl` | string | no |  |
| `backImageUrl` | string | no |  |
| `backCropUrl` | string | no |  |
| `anchorKind` | string | no |  |
| `anchorValue` | string | no |  |
| `skuId` | string | no |  |
| `confidence` | number | no |  |
| `priceSuggestedCents` | number | no |  |
| `priceCents` | number | no |  |
| `priceBasis` | string | no |  |
| `priceSampleSize` | number | no |  |
| `matchSource` | string | no |  |
| `magicRunId` | string | no |  |
| `magicDraftId` | string | no |  |
| `scanCaptureId` | string | no |  |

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
curl -X POST "https://crossly.net/api/v1/bulk-batches/{id}/items" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"imageUrls":["string"],"backImageUrl":"string","scanCaptureId":"string","identifyRoute":"magic","title":"string","position":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/bulk-batches/{id}/items', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"imageUrls":["string"],"backImageUrl":"string","scanCaptureId":"string","identifyRoute":"magic","title":"string","position":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/bulk-batches/{id}/items",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"imageUrls": ["string"], "backImageUrl": "string", "scanCaptureId": "string", "identifyRoute": "magic", "title": "string", "position": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/bulk-batches/{id}/items", strings.NewReader(`{"imageUrls":["string"],"backImageUrl":"string","scanCaptureId":"string","identifyRoute":"magic","title":"string","position":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/bulk-batches/{id}/items');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"imageUrls":["string"],"backImageUrl":"string","scanCaptureId":"string","identifyRoute":"magic","title":"string","position":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/bulk-batches/{id}/items')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"imageUrls":["string"],"backImageUrl":"string","scanCaptureId":"string","identifyRoute":"magic","title":"string","position":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/bulk-batches/{id}/items"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"imageUrls\":[\"string\"],\"backImageUrl\":\"string\",\"scanCaptureId\":\"string\",\"identifyRoute\":\"magic\",\"title\":\"string\",\"position\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createbulkbatchitem](https://crossly.net/docs/ref-createbulkbatchitem). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
