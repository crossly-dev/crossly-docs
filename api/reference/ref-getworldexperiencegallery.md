<!-- Synced from https://crossly.net/docs/ref-getworldexperiencegallery.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The game's gallery: every screenshot and video with its review state (pending / approved / rejected with the reviewer's note), position and caption, plus the limits.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperiencegallery](https://crossly.net/docs/ref-getworldexperiencegallery)**, the always-current version.

## The game's gallery: every screenshot and video with its review state (pending / approved / rejected with the reviewer's note), position and caption, plus the limits.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/gallery`** — The game's gallery: every screenshot and video with its review state (pending / approved / rejected with the reviewer's note), position and caption, plus the limits.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.items` | UpdateWorldExperienceGalleryRoleItem[] | yes |  |
| `data.items.status` | string | yes | One of: `pending` \| `approved` \| `rejected`. |
| `data.items.position` | number | yes |  |
| `data.items.reviewNote` | string | no |  |
| `data.items.bytes` | number | yes |  |
| `data.items.submittedAt` | string | yes |  |
| `data.items.decidedAt` | string | no |  |
| `data.items.id` | string | yes |  |
| `data.items.kind` | string | yes | One of: `image` \| `video`. |
| `data.items.url` | string | yes | The file on Crossly's CDN. |
| `data.items.posterUrl` | string | no | A video's still (null: none; show the game's art). |
| `data.items.caption` | string | yes |  |
| `data.items.role` | string | no | Where it shows (1176): the gallery, or the game's icon / thumbnail / trailer (@crosslister/shared/carnival media.ts). One of: `trailer` \| `thumbnail` \| `icon` \| `gallery`. |
| `data.items.external` | object | no | A YouTube / Vimeo trailer link (`url` is its canonical watch address): play `embedUrl` in a sandboxed iframe, only after a click. |
| `data.limits` | object | yes |  |
| `data.limits.maxImages` | number | yes | Shown (approved or pending) per game. |
| `data.limits.maxVideos` | number | yes |  |
| `data.limits.maxPending` | number | yes | Waiting for review at once per game (a flood is refused, not queued). |
| `data.limits.maxImageBytes` | number | yes |  |
| `data.limits.maxVideoBytes` | number | yes |  |
| `data.limits.maxCaption` | number | yes |  |

```json
{
  "data": {
    "items": [
      {
        "status": "pending",
        "position": 0,
        "reviewNote": "string",
        "bytes": 0,
        "submittedAt": "string",
        "decidedAt": "string",
        "id": "string",
        "kind": "image",
        "url": "string",
        "posterUrl": "string",
        "caption": "string",
        "role": "trailer",
        "external": {
          "embedUrl": "string",
          "provider": "youtube",
          "id": "string"
        }
      }
    ],
    "limits": {
      "maxImages": 0,
      "maxVideos": 0,
      "maxPending": 0,
      "maxImageBytes": 0,
      "maxVideoBytes": 0,
      "maxCaption": 0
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/gallery" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/gallery', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/gallery",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/gallery", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/gallery');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/gallery')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/gallery"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperiencegallery](https://crossly.net/docs/ref-getworldexperiencegallery). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
