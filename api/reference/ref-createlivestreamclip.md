<!-- Synced from https://crossly.net/docs/ref-createlivestreamclip.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Cut a shoppable clip from an ended show’s replay: startSec / endSec (at most 180 s apart), optional title and up to 12 of your listing ids it sells. Needs a Cloudflare Stream replay; the clip shows in the store profile’s Clips block.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlivestreamclip](https://crossly.net/docs/ref-createlivestreamclip)**, the always-current version.

## Cut a shoppable clip from an ended show’s replay: startSec / endSec (at most 180 s apart), optional title and up to 12 of your listing ids it sells. Needs a Cloudflare Stream replay; the clip shows in the store profile’s Clips block.

**`POST https://crossly.net/api/v1/live-streams/{id}/clips`** — Cut a shoppable clip from an ended show’s replay: startSec / endSec (at most 180 s apart), optional title and up to 12 of your listing ids it sells. Needs a Cloudflare Stream replay; the clip shows in the store profile’s Clips block.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `startSec` |  | yes |  |
| `endSec` |  | yes |  |
| `title` | string | no |  |
| `listingIds` | string[] | no |  |

```json
{
  "startSec": {},
  "endSec": {},
  "title": "string",
  "listingIds": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.streamId` | string | yes |  |
| `data.storeId` | string | no |  |
| `data.title` | string | yes |  |
| `data.videoUid` | string | yes |  |
| `data.playbackUrl` | string | no |  |
| `data.thumbnailUrl` | string | no |  |
| `data.startSec` | number | yes |  |
| `data.endSec` | number | yes |  |
| `data.listingIds` | string[] | yes |  |
| `data.items` | ListLiveStreamClipsItemItems[] | yes |  |
| `data.items.platformListingId` | string | yes |  |
| `data.items.slug` | string | no |  |
| `data.items.title` | string | no |  |
| `data.items.imageUrl` | string | no |  |
| `data.createdAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "streamId": "string",
    "storeId": "string",
    "title": "string",
    "videoUid": "string",
    "playbackUrl": "string",
    "thumbnailUrl": "string",
    "startSec": 0,
    "endSec": 0,
    "listingIds": [
      "string"
    ],
    "items": [
      {
        "platformListingId": "string",
        "slug": "string",
        "title": "string",
        "imageUrl": "string"
      }
    ],
    "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/live-streams/{id}/clips" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"startSec":{},"endSec":{},"title":"string","listingIds":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/live-streams/{id}/clips', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"startSec":{},"endSec":{},"title":"string","listingIds":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/live-streams/{id}/clips",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"startSec": {}, "endSec": {}, "title": "string", "listingIds": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/live-streams/{id}/clips", strings.NewReader(`{"startSec":{},"endSec":{},"title":"string","listingIds":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/live-streams/{id}/clips');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"startSec":{},"endSec":{},"title":"string","listingIds":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/live-streams/{id}/clips')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"startSec":{},"endSec":{},"title":"string","listingIds":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/live-streams/{id}/clips"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"startSec\":{},\"endSec\":{},\"title\":\"string\",\"listingIds\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlivestreamclip](https://crossly.net/docs/ref-createlivestreamclip). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
