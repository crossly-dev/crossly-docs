<!-- Synced from https://crossly.net/docs/ref-getpricehistorysellerstorefront.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A seller storefront: latest catalog snapshot, product-count and rating history.

> Read this page on crossly.net: **[crossly.net/docs/ref-getpricehistorysellerstorefront](https://crossly.net/docs/ref-getpricehistorysellerstorefront)**, the always-current version.

## A seller storefront: latest catalog snapshot, product-count and rating history.

**`GET https://crossly.net/api/v1/price-history/sellers/{source}/{key}/storefront`** — A seller storefront: latest catalog snapshot, product-count and rating history.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `limit` | query | integer | no | Products returned. Default 50. |
| `source` | path | string | yes | Marketplace id, e.g. amazon or walmart. |
| `key` | path | string | yes | The seller key (sellerKey). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `source` | string | yes |  |
| `sellerKey` | string | yes |  |
| `name` | string | yes |  |
| `capturedAt` | string | no | Time of the latest catalog snapshot (null = never read). |
| `total` | number | no | Seller-reported product count from the latest snapshot. |
| `products` | GetPriceHistoryBrandResponseProducts[] | yes |  |
| `products.productId` | string | no |  |
| `products.source` | string | yes |  |
| `products.storeProductId` | string | no |  |
| `products.url` | string | yes |  |
| `products.title` | string | yes |  |
| `products.imageUrl` | string | no |  |
| `products.priceCents` | number | no |  |
| `products.listPriceCents` | number | no |  |
| `products.ratingX10` | number | no |  |
| `products.ratingCount` | number | no |  |
| `products.sellerName` | string | no |  |
| `products.lastSeenAt` | string | yes |  |
| `prices` | object | no |  |
| `prices.count` | number | yes |  |
| `prices.minCents` | number | yes |  |
| `prices.maxCents` | number | yes |  |
| `prices.averageCents` | number | yes |  |
| `prices.medianCents` | number | yes |  |
| `prices.p25Cents` | number | yes |  |
| `prices.p75Cents` | number | yes |  |
| `prices.distribution` | GetPriceHistoryBrandResponsePricesDistribution[] | yes | Equal-width buckets between min and max (up to 8); empty when every price is the same. |
| `prices.distribution.fromCents` | number | yes | Inclusive lower and exclusive upper bound, integer cents (the last bucket's upper bound is inclusive). |
| `prices.distribution.toCents` | number | yes |  |
| `prices.distribution.count` | number | yes |  |
| `history` | GetPriceHistorySellerStorefrontResponseHistory[] | yes | Product count and rating over time (price_seller_stats), oldest first. |
| `history.t` | string | yes |  |
| `history.productCount` | number | no |  |
| `history.ratingPct` | number | no | Positive-feedback percent 0..100. |
| `history.ratingCount` | number | no |  |
| `trend` | object | yes | Change of product count and rating first vs last in the history. |
| `trend.productCountChange` | number | no |  |
| `trend.ratingPctChange` | number | no |  |

```json
{
  "source": "string",
  "sellerKey": "string",
  "name": "string",
  "capturedAt": "string",
  "total": 0,
  "products": [
    {
      "productId": "string",
      "source": "string",
      "storeProductId": "string",
      "url": "string",
      "title": "string",
      "imageUrl": "string",
      "priceCents": 0,
      "listPriceCents": 0,
      "ratingX10": 0,
      "ratingCount": 0,
      "sellerName": "string",
      "lastSeenAt": "string"
    }
  ],
  "prices": {
    "count": 0,
    "minCents": 0,
    "maxCents": 0,
    "averageCents": 0,
    "medianCents": 0,
    "p25Cents": 0,
    "p75Cents": 0,
    "distribution": [
      {
        "fromCents": 0,
        "toCents": 0,
        "count": 0
      }
    ]
  },
  "history": [
    {
      "t": "string",
      "productCount": 0,
      "ratingPct": 0,
      "ratingCount": 0
    }
  ],
  "trend": {
    "productCountChange": 0,
    "ratingPctChange": 0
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
curl -X GET "https://crossly.net/api/v1/price-history/sellers/{source}/{key}/storefront" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-history/sellers/{source}/{key}/storefront', {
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
    "https://crossly.net/api/v1/price-history/sellers/{source}/{key}/storefront",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/price-history/sellers/{source}/{key}/storefront", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-history/sellers/{source}/{key}/storefront');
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

uri = URI('https://crossly.net/api/v1/price-history/sellers/{source}/{key}/storefront')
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
    .uri(URI.create("https://crossly.net/api/v1/price-history/sellers/{source}/{key}/storefront"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpricehistorysellerstorefront](https://crossly.net/docs/ref-getpricehistorysellerstorefront). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
