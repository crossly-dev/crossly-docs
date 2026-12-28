<!-- Synced from https://crossly.net/docs/ref-getsearch.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Search everything in your business at once: inventory, listings, orders, sales, customers, conversations, offers, shipments and returns. Exact identifiers (SKU, barcode, order number, tracking number, buyer email, marketplace listing id or a pasted listing URL) rank first, then prefixes, then fuzzy title / brand / buyer matches. Operators: sku:, order:, buyer:, tracking:, in:<type>, status:, platform:. Groups your token has no read scope for are left out.

> Read this page on crossly.net: **[crossly.net/docs/ref-getsearch](https://crossly.net/docs/ref-getsearch)**, the always-current version.

## Search everything in your business at once: inventory, listings, orders, sales, customers, conversations, offers, shipments and returns. Exact identifiers (SKU, barcode, order number, tracking number, buyer email, marketplace listing id or a pasted listing URL) rank first, then prefixes, then fuzzy title / brand / buyer matches. Operators: sku:, order:, buyer:, tracking:, in:<type>, status:, platform:. Groups your token has no read scope for are left out.

**`GET https://crossly.net/api/v1/search`** — Search everything in your business at once: inventory, listings, orders, sales, customers, conversations, offers, shipments and returns. Exact identifiers (SKU, barcode, order number, tracking number, buyer email, marketplace listing id or a pasted listing URL) rank first, then prefixes, then fuzzy title / brand / buyer matches. Operators: sku:, order:, buyer:, tracking:, in:<type>, status:, platform:. Groups your token has no read scope for are left out.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `q` | query | string | no | What to search for (operators allowed). |
| `types` | query | string | no | Comma-separated groups to search: inventory, listings, orders, sales, customers, conversations, offers, shipments, returns. |
| `limit` | query | integer | no | Hits per group. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `query` | string | yes |  |
| `parsed` | object | yes | What the operators parsed to (echoed so the UI can show chips). |
| `parsed.text` | string | yes | Free text left after operators. |
| `parsed.types` | GetSearchResponseParsedTypesItem[] | no |  |
| `parsed.sku` | string | no |  |
| `parsed.orderId` | string | no |  |
| `parsed.buyer` | string | no |  |
| `parsed.tracking` | string | no |  |
| `parsed.status` | string | no |  |
| `parsed.platform` | string | no |  |
| `groups` | GetSearchResponseGroups[] | yes | Groups with at least one hit, best group first (by its top score). |
| `groups.type` | string | yes | One of: `sales` \| `listings` \| `inventory` \| `orders` \| `offers` \| `conversations` \| `returns` \| `customers` \| `shipments`. |
| `groups.total` | number | yes | Total matches (capped at 1000), not just the rows returned. |
| `groups.hits` | object[] | yes |  |
| `groups.seeAllHref` | string | yes | The full list page filtered to this query (`/orders?q=…`). |
| `top` | object | no | The single best hit overall (Enter opens it), or null. |
| `top.type` | string | yes | One of: `sales` \| `listings` \| `inventory` \| `orders` \| `offers` \| `conversations` \| `returns` \| `customers` \| `shipments`. |
| `top.id` | string | yes |  |
| `top.title` | string | yes |  |
| `top.subtitle` | string | no | One line under the title: price · status · platform · date, already formatted by the server. |
| `top.imageUrl` | string | no | Thumbnail (signed CDN url) or null. |
| `top.platforms` | string[] | yes | Platform ids this row is on (ebay, poshmark, …) for the small logos. |
| `top.status` | string | no |  |
| `top.amountCents` | number | no | Money in cents with currency, when the row has a price/total. |
| `top.currency` | string | no |  |
| `top.at` | string | no | ISO timestamp the row is "about" (sold at, created at, last message at). |
| `top.matched` | string | yes | One of: `url` \| `id` \| `brand` \| `email` \| `text` \| `title` \| `sku` \| `listing_id` \| `order_id` \| `buyer` \| `barcode` \| `tracking`. |
| `top.href` | string | yes | In-app path to open it (`/orders/<id>`, `/inventory/<id>`, …). Must be a declared route. |
| `top.score` | number | yes | 0–1, higher first. Clients may use it to pick the top hit for Enter. |
| `tookMs` | number | yes |  |

```json
{
  "query": "string",
  "parsed": {
    "text": "string",
    "types": [
      "sales"
    ],
    "sku": "string",
    "orderId": "string",
    "buyer": "string",
    "tracking": "string",
    "status": "string",
    "platform": "string"
  },
  "groups": [
    {
      "type": "sales",
      "total": 0,
      "hits": [
        {}
      ],
      "seeAllHref": "string"
    }
  ],
  "top": {
    "type": "sales",
    "id": "string",
    "title": "string",
    "subtitle": "string",
    "imageUrl": "string",
    "platforms": [
      "string"
    ],
    "status": "string",
    "amountCents": 0,
    "currency": "string",
    "at": "string",
    "matched": "url",
    "href": "string",
    "score": 0
  },
  "tookMs": 0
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
curl -X GET "https://crossly.net/api/v1/search" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/search', {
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
    "https://crossly.net/api/v1/search",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/search", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/search');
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

uri = URI('https://crossly.net/api/v1/search')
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
    .uri(URI.create("https://crossly.net/api/v1/search"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getsearch](https://crossly.net/docs/ref-getsearch). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
