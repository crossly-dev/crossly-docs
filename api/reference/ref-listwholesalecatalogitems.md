<!-- Synced from https://crossly.net/docs/ref-listwholesalecatalogitems.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A catalog's items in merchandising order, each with its retail price, trade price, minimum order quantity, case pack and quantity breaks.

> Read this page on crossly.net: **[crossly.net/docs/ref-listwholesalecatalogitems](https://crossly.net/docs/ref-listwholesalecatalogitems)**, the always-current version.

## A catalog's items in merchandising order, each with its retail price, trade price, minimum order quantity, case pack and quantity breaks.

**`GET https://crossly.net/api/v1/wholesale/catalogs/{id}/items`** — A catalog's items in merchandising order, each with its retail price, trade price, minimum order quantity, case pack and quantity breaks.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWholesaleCatalogItemsItem[] | yes | The rows. |
| `data.platformListingId` | string | yes |  |
| `data.position` | number | yes |  |
| `data.slug` | string | yes |  |
| `data.title` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.sku` | string | no |  |
| `data.priceCents` | number | no |  |
| `data.quantityAvailable` | number | no |  |
| `data.status` | string | yes |  |
| `data.source` | string | yes | Where the catalog sells it from: the listing's stock, or its units in the vault (§V7). One of: `vault` \| `listing`. |
| `data.vaultUnits` | number | yes | Units the vault can ship for it now. |
| `data.wholesalePriceCents` | number | no |  |
| `data.minOrderQuantity` | number | no |  |
| `data.casePack` | number | no |  |
| `data.tiers` | UpdateWholesaleListingTierItem[] | yes |  |
| `data.tiers.minQuantity` | number | yes |  |
| `data.tiers.unitPriceCents` | number | yes |  |
| `data.own` | object | yes | 1120: the item's own cascade values (null = inherit). |
| `data.own.moq` | number | no |  |
| `data.own.casePack` | number | no |  |
| `data.own.leadTimeDays` | number | no |  |
| `data.own.verifiedOnly` | boolean | no |  |
| `data.own.priceVisibility` | string | no | One of: `approved` \| `everyone`. |
| `data.own.returnPresetId` | string | no |  |
| `data.own.paymentPresetId` | string | no |  |
| `data.own.shippingPresetId` | string | no |  |
| `data.own.orderMinCents` | number | no |  |
| `data.own.maxPerOrder` | number | no |  |
| `data.own.backorder` | string | no | One of: `allow` \| `no` \| `preorder`. |
| `data.own.restockEta` | string | no |  |
| `data.terms` | object | yes |  |
| `data.terms.moq` | object | yes |  |
| `data.terms.casePack` | object | yes |  |
| `data.terms.leadTimeDays` | object | yes |  |
| `data.terms.verifiedOnly` | object | yes |  |
| `data.terms.priceVisibility` | object | yes |  |
| `data.terms.returnPresetId` | object | yes |  |
| `data.terms.paymentPresetId` | object | yes |  |
| `data.terms.shippingPresetId` | object | yes |  |
| `data.terms.orderMinCents` | object | yes |  |
| `data.terms.maxPerOrder` | object | yes |  |
| `data.terms.backorder` | object | yes |  |
| `data.terms.restockEta` | object | yes |  |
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
curl -X GET "https://crossly.net/api/v1/wholesale/catalogs/{id}/items" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/catalogs/{id}/items', {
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
    "https://crossly.net/api/v1/wholesale/catalogs/{id}/items",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/wholesale/catalogs/{id}/items", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/catalogs/{id}/items');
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

uri = URI('https://crossly.net/api/v1/wholesale/catalogs/{id}/items')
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/catalogs/{id}/items"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listwholesalecatalogitems](https://crossly.net/docs/ref-listwholesalecatalogitems). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
