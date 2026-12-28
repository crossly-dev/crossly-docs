<!-- Synced from https://crossly.net/docs/ref-updatesavedview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Update a saved view, or set it as your default.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatesavedview](https://crossly.net/docs/ref-updatesavedview)**, the always-current version.

## Update a saved view, or set it as your default.

**`PATCH https://crossly.net/api/v1/saved-views/{id}`** — Update a saved view, or set it as your default.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `filters` | object | no |  |
| `viewMode` | string | no |  |
| `layout` | object | no |  |
| `layout.columns` | string[] | yes |  |
| `layout.photo` | boolean | yes |  |
| `layout.density` | string | yes | One of: `compact` \| `comfortable`. |
| `layout.mobileMeta` | CreateSavedViewRequestLayoutMobileMetaItem[] | no |  |
| `isDefault` | boolean | no |  |
| `visibility` | string | no | One of: `store` \| `private`. |
| `pinned` | boolean | no |  |
| `sortOrder` | number | no |  |

```json
{
  "name": "string",
  "filters": {},
  "viewMode": "string",
  "layout": {
    "columns": [
      "string"
    ],
    "photo": true,
    "density": "compact",
    "mobileMeta": [
      "tags"
    ]
  },
  "isDefault": true,
  "visibility": "store",
  "pinned": true,
  "sortOrder": 0
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/saved-views`.

```json
{
  "id": "string",
  "userId": "string",
  "storeId": "string",
  "resource": "string",
  "name": "string",
  "filters": {},
  "viewMode": "string",
  "visibility": "store",
  "pinned": true,
  "isDefault": true,
  "sortOrder": 0,
  "createdByUserId": "string",
  "canEdit": true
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
curl -X PATCH "https://crossly.net/api/v1/saved-views/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","filters":{},"viewMode":"string","layout":{"columns":["string"],"photo":true,"density":"compact","mobileMeta":["tags"]},"isDefault":true,"visibility":"store","pinned":true,"sortOrder":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/saved-views/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","filters":{},"viewMode":"string","layout":{"columns":["string"],"photo":true,"density":"compact","mobileMeta":["tags"]},"isDefault":true,"visibility":"store","pinned":true,"sortOrder":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/saved-views/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "filters": {}, "viewMode": "string", "layout": {"columns": ["string"], "photo": True, "density": "compact", "mobileMeta": ["tags"]}, "isDefault": True, "visibility": "store", "pinned": True, "sortOrder": 0},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/saved-views/{id}", strings.NewReader(`{"name":"string","filters":{},"viewMode":"string","layout":{"columns":["string"],"photo":true,"density":"compact","mobileMeta":["tags"]},"isDefault":true,"visibility":"store","pinned":true,"sortOrder":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/saved-views/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","filters":{},"viewMode":"string","layout":{"columns":["string"],"photo":true,"density":"compact","mobileMeta":["tags"]},"isDefault":true,"visibility":"store","pinned":true,"sortOrder":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/saved-views/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","filters":{},"viewMode":"string","layout":{"columns":["string"],"photo":true,"density":"compact","mobileMeta":["tags"]},"isDefault":true,"visibility":"store","pinned":true,"sortOrder":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/saved-views/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"filters\":{},\"viewMode\":\"string\",\"layout\":{\"columns\":[\"string\"],\"photo\":true,\"density\":\"compact\",\"mobileMeta\":[\"tags\"]},\"isDefault\":true,\"visibility\":\"store\",\"pinned\":true,\"sortOrder\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatesavedview](https://crossly.net/docs/ref-updatesavedview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
