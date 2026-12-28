<!-- Synced from https://crossly.net/docs/ref-liststories.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your active story slides (newest run first, each run in play order), with their overlays: text, listing stickers, @mentions, links, emoji and drawing.

> Read this page on crossly.net: **[crossly.net/docs/ref-liststories](https://crossly.net/docs/ref-liststories)**, the always-current version.

## Your active story slides (newest run first, each run in play order), with their overlays: text, listing stickers, @mentions, links, emoji and drawing.

**`GET https://crossly.net/api/v1/stories`** — Your active story slides (newest run first, each run in play order), with their overlays: text, listing stickers, @mentions, links, emoji and drawing.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListStoriesItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.mediaUrl` | string | yes |  |
| `data.mediaKind` | string | yes |  |
| `data.caption` | string | no |  |
| `data.taggedListingIds` | string[] | yes |  |
| `data.overlays` | ListStoriesItemOverlaysItem[] | yes |  |
| `data.overlays.id` | string | yes |  |
| `data.overlays.kind` | string | yes |  |
| `data.overlays.text` | string | no |  |
| `data.overlays.font` | string | no | One of: `strong` \| `classic` \| `modern` \| `neon` \| `typewriter`. |
| `data.overlays.color` | string | no |  |
| `data.overlays.background` | string | no | One of: `none` \| `solid` \| `translucent`. |
| `data.overlays.align` | string | no | One of: `left` \| `right` \| `center`. |
| `data.overlays.x` | number | no |  |
| `data.overlays.y` | number | no |  |
| `data.overlays.scale` | number | no |  |
| `data.overlays.rotation` | number | no |  |
| `data.overlays.platformListingId` | string | no |  |
| `data.overlays.variant` | string | no | One of: `light` \| `dark`. |
| `data.overlays.username` | string | no |  |
| `data.overlays.url` | string | no |  |
| `data.overlays.label` | string | no |  |
| `data.overlays.emoji` | string | no |  |
| `data.overlays.strokes` | object[] | no |  |
| `data.fit` | string | yes |  |
| `data.mediaTransform` | object | yes |  |
| `data.mediaTransform.scale` | number | yes |  |
| `data.mediaTransform.x` | number | yes |  |
| `data.mediaTransform.y` | number | yes |  |
| `data.audience` | string | yes |  |
| `data.batchId` | string | no |  |
| `data.position` | number | yes |  |
| `data.viewCount` | number | yes |  |
| `data.expiresAt` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.publishAt` | string | no | Scheduled: when it goes up (ISO); null once it is up. |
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
      "mediaUrl": "string",
      "mediaKind": "string",
      "caption": "string",
      "taggedListingIds": [
        "string"
      ],
      "overlays": [
        {
          "id": "string",
          "kind": "string",
          "text": "string",
          "font": "strong",
          "color": "string",
          "background": "none",
          "align": "left",
          "x": 0,
          "y": 0,
          "scale": 0,
          "rotation": 0,
          "platformListingId": "string",
          "variant": "light",
          "username": "string",
          "url": "string",
          "label": "string",
          "emoji": "string",
          "strokes": [
            {}
          ]
        }
      ],
      "fit": "string",
      "mediaTransform": {
        "scale": 0,
        "x": 0,
        "y": 0
      },
      "audience": "string",
      "batchId": "string",
      "position": 0,
      "viewCount": 0,
      "expiresAt": "string",
      "createdAt": "string",
      "publishAt": "string"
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
curl -X GET "https://crossly.net/api/v1/stories" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/stories', {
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
    "https://crossly.net/api/v1/stories",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/stories", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/stories');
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

uri = URI('https://crossly.net/api/v1/stories')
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
    .uri(URI.create("https://crossly.net/api/v1/stories"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-liststories](https://crossly.net/docs/ref-liststories). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
