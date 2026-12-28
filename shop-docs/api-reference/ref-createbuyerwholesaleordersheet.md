<!-- Synced from https://crossly.net/shop/docs/ref-createbuyerwholesaleordersheet.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Save an order sheet: name, lines [{ platformListingId, listingVariantId?, catalogId?, quantity }] from one seller, optional catalogId, poReference, note.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyerwholesaleordersheet](https://crossly.net/shop/docs/ref-createbuyerwholesaleordersheet)**, the always-current version.

## Save an order sheet: name, lines [{ platformListingId, listingVariantId?, catalogId?, quantity }] from one seller, optional catalogId, poReference, note.

**`POST https://crossly.net/api/v1/buyer/wholesale/order-sheets`** — Save an order sheet: name, lines [{ platformListingId, listingVariantId?, catalogId?, quantity }] from one seller, optional catalogId, poReference, note.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.lines` | BuyerWholesaleOrderSheetResponseDataLines[] | yes |  |
| `data.lines.platformListingId` | string | yes |  |
| `data.lines.listingVariantId` | string | no |  |
| `data.lines.variantName` | string | no |  |
| `data.lines.catalogId` | string | no |  |
| `data.lines.sellerUserId` | string | no |  |
| `data.lines.slug` | string | no |  |
| `data.lines.title` | string | no |  |
| `data.lines.imageUrl` | string | no |  |
| `data.lines.sku` | string | no |  |
| `data.lines.category` | string | no |  |
| `data.lines.quantity` | number | yes |  |
| `data.lines.unitPriceCents` | number | no | Today's unit price at this quantity; null when hidden or unavailable. |
| `data.lines.pricesHidden` | boolean | yes |  |
| `data.lines.stock` | number | no | Units buyable now; null = untracked. |
| `data.lines.available` | boolean | yes |  |
| `data.lines.terms` | object | yes |  |
| `data.lines.flags` | BuyerWholesaleOrderSheetResponseDataLinesFlagsItem[] | yes |  |
| `data.subtotalCents` | number | yes | Sum of today's priced lines (hidden prices count as 0). |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.sellerUserId` | string | no |  |
| `data.sellerName` | string | no |  |
| `data.catalogId` | string | no |  |
| `data.poReference` | string | no |  |
| `data.note` | string | no |  |
| `data.lineCount` | number | yes |  |
| `data.unitCount` | number | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "lines": [
      {
        "platformListingId": "string",
        "listingVariantId": "string",
        "variantName": "string",
        "catalogId": "string",
        "sellerUserId": "string",
        "slug": "string",
        "title": "string",
        "imageUrl": "string",
        "sku": "string",
        "category": "string",
        "quantity": 0,
        "unitPriceCents": 0,
        "pricesHidden": true,
        "stock": 0,
        "available": true,
        "terms": {
          "moq": 0,
          "casePack": 0,
          "maxPerOrder": 0,
          "leadTimeDays": 0,
          "backorder": "string",
          "restockEta": "string"
        },
        "flags": [
          "unavailable"
        ]
      }
    ],
    "subtotalCents": 0,
    "id": "string",
    "name": "string",
    "sellerUserId": "string",
    "sellerName": "string",
    "catalogId": "string",
    "poReference": "string",
    "note": "string",
    "lineCount": 0,
    "unitCount": 0,
    "createdAt": "string",
    "updatedAt": "string"
  }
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
curl -X POST "https://crossly.net/api/v1/buyer/wholesale/order-sheets" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/wholesale/order-sheets', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/buyer/wholesale/order-sheets",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/wholesale/order-sheets", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/wholesale/order-sheets');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/buyer/wholesale/order-sheets')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/wholesale/order-sheets"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyerwholesaleordersheet](https://crossly.net/shop/docs/ref-createbuyerwholesaleordersheet). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
