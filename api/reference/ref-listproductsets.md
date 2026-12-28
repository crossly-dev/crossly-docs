<!-- Synced from https://crossly.net/docs/ref-listproductsets.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List your saved product sets with their live member counts.

> Read this page on crossly.net: **[crossly.net/docs/ref-listproductsets](https://crossly.net/docs/ref-listproductsets)**, the always-current version.

## List your saved product sets with their live member counts.

**`GET https://crossly.net/api/v1/product-sets`** — List your saved product sets with their live member counts.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListProductSetsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.description` | string | no |  |
| `data.filters` | object | no |  |
| `data.filters.search` | string | no |  |
| `data.filters.statuses` | ListProductSetsItemFiltersStatusesItem[] | no |  |
| `data.filters.categories` | string[] | no |  |
| `data.filters.brands` | string[] | no |  |
| `data.filters.tags` | string[] | no |  |
| `data.filters.tagsMatch` | string | no | One of: `all` \| `any`. |
| `data.filters.minPrice` | number | no |  |
| `data.filters.maxPrice` | number | no |  |
| `data.filters.listedOn` | string[] | no |  |
| `data.filters.notListedOn` | string[] | no |  |
| `data.filters.stock` | string | no | One of: `out_of_stock` \| `in_stock`. |
| `data.filters.minQuantity` | number | no |  |
| `data.filters.maxQuantity` | number | no |  |
| `data.filters.minAgeDays` | number | no |  |
| `data.filters.maxAgeDays` | number | no |  |
| `data.includedCount` | number | yes |  |
| `data.excludedCount` | number | yes |  |
| `data.memberCount` | number | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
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
curl -X GET "https://crossly.net/api/v1/product-sets" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/product-sets', {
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
    "https://crossly.net/api/v1/product-sets",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/product-sets", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/product-sets');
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

uri = URI('https://crossly.net/api/v1/product-sets')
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
    .uri(URI.create("https://crossly.net/api/v1/product-sets"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listproductsets](https://crossly.net/docs/ref-listproductsets). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
