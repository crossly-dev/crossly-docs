<!-- Synced from https://crossly.net/docs/ref-getwholesalecataloglinesheet.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The catalog's line sheet: your company details and terms, then every item with retail and trade price, minimum, case pack and quantity breaks.

> Read this page on crossly.net: **[crossly.net/docs/ref-getwholesalecataloglinesheet](https://crossly.net/docs/ref-getwholesalecataloglinesheet)**, the always-current version.

## The catalog's line sheet: your company details and terms, then every item with retail and trade price, minimum, case pack and quantity breaks.

**`GET https://crossly.net/api/v1/wholesale/catalogs/{id}/line-sheet`** — The catalog's line sheet: your company details and terms, then every item with retail and trade price, minimum, case pack and quantity breaks.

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
| `data` | object | yes |  |
| `data.catalog` | object | yes |  |
| `data.catalog.id` | string | yes |  |
| `data.catalog.name` | string | yes |  |
| `data.catalog.description` | string | no |  |
| `data.catalog.coverImageUrl` | string | no |  |
| `data.catalog.minOrderCents` | number | no |  |
| `data.seller` | object | yes |  |
| `data.seller.companyName` | string | no |  |
| `data.seller.contactEmail` | string | no |  |
| `data.seller.shipsFromRegion` | string | no |  |
| `data.seller.leadTimeDays` | number | no |  |
| `data.seller.paymentTermsOffered` | string[] | yes |  |
| `data.seller.returnPolicy` | string | no |  |
| `data.seller.returnPresetId` | string | no |  |
| `data.items` | GetWholesaleCatalogLineSheetResponseDataItems[] | yes |  |
| `data.items.platformListingId` | string | yes |  |
| `data.items.position` | number | yes |  |
| `data.items.slug` | string | yes |  |
| `data.items.title` | string | no |  |
| `data.items.imageUrl` | string | no |  |
| `data.items.sku` | string | no |  |
| `data.items.priceCents` | number | no |  |
| `data.items.quantityAvailable` | number | no |  |
| `data.items.status` | string | yes |  |
| `data.items.source` | string | yes | Where the catalog sells it from: the listing's stock, or its units in the vault (§V7). One of: `vault` \| `listing`. |
| `data.items.vaultUnits` | number | yes | Units the vault can ship for it now. |
| `data.items.wholesalePriceCents` | number | no |  |
| `data.items.minOrderQuantity` | number | no |  |
| `data.items.casePack` | number | no |  |
| `data.items.tiers` | object[] | yes |  |
| `data.items.own` | object | yes | 1120: the item's own cascade values (null = inherit). |
| `data.items.terms` | object | yes | 1120: every trade term resolved item → catalog → profile → default, each with its source. |
| `data.generatedAt` | string | yes |  |

```json
{
  "data": {
    "catalog": {
      "id": "string",
      "name": "string",
      "description": "string",
      "coverImageUrl": "string",
      "minOrderCents": 0
    },
    "seller": {
      "companyName": "string",
      "contactEmail": "string",
      "shipsFromRegion": "string",
      "leadTimeDays": 0,
      "paymentTermsOffered": [
        "string"
      ],
      "returnPolicy": "string",
      "returnPresetId": "string"
    },
    "items": [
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
          {}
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
          "moq": {},
          "casePack": {},
          "leadTimeDays": {},
          "verifiedOnly": {},
          "priceVisibility": {},
          "returnPresetId": {},
          "paymentPresetId": {},
          "shippingPresetId": {},
          "orderMinCents": {},
          "maxPerOrder": {},
          "backorder": {},
          "restockEta": {}
        }
      }
    ],
    "generatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/wholesale/catalogs/{id}/line-sheet" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wholesale/catalogs/{id}/line-sheet', {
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
    "https://crossly.net/api/v1/wholesale/catalogs/{id}/line-sheet",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/wholesale/catalogs/{id}/line-sheet", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wholesale/catalogs/{id}/line-sheet');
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

uri = URI('https://crossly.net/api/v1/wholesale/catalogs/{id}/line-sheet')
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
    .uri(URI.create("https://crossly.net/api/v1/wholesale/catalogs/{id}/line-sheet"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getwholesalecataloglinesheet](https://crossly.net/docs/ref-getwholesalecataloglinesheet). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
