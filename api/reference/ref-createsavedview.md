<!-- Synced from https://crossly.net/docs/ref-createsavedview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a saved view in the store (private or shared, optionally pinned).

> Read this page on crossly.net: **[crossly.net/docs/ref-createsavedview](https://crossly.net/docs/ref-createsavedview)**, the always-current version.

## Create a saved view in the store (private or shared, optionally pinned).

**`POST https://crossly.net/api/v1/saved-views`** — Create a saved view in the store (private or shared, optionally pinned).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `resource` | string | yes | One of: `sales` \| `listings` \| `inventory` \| `orders` \| `offers` \| `inbox` \| `returns` \| `issues` \| `publishing` \| `customers` \| `automation_runs`. |
| `name` | string | yes |  |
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

```json
{
  "resource": "sales",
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
  "pinned": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `userId` | string | yes | The account (team owner) the view belongs to. |
| `storeId` | string | no |  |
| `resource` | string | yes |  |
| `name` | string | yes |  |
| `filters` | object | yes |  |
| `viewMode` | string | no |  |
| `visibility` | string | yes | One of: `store` \| `private`. |
| `pinned` | boolean | yes |  |
| `isDefault` | boolean | yes | The caller's own default for this page (per member). |
| `sortOrder` | number | yes |  |
| `createdByUserId` | string | no |  |
| `canEdit` | boolean | yes | The caller saved it (or it predates teams), so they may rename, pin, share or delete it. |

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
curl -X POST "https://crossly.net/api/v1/saved-views" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"resource":"sales","name":"string","filters":{},"viewMode":"string","layout":{"columns":["string"],"photo":true,"density":"compact","mobileMeta":["tags"]},"isDefault":true,"visibility":"store","pinned":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/saved-views', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"resource":"sales","name":"string","filters":{},"viewMode":"string","layout":{"columns":["string"],"photo":true,"density":"compact","mobileMeta":["tags"]},"isDefault":true,"visibility":"store","pinned":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/saved-views",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"resource": "sales", "name": "string", "filters": {}, "viewMode": "string", "layout": {"columns": ["string"], "photo": True, "density": "compact", "mobileMeta": ["tags"]}, "isDefault": True, "visibility": "store", "pinned": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/saved-views", strings.NewReader(`{"resource":"sales","name":"string","filters":{},"viewMode":"string","layout":{"columns":["string"],"photo":true,"density":"compact","mobileMeta":["tags"]},"isDefault":true,"visibility":"store","pinned":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/saved-views');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"resource":"sales","name":"string","filters":{},"viewMode":"string","layout":{"columns":["string"],"photo":true,"density":"compact","mobileMeta":["tags"]},"isDefault":true,"visibility":"store","pinned":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/saved-views')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"resource":"sales","name":"string","filters":{},"viewMode":"string","layout":{"columns":["string"],"photo":true,"density":"compact","mobileMeta":["tags"]},"isDefault":true,"visibility":"store","pinned":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/saved-views"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"resource\":\"sales\",\"name\":\"string\",\"filters\":{},\"viewMode\":\"string\",\"layout\":{\"columns\":[\"string\"],\"photo\":true,\"density\":\"compact\",\"mobileMeta\":[\"tags\"]},\"isDefault\":true,\"visibility\":\"store\",\"pinned\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createsavedview](https://crossly.net/docs/ref-createsavedview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
