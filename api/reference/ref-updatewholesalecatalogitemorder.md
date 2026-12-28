<!-- Synced from https://crossly.net/docs/ref-updatewholesalecatalogitemorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set the merchandising order: platform listing ids, first to last. Items left out keep their relative order after these.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatewholesalecatalogitemorder](https://crossly.net/docs/ref-updatewholesalecatalogitemorder)**, the always-current version.

## Set the merchandising order: platform listing ids, first to last. Items left out keep their relative order after these.

**`PUT https://crossly.net/api/v1/wholesale/catalogs/{id}/items/order`** — Set the merchandising order: platform listing ids, first to last. Items left out keep their relative order after these.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `platformListingIds` | string[] | yes |  |

```json
{
  "platformListingIds": [
    "string"
  ]
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/wholesale/catalogs/{id}/items`.

```json
{
  "data": [
    {
      "platformListingId": "string",
      "position": 0,
      "slug": "string",
      "title": "string",
      "imageUrl": "string",
      "sku": "string",
      "priceCents": 0,
      "quantityAvailable": 0,
      "status": "string",
      "source": "vault",
      "vaultUnits": 0,
      "wholesalePriceCents": 0,
      "minOrderQuantity": 0,
      "casePack": 0,
      "tiers": [
        {
          "minQuantity": 0,
          "unitPriceCents": 0
        }
      ],
      "own": {
        "moq": 0,
        "casePack": 0,
        "leadTimeDays": 0,
        "verifiedOnly": true,
        "priceVisibility": "approved",
        "returnPresetId": "string",
        "paymentPresetId": "string",
        "shippingPresetId": "string",
        "orderMinCents": 0,
        "maxPerOrder": 0,
        "backorder": "allow",
        "restockEta": "string"
      },
      "terms": {
        "moq": {
          "value": 0,
          "source": "default"
        },
        "casePack": {
          "value": 0,
          "source": "default"
        },
        "leadTimeDays": {
          "value": 0,
          "source": "default"
        },
        "verifiedOnly": {
          "value": true,
          "source": "default"
        },
        "priceVisibility": {
          "value": "approved",
          "source": "default"
        },
        "returnPresetId": {
          "value": "string",
          "source": "default"
        },
        "paymentPresetId": {
          "value": "string",
          "source": "default"
        },
        "shippingPresetId": {
          "value": "string",
          "source": "default"
        },
        "orderMinCents": {
          "value": 0,
          "source": "default"
        },
        "maxPerOrder": {
          "value": 0,
          "source": "default"
        },
        "backorder": {
          "value": "allow",
          "source": "default"
        },
        "restockEta": {
          "value": "string",
          "source": "default"
        }
      }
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
curl -X PUT "https://crossly.net/api/v1/wholesale/catalogs/{id}/items/order" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"platformListingIds":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/catalogs/{id}/items/order', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"platformListingIds":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/wholesale/catalogs/{id}/items/order",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"platformListingIds": ["string"]},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/wholesale/catalogs/{id}/items/order", strings.NewReader(`{"platformListingIds":["string"]}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/catalogs/{id}/items/order');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"platformListingIds":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/wholesale/catalogs/{id}/items/order')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"platformListingIds":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/catalogs/{id}/items/order"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"platformListingIds\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatewholesalecatalogitemorder](https://crossly.net/docs/ref-updatewholesalecatalogitemorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
