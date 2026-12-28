<!-- Synced from https://crossly.net/docs/ref-createstorefronthighlight.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a highlight: title (up to 24 characters), optional coverUrl, and optional storyIds (your live or archived stories) to save into it. Up to 50 per store.

> Read this page on crossly.net: **[crossly.net/docs/ref-createstorefronthighlight](https://crossly.net/docs/ref-createstorefronthighlight)**, the always-current version.

## Create a highlight: title (up to 24 characters), optional coverUrl, and optional storyIds (your live or archived stories) to save into it. Up to 50 per store.

**`POST https://crossly.net/api/v1/storefront/highlights`** — Create a highlight: title (up to 24 characters), optional coverUrl, and optional storyIds (your live or archived stories) to save into it. Up to 50 per store.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `title` | string | yes |  |
| `coverUrl` | string | no |  |
| `storyIds` | string[] | no |  |

```json
{
  "title": "string",
  "coverUrl": "string",
  "storyIds": [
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
| `data.items` | CreateStorefrontHighlightResponseDataItems[] | yes |  |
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
        "mediaTransform": {},
        "listing": {},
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
curl -X POST "https://crossly.net/api/v1/storefront/highlights" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"title":"string","coverUrl":"string","storyIds":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/highlights', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"title":"string","coverUrl":"string","storyIds":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/storefront/highlights",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"title": "string", "coverUrl": "string", "storyIds": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/storefront/highlights", strings.NewReader(`{"title":"string","coverUrl":"string","storyIds":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/highlights');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"title":"string","coverUrl":"string","storyIds":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/storefront/highlights')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"title":"string","coverUrl":"string","storyIds":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/highlights"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"title\":\"string\",\"coverUrl\":\"string\",\"storyIds\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createstorefronthighlight](https://crossly.net/docs/ref-createstorefronthighlight). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
