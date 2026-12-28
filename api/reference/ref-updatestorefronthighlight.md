<!-- Synced from https://crossly.net/docs/ref-updatestorefronthighlight.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Rename a highlight or change its cover (coverUrl null = use the first story).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatestorefronthighlight](https://crossly.net/docs/ref-updatestorefronthighlight)**, the always-current version.

## Rename a highlight or change its cover (coverUrl null = use the first story).

**`PATCH https://crossly.net/api/v1/storefront/highlights/{id}`** — Rename a highlight or change its cover (coverUrl null = use the first story).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | no |  |
| `coverUrl` | string | no |  |

```json
{
  "title": "string",
  "coverUrl": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.items` | ListStorefrontHighlightsItemItems[] | yes |  |
| `data.items.caption` | string | no |  |
| `data.items.fit` | string | yes | One of: `cover` \| `contain`. |
| `data.items.mediaTransform` | object | yes |  |
| `data.items.listing` | object | no | The tie-in, resolved (null when `listingId` is null or the listing is no longer live). |
| `data.items.stickerListings` | object[] | yes | Every product the slide's stickers name, resolved, so a sticker on the slide is tappable too. |
| `data.items.sourceStoryId` | string | no | Owner reads only: the story it was copied from (the picker marks those as already added). |
| `data.items.id` | string | yes |  |
| `data.items.mediaUrl` | string | yes |  |
| `data.items.mediaType` | string | yes | One of: `image` \| `video`. |
| `data.items.listingId` | string | no | Optional product tie-in (tap → the listing). |
| `data.items.durationMs` | number | yes |  |
| `data.items.postedAt` | string | yes | When the original story was posted. |
| `data.id` | string | yes |  |
| `data.storefrontId` | string | yes |  |
| `data.title` | string | yes |  |
| `data.coverUrl` | string | no | Custom cover, else the first item's media. |
| `data.position` | number | yes |  |

```json
{
  "data": {
    "items": [
      {
        "caption": "string",
        "fit": "cover",
        "mediaTransform": {
          "scale": 0,
          "x": 0,
          "y": 0
        },
        "listing": {
          "id": "string",
          "slug": "string",
          "title": "string",
          "priceCents": 0,
          "image": "string"
        },
        "stickerListings": [
          {}
        ],
        "sourceStoryId": "string",
        "id": "string",
        "mediaUrl": "string",
        "mediaType": "image",
        "listingId": "string",
        "durationMs": 0,
        "postedAt": "string"
      }
    ],
    "id": "string",
    "storefrontId": "string",
    "title": "string",
    "coverUrl": "string",
    "position": 0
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
curl -X PATCH "https://crossly.net/api/v1/storefront/highlights/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title":"string","coverUrl":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/highlights/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"title":"string","coverUrl":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/storefront/highlights/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"title": "string", "coverUrl": "string"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/storefront/highlights/{id}", strings.NewReader(`{"title":"string","coverUrl":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/highlights/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"title":"string","coverUrl":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/storefront/highlights/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"title":"string","coverUrl":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/highlights/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"title\":\"string\",\"coverUrl\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatestorefronthighlight](https://crossly.net/docs/ref-updatestorefronthighlight). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
