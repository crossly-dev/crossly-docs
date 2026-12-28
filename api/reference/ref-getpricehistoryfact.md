<!-- Synced from https://crossly.net/docs/ref-getpricehistoryfact.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Canonical product facts merged across stores, with the source of each field.

> Read this page on crossly.net: **[crossly.net/docs/ref-getpricehistoryfact](https://crossly.net/docs/ref-getpricehistoryfact)**, the always-current version.

## Canonical product facts merged across stores, with the source of each field.

**`GET https://crossly.net/api/v1/price-history/facts`** — Canonical product facts merged across stores, with the source of each field.

brand, gtins, mpn, category path, images, bullets, description, rating, dimensions and store extras. Each field has `value`, `source` (the most recently updated non-empty one) and `alternatives` (other stores that differ).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `productId` | query | string | yes | Crossly price product id (from price-products / price-deals). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `productId` | string | yes |  |
| `sources` | string[] | yes |  |
| `updatedAt` | string | no |  |
| `brand` | object | no |  |
| `brand.value` | string | yes |  |
| `brand.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `brand.alternatives` | GetPriceHistoryFactResponseBrandAlternatives[] | yes | Every source that reported a different value for the field. |
| `brand.alternatives.source` | string | yes |  |
| `brand.alternatives.value` | string | yes |  |
| `manufacturer` | object | no |  |
| `manufacturer.value` | string | yes |  |
| `manufacturer.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `manufacturer.alternatives` | GetPriceHistoryFactResponseBrandAlternatives[] | yes | Every source that reported a different value for the field. |
| `manufacturer.alternatives.source` | string | yes |  |
| `manufacturer.alternatives.value` | string | yes |  |
| `model` | object | no |  |
| `model.value` | string | yes |  |
| `model.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `model.alternatives` | GetPriceHistoryFactResponseBrandAlternatives[] | yes | Every source that reported a different value for the field. |
| `model.alternatives.source` | string | yes |  |
| `model.alternatives.value` | string | yes |  |
| `gtins` | object | no |  |
| `gtins.value` | string[] | yes |  |
| `gtins.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `gtins.alternatives` | GetPriceHistoryFactResponseGtinsAlternatives[] | yes | Every source that reported a different value for the field. |
| `gtins.alternatives.source` | string | yes |  |
| `gtins.alternatives.value` | string[] | yes |  |
| `mpn` | object | no |  |
| `mpn.value` | string | yes |  |
| `mpn.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `mpn.alternatives` | GetPriceHistoryFactResponseBrandAlternatives[] | yes | Every source that reported a different value for the field. |
| `mpn.alternatives.source` | string | yes |  |
| `mpn.alternatives.value` | string | yes |  |
| `sku` | object | no |  |
| `sku.value` | string | yes |  |
| `sku.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `sku.alternatives` | GetPriceHistoryFactResponseBrandAlternatives[] | yes | Every source that reported a different value for the field. |
| `sku.alternatives.source` | string | yes |  |
| `sku.alternatives.value` | string | yes |  |
| `storeProductIds` | GetPriceHistoryFactResponseStoreProductIds[] | yes | The store's own product id per source (ASIN, Walmart item id...): always one entry per source. |
| `storeProductIds.source` | string | yes |  |
| `storeProductIds.id` | string | yes |  |
| `storeProductIds.parentId` | string | no |  |
| `categoryPath` | object | no |  |
| `categoryPath.value` | string[] | yes |  |
| `categoryPath.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `categoryPath.alternatives` | GetPriceHistoryFactResponseGtinsAlternatives[] | yes | Every source that reported a different value for the field. |
| `categoryPath.alternatives.source` | string | yes |  |
| `categoryPath.alternatives.value` | string[] | yes |  |
| `images` | object | no |  |
| `images.value` | string[] | yes |  |
| `images.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `images.alternatives` | GetPriceHistoryFactResponseGtinsAlternatives[] | yes | Every source that reported a different value for the field. |
| `images.alternatives.source` | string | yes |  |
| `images.alternatives.value` | string[] | yes |  |
| `bullets` | object | no |  |
| `bullets.value` | string[] | yes |  |
| `bullets.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `bullets.alternatives` | GetPriceHistoryFactResponseGtinsAlternatives[] | yes | Every source that reported a different value for the field. |
| `bullets.alternatives.source` | string | yes |  |
| `bullets.alternatives.value` | string[] | yes |  |
| `description` | object | no |  |
| `description.value` | string | yes |  |
| `description.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `description.alternatives` | GetPriceHistoryFactResponseBrandAlternatives[] | yes | Every source that reported a different value for the field. |
| `description.alternatives.source` | string | yes |  |
| `description.alternatives.value` | string | yes |  |
| `ratingX10` | object | no |  |
| `ratingX10.value` | number | yes |  |
| `ratingX10.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `ratingX10.alternatives` | GetPriceHistoryFactResponseRatingX10Alternatives[] | yes | Every source that reported a different value for the field. |
| `ratingX10.alternatives.source` | string | yes |  |
| `ratingX10.alternatives.value` | number | yes |  |
| `ratingCount` | object | no |  |
| `ratingCount.value` | number | yes |  |
| `ratingCount.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `ratingCount.alternatives` | GetPriceHistoryFactResponseRatingX10Alternatives[] | yes | Every source that reported a different value for the field. |
| `ratingCount.alternatives.source` | string | yes |  |
| `ratingCount.alternatives.value` | number | yes |  |
| `ratingBreakdown` | object | no | Percent of reviews per star, index 0 = 1 star ... 4 = 5 stars. |
| `ratingBreakdown.value` | number[] | yes |  |
| `ratingBreakdown.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `ratingBreakdown.alternatives` | GetPriceHistoryFactResponseRatingBreakdownAlternatives[] | yes | Every source that reported a different value for the field. |
| `ratingBreakdown.alternatives.source` | string | yes |  |
| `ratingBreakdown.alternatives.value` | number[] | yes |  |
| `color` | object | no |  |
| `color.value` | string | yes |  |
| `color.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `color.alternatives` | GetPriceHistoryFactResponseBrandAlternatives[] | yes | Every source that reported a different value for the field. |
| `color.alternatives.source` | string | yes |  |
| `color.alternatives.value` | string | yes |  |
| `size` | object | no |  |
| `size.value` | string | yes |  |
| `size.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `size.alternatives` | GetPriceHistoryFactResponseBrandAlternatives[] | yes | Every source that reported a different value for the field. |
| `size.alternatives.source` | string | yes |  |
| `size.alternatives.value` | string | yes |  |
| `material` | object | no |  |
| `material.value` | string | yes |  |
| `material.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `material.alternatives` | GetPriceHistoryFactResponseBrandAlternatives[] | yes | Every source that reported a different value for the field. |
| `material.alternatives.source` | string | yes |  |
| `material.alternatives.value` | string | yes |  |
| `weightGrams` | object | no |  |
| `weightGrams.value` | number | yes |  |
| `weightGrams.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `weightGrams.alternatives` | GetPriceHistoryFactResponseRatingX10Alternatives[] | yes | Every source that reported a different value for the field. |
| `weightGrams.alternatives.source` | string | yes |  |
| `weightGrams.alternatives.value` | number | yes |  |
| `dimensionsMm` | object | no |  |
| `dimensionsMm.value` | object | yes |  |
| `dimensionsMm.value.l` | number | yes |  |
| `dimensionsMm.value.w` | number | yes |  |
| `dimensionsMm.value.h` | number | yes |  |
| `dimensionsMm.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `dimensionsMm.alternatives` | GetPriceHistoryFactResponseDimensionsMmAlternatives[] | yes | Every source that reported a different value for the field. |
| `dimensionsMm.alternatives.source` | string | yes |  |
| `dimensionsMm.alternatives.value` | object | yes |  |
| `releaseDate` | object | no |  |
| `releaseDate.value` | string | yes |  |
| `releaseDate.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `releaseDate.alternatives` | GetPriceHistoryFactResponseBrandAlternatives[] | yes | Every source that reported a different value for the field. |
| `releaseDate.alternatives.source` | string | yes |  |
| `releaseDate.alternatives.value` | string | yes |  |
| `listedSince` | object | no |  |
| `listedSince.value` | string | yes |  |
| `listedSince.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `listedSince.alternatives` | GetPriceHistoryFactResponseBrandAlternatives[] | yes | Every source that reported a different value for the field. |
| `listedSince.alternatives.source` | string | yes |  |
| `listedSince.alternatives.value` | string | yes |  |
| `countryOfOrigin` | object | no |  |
| `countryOfOrigin.value` | string | yes |  |
| `countryOfOrigin.source` | string | yes | The source whose value won (the most recently updated non-empty one). |
| `countryOfOrigin.alternatives` | GetPriceHistoryFactResponseBrandAlternatives[] | yes | Every source that reported a different value for the field. |
| `countryOfOrigin.alternatives.source` | string | yes |  |
| `countryOfOrigin.alternatives.value` | string | yes |  |
| `extra` | object | yes | Store-specific extras, merged per key (later sources do not overwrite the winner) with the source per key. |

```json
{
  "productId": "string",
  "sources": [
    "string"
  ],
  "updatedAt": "string",
  "brand": {
    "value": "string",
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": "string"
      }
    ]
  },
  "manufacturer": {
    "value": "string",
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": "string"
      }
    ]
  },
  "model": {
    "value": "string",
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": "string"
      }
    ]
  },
  "gtins": {
    "value": [
      "string"
    ],
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": [
          "string"
        ]
      }
    ]
  },
  "mpn": {
    "value": "string",
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": "string"
      }
    ]
  },
  "sku": {
    "value": "string",
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": "string"
      }
    ]
  },
  "storeProductIds": [
    {
      "source": "string",
      "id": "string",
      "parentId": "string"
    }
  ],
  "categoryPath": {
    "value": [
      "string"
    ],
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": [
          "string"
        ]
      }
    ]
  },
  "images": {
    "value": [
      "string"
    ],
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": [
          "string"
        ]
      }
    ]
  },
  "bullets": {
    "value": [
      "string"
    ],
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": [
          "string"
        ]
      }
    ]
  },
  "description": {
    "value": "string",
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": "string"
      }
    ]
  },
  "ratingX10": {
    "value": 0,
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": 0
      }
    ]
  },
  "ratingCount": {
    "value": 0,
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": 0
      }
    ]
  },
  "ratingBreakdown": {
    "value": [
      0
    ],
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": [
          0
        ]
      }
    ]
  },
  "color": {
    "value": "string",
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": "string"
      }
    ]
  },
  "size": {
    "value": "string",
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": "string"
      }
    ]
  },
  "material": {
    "value": "string",
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": "string"
      }
    ]
  },
  "weightGrams": {
    "value": 0,
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": 0
      }
    ]
  },
  "dimensionsMm": {
    "value": {
      "l": 0,
      "w": 0,
      "h": 0
    },
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": {}
      }
    ]
  },
  "releaseDate": {
    "value": "string",
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": "string"
      }
    ]
  },
  "listedSince": {
    "value": "string",
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": "string"
      }
    ]
  },
  "countryOfOrigin": {
    "value": "string",
    "source": "string",
    "alternatives": [
      {
        "source": "string",
        "value": "string"
      }
    ]
  },
  "extra": {}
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
curl -X GET "https://crossly.net/api/v1/price-history/facts?productId=<productId>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-history/facts?productId=<productId>', {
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
    "https://crossly.net/api/v1/price-history/facts?productId=<productId>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/price-history/facts?productId=<productId>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-history/facts?productId=<productId>');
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

uri = URI('https://crossly.net/api/v1/price-history/facts?productId=<productId>')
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
    .uri(URI.create("https://crossly.net/api/v1/price-history/facts?productId=<productId>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpricehistoryfact](https://crossly.net/docs/ref-getpricehistoryfact). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
