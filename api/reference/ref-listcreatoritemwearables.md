<!-- Synced from https://crossly.net/docs/ref-listcreatoritemwearables.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your wearables: drafts, in review, live or with changes requested, each with its automated checks and per-colourway designs.

> Read this page on crossly.net: **[crossly.net/docs/ref-listcreatoritemwearables](https://crossly.net/docs/ref-listcreatoritemwearables)**, the always-current version.

## Your wearables: drafts, in review, live or with changes requested, each with its automated checks and per-colourway designs.

**`GET https://crossly.net/api/v1/creator/items/wearables`** — Your wearables: drafts, in review, live or with changes requested, each with its automated checks and per-colourway designs.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListCreatorItemWearablesItem[] | yes | The rows. |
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
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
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
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/creator/items/wearables" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/items/wearables', {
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
    "https://crossly.net/api/v1/creator/items/wearables",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator/items/wearables", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/items/wearables');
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

uri = URI('https://crossly.net/api/v1/creator/items/wearables')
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
    .uri(URI.create("https://crossly.net/api/v1/creator/items/wearables"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listcreatoritemwearables](https://crossly.net/docs/ref-listcreatoritemwearables). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
