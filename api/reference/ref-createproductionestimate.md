<!-- Synced from https://crossly.net/docs/ref-createproductionestimate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Estimate a run's landed cost from a spec + edition size (overshoots for safety).

> Read this page on crossly.net: **[crossly.net/docs/ref-createproductionestimate](https://crossly.net/docs/ref-createproductionestimate)**, the always-current version.

## Estimate a run's landed cost from a spec + edition size (overshoots for safety).

**`POST https://crossly.net/api/v1/production/estimate`** — Estimate a run's landed cost from a spec + edition size (overshoots for safety).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `spec` | object | yes |  |
| `spec.category` | string | yes | One of: `other` \| `tee` \| `hoodie` \| `outerwear` \| `headwear` \| `pants` \| `pins` \| `jewelry` \| `bag` \| `socks` \| `belt` \| `eyewear` \| `sneakers` \| `slides` \| `figure_resin` \| `figure_vinyl` \| `trading_cards`. |
| `spec.materialTier` | string | yes | One of: `standard` \| `premium` \| `luxury`. |
| `spec.complexity` | string | yes | One of: `simple` \| `moderate` \| `complex`. |
| `spec.packaging` | string | yes | One of: `poly` \| `box` \| `premium_box`. |
| `spec.customHardware` | boolean | no |  |
| `editionSize` |  | yes |  |

```json
{
  "spec": {
    "category": "other",
    "materialTier": "standard",
    "complexity": "simple",
    "packaging": "poly",
    "customHardware": true
  },
  "editionSize": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `estimate` | object | yes |  |
| `estimate.landedCents` | number | yes |  |
| `estimate.unitLandedCents` | number | yes | Per-unit landed, for display. |
| `estimate.minMoq` | number | yes | The floor edition size for this category. |
| `estimate.breakdown` | object | yes |  |
| `estimate.breakdown.unitFobCents` | number | yes |  |
| `estimate.breakdown.goodsCents` | number | yes |  |
| `estimate.breakdown.toolingCents` | number | yes |  |
| `estimate.breakdown.samplesCents` | number | yes |  |
| `estimate.breakdown.freightCents` | number | yes |  |
| `estimate.breakdown.dutyCents` | number | yes |  |
| `estimate.breakdown.qcCents` | number | yes |  |
| `estimate.breakdown.threeplCents` | number | yes |  |
| `estimate.breakdown.preSafetyCents` | number | yes |  |
| `estimate.breakdown.safetyMultiplier` | number | yes |  |

```json
{
  "estimate": {
    "landedCents": 0,
    "unitLandedCents": 0,
    "minMoq": 0,
    "breakdown": {
      "unitFobCents": 0,
      "goodsCents": 0,
      "toolingCents": 0,
      "samplesCents": 0,
      "freightCents": 0,
      "dutyCents": 0,
      "qcCents": 0,
      "threeplCents": 0,
      "preSafetyCents": 0,
      "safetyMultiplier": 0
    }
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
curl -X POST "https://crossly.net/api/v1/production/estimate" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"spec":{"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true},"editionSize":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/production/estimate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"spec":{"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true},"editionSize":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/production/estimate",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"spec": {"category": "other", "materialTier": "standard", "complexity": "simple", "packaging": "poly", "customHardware": True}, "editionSize": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/production/estimate", strings.NewReader(`{"spec":{"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true},"editionSize":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/production/estimate');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"spec":{"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true},"editionSize":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/production/estimate')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"spec":{"category":"other","materialTier":"standard","complexity":"simple","packaging":"poly","customHardware":true},"editionSize":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/production/estimate"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"spec\":{\"category\":\"other\",\"materialTier\":\"standard\",\"complexity\":\"simple\",\"packaging\":\"poly\",\"customHardware\":true},\"editionSize\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createproductionestimate](https://crossly.net/docs/ref-createproductionestimate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
