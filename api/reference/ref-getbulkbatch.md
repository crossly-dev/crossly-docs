<!-- Synced from https://crossly.net/docs/ref-getbulkbatch.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get one bulk batch with its items (capture order) and matched catalog rows.

> Read this page on crossly.net: **[crossly.net/docs/ref-getbulkbatch](https://crossly.net/docs/ref-getbulkbatch)**, the always-current version.

## Get one bulk batch with its items (capture order) and matched catalog rows.

**`GET https://crossly.net/api/v1/bulk-batches/{id}`** — Get one bulk batch with its items (capture order) and matched catalog rows.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `batch` | object | yes |  |
| `batch.status` | string | yes |  |
| `batch.id` | string | yes |  |
| `batch.mode` | string | yes |  |
| `batch.createdAt` | string | yes |  |
| `batch.userId` | string | yes |  |
| `batch.startedAt` | string | no |  |
| `batch.lastError` | string | no |  |
| `batch.finishedAt` | string | no |  |
| `batch.totalItems` | number | yes |  |
| `batch.failedItems` | number | yes |  |
| `batch.backSourceImageUrl` | string | no |  |
| `batch.backFlipAxis` | string | no |  |
| `batch.vertical` | string | yes |  |
| `batch.preset` | string | no |  |
| `batch.identifyRoute` | string | yes |  |
| `batch.stage` | string | yes |  |
| `batch.destinations` | string[] | yes |  |
| `batch.resolvedItems` | number | yes |  |
| `items` | CreateBulkBatchItemResponse[] | yes |  |
| `items.condition` | string | no |  |
| `items.error` | string | no |  |
| `items.status` | string | yes |  |
| `items.id` | string | yes |  |
| `items.createdAt` | string | yes |  |
| `items.title` | string | no |  |
| `items.quantity` | number | yes |  |
| `items.grading` | object | no |  |
| `items.grading.graderSlug` | string | yes |  |
| `items.grading.grade` | string | yes | As the grader writes it: '10', '9.8', 'MS-65'. |
| `items.grading.qualifier` | string | no |  |
| `items.grading.sealGrade` | string | no | Second axis on a `dual` scale — WATA's seal grade. |
| `items.grading.certNumber` | string | no |  |
| `items.grading.gradeKey` | string | yes | Derived. Never assign by hand — call `gradeKey()`. |
| `items.grading.verifiedAt` | string | no |  |
| `items.costBasisCents` | number | no |  |
| `items.listingId` | string | no |  |
| `items.variantId` | string | no |  |
| `items.batchId` | string | yes |  |
| `items.position` | number | yes |  |
| `items.identifyRoute` | string | no |  |
| `items.sourceImageUrl` | string | yes |  |
| `items.imageUrls` | string[] | yes |  |
| `items.cellRegion` | object | no |  |
| `items.cellRegion.left` | number | yes |  |
| `items.cellRegion.top` | number | yes |  |
| `items.cellRegion.width` | number | yes |  |
| `items.cellRegion.height` | number | yes |  |
| `items.cropUrl` | string | no |  |
| `items.backImageUrl` | string | no |  |
| `items.backCropUrl` | string | no |  |
| `items.anchorKind` | string | no |  |
| `items.anchorValue` | string | no |  |
| `items.skuId` | string | no |  |
| `items.confidence` | number | no |  |
| `items.priceSuggestedCents` | number | no |  |
| `items.priceCents` | number | no |  |
| `items.priceBasis` | string | no |  |
| `items.priceSampleSize` | number | no |  |
| `items.matchSource` | string | no |  |
| `items.magicRunId` | string | no |  |
| `items.magicDraftId` | string | no |  |
| `items.scanCaptureId` | string | no |  |
| `skus` | GetBulkBatchResponseSkus[] | yes |  |
| `skus.id` | string | yes |  |
| `skus.name` | string | yes |  |
| `skus.brand` | string | no |  |
| `skus.imageUrl` | string | no |  |

```json
{
  "batch": {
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
  },
  "items": [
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
  ],
  "skus": [
    {
      "id": "string",
      "name": "string",
      "brand": "string",
      "imageUrl": "string"
    }
  ]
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
curl -X GET "https://crossly.net/api/v1/bulk-batches/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/bulk-batches/{id}', {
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
    "https://crossly.net/api/v1/bulk-batches/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/bulk-batches/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/bulk-batches/{id}');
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

uri = URI('https://crossly.net/api/v1/bulk-batches/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/bulk-batches/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getbulkbatch](https://crossly.net/docs/ref-getbulkbatch). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
