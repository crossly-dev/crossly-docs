<!-- Synced from https://crossly.net/docs/ref-getproductionline.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your production lines dashboard (candidate + run + inventory).

> Read this page on crossly.net: **[crossly.net/docs/ref-getproductionline](https://crossly.net/docs/ref-getproductionline)**, the always-current version.

## Your production lines dashboard (candidate + run + inventory).

**`GET https://crossly.net/api/v1/production/lines`** — Your production lines dashboard (candidate + run + inventory).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `lines` | GetProductionLineResponseLines[] | yes |  |
| `lines.inventory` | object | yes |  |
| `lines.inventory.total` | number | yes |  |
| `lines.inventory.sold` | number | yes |  |
| `lines.inventory.available` | number | yes |  |
| `lines.inventory.designerPair` | number | yes |  |
| `lines.id` | string | yes |  |
| `lines.cosmeticId` | string | yes |  |
| `lines.cosmeticName` | string | yes |  |
| `lines.previewImageUrl` | string | no |  |
| `lines.status` | string | yes |  |
| `lines.editionSize` | number | no |  |
| `lines.unitCostCents` | number | no |  |
| `lines.runCostCents` | number | no |  |
| `lines.retailPriceCents` | number | no |  |
| `lines.designerRoyaltyBps` | number | yes |  |
| `lines.holderPriority` | boolean | yes |  |
| `lines.holderPriceCents` | number | no |  |
| `lines.designBrief` | object | no |  |
| `lines.designBrief.materials` | string | no |  |
| `lines.designBrief.finish` | string | no |  |
| `lines.designBrief.colorway` | string | no |  |
| `lines.designBrief.packaging` | string | no | Free-text packaging note (kept for back-compat; prefer `box` for detail). |
| `lines.designBrief.dimensions` | string | no |  |
| `lines.designBrief.notes` | string | no |  |
| `lines.designBrief.referenceImageUrls` | string[] | no |  |
| `lines.designBrief.box` | object | no | Full designer control of the box / presentation. |
| `lines.fundingAtEligibleCents` | number | yes |  |
| `lines.greenlitAt` | string | no |  |
| `lines.completedAt` | string | no |  |
| `lines.createdAt` | string | yes |  |

```json
{
  "lines": [
    {
      "inventory": {
        "total": 0,
        "sold": 0,
        "available": 0,
        "designerPair": 0
      },
      "id": "string",
      "cosmeticId": "string",
      "cosmeticName": "string",
      "previewImageUrl": "string",
      "status": "string",
      "editionSize": 0,
      "unitCostCents": 0,
      "runCostCents": 0,
      "retailPriceCents": 0,
      "designerRoyaltyBps": 0,
      "holderPriority": true,
      "holderPriceCents": 0,
      "designBrief": {
        "materials": "string",
        "finish": "string",
        "colorway": "string",
        "packaging": "string",
        "dimensions": "string",
        "notes": "string",
        "referenceImageUrls": [
          "string"
        ],
        "box": {}
      },
      "fundingAtEligibleCents": 0,
      "greenlitAt": "2024-01-01T00:00:00Z",
      "completedAt": "2024-01-01T00:00:00Z",
      "createdAt": "2024-01-01T00:00:00Z"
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
curl -X GET "https://crossly.net/api/v1/production/lines" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/production/lines', {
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
    "https://crossly.net/api/v1/production/lines",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/production/lines", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/production/lines');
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

uri = URI('https://crossly.net/api/v1/production/lines')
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
    .uri(URI.create("https://crossly.net/api/v1/production/lines"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getproductionline](https://crossly.net/docs/ref-getproductionline). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
