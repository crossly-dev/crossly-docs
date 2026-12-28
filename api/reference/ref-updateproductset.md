<!-- Synced from https://crossly.net/docs/ref-updateproductset.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Update a set: rename, description, or replace its filters.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateproductset](https://crossly.net/docs/ref-updateproductset)**, the always-current version.

## Update a set: rename, description, or replace its filters.

**`PATCH https://crossly.net/api/v1/product-sets/{id}`** — Update a set: rename, description, or replace its filters.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `description` | string | no |  |
| `filters` | object | no |  |
| `filters.search` | string | no |  |
| `filters.statuses` | CreateProductSetRequestFiltersStatusesItem[] | no |  |
| `filters.categories` | string[] | no |  |
| `filters.brands` | string[] | no |  |
| `filters.tags` | string[] | no |  |
| `filters.tagsMatch` | string | no | One of: `all` \| `any`. |
| `filters.minPrice` | number | no |  |
| `filters.maxPrice` | number | no |  |
| `filters.listedOn` | string[] | no |  |
| `filters.notListedOn` | string[] | no |  |
| `filters.stock` | string | no | One of: `out_of_stock` \| `in_stock`. |
| `filters.minQuantity` | number | no |  |
| `filters.maxQuantity` | number | no |  |
| `filters.minAgeDays` | number | no |  |
| `filters.maxAgeDays` | number | no |  |

```json
{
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
  }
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
curl -X PATCH "https://crossly.net/api/v1/product-sets/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","description":"string","filters":{"search":"string","statuses":["active"],"categories":["string"],"brands":["string"],"tags":["string"],"tagsMatch":"all","minPrice":0,"maxPrice":0,"listedOn":["string"],"notListedOn":["string"],"stock":"out_of_stock","minQuantity":0,"maxQuantity":0,"minAgeDays":0,"maxAgeDays":0}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-sets/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","description":"string","filters":{"search":"string","statuses":["active"],"categories":["string"],"brands":["string"],"tags":["string"],"tagsMatch":"all","minPrice":0,"maxPrice":0,"listedOn":["string"],"notListedOn":["string"],"stock":"out_of_stock","minQuantity":0,"maxQuantity":0,"minAgeDays":0,"maxAgeDays":0}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/product-sets/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "description": "string", "filters": {"search": "string", "statuses": ["active"], "categories": ["string"], "brands": ["string"], "tags": ["string"], "tagsMatch": "all", "minPrice": 0, "maxPrice": 0, "listedOn": ["string"], "notListedOn": ["string"], "stock": "out_of_stock", "minQuantity": 0, "maxQuantity": 0, "minAgeDays": 0, "maxAgeDays": 0}},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/product-sets/{id}", strings.NewReader(`{"name":"string","description":"string","filters":{"search":"string","statuses":["active"],"categories":["string"],"brands":["string"],"tags":["string"],"tagsMatch":"all","minPrice":0,"maxPrice":0,"listedOn":["string"],"notListedOn":["string"],"stock":"out_of_stock","minQuantity":0,"maxQuantity":0,"minAgeDays":0,"maxAgeDays":0}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/product-sets/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","description":"string","filters":{"search":"string","statuses":["active"],"categories":["string"],"brands":["string"],"tags":["string"],"tagsMatch":"all","minPrice":0,"maxPrice":0,"listedOn":["string"],"notListedOn":["string"],"stock":"out_of_stock","minQuantity":0,"maxQuantity":0,"minAgeDays":0,"maxAgeDays":0}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/product-sets/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","description":"string","filters":{"search":"string","statuses":["active"],"categories":["string"],"brands":["string"],"tags":["string"],"tagsMatch":"all","minPrice":0,"maxPrice":0,"listedOn":["string"],"notListedOn":["string"],"stock":"out_of_stock","minQuantity":0,"maxQuantity":0,"minAgeDays":0,"maxAgeDays":0}}'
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
    .uri(URI.create("https://crossly.net/api/v1/product-sets/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"description\":\"string\",\"filters\":{\"search\":\"string\",\"statuses\":[\"active\"],\"categories\":[\"string\"],\"brands\":[\"string\"],\"tags\":[\"string\"],\"tagsMatch\":\"all\",\"minPrice\":0,\"maxPrice\":0,\"listedOn\":[\"string\"],\"notListedOn\":[\"string\"],\"stock\":\"out_of_stock\",\"minQuantity\":0,\"maxQuantity\":0,\"minAgeDays\":0,\"maxAgeDays\":0}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateproductset](https://crossly.net/docs/ref-updateproductset). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
