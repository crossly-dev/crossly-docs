<!-- Synced from https://crossly.net/shop/docs/ref-getbuyercataloglisting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One listing, in full.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyercataloglisting](https://crossly.net/shop/docs/ref-getbuyercataloglisting)**, the always-current version.

## One listing, in full.

**`GET https://crossly.net/api/v1/buyer/catalog/listings/{slug}`** — One listing, in full.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `slug` | string | yes |  |
| `title` | string | yes |  |
| `description` | string | no |  |
| `descriptionBlocks` | GetBuyerCatalogListingResponseDescriptionBlocksItem[] | yes |  |
| `descriptionBlocks.type` | string | yes |  |
| `descriptionBlocks.text` | string | no |  |
| `descriptionBlocks.inlines` | object[] | no |  |
| `descriptionBlocks.ordered` | boolean | no |  |
| `descriptionBlocks.items` | object[][] | no |  |
| `descriptionBlocks.rows` | object[] | no |  |
| `priceCents` | number | yes |  |
| `compareAtCents` | number | no |  |
| `currency` | string | yes |  |
| `status` | string | yes |  |
| `available` | boolean | yes |  |
| `quantityAvailable` | number | yes |  |
| `variants` | GetBuyerCatalogListingResponseVariants[] | no |  |
| `variants.id` | string | yes |  |
| `variants.name` | string | yes |  |
| `variants.attributes` | object | yes |  |
| `variants.sku` | string | no |  |
| `variants.priceCents` | number | yes | What one unit costs now (the sale price when one runs). |
| `variants.listPriceCents` | number | yes | The option's list price, for a struck-through "was". |
| `variants.imageUrl` | string | no |  |
| `variants.quantityAvailable` | number | yes |  |
| `variants.available` | boolean | yes |  |
| `condition` | string | no |  |
| `brand` | string | no |  |
| `size` | string | no |  |
| `color` | string[] | no |  |
| `categoryMain` | string | no |  |
| `categorySub` | string | no |  |
| `images` | string[] | yes |  |
| `sellerUsername` | string | no |  |
| `sellerDisplayName` | string | no |  |
| `listedAt` | string | no |  |
| `tokenGate` | object | no |  |
| `tokenGate.collectionIds` | string[] | yes |  |
| `tokenGate.unlocked` | boolean | yes |  |

```json
{
  "slug": "string",
  "title": "string",
  "description": "string",
  "descriptionBlocks": [
    {
      "type": "string",
      "text": "string",
      "inlines": [
        {}
      ],
      "ordered": true,
      "items": [
        [
          {}
        ]
      ],
      "rows": [
        {}
      ]
    }
  ],
  "priceCents": 0,
  "compareAtCents": 0,
  "currency": "string",
  "status": "string",
  "available": true,
  "quantityAvailable": 0,
  "variants": [
    {
      "id": "string",
      "name": "string",
      "attributes": {},
      "sku": "string",
      "priceCents": 0,
      "listPriceCents": 0,
      "imageUrl": "string",
      "quantityAvailable": 0,
      "available": true
    }
  ],
  "condition": "string",
  "brand": "string",
  "size": "string",
  "color": [
    "string"
  ],
  "categoryMain": "string",
  "categorySub": "string",
  "images": [
    "string"
  ],
  "sellerUsername": "string",
  "sellerDisplayName": "string",
  "listedAt": "string",
  "tokenGate": {
    "collectionIds": [
      "string"
    ],
    "unlocked": true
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
curl -X GET "https://crossly.net/api/v1/buyer/catalog/listings/{slug}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/listings/{slug}', {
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
    "https://crossly.net/api/v1/buyer/catalog/listings/{slug}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/catalog/listings/{slug}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/listings/{slug}');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/listings/{slug}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/listings/{slug}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyercataloglisting](https://crossly.net/shop/docs/ref-getbuyercataloglisting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
