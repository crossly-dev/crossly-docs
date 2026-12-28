<!-- Synced from https://crossly.net/docs/ref-getpricehistorybrand.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One brand: products with current price, price distribution, stores, rating, product-count trend.

> Read this page on crossly.net: **[crossly.net/docs/ref-getpricehistorybrand](https://crossly.net/docs/ref-getpricehistorybrand)**, the always-current version.

## One brand: products with current price, price distribution, stores, rating, product-count trend.

**`GET https://crossly.net/api/v1/price-history/brands/{key}`** — One brand: products with current price, price distribution, stores, rating, product-count trend.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `source` | query | string | no | Marketplace id, e.g. amazon or walmart. |
| `days` | query | integer | no | Window in days. Default 90 (list-page rows are kept 90 days). |
| `limit` | query | integer | no | Products returned. Default 30. |
| `key` | path | string | yes | Brand key from the brands list (brandKey). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `brand` | object | yes |  |
| `brand.source` | string | yes |  |
| `brand.brandKey` | string | yes | Normalised key (lowercase, hyphenated) used in /brands/:key. |
| `brand.name` | string | yes |  |
| `brand.productCount` | number | yes |  |
| `brand.averagePriceCents` | number | no |  |
| `brand.averageRatingX10` | number | no | Average rating x10 over the brand's rated products (0..50). |
| `brand.lastSeenAt` | string | yes |  |
| `stores` | GetPriceHistoryBrandResponseStores[] | yes | The stores that list this brand with their product counts. |
| `stores.source` | string | yes |  |
| `stores.productCount` | number | yes |  |
| `stores.averagePriceCents` | number | no |  |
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
| `productCountTrend` | GetPriceHistoryBrandResponseProductCountTrend[] | yes | Product count of the brand over time (one point per observed day, thinned). |
| `productCountTrend.t` | string | yes |  |
| `productCountTrend.count` | number | yes |  |
| `averagePriceTrend` | GetPriceHistoryBrandResponseAveragePriceTrend[] | yes |  |
| `averagePriceTrend.t` | string | yes |  |
| `averagePriceTrend.averageCents` | number | no |  |
| `averagePriceTrend.count` | number | yes |  |

```json
{
  "brand": {
    "source": "string",
    "brandKey": "string",
    "name": "string",
    "productCount": 0,
    "averagePriceCents": 0,
    "averageRatingX10": 0,
    "lastSeenAt": "string"
  },
  "stores": [
    {
      "source": "string",
      "productCount": 0,
      "averagePriceCents": 0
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
  "productCountTrend": [
    {
      "t": "string",
      "count": 0
    }
  ],
  "averagePriceTrend": [
    {
      "t": "string",
      "averageCents": 0,
      "count": 0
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
curl -X GET "https://crossly.net/api/v1/price-history/brands/{key}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-history/brands/{key}', {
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
    "https://crossly.net/api/v1/price-history/brands/{key}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/price-history/brands/{key}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-history/brands/{key}');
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

uri = URI('https://crossly.net/api/v1/price-history/brands/{key}')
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
    .uri(URI.create("https://crossly.net/api/v1/price-history/brands/{key}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpricehistorybrand](https://crossly.net/docs/ref-getpricehistorybrand). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
