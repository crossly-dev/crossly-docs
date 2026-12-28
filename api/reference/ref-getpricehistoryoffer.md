<!-- Synced from https://crossly.net/docs/ref-getpricehistoryoffer.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Current offers for a product: sellers by condition and fulfilment, buy box flagged.

> Read this page on crossly.net: **[crossly.net/docs/ref-getpricehistoryoffer](https://crossly.net/docs/ref-getpricehistoryoffer)**, the always-current version.

## Current offers for a product: sellers by condition and fulfilment, buy box flagged.

**`GET https://crossly.net/api/v1/price-history/offers`** — Current offers for a product: sellers by condition and fulfilment, buy box flagged.

Groups are condition then fulfilment (fba, fbm, store, marketplace, pickup), cheapest total first; each offer carries the public seller summary (name, rating). `history=1` adds each offer's 90-day price history. Integer cents.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `productId` | query | string | yes | Crossly price product id (from price-products / price-deals). |
| `history` | query | boolean | no | Include per-offer price history. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `productId` | string | yes |  |
| `groups` | GetPriceHistoryOfferResponseGroups[] | yes | Offers last seen inside the freshness window (active ones), grouped by condition then fulfilment, cheapest first. |
| `groups.condition` | string | yes | One of: `new` \| `open_box` \| `refurb` \| `used` \| `graded` \| `unknown`. |
| `groups.fulfillment` | string | yes | One of: `fba` \| `fbm` \| `store` \| `marketplace` \| `pickup`. |
| `groups.lowestTotalCents` | number | yes | Cheapest total in the group. |
| `groups.offers` | object[] | yes |  |
| `buyBox` | object | no | The offer flagged buy box (cheapest source first when several stores flag one), if any. |
| `buyBox.id` | string | yes |  |
| `buyBox.productId` | string | yes |  |
| `buyBox.source` | string | yes |  |
| `buyBox.sellerKey` | string | yes |  |
| `buyBox.sellerName` | string | yes |  |
| `buyBox.condition` | string | yes | One of: `new` \| `open_box` \| `refurb` \| `used` \| `graded` \| `unknown`. |
| `buyBox.fulfillment` | string | yes | One of: `fba` \| `fbm` \| `store` \| `marketplace` \| `pickup`. |
| `buyBox.priceCents` | number | yes |  |
| `buyBox.shippingCents` | number | no |  |
| `buyBox.totalCents` | number | yes | price + shipping when shipping is known, else price. |
| `buyBox.prime` | boolean | no |  |
| `buyBox.buyBox` | boolean | yes |  |
| `buyBox.shipsFrom` | string | no |  |
| `buyBox.quantity` | number | no |  |
| `buyBox.firstSeenAt` | string | yes |  |
| `buyBox.lastSeenAt` | string | yes |  |
| `buyBox.seller` | object | no |  |
| `buyBox.seller.source` | string | yes |  |
| `buyBox.seller.sellerKey` | string | yes |  |
| `buyBox.seller.name` | string | yes |  |
| `buyBox.seller.sellerId` | string | no | The marketplace's own seller id when known. |
| `buyBox.seller.ratingPct` | number | no | Positive-feedback percent, 0 to 100. |
| `buyBox.seller.ratingCount` | number | no |  |
| `buyBox.seller.firstSeenAt` | string | yes |  |
| `buyBox.seller.lastSeenAt` | string | yes |  |
| `totalOffers` | number | yes |  |
| `history` | GetPriceHistoryOfferResponseHistory[] | yes | Per-offer price history for each current offer (included with `history=1`; last 90 days). |
| `history.source` | string | yes |  |
| `history.sellerKey` | string | yes |  |
| `history.condition` | string | yes | One of: `new` \| `open_box` \| `refurb` \| `used` \| `graded` \| `unknown`. |
| `history.points` | object[] | yes |  |

```json
{
  "productId": "string",
  "groups": [
    {
      "condition": "new",
      "fulfillment": "fba",
      "lowestTotalCents": 0,
      "offers": [
        {}
      ]
    }
  ],
  "buyBox": {
    "id": "string",
    "productId": "string",
    "source": "string",
    "sellerKey": "string",
    "sellerName": "string",
    "condition": "new",
    "fulfillment": "fba",
    "priceCents": 0,
    "shippingCents": 0,
    "totalCents": 0,
    "prime": true,
    "buyBox": true,
    "shipsFrom": "string",
    "quantity": 0,
    "firstSeenAt": "string",
    "lastSeenAt": "string",
    "seller": {
      "source": "string",
      "sellerKey": "string",
      "name": "string",
      "sellerId": "string",
      "ratingPct": 0,
      "ratingCount": 0,
      "firstSeenAt": "string",
      "lastSeenAt": "string"
    }
  },
  "totalOffers": 0,
  "history": [
    {
      "source": "string",
      "sellerKey": "string",
      "condition": "new",
      "points": [
        {}
      ]
    }
  ]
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
curl -X GET "https://crossly.net/api/v1/price-history/offers?productId=<productId>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-history/offers?productId=<productId>', {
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
    "https://crossly.net/api/v1/price-history/offers?productId=<productId>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/price-history/offers?productId=<productId>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-history/offers?productId=<productId>');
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

uri = URI('https://crossly.net/api/v1/price-history/offers?productId=<productId>')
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
    .uri(URI.create("https://crossly.net/api/v1/price-history/offers?productId=<productId>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpricehistoryoffer](https://crossly.net/docs/ref-getpricehistoryoffer). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
