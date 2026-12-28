<!-- Synced from https://crossly.net/docs/ref-listtoolboxlibrary.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Assets you may insert: licences you bought, your own, free ones you used.

> Read this page on crossly.net: **[crossly.net/docs/ref-listtoolboxlibrary](https://crossly.net/docs/ref-listtoolboxlibrary)**, the always-current version.

## Assets you may insert: licences you bought, your own, free ones you used.

**`GET https://crossly.net/api/v1/toolbox/library`** — Assets you may insert: licences you bought, your own, free ones you used.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListToolboxLibraryItem[] | yes | The rows. |
| `data.asset` | object | yes |  |
| `data.asset.id` | string | yes |  |
| `data.asset.kind` | string | yes | One of: `image` \| `model` \| `script` \| `package` \| `sound` \| `animation`. |
| `data.asset.name` | string | yes |  |
| `data.asset.description` | string | yes |  |
| `data.asset.tags` | string[] | yes |  |
| `data.asset.priceCents` | number | yes |  |
| `data.asset.author` | object | yes |  |
| `data.asset.installs` | number | yes |  |
| `data.asset.rating` | object | yes | 1172 ratings: average stars (null before the first) and how many. |
| `data.asset.thumbnailUrl` | string | no |  |
| `data.asset.version` | number | yes | Live version number (0 while the first is in review). |
| `data.asset.updatedAt` | string | yes |  |
| `data.asset.owned` | boolean | yes | May the viewer insert it: free, theirs, or licensed. |
| `data.licence` | string | yes | One of: `free` \| `purchased` \| `own`. |
| `data.purchase` | object | no |  |
| `data.purchase.id` | string | yes |  |
| `data.purchase.paidAt` | string | no |  |
| `data.lastUsedAt` | string | no |  |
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
      "asset": {
        "id": "string",
        "kind": "image",
        "name": "string",
        "description": "string",
        "tags": [
          "string"
        ],
        "priceCents": 0,
        "author": {
          "userId": "string",
          "handle": "string",
          "displayName": "string"
        },
        "installs": 0,
        "rating": {
          "average": 0,
          "count": 0
        },
        "thumbnailUrl": "string",
        "version": 0,
        "updatedAt": "string",
        "owned": true
      },
      "licence": "free",
      "purchase": {
        "id": "string",
        "paidAt": "string"
      },
      "lastUsedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/toolbox/library" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/toolbox/library', {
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
    "https://crossly.net/api/v1/toolbox/library",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/toolbox/library", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/toolbox/library');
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

uri = URI('https://crossly.net/api/v1/toolbox/library')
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
    .uri(URI.create("https://crossly.net/api/v1/toolbox/library"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listtoolboxlibrary](https://crossly.net/docs/ref-listtoolboxlibrary). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
