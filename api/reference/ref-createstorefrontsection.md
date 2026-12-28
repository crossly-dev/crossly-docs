<!-- Synced from https://crossly.net/docs/ref-createstorefrontsection.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Add a section at the bottom: kind hero | listings | collections | about | policies | social | announcement | faq (default listings), with its config.

> Read this page on crossly.net: **[crossly.net/docs/ref-createstorefrontsection](https://crossly.net/docs/ref-createstorefrontsection)**, the always-current version.

## Add a section at the bottom: kind hero | listings | collections | about | policies | social | announcement | faq (default listings), with its config.

**`POST https://crossly.net/api/v1/storefront/sections`** — Add a section at the bottom: kind hero | listings | collections | about | policies | social | announcement | faq (default listings), with its config.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `kind` | string | no | One of: `listings` \| `collections` \| `policies` \| `about` \| `faq` \| `social` \| `hero` \| `announcement` \| `creations`. |
| `title` | string | no |  |
| `listingIds` | string[] | no |  |
| `config` | object | no |  |
| `visible` | boolean | no |  |

```json
{
  "kind": "listings",
  "title": "string",
  "listingIds": [
    "string"
  ],
  "config": {},
  "visible": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.kind` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.userId` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.title` | string | yes |  |
| `data.visible` | boolean | yes |  |
| `data.position` | number | yes |  |
| `data.listingIds` | string[] | yes |  |

```json
{
  "data": {
    "id": "string",
    "kind": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z",
    "userId": "string",
    "storefrontId": "string",
    "title": "string",
    "visible": true,
    "position": 0,
    "listingIds": [
      "string"
    ]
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
curl -X POST "https://crossly.net/api/v1/storefront/sections" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"kind":"listings","title":"string","listingIds":["string"],"config":{},"visible":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/sections', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"kind":"listings","title":"string","listingIds":["string"],"config":{},"visible":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/storefront/sections",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"kind": "listings", "title": "string", "listingIds": ["string"], "config": {}, "visible": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/storefront/sections", strings.NewReader(`{"kind":"listings","title":"string","listingIds":["string"],"config":{},"visible":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/sections');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"kind":"listings","title":"string","listingIds":["string"],"config":{},"visible":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/storefront/sections')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"kind":"listings","title":"string","listingIds":["string"],"config":{},"visible":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/sections"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"kind\":\"listings\",\"title\":\"string\",\"listingIds\":[\"string\"],\"config\":{},\"visible\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createstorefrontsection](https://crossly.net/docs/ref-createstorefrontsection). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
