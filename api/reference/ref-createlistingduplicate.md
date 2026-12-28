<!-- Synced from https://crossly.net/docs/ref-createlistingduplicate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Copy a listing into 1-50 new drafts titled like the original (no "[COPY]" suffix; `duplicatedFromId` links back). Content, photos and overrides are copied; marketplace state, stats and sale state never are. Works on sold and archived listings too (list similar).

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingduplicate](https://crossly.net/docs/ref-createlistingduplicate)**, the always-current version.

## Copy a listing into 1-50 new drafts titled like the original (no "[COPY]" suffix; `duplicatedFromId` links back). Content, photos and overrides are copied; marketplace state, stats and sale state never are. Works on sold and archived listings too (list similar).

**`POST https://crossly.net/api/v1/listings/{id}/duplicate`** — Copy a listing into 1-50 new drafts titled like the original (no "[COPY]" suffix; `duplicatedFromId` links back). Content, photos and overrides are copied; marketplace state, stats and sale state never are. Works on sold and archived listings too (list similar).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `count` | integer | no | Drafts to make (default 1). |
| `keepPhotos` | boolean | no | Copy the photos and video (default true). |
| `keepPlatformOverrides` | boolean | no | Copy the per-marketplace overrides (default true). |
| `resetSku` | boolean | no | Leave the copy's SKU empty (default true); false keeps the original's. |
| `inventory` | string | no | 'none' (default) no inventory item, 'same' share the original's stock, 'new' a new item per copy. One of: `same` \| `new` \| `none`. |

```json
{
  "count": 0,
  "keepPhotos": true,
  "keepPlatformOverrides": true,
  "resetSku": true,
  "inventory": "same"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sourceListingId` | string | yes |  |
| `listingIds` | string[] | yes |  |
| `copies` | CreateListingDuplicateResponseCopies[] | yes |  |
| `copies.listingId` | string | yes |  |
| `copies.inventoryItemId` | string | no |  |

```json
{
  "sourceListingId": "string",
  "listingIds": [
    "string"
  ],
  "copies": [
    {
      "listingId": "string",
      "inventoryItemId": "string"
    }
  ]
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
curl -X POST "https://crossly.net/api/v1/listings/{id}/duplicate" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"count":0,"keepPhotos":true,"keepPlatformOverrides":true,"resetSku":true,"inventory":"same"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/{id}/duplicate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"count":0,"keepPhotos":true,"keepPlatformOverrides":true,"resetSku":true,"inventory":"same"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/{id}/duplicate",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"count": 0, "keepPhotos": True, "keepPlatformOverrides": True, "resetSku": True, "inventory": "same"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/{id}/duplicate", strings.NewReader(`{"count":0,"keepPhotos":true,"keepPlatformOverrides":true,"resetSku":true,"inventory":"same"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/{id}/duplicate');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"count":0,"keepPhotos":true,"keepPlatformOverrides":true,"resetSku":true,"inventory":"same"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/{id}/duplicate')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"count":0,"keepPhotos":true,"keepPlatformOverrides":true,"resetSku":true,"inventory":"same"}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/{id}/duplicate"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"count\":0,\"keepPhotos\":true,\"keepPlatformOverrides\":true,\"resetSku\":true,\"inventory\":\"same\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingduplicate](https://crossly.net/docs/ref-createlistingduplicate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
