<!-- Synced from https://crossly.net/docs/ref-updatecreatoritemwearable.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a draft wearable (name, description, colourways, price, edition). Submitted wearables are frozen.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatecreatoritemwearable](https://crossly.net/docs/ref-updatecreatoritemwearable)**, the always-current version.

## Edit a draft wearable (name, description, colourways, price, edition). Submitted wearables are frozen.

**`PATCH https://crossly.net/api/v1/creator/items/wearables/{id}`** — Edit a draft wearable (name, description, colourways, price, edition). Submitted wearables are frozen.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `description` | string | no |  |
| `name` | string | no |  |
| `maxSupply` | number | no |  |
| `colourways` | ListCreatorItemWearablesItemColourways[] | no |  |
| `colourways.name` | string | yes |  |
| `colourways.colors` | object | yes |  |
| `priceCosm` | number | no | Whole COSM. |

```json
{
  "description": "string",
  "name": "string",
  "maxSupply": 0,
  "colourways": [
    {
      "name": "string",
      "colors": {}
    }
  ],
  "priceCosm": 0
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/creator/items/wearables`.

```json
{
  "data": {
    "id": "string",
    "templateKey": "string",
    "template": {
      "name": "string",
      "model": "string",
      "slot": "string",
      "panels": [
        "string"
      ]
    },
    "slug": "string",
    "name": "string",
    "description": "string",
    "colourways": [
      {
        "name": "string",
        "colors": {}
      }
    ],
    "priceCosm": 0,
    "maxSupply": 0,
    "status": "draft",
    "checks": {
      "ok": true,
      "checks": [
        {
          "key": "string",
          "label": "string",
          "pass": true,
          "detail": "string"
        }
      ]
    },
    "previewImageUrl": "string",
    "reviewNote": "string",
    "cosmetics": [
      {
        "colourway": "string",
        "cosmeticId": "string",
        "sku": "string",
        "active": true,
        "review": "string"
      }
    ],
    "submittedAt": "string",
    "updatedAt": "string"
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
curl -X PATCH "https://crossly.net/api/v1/creator/items/wearables/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"description":"string","name":"string","maxSupply":0,"colourways":[{"name":"string","colors":{}}],"priceCosm":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/items/wearables/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"description":"string","name":"string","maxSupply":0,"colourways":[{"name":"string","colors":{}}],"priceCosm":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/creator/items/wearables/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"description": "string", "name": "string", "maxSupply": 0, "colourways": [{"name": "string", "colors": {}}], "priceCosm": 0},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/creator/items/wearables/{id}", strings.NewReader(`{"description":"string","name":"string","maxSupply":0,"colourways":[{"name":"string","colors":{}}],"priceCosm":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/items/wearables/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"description":"string","name":"string","maxSupply":0,"colourways":[{"name":"string","colors":{}}],"priceCosm":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/creator/items/wearables/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"description":"string","name":"string","maxSupply":0,"colourways":[{"name":"string","colors":{}}],"priceCosm":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/creator/items/wearables/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"description\":\"string\",\"name\":\"string\",\"maxSupply\":0,\"colourways\":[{\"name\":\"string\",\"colors\":{}}],\"priceCosm\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatecreatoritemwearable](https://crossly.net/docs/ref-updatecreatoritemwearable). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
