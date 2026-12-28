<!-- Synced from https://crossly.net/shop/docs/ref-getbuyercataloglistingshipping.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Shipping services and prices to a destination.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyercataloglistingshipping](https://crossly.net/shop/docs/ref-getbuyercataloglistingshipping)**, the always-current version.

## Shipping services and prices to a destination.

**`GET https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping`** — Shipping services and prices to a destination.

Lists every shipping service the seller offers to `country` (default: the seller’s own country) with its price for `quantity` units and its delivery window in business days (handling included). `zip` is required for a domestic quote; `state` is optional. `shipsToCountry: false` means the seller does not ship there (`noShipMessage` says why); `partial: true` means a ZIP or postcode could change the answer. Pass a service `id` as `shippingServiceId` to POST /api/v1/buyer/checkout, or in `shippingServiceBySeller` to POST /api/v1/buyer/cart/quote. A seller on "buyer pays: calculated" prices each allowed carrier service from the live label rate for this parcel plus their handling fee (rates cached 15 minutes): those services carry `carrier` and `carrierService`, and `calculatedAtCheckout: true` means a ZIP is needed first.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `zip` | query | string | no |  |
| `state` | query | string | no |  |
| `country` | query | string | no |  |
| `quantity` | query | integer | no |  |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents` | number | no |  |
| `kind` | string | no |  |
| `quantity` | number | yes |  |
| `carrier` | string | no |  |
| `service` | string | no |  |
| `cached` | boolean | yes |  |
| `freeShippingThresholdCents` | number | no |  |
| `destinationCountry` | string | no |  |
| `shipsToCountry` | boolean | yes |  |
| `noShipReason` | string | no |  |
| `noShipMessage` | string | no | Why it doesn't ship here, as the buyer should read it; null when it does. |
| `rule` | object | no | The seller's ship-to rule that decided a refusal; null when none did. |
| `partial` | boolean | yes | True when a fuller address (ZIP / postcode) could change the answer. |
| `services` | GetBuyerCatalogListingShippingResponseServices[] | yes |  |
| `services.id` | string | yes |  |
| `services.name` | string | yes |  |
| `services.cents` | number | yes |  |
| `services.scope` | string | yes |  |
| `services.costType` | string | yes |  |
| `services.minDays` | number | no |  |
| `services.maxDays` | number | no |  |
| `services.carrier` | string | no | Buyer pays: calculated: the carrier and service token the label is bought with, and the handling fee inside `cents`. |
| `services.carrierService` | string | no |  |
| `services.handlingFeeCents` | number | no |  |
| `defaultServiceId` | string | no |  |
| `calculatedAtCheckout` | boolean | no | Buyer pays: calculated: no live label rate for this destination yet (give a ZIP); `cents` is null. |
| `international` | object | yes |  |
| `international.offered` | boolean | yes |  |
| `international.excludes` | string[] | yes |  |
| `international.importChargesNote` | boolean | yes |  |
| `importChargesNote` | boolean | yes |  |

```json
{
  "cents": 0,
  "kind": "string",
  "quantity": 0,
  "carrier": "string",
  "service": "string",
  "cached": true,
  "freeShippingThresholdCents": 0,
  "destinationCountry": "string",
  "shipsToCountry": true,
  "noShipReason": "string",
  "noShipMessage": "string",
  "rule": {},
  "partial": true,
  "services": [
    {
      "id": "string",
      "name": "string",
      "cents": 0,
      "scope": "string",
      "costType": "string",
      "minDays": 0,
      "maxDays": 0,
      "carrier": "string",
      "carrierService": "string",
      "handlingFeeCents": 0
    }
  ],
  "defaultServiceId": "string",
  "calculatedAtCheckout": true,
  "international": {
    "offered": true,
    "excludes": [
      "string"
    ],
    "importChargesNote": true
  },
  "importChargesNote": true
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
curl -X GET "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping', {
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
    "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/listings/{slug}/shipping"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyercataloglistingshipping](https://crossly.net/shop/docs/ref-getbuyercataloglistingshipping). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
