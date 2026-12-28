<!-- Synced from https://crossly.net/shop/docs/ref-listbuyercatalogsearch.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Search the Crossly catalogue.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-listbuyercatalogsearch](https://crossly.net/shop/docs/ref-listbuyercatalogsearch)**, the always-current version.

## Search the Crossly catalogue.

**`GET https://crossly.net/api/v1/buyer/catalog/search`** — Search the Crossly catalogue.

Keyset-paginated. Pass the `nextCursor` you were given back as `cursor`; page 500 costs the same as page 1. Cursors are opaque — do not parse them. Responses carry an ETag: send it back as If-None-Match and an unchanged page answers 304, which is free. `sort=popular` is deliberately unavailable, because a cursor into a continuously-reordering list silently skips rows.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `q` | query | string | no |  |
| `brand` | query | string | no |  |
| `category` | query | string | no |  |
| `condition` | query | string | no |  |
| `seller` | query | string | no |  |
| `minPriceCents` | query | number | no |  |
| `maxPriceCents` | query | number | no |  |
| `listedAfter` | query | string | no |  |
| `inStockOnly` | query | string | no |  |
| `sort` | query | string | no |  |
| `limit` | query | number | no |  |
| `cursor` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListBuyerCatalogSearchItem[] | yes | The rows. |
| `data.slug` | string | yes |  |
| `data.title` | string | yes |  |
| `data.priceCents` | number | yes |  |
| `data.compareAtCents` | number | no | MSRP above the ask, or null. Never fabricated from a stale value. |
| `data.currency` | string | yes |  |
| `data.condition` | string | no |  |
| `data.brand` | string | no |  |
| `data.categoryMain` | string | no |  |
| `data.categorySub` | string | no |  |
| `data.thumbnail` | string | no |  |
| `data.images` | string[] | yes |  |
| `data.sellerUsername` | string | no |  |
| `data.sellerDisplayName` | string | no |  |
| `data.quantityAvailable` | number | yes | Units a buyer can actually take right now. Reserved units are excluded. |
| `data.listedAt` | string | no |  |
| `data.url` | string | yes | Canonical buyer-facing URL, so a client never has to build one. |
| `data.aiMedia` | boolean | yes | The listing's media include AI-generated images/video (or the seller declared it). |
| `data.aiMediaDetected` | boolean | yes | The AI tag is there only because Crossly's detector flagged an image (0507). |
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
      "slug": "string",
      "title": "string",
      "priceCents": 0,
      "compareAtCents": 0,
      "currency": "string",
      "condition": "string",
      "brand": "string",
      "categoryMain": "string",
      "categorySub": "string",
      "thumbnail": "string",
      "images": [
        "string"
      ],
      "sellerUsername": "string",
      "sellerDisplayName": "string",
      "quantityAvailable": 0,
      "listedAt": "string",
      "url": "string",
      "aiMedia": true,
      "aiMediaDetected": true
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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/catalog/search" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/search', {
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
    "https://crossly.net/api/v1/buyer/catalog/search",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/catalog/search", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/search');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/search')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/search"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-listbuyercatalogsearch](https://crossly.net/shop/docs/ref-listbuyercatalogsearch). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
