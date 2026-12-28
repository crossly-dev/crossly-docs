<!-- Synced from https://crossly.net/docs/ref-getproductioncandidate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your designs that have graduated toward a physical run.

> Read this page on crossly.net: **[crossly.net/docs/ref-getproductioncandidate](https://crossly.net/docs/ref-getproductioncandidate)**, the always-current version.

## Your designs that have graduated toward a physical run.

**`GET https://crossly.net/api/v1/production/candidates`** — Your designs that have graduated toward a physical run.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `candidates` | GetProductionCandidateResponseCandidates[] | yes |  |
| `candidates.status` | string | yes |  |
| `candidates.id` | string | yes |  |
| `candidates.createdAt` | string | yes |  |
| `candidates.updatedAt` | string | yes |  |
| `candidates.retailPriceCents` | number | no |  |
| `candidates.acceptedAt` | string | no |  |
| `candidates.completedAt` | string | no |  |
| `candidates.creatorUserId` | string | no |  |
| `candidates.cosmeticId` | string | yes |  |
| `candidates.merchantId` | string | yes |  |
| `candidates.creatorSubjectId` | string | yes |  |
| `candidates.editionSize` | number | no |  |
| `candidates.unitCostCents` | number | no |  |
| `candidates.runCostCents` | number | no |  |
| `candidates.designerRoyaltyBps` | number | yes |  |
| `candidates.fundingAtEligibleCents` | number | yes |  |
| `candidates.distinctHoldersAtEligible` | number | yes |  |
| `candidates.holderPriority` | boolean | yes |  |
| `candidates.holderPriceCents` | number | no |  |
| `candidates.designBrief` | object | no |  |
| `candidates.designBrief.materials` | string | no |  |
| `candidates.designBrief.finish` | string | no |  |
| `candidates.designBrief.colorway` | string | no |  |
| `candidates.designBrief.packaging` | string | no | Free-text packaging note (kept for back-compat; prefer `box` for detail). |
| `candidates.designBrief.dimensions` | string | no |  |
| `candidates.designBrief.notes` | string | no |  |
| `candidates.designBrief.referenceImageUrls` | string[] | no |  |
| `candidates.designBrief.box` | object | no | Full designer control of the box / presentation. |
| `candidates.spec` | object | no |  |
| `candidates.spec.category` | string | yes | One of: `other` \| `tee` \| `hoodie` \| `outerwear` \| `headwear` \| `pants` \| `pins` \| `jewelry` \| `bag` \| `socks` \| `belt` \| `eyewear` \| `sneakers` \| `slides` \| `figure_resin` \| `figure_vinyl` \| `trading_cards`. |
| `candidates.spec.materialTier` | string | yes | One of: `standard` \| `premium` \| `luxury`. |
| `candidates.spec.complexity` | string | yes | One of: `simple` \| `moderate` \| `complex`. |
| `candidates.spec.packaging` | string | yes | One of: `poly` \| `box` \| `premium_box`. |
| `candidates.spec.customHardware` | boolean | no | Custom hardware / molds (zippers, buckles, outsoles…) — bumps tooling. |
| `candidates.ipClearedAt` | string | no |  |
| `candidates.greenlitAt` | string | no |  |
| `candidates.declineReason` | string | no |  |

```json
{
  "candidates": [
    {
      "status": "string",
      "id": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z",
      "retailPriceCents": 0,
      "acceptedAt": "2024-01-01T00:00:00Z",
      "completedAt": "2024-01-01T00:00:00Z",
      "creatorUserId": "string",
      "cosmeticId": "string",
      "merchantId": "string",
      "creatorSubjectId": "string",
      "editionSize": 0,
      "unitCostCents": 0,
      "runCostCents": 0,
      "designerRoyaltyBps": 0,
      "fundingAtEligibleCents": 0,
      "distinctHoldersAtEligible": 0,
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
      "spec": {
        "category": "other",
        "materialTier": "standard",
        "complexity": "simple",
        "packaging": "poly",
        "customHardware": true
      },
      "ipClearedAt": "2024-01-01T00:00:00Z",
      "greenlitAt": "2024-01-01T00:00:00Z",
      "declineReason": "string"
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
curl -X GET "https://crossly.net/api/v1/production/candidates" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/production/candidates', {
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
    "https://crossly.net/api/v1/production/candidates",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/production/candidates", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/production/candidates');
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

uri = URI('https://crossly.net/api/v1/production/candidates')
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
    .uri(URI.create("https://crossly.net/api/v1/production/candidates"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getproductioncandidate](https://crossly.net/docs/ref-getproductioncandidate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
