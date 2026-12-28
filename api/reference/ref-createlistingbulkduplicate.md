<!-- Synced from https://crossly.net/docs/ref-createlistingbulkduplicate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One draft copy of each listing (1-100), titled like the original. A listing that cannot be copied is reported on its row; after a plan-limit refusal the rest are reported refused.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingbulkduplicate](https://crossly.net/docs/ref-createlistingbulkduplicate)**, the always-current version.

## One draft copy of each listing (1-100), titled like the original. A listing that cannot be copied is reported on its row; after a plan-limit refusal the rest are reported refused.

**`POST https://crossly.net/api/v1/listings/bulk-duplicate`** — One draft copy of each listing (1-100), titled like the original. A listing that cannot be copied is reported on its row; after a plan-limit refusal the rest are reported refused.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ids` | string[] | yes |  |
| `keepPhotos` | boolean | no | Copy the photos and video (default true). |
| `keepPlatformOverrides` | boolean | no | Copy the per-marketplace overrides (default true). |
| `resetSku` | boolean | no | Leave the copy's SKU empty (default true); false keeps the original's. |
| `inventory` | string | no | 'none' (default) no inventory item, 'same' share the original's stock, 'new' a new item per copy. One of: `same` \| `new` \| `none`. |

```json
{
  "ids": [
    "string"
  ],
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
| `duplicated` | number | yes |  |
| `failed` | number | yes |  |
| `results` | CreateListingBulkDuplicateResponseResults[] | yes |  |
| `results.sourceListingId` | string | yes |  |
| `results.listingIds` | string[] | yes |  |
| `results.error` | object | no | Why this one was not copied (a missing listing, the plan limit); absent on success. |
| `results.error.code` | string | yes |  |
| `results.error.message` | string | yes |  |

```json
{
  "duplicated": 0,
  "failed": 0,
  "results": [
    {
      "sourceListingId": "string",
      "listingIds": [
        "string"
      ],
      "error": {
        "code": "string",
        "message": "string"
      }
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
curl -X POST "https://crossly.net/api/v1/listings/bulk-duplicate" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"ids":["string"],"keepPhotos":true,"keepPlatformOverrides":true,"resetSku":true,"inventory":"same"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/bulk-duplicate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"ids":["string"],"keepPhotos":true,"keepPlatformOverrides":true,"resetSku":true,"inventory":"same"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/bulk-duplicate",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"ids": ["string"], "keepPhotos": True, "keepPlatformOverrides": True, "resetSku": True, "inventory": "same"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/bulk-duplicate", strings.NewReader(`{"ids":["string"],"keepPhotos":true,"keepPlatformOverrides":true,"resetSku":true,"inventory":"same"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/bulk-duplicate');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"ids":["string"],"keepPhotos":true,"keepPlatformOverrides":true,"resetSku":true,"inventory":"same"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/bulk-duplicate')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"ids":["string"],"keepPhotos":true,"keepPlatformOverrides":true,"resetSku":true,"inventory":"same"}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/bulk-duplicate"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"ids\":[\"string\"],\"keepPhotos\":true,\"keepPlatformOverrides\":true,\"resetSku\":true,\"inventory\":\"same\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingbulkduplicate](https://crossly.net/docs/ref-createlistingbulkduplicate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
