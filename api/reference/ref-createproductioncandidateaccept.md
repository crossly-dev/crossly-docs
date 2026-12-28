<!-- Synced from https://crossly.net/docs/ref-createproductioncandidateaccept.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Accept a graduated design's production terms (edition size, cost, holder access).

> Read this page on crossly.net: **[crossly.net/docs/ref-createproductioncandidateaccept](https://crossly.net/docs/ref-createproductioncandidateaccept)**, the always-current version.

## Accept a graduated design's production terms (edition size, cost, holder access).

**`POST https://crossly.net/api/v1/production/candidates/{id}/accept`** — Accept a graduated design's production terms (edition size, cost, holder access).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `editionSize` |  | yes |  |
| `retailPriceCents` |  | yes |  |
| `unitCostCents` |  | no |  |
| `spec` | object | no |  |
| `spec.category` | string | yes | One of: `other` \| `tee` \| `hoodie` \| `outerwear` \| `headwear` \| `pants` \| `pins` \| `jewelry` \| `bag` \| `socks` \| `belt` \| `eyewear` \| `sneakers` \| `slides` \| `figure_resin` \| `figure_vinyl` \| `trading_cards`. |
| `spec.materialTier` | string | yes | One of: `standard` \| `premium` \| `luxury`. |
| `spec.complexity` | string | yes | One of: `simple` \| `moderate` \| `complex`. |
| `spec.packaging` | string | yes | One of: `poly` \| `box` \| `premium_box`. |
| `spec.customHardware` | boolean | no |  |
| `designerRoyaltyBps` |  | no |  |
| `holderPriority` | boolean | no |  |
| `holderPriceCents` |  | no |  |

```json
{
  "editionSize": {},
  "retailPriceCents": {},
  "unitCostCents": {},
  "spec": {
    "category": "other",
    "materialTier": "standard",
    "complexity": "simple",
    "packaging": "poly",
    "customHardware": true
  },
  "designerRoyaltyBps": {},
  "holderPriority": true,
  "holderPriceCents": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `candidate` | object | yes |  |
| `candidate.status` | string | yes |  |
| `candidate.id` | string | yes |  |
| `candidate.createdAt` | string | yes |  |
| `candidate.updatedAt` | string | yes |  |
| `candidate.retailPriceCents` | number | no |  |
| `candidate.acceptedAt` | string | no |  |
| `candidate.completedAt` | string | no |  |
| `candidate.creatorUserId` | string | no |  |
| `candidate.cosmeticId` | string | yes |  |
| `candidate.merchantId` | string | yes |  |
| `candidate.creatorSubjectId` | string | yes |  |
| `candidate.editionSize` | number | no |  |
| `candidate.unitCostCents` | number | no |  |
| `candidate.runCostCents` | number | no |  |
| `candidate.designerRoyaltyBps` | number | yes |  |
| `candidate.fundingAtEligibleCents` | number | yes |  |
| `candidate.distinctHoldersAtEligible` | number | yes |  |
| `candidate.holderPriority` | boolean | yes |  |
| `candidate.holderPriceCents` | number | no |  |
| `candidate.designBrief` | object | no |  |
| `candidate.designBrief.materials` | string | no |  |
| `candidate.designBrief.finish` | string | no |  |
| `candidate.designBrief.colorway` | string | no |  |
| `candidate.designBrief.packaging` | string | no | Free-text packaging note (kept for back-compat; prefer `box` for detail). |
| `candidate.designBrief.dimensions` | string | no |  |
| `candidate.designBrief.notes` | string | no |  |
| `candidate.designBrief.referenceImageUrls` | string[] | no |  |
| `candidate.designBrief.box` | object | no | Full designer control of the box / presentation. |
| `candidate.spec` | object | no |  |
| `candidate.spec.category` | string | yes | One of: `other` \| `tee` \| `hoodie` \| `outerwear` \| `headwear` \| `pants` \| `pins` \| `jewelry` \| `bag` \| `socks` \| `belt` \| `eyewear` \| `sneakers` \| `slides` \| `figure_resin` \| `figure_vinyl` \| `trading_cards`. |
| `candidate.spec.materialTier` | string | yes | One of: `standard` \| `premium` \| `luxury`. |
| `candidate.spec.complexity` | string | yes | One of: `simple` \| `moderate` \| `complex`. |
| `candidate.spec.packaging` | string | yes | One of: `poly` \| `box` \| `premium_box`. |
| `candidate.spec.customHardware` | boolean | no | Custom hardware / molds (zippers, buckles, outsoles…) — bumps tooling. |
| `candidate.ipClearedAt` | string | no |  |
| `candidate.greenlitAt` | string | no |  |
| `candidate.declineReason` | string | no |  |

```json
{
  "candidate": {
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
      "box": {
        "boxType": "string",
        "dimensions": "string",
        "exteriorFinish": "string",
        "exteriorPrint": "string",
        "interiorPrint": "string",
        "insert": "string",
        "closure": "string",
        "hangtag": true,
        "numberedCoa": true,
        "extras": "string",
        "notes": "string"
      }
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
curl -X POST "https://crossly.net/api/v1/production/candidates/{id}/accept" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"editionSize":{},"retailPriceCents":{},"unitCostCents":{},"spec":{"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true},"designerRoyaltyBps":{},"holderPriority":true,"holderPriceCents":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/production/candidates/{id}/accept', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"editionSize":{},"retailPriceCents":{},"unitCostCents":{},"spec":{"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true},"designerRoyaltyBps":{},"holderPriority":true,"holderPriceCents":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/production/candidates/{id}/accept",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"editionSize": {}, "retailPriceCents": {}, "unitCostCents": {}, "spec": {"category": "other", "materialTier": "standard", "complexity": "simple", "packaging": "poly", "customHardware": True}, "designerRoyaltyBps": {}, "holderPriority": True, "holderPriceCents": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/production/candidates/{id}/accept", strings.NewReader(`{"editionSize":{},"retailPriceCents":{},"unitCostCents":{},"spec":{"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true},"designerRoyaltyBps":{},"holderPriority":true,"holderPriceCents":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/production/candidates/{id}/accept');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"editionSize":{},"retailPriceCents":{},"unitCostCents":{},"spec":{"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true},"designerRoyaltyBps":{},"holderPriority":true,"holderPriceCents":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/production/candidates/{id}/accept')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"editionSize":{},"retailPriceCents":{},"unitCostCents":{},"spec":{"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true},"designerRoyaltyBps":{},"holderPriority":true,"holderPriceCents":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/production/candidates/{id}/accept"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"editionSize\":{},\"retailPriceCents\":{},\"unitCostCents\":{},\"spec\":{\"category\":\"other\",\"materialTier\":\"standard\",\"complexity\":\"simple\",\"packaging\":\"poly\",\"customHardware\":true},\"designerRoyaltyBps\":{},\"holderPriority\":true,\"holderPriceCents\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createproductioncandidateaccept](https://crossly.net/docs/ref-createproductioncandidateaccept). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
