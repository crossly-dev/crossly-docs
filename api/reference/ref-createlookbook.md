<!-- Synced from https://crossly.net/docs/ref-createlookbook.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a lookbook. Pass templateId (classic, editorial, hero, magazine, drop, sale, postcard) to start it from a template styled with your storefront brand kit.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlookbook](https://crossly.net/docs/ref-createlookbook)**, the always-current version.

## Create a lookbook. Pass templateId (classic, editorial, hero, magazine, drop, sale, postcard) to start it from a template styled with your storefront brand kit.

**`POST https://crossly.net/api/v1/lookbooks`** — Create a lookbook. Pass templateId (classic, editorial, hero, magazine, drop, sale, postcard) to start it from a template styled with your storefront brand kit.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | yes |  |
| `description` | string | no |  |
| `templateId` | string | no |  |
| `isPublished` | boolean | no |  |

```json
{
  "title": "string",
  "description": "string",
  "templateId": "string",
  "isPublished": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.lookbook` | object | yes |  |
| `data.lookbook.id` | string | yes |  |
| `data.lookbook.slug` | string | yes |  |
| `data.lookbook.title` | string | yes |  |
| `data.lookbook.description` | string | no |  |
| `data.lookbook.coverImageUrl` | string | no |  |
| `data.lookbook.isPublished` | boolean | yes |  |
| `data.lookbook.publicUrl` | string | yes |  |
| `data.version` | number | yes |  |
| `data.latestVersion` | number | yes |  |
| `data.design` | object | no |  |
| `data.design.schema` | number | yes |  |
| `data.design.size` | object | yes |  |
| `data.design.pages` | object[] | yes |  |
| `data.design.brand` | object | no |  |
| `data.listings` | object | yes |  |
| `data.brand` | object | yes |  |
| `data.brand.colors` | string[] | yes |  |
| `data.brand.logoUrl` | string | no |  |
| `data.brand.headingFont` | string | yes | One of: `system` \| `inter` \| `space-grotesk` \| `playfair` \| `cormorant` \| `archivo-black` \| `dm-serif` \| `syne` \| `bebas` \| `caveat` \| `mono` \| `serif`. |
| `data.brand.bodyFont` | string | yes | One of: `system` \| `inter` \| `space-grotesk` \| `playfair` \| `cormorant` \| `archivo-black` \| `dm-serif` \| `syne` \| `bebas` \| `caveat` \| `mono` \| `serif`. |
| `data.brand.shopName` | string | no |  |
| `data.renders` | object | yes |  |

```json
{
  "data": {
    "lookbook": {
      "id": "string",
      "slug": "string",
      "title": "string",
      "description": "string",
      "coverImageUrl": "string",
      "isPublished": true,
      "publicUrl": "string"
    },
    "version": 0,
    "latestVersion": 0,
    "design": {
      "schema": 0,
      "size": {
        "w": 0,
        "h": 0
      },
      "pages": [
        {}
      ],
      "brand": {
        "colors": [
          "string"
        ],
        "logoUrl": "string",
        "headingFont": "system",
        "bodyFont": "system",
        "shopName": "string"
      }
    },
    "listings": {},
    "brand": {
      "colors": [
        "string"
      ],
      "logoUrl": "string",
      "headingFont": "system",
      "bodyFont": "system",
      "shopName": "string"
    },
    "renders": {}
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
curl -X POST "https://crossly.net/api/v1/lookbooks" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title":"string","description":"string","templateId":"string","isPublished":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/lookbooks', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"title":"string","description":"string","templateId":"string","isPublished":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/lookbooks",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"title": "string", "description": "string", "templateId": "string", "isPublished": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/lookbooks", strings.NewReader(`{"title":"string","description":"string","templateId":"string","isPublished":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/lookbooks');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"title":"string","description":"string","templateId":"string","isPublished":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/lookbooks')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"title":"string","description":"string","templateId":"string","isPublished":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/lookbooks"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"title\":\"string\",\"description\":\"string\",\"templateId\":\"string\",\"isPublished\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlookbook](https://crossly.net/docs/ref-createlookbook). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
