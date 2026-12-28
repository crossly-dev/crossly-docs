<!-- Synced from https://crossly.net/docs/ref-listpricewatches.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your price watchlist (up to 200 items) with the current price, 30-day average, lows and rule count.

> Read this page on crossly.net: **[crossly.net/docs/ref-listpricewatches](https://crossly.net/docs/ref-listpricewatches)**, the always-current version.

## Your price watchlist (up to 200 items) with the current price, 30-day average, lows and rule count.

**`GET https://crossly.net/api/v1/price-watches`** — Your price watchlist (up to 200 items) with the current price, 30-day average, lows and rule count.

Money fields are integer cents. `sort=recent` (default) is newest first; `sort=drop` puts the biggest price drop against the 30-day average first.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `sort` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListPriceWatchesItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.productId` | string | yes |  |
| `data.key` | string | yes |  |
| `data.title` | string | yes |  |
| `data.imageUrl` | string | no |  |
| `data.targetPriceCents` | number | no |  |
| `data.note` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.currentRetailCents` | number | no | LOWEST of each fresh store's latest retail point (<= STALE_SOURCE_DAYS old). |
| `data.currentResaleActiveCents` | number | no |  |
| `data.inStock` | boolean | no | true if any fresh store says in stock; false if all known say out; else null. |
| `data.avg30Cents` | number | no | Mean of the daily last retail price over 30 days (days with a point). |
| `data.lowest90Cents` | number | no |  |
| `data.lowestEverCents` | number | no |  |
| `data.dropPct30` | number | no | (current - avg30) / avg30 |
| `data.isLowest90` | boolean | yes |  |
| `data.lastChangeAt` | string | no |  |
| `data.retailSourceUrl` | string | no | An https store URL from price_product_sources, for the "open store" link. |
| `data.ruleCount` | number | yes |  |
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
      "productId": "string",
      "key": "string",
      "title": "string",
      "imageUrl": "string",
      "targetPriceCents": 0,
      "note": "string",
      "createdAt": "string",
      "currentRetailCents": 0,
      "currentResaleActiveCents": 0,
      "inStock": true,
      "avg30Cents": 0,
      "lowest90Cents": 0,
      "lowestEverCents": 0,
      "dropPct30": 0,
      "isLowest90": true,
      "lastChangeAt": "string",
      "retailSourceUrl": "string",
      "ruleCount": 0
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
curl -X GET "https://crossly.net/api/v1/price-watches" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-watches', {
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
    "https://crossly.net/api/v1/price-watches",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/price-watches", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-watches');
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

uri = URI('https://crossly.net/api/v1/price-watches')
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
    .uri(URI.create("https://crossly.net/api/v1/price-watches"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listpricewatches](https://crossly.net/docs/ref-listpricewatches). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
