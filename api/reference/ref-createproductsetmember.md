<!-- Synced from https://crossly.net/docs/ref-createproductsetmember.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Add / exclude / remove explicit picks for a set.

> Read this page on crossly.net: **[crossly.net/docs/ref-createproductsetmember](https://crossly.net/docs/ref-createproductsetmember)**, the always-current version.

## Add / exclude / remove explicit picks for a set.

**`POST https://crossly.net/api/v1/product-sets/{id}/members`** — Add / exclude / remove explicit picks for a set.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `add` | string[] | no | Add these as explicit 'include' picks (clears an earlier 'exclude' of the same listing). |
| `exclude` | string[] | no | Pin these OUT even when the filters match them. |
| `remove` | string[] | no | Drop any explicit pick (include or exclude) for these — back to filters-only. |

```json
{
  "add": [
    "string"
  ],
  "exclude": [
    "string"
  ],
  "remove": [
    "string"
  ]
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/product-sets`.

```json
{
  "id": "string",
  "name": "string",
  "description": "string",
  "filters": {
    "search": "string",
    "statuses": [
      "active"
    ],
    "categories": [
      "string"
    ],
    "brands": [
      "string"
    ],
    "tags": [
      "string"
    ],
    "tagsMatch": "all",
    "minPrice": 0,
    "maxPrice": 0,
    "listedOn": [
      "string"
    ],
    "notListedOn": [
      "string"
    ],
    "stock": "out_of_stock",
    "minQuantity": 0,
    "maxQuantity": 0,
    "minAgeDays": 0,
    "maxAgeDays": 0
  },
  "includedCount": 0,
  "excludedCount": 0,
  "memberCount": 0,
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z"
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
curl -X POST "https://crossly.net/api/v1/product-sets/{id}/members" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"add":["string"],"exclude":["string"],"remove":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-sets/{id}/members', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"add":["string"],"exclude":["string"],"remove":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/product-sets/{id}/members",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"add": ["string"], "exclude": ["string"], "remove": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/product-sets/{id}/members", strings.NewReader(`{"add":["string"],"exclude":["string"],"remove":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/product-sets/{id}/members');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"add":["string"],"exclude":["string"],"remove":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/product-sets/{id}/members')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"add":["string"],"exclude":["string"],"remove":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/product-sets/{id}/members"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"add\":[\"string\"],\"exclude\":[\"string\"],\"remove\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createproductsetmember](https://crossly.net/docs/ref-createproductsetmember). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
