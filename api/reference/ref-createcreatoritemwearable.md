<!-- Synced from https://crossly.net/docs/ref-createcreatoritemwearable.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Start a wearable from a template: slug, name, colourways (panel -> #rrggbb), a COSM price and optional edition size. Text is filtered; answers the automated checks. Paid seller plans only.

> Read this page on crossly.net: **[crossly.net/docs/ref-createcreatoritemwearable](https://crossly.net/docs/ref-createcreatoritemwearable)**, the always-current version.

## Start a wearable from a template: slug, name, colourways (panel -> #rrggbb), a COSM price and optional edition size. Text is filtered; answers the automated checks. Paid seller plans only.

**`POST https://crossly.net/api/v1/creator/items/wearables`** — Start a wearable from a template: slug, name, colourways (panel -> #rrggbb), a COSM price and optional edition size. Text is filtered; answers the automated checks. Paid seller plans only.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `templateKey` | string | yes |  |
| `slug` | string | yes |  |
| `name` | string | yes |  |
| `colourways` | ListCreatorItemWearablesItemColourways[] | yes |  |
| `colourways.name` | string | yes |  |
| `colourways.colors` | object | yes |  |
| `priceCosm` | number | yes | Whole COSM. |
| `description` | string | no |  |
| `maxSupply` | number | no |  |

```json
{
  "templateKey": "string",
  "slug": "string",
  "name": "string",
  "colourways": [
    {
      "name": "string",
      "colors": {}
    }
  ],
  "priceCosm": 0,
  "description": "string",
  "maxSupply": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.templateKey` | string | yes |  |
| `data.template` | object | no |  |
| `data.template.name` | string | yes |  |
| `data.template.model` | string | yes |  |
| `data.template.slot` | string | yes |  |
| `data.template.panels` | string[] | yes |  |
| `data.slug` | string | yes |  |
| `data.name` | string | yes |  |
| `data.description` | string | no |  |
| `data.colourways` | ListCreatorItemWearablesItemColourways[] | yes |  |
| `data.colourways.name` | string | yes |  |
| `data.colourways.colors` | object | yes |  |
| `data.priceCosm` | number | yes |  |
| `data.maxSupply` | number | no |  |
| `data.status` | string | yes | One of: `draft` \| `live` \| `rejected` \| `in_review` \| `changes_requested`. |
| `data.checks` | object | yes |  |
| `data.checks.ok` | boolean | yes |  |
| `data.checks.checks` | ListCreatorItemWearablesItemChecksChecks[] | yes |  |
| `data.previewImageUrl` | string | no |  |
| `data.reviewNote` | string | no |  |
| `data.cosmetics` | ListCreatorItemWearablesItemCosmetics[] | yes |  |
| `data.cosmetics.colourway` | string | yes |  |
| `data.cosmetics.cosmeticId` | string | yes |  |
| `data.cosmetics.sku` | string | yes |  |
| `data.cosmetics.active` | boolean | yes |  |
| `data.cosmetics.review` | string | no |  |
| `data.submittedAt` | string | no |  |
| `data.updatedAt` | string | yes |  |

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
curl -X POST "https://crossly.net/api/v1/creator/items/wearables" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"templateKey":"string","slug":"string","name":"string","colourways":[{"name":"string","colors":{}}],"priceCosm":0,"description":"string","maxSupply":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/items/wearables', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"templateKey":"string","slug":"string","name":"string","colourways":[{"name":"string","colors":{}}],"priceCosm":0,"description":"string","maxSupply":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/creator/items/wearables",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"templateKey": "string", "slug": "string", "name": "string", "colourways": [{"name": "string", "colors": {}}], "priceCosm": 0, "description": "string", "maxSupply": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/creator/items/wearables", strings.NewReader(`{"templateKey":"string","slug":"string","name":"string","colourways":[{"name":"string","colors":{}}],"priceCosm":0,"description":"string","maxSupply":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/items/wearables');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"templateKey":"string","slug":"string","name":"string","colourways":[{"name":"string","colors":{}}],"priceCosm":0,"description":"string","maxSupply":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/creator/items/wearables')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"templateKey":"string","slug":"string","name":"string","colourways":[{"name":"string","colors":{}}],"priceCosm":0,"description":"string","maxSupply":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/creator/items/wearables"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"templateKey\":\"string\",\"slug\":\"string\",\"name\":\"string\",\"colourways\":[{\"name\":\"string\",\"colors\":{}}],\"priceCosm\":0,\"description\":\"string\",\"maxSupply\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcreatoritemwearable](https://crossly.net/docs/ref-createcreatoritemwearable). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
