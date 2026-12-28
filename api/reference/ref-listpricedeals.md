<!-- Synced from https://crossly.net/docs/ref-listpricedeals.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Deals feed: products whose retail price just dropped against the prior window average.

> Read this page on crossly.net: **[crossly.net/docs/ref-listpricedeals](https://crossly.net/docs/ref-listpricedeals)**, the always-current version.

## Deals feed: products whose retail price just dropped against the prior window average.

**`GET https://crossly.net/api/v1/price-deals`** — Deals feed: products whose retail price just dropped against the prior window average.

Candidates are products a store read in the last 3 days. `window` is 24h, 7d (default) or 30d; the baseline is the average over the window before it. `sort` is dropPct (default), dropCents, lowestEver or newest. Prices are integer cents. Each row: productId, title, brand, imageUrl, currentCents, previousCents (the baseline average), dropPct, dropCents, store, url (https only), isLowestEver, isLowest90, observedAt, watched, watchId. `meta.nextCursor` pages on.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `minDropPct` | query | number | no | Default 10. |
| `minPriceCents` | query | integer | no |  |
| `maxPriceCents` | query | integer | no |  |
| `category` | query | string | no | Text in the title or model. |
| `brand` | query | string | no |  |
| `store` | query | string | no | Platform id or host, e.g. walmart. |
| `inStockOnly` | query | boolean | no |  |
| `sort` | query | string | no |  |
| `window` | query | string | no |  |
| `limit` | query | integer | no | Default 24. |
| `cursor` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListPriceDealsItem[] | yes | The rows. |
| `data.productId` | string | yes |  |
| `data.title` | string | yes |  |
| `data.brand` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.currentCents` | number | no |  |
| `data.previousCents` | number | no | The baseline: the prior-window average (deals) or the 30-day average (finder). |
| `data.dropPct` | number | no |  |
| `data.dropCents` | number | no |  |
| `data.store` | string | no | The cheapest fresh store's platform id / host. |
| `data.url` | string | no | https only, else null. |
| `data.isLowestEver` | boolean | yes |  |
| `data.isLowest90` | boolean | yes |  |
| `data.observedAt` | string | no |  |
| `data.watched` | boolean | yes |  |
| `data.watchId` | string | no | The seller's watch id when watched (a Track toggle needs it to untrack). |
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
      "productId": "string",
      "title": "string",
      "brand": "string",
      "imageUrl": "string",
      "currentCents": 0,
      "previousCents": 0,
      "dropPct": 0,
      "dropCents": 0,
      "store": "string",
      "url": "string",
      "isLowestEver": true,
      "isLowest90": true,
      "observedAt": "string",
      "watched": true,
      "watchId": "string"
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
curl -X GET "https://crossly.net/api/v1/price-deals" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-deals', {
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
    "https://crossly.net/api/v1/price-deals",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/price-deals", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-deals');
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

uri = URI('https://crossly.net/api/v1/price-deals')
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
    .uri(URI.create("https://crossly.net/api/v1/price-deals"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listpricedeals](https://crossly.net/docs/ref-listpricedeals). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
