<!-- Synced from https://crossly.net/docs/ref-createcreatorcardsetart.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One card's art: a PNG (base64, at most 1 MB and 2048 px), scanned and stored until the version is approved.

> Read this page on crossly.net: **[crossly.net/docs/ref-createcreatorcardsetart](https://crossly.net/docs/ref-createcreatorcardsetart)**, the always-current version.

## One card's art: a PNG (base64, at most 1 MB and 2048 px), scanned and stored until the version is approved.

**`POST https://crossly.net/api/v1/creator/cards/sets/{id}/art/{slug}`** — One card's art: a PNG (base64, at most 1 MB and 2048 px), scanned and stored until the version is approved.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `slug` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `pngBase64` | string | yes |  |

```json
{
  "pngBase64": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/creator/cards/sets`.

```json
{
  "data": {
    "check": {
      "ok": true,
      "issues": [
        {
          "path": "string",
          "message": "string"
        }
      ],
      "conformance": [
        "string"
      ],
      "starters": 0
    },
    "id": "string",
    "name": "string",
    "updatedAt": "string",
    "publishedAt": "string",
    "gameId": "string",
    "setCode": "string",
    "publishedVersion": 0,
    "publishedSemver": "string",
    "draft": {
      "description": "string",
      "name": "string",
      "rating": "everyone",
      "cosm": {
        "pack": 0,
        "singles": {
          "common": 0,
          "uncommon": 0,
          "rare": 0,
          "legendary": 0
        },
        "supply": {
          "common": 0,
          "uncommon": 0,
          "rare": 0,
          "legendary": 0
        }
      },
      "print": {
        "edition": 0,
        "materialTier": "standard",
        "complexity": "simple"
      },
      "cards": [
        {
          "slug": "string",
          "name": "string",
          "type": "string",
          "rarity": "common",
          "text": [
            "string"
          ],
          "flavor": "string",
          "power": 0,
          "draw": 0,
          "guard": 0,
          "art": {}
        }
      ],
      "gameId": "string",
      "chainAutoUnlock": true,
      "minutes": 0,
      "setCode": "string",
      "frame": {
        "accent": "string",
        "ink": "string"
      },
      "setTitle": "string"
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
curl -X POST "https://crossly.net/api/v1/creator/cards/sets/{id}/art/{slug}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"pngBase64":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/cards/sets/{id}/art/{slug}', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"pngBase64":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/creator/cards/sets/{id}/art/{slug}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"pngBase64": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/creator/cards/sets/{id}/art/{slug}", strings.NewReader(`{"pngBase64":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/cards/sets/{id}/art/{slug}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"pngBase64":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/creator/cards/sets/{id}/art/{slug}')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"pngBase64":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/creator/cards/sets/{id}/art/{slug}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"pngBase64\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcreatorcardsetart](https://crossly.net/docs/ref-createcreatorcardsetart). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
