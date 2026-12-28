<!-- Synced from https://crossly.net/docs/ref-createstory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Share a story: 1–10 slides played in order. Each slide is a photo or video plus optional overlays (positions are fractions of the 9:16 frame). Listing stickers must be your own Crossly listings and also tag the slide; @mentions must be real shops. audience: everyone | followers; expiresInHours: 6, 12, 24 or 48; publishAt (ISO, up to 30 days ahead) schedules it: buyers see it from then, and it expires its hours after.

> Read this page on crossly.net: **[crossly.net/docs/ref-createstory](https://crossly.net/docs/ref-createstory)**, the always-current version.

## Share a story: 1–10 slides played in order. Each slide is a photo or video plus optional overlays (positions are fractions of the 9:16 frame). Listing stickers must be your own Crossly listings and also tag the slide; @mentions must be real shops. audience: everyone | followers; expiresInHours: 6, 12, 24 or 48; publishAt (ISO, up to 30 days ahead) schedules it: buyers see it from then, and it expires its hours after.

**`POST https://crossly.net/api/v1/stories`** — Share a story: 1–10 slides played in order. Each slide is a photo or video plus optional overlays (positions are fractions of the 9:16 frame). Listing stickers must be your own Crossly listings and also tag the slide; @mentions must be real shops. audience: everyone | followers; expiresInHours: 6, 12, 24 or 48; publishAt (ISO, up to 30 days ahead) schedules it: buyers see it from then, and it expires its hours after.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `slides` | CreateStoryRequestSlides[] | yes |  |
| `slides.mediaUrl` | string | yes |  |
| `slides.mediaKind` | string | no | One of: `image` \| `video`. |
| `slides.caption` | string | no |  |
| `slides.taggedListingIds` | string[] | no |  |
| `slides.overlays` | object[] | no |  |
| `slides.fit` | string | no | One of: `cover` \| `contain`. |
| `slides.mediaTransform` | object | no |  |
| `slides.mediaTransform.scale` | number | yes |  |
| `slides.mediaTransform.x` | number | yes |  |
| `slides.mediaTransform.y` | number | yes |  |
| `audience` | string | no | One of: `followers` \| `everyone`. |
| `expiresInHours` | number | no |  |
| `publishAt` | string | no | Schedule the run (ISO date-time, up to 30 days ahead); absent = post now. |

```json
{
  "slides": [
    {
      "mediaUrl": "string",
      "mediaKind": "image",
      "caption": "string",
      "taggedListingIds": [
        "string"
      ],
      "overlays": [
        {}
      ],
      "fit": "cover",
      "mediaTransform": {
        "scale": 0,
        "x": 0,
        "y": 0
      }
    }
  ],
  "audience": "followers",
  "expiresInHours": 0,
  "publishAt": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | CreateStoryItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.expiresAt` | string | yes |  |
| `data.publishAt` | string | no |  |
| `data.batchId` | string | no |  |
| `data.position` | number | yes |  |
| `data.sellerUserId` | string | yes |  |
| `data.viewCount` | number | yes |  |
| `data.caption` | string | no |  |
| `data.audience` | string | yes |  |
| `data.mediaUrl` | string | yes |  |
| `data.fit` | string | yes |  |
| `data.mediaKind` | string | yes |  |
| `data.taggedListingIds` | string[] | no |  |
| `data.autoKey` | string | no |  |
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
      "createdAt": "2024-01-01T00:00:00Z",
      "expiresAt": "2024-01-01T00:00:00Z",
      "publishAt": "2024-01-01T00:00:00Z",
      "batchId": "string",
      "position": 0,
      "sellerUserId": "string",
      "viewCount": 0,
      "caption": "string",
      "audience": "string",
      "mediaUrl": "string",
      "fit": "string",
      "mediaKind": "string",
      "taggedListingIds": [
        "string"
      ],
      "autoKey": "string"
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
curl -X POST "https://crossly.net/api/v1/stories" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"slides":[{"mediaUrl":"string","mediaKind":"image","caption":"string","taggedListingIds":["string"],"overlays":[{}],"fit":"cover","mediaTransform":{"scale":0,"x":0,"y":0}}],"audience":"followers","expiresInHours":0,"publishAt":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/stories', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"slides":[{"mediaUrl":"string","mediaKind":"image","caption":"string","taggedListingIds":["string"],"overlays":[{}],"fit":"cover","mediaTransform":{"scale":0,"x":0,"y":0}}],"audience":"followers","expiresInHours":0,"publishAt":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/stories",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"slides": [{"mediaUrl": "string", "mediaKind": "image", "caption": "string", "taggedListingIds": ["string"], "overlays": [{}], "fit": "cover", "mediaTransform": {"scale": 0, "x": 0, "y": 0}}], "audience": "followers", "expiresInHours": 0, "publishAt": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/stories", strings.NewReader(`{"slides":[{"mediaUrl":"string","mediaKind":"image","caption":"string","taggedListingIds":["string"],"overlays":[{}],"fit":"cover","mediaTransform":{"scale":0,"x":0,"y":0}}],"audience":"followers","expiresInHours":0,"publishAt":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/stories');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"slides":[{"mediaUrl":"string","mediaKind":"image","caption":"string","taggedListingIds":["string"],"overlays":[{}],"fit":"cover","mediaTransform":{"scale":0,"x":0,"y":0}}],"audience":"followers","expiresInHours":0,"publishAt":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/stories')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"slides":[{"mediaUrl":"string","mediaKind":"image","caption":"string","taggedListingIds":["string"],"overlays":[{}],"fit":"cover","mediaTransform":{"scale":0,"x":0,"y":0}}],"audience":"followers","expiresInHours":0,"publishAt":"string"}'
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
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"slides\":[{\"mediaUrl\":\"string\",\"mediaKind\":\"image\",\"caption\":\"string\",\"taggedListingIds\":[\"string\"],\"overlays\":[{}],\"fit\":\"cover\",\"mediaTransform\":{\"scale\":0,\"x\":0,\"y\":0}}],\"audience\":\"followers\",\"expiresInHours\":0,\"publishAt\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createstory](https://crossly.net/docs/ref-createstory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
