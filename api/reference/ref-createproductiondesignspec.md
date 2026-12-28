<!-- Synced from https://crossly.net/docs/ref-createproductiondesignspec.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set a design's production spec (category, materials, complexity, packaging).

> Read this page on crossly.net: **[crossly.net/docs/ref-createproductiondesignspec](https://crossly.net/docs/ref-createproductiondesignspec)**, the always-current version.

## Set a design's production spec (category, materials, complexity, packaging).

**`POST https://crossly.net/api/v1/production/designs/{cosmeticId}/spec`** — Set a design's production spec (category, materials, complexity, packaging).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `cosmeticId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `category` | string | yes | One of: `other` \| `tee` \| `hoodie` \| `outerwear` \| `headwear` \| `pants` \| `pins` \| `jewelry` \| `bag` \| `socks` \| `belt` \| `eyewear` \| `sneakers` \| `slides` \| `figure_resin` \| `figure_vinyl` \| `trading_cards`. |
| `materialTier` | string | yes | One of: `standard` \| `premium` \| `luxury`. |
| `complexity` | string | yes | One of: `simple` \| `moderate` \| `complex`. |
| `packaging` | string | yes | One of: `poly` \| `box` \| `premium_box`. |
| `customHardware` | boolean | no |  |

```json
{
  "category": "other",
  "materialTier": "standard",
  "complexity": "simple",
  "packaging": "poly",
  "customHardware": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `prefs` | object | yes |  |
| `prefs.id` | string | yes |  |
| `prefs.createdAt` | string | yes |  |
| `prefs.updatedAt` | string | yes |  |
| `prefs.cosmeticId` | string | yes |  |
| `prefs.merchantId` | string | yes |  |
| `prefs.creatorSubjectId` | string | yes |  |
| `prefs.spec` | object | no |  |
| `prefs.spec.category` | string | yes | One of: `other` \| `tee` \| `hoodie` \| `outerwear` \| `headwear` \| `pants` \| `pins` \| `jewelry` \| `bag` \| `socks` \| `belt` \| `eyewear` \| `sneakers` \| `slides` \| `figure_resin` \| `figure_vinyl` \| `trading_cards`. |
| `prefs.spec.materialTier` | string | yes | One of: `standard` \| `premium` \| `luxury`. |
| `prefs.spec.complexity` | string | yes | One of: `simple` \| `moderate` \| `complex`. |
| `prefs.spec.packaging` | string | yes | One of: `poly` \| `box` \| `premium_box`. |
| `prefs.spec.customHardware` | boolean | no | Custom hardware / molds (zippers, buckles, outsoles…) — bumps tooling. |
| `prefs.physicalOptOut` | boolean | yes |  |
| `prefs.brief` | object | no |  |
| `prefs.brief.materials` | string | no |  |
| `prefs.brief.finish` | string | no |  |
| `prefs.brief.colorway` | string | no |  |
| `prefs.brief.packaging` | string | no | Free-text packaging note (kept for back-compat; prefer `box` for detail). |
| `prefs.brief.dimensions` | string | no |  |
| `prefs.brief.notes` | string | no |  |
| `prefs.brief.referenceImageUrls` | string[] | no |  |
| `prefs.brief.box` | object | no | Full designer control of the box / presentation. |
| `prefs.physicalLineAt` | string | no |  |

```json
{
  "prefs": {
    "id": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z",
    "cosmeticId": "string",
    "merchantId": "string",
    "creatorSubjectId": "string",
    "spec": {
      "category": "other",
      "materialTier": "standard",
      "complexity": "simple",
      "packaging": "poly",
      "customHardware": true
    },
    "physicalOptOut": true,
    "brief": {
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
    "physicalLineAt": "2024-01-01T00:00:00Z"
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
curl -X POST "https://crossly.net/api/v1/production/designs/{cosmeticId}/spec" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/production/designs/{cosmeticId}/spec', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/production/designs/{cosmeticId}/spec",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"category": "other", "materialTier": "standard", "complexity": "simple", "packaging": "poly", "customHardware": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/production/designs/{cosmeticId}/spec", strings.NewReader(`{"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/production/designs/{cosmeticId}/spec');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/production/designs/{cosmeticId}/spec')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/production/designs/{cosmeticId}/spec"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"category\":\"other\",\"materialTier\":\"standard\",\"complexity\":\"simple\",\"packaging\":\"poly\",\"customHardware\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createproductiondesignspec](https://crossly.net/docs/ref-createproductiondesignspec). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
