<!-- Synced from https://crossly.net/docs/ref-createproductiondesignbrief.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set a design's production brief (materials, finish, box, reference images).

> Read this page on crossly.net: **[crossly.net/docs/ref-createproductiondesignbrief](https://crossly.net/docs/ref-createproductiondesignbrief)**, the always-current version.

## Set a design's production brief (materials, finish, box, reference images).

**`POST https://crossly.net/api/v1/production/designs/{cosmeticId}/brief`** — Set a design's production brief (materials, finish, box, reference images).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `cosmeticId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `materials` | string | no |  |
| `finish` | string | no |  |
| `colorway` | string | no |  |
| `packaging` | string | no |  |
| `dimensions` | string | no |  |
| `notes` | string | no |  |
| `referenceImageUrls` | string[] | no |  |
| `box` | object | no |  |
| `box.boxType` | string | no |  |
| `box.dimensions` | string | no |  |
| `box.exteriorFinish` | string | no |  |
| `box.exteriorPrint` | string | no |  |
| `box.interiorPrint` | string | no |  |
| `box.insert` | string | no |  |
| `box.closure` | string | no |  |
| `box.hangtag` | boolean | no |  |
| `box.numberedCoa` | boolean | no |  |
| `box.extras` | string | no |  |
| `box.notes` | string | no |  |

```json
{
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
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/production/designs/{cosmeticId}/spec`.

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
curl -X POST "https://crossly.net/api/v1/production/designs/{cosmeticId}/brief" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"materials":"string","finish":"string","colorway":"string","packaging":"string","dimensions":"string","notes":"string","referenceImageUrls":["string"],"box":{"boxType":"string","dimensions":"string","exteriorFinish":"string","exteriorPrint":"string","interiorPrint":"string","insert":"string","closure":"string","hangtag":true,"numberedCoa":true,"extras":"string","notes":"string"}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/production/designs/{cosmeticId}/brief', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"materials":"string","finish":"string","colorway":"string","packaging":"string","dimensions":"string","notes":"string","referenceImageUrls":["string"],"box":{"boxType":"string","dimensions":"string","exteriorFinish":"string","exteriorPrint":"string","interiorPrint":"string","insert":"string","closure":"string","hangtag":true,"numberedCoa":true,"extras":"string","notes":"string"}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/production/designs/{cosmeticId}/brief",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"materials": "string", "finish": "string", "colorway": "string", "packaging": "string", "dimensions": "string", "notes": "string", "referenceImageUrls": ["string"], "box": {"boxType": "string", "dimensions": "string", "exteriorFinish": "string", "exteriorPrint": "string", "interiorPrint": "string", "insert": "string", "closure": "string", "hangtag": True, "numberedCoa": True, "extras": "string", "notes": "string"}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/production/designs/{cosmeticId}/brief", strings.NewReader(`{"materials":"string","finish":"string","colorway":"string","packaging":"string","dimensions":"string","notes":"string","referenceImageUrls":["string"],"box":{"boxType":"string","dimensions":"string","exteriorFinish":"string","exteriorPrint":"string","interiorPrint":"string","insert":"string","closure":"string","hangtag":true,"numberedCoa":true,"extras":"string","notes":"string"}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/production/designs/{cosmeticId}/brief');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"materials":"string","finish":"string","colorway":"string","packaging":"string","dimensions":"string","notes":"string","referenceImageUrls":["string"],"box":{"boxType":"string","dimensions":"string","exteriorFinish":"string","exteriorPrint":"string","interiorPrint":"string","insert":"string","closure":"string","hangtag":true,"numberedCoa":true,"extras":"string","notes":"string"}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/production/designs/{cosmeticId}/brief')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"materials":"string","finish":"string","colorway":"string","packaging":"string","dimensions":"string","notes":"string","referenceImageUrls":["string"],"box":{"boxType":"string","dimensions":"string","exteriorFinish":"string","exteriorPrint":"string","interiorPrint":"string","insert":"string","closure":"string","hangtag":true,"numberedCoa":true,"extras":"string","notes":"string"}}'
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
    .uri(URI.create("https://crossly.net/api/v1/production/designs/{cosmeticId}/brief"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"materials\":\"string\",\"finish\":\"string\",\"colorway\":\"string\",\"packaging\":\"string\",\"dimensions\":\"string\",\"notes\":\"string\",\"referenceImageUrls\":[\"string\"],\"box\":{\"boxType\":\"string\",\"dimensions\":\"string\",\"exteriorFinish\":\"string\",\"exteriorPrint\":\"string\",\"interiorPrint\":\"string\",\"insert\":\"string\",\"closure\":\"string\",\"hangtag\":true,\"numberedCoa\":true,\"extras\":\"string\",\"notes\":\"string\"}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createproductiondesignbrief](https://crossly.net/docs/ref-createproductiondesignbrief). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
