<!-- Synced from https://crossly.net/docs/ref-getvaultmarketitemlocation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Where one inventory item's units are: in your own stock (warehouse) and in the vault per location, each vault unit's status (in transit, received, authenticated, graded, listed, shipped out), its Sell from first choice and whether it can be sent to the vault now (with the reason when not).

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketitemlocation](https://crossly.net/docs/ref-getvaultmarketitemlocation)**, the always-current version.

## Where one inventory item's units are: in your own stock (warehouse) and in the vault per location, each vault unit's status (in transit, received, authenticated, graded, listed, shipped out), its Sell from first choice and whether it can be sent to the vault now (with the reason when not).

**`GET https://crossly.net/api/v1/vault-markets/items/{inventoryItemId}/location`** — Where one inventory item's units are: in your own stock (warehouse) and in the vault per location, each vault unit's status (in transit, received, authenticated, graded, listed, shipped out), its Sell from first choice and whether it can be sent to the vault now (with the reason when not).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `inventoryItemId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `units` | GetVaultMarketItemLocationResponseUnits[] | yes |  |
| `units.id` | string | yes |  |
| `units.location` | string | yes |  |
| `units.status` | string | yes | One of: `graded` \| `listed` \| `received` \| `authenticated` \| `in_transit` \| `shipping_out`. |
| `sellFrom` | object | yes |  |
| `sellFrom.item` | string | no | One of: `vault_first` \| `warehouse_first` \| `cheapest`. |
| `sellFrom.sellerDefault` | string | yes | One of: `vault_first` \| `warehouse_first` \| `cheapest`. |
| `sellFrom.effective` | string | yes | One of: `vault_first` \| `warehouse_first` \| `cheapest`. |
| `sellFrom.applies` | boolean | yes |  |
| `sellFrom.options` | GetVaultMarketItemLocationResponseSellFromOptions[] | yes |  |
| `sellFrom.options.id` | string | yes | One of: `vault_first` \| `warehouse_first` \| `cheapest`. |
| `sellFrom.options.label` | string | yes |  |
| `eligibility` | object | yes |  |
| `eligibility.eligible` | boolean | yes |  |
| `eligibility.reason` |  | yes |  |
| `eligibility.code` | string | no |  |
| `warehouseUnits` | number | yes |  |
| `vaultUnits` | number | yes |  |
| `inTransitUnits` | number | yes |  |
| `shippingOutUnits` | number | yes |  |
| `locations` | GetVaultMarketItemLocationResponseLocations[] | yes |  |
| `locations.location` | string | yes |  |
| `locations.units` | number | yes |  |
| `locations.byStatus` | object | yes |  |
| `locations.byStatus.graded` | number | no |  |
| `locations.byStatus.listed` | number | no |  |
| `locations.byStatus.received` | number | no |  |
| `locations.byStatus.authenticated` | number | no |  |
| `locations.byStatus.in_transit` | number | no |  |
| `locations.byStatus.shipping_out` | number | no |  |
| `inventoryItemId` | string | yes |  |

```json
{
  "units": [
    {
      "id": "string",
      "location": "string",
      "status": "graded"
    }
  ],
  "sellFrom": {
    "item": "vault_first",
    "sellerDefault": "vault_first",
    "effective": "vault_first",
    "applies": true,
    "options": [
      {
        "id": "vault_first",
        "label": "string"
      }
    ]
  },
  "eligibility": {
    "eligible": true,
    "reason": {},
    "code": "string"
  },
  "warehouseUnits": 0,
  "vaultUnits": 0,
  "inTransitUnits": 0,
  "shippingOutUnits": 0,
  "locations": [
    {
      "location": "string",
      "units": 0,
      "byStatus": {
        "graded": 0,
        "listed": 0,
        "received": 0,
        "authenticated": 0,
        "in_transit": 0,
        "shipping_out": 0
      }
    }
  ],
  "inventoryItemId": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/items/{inventoryItemId}/location" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/items/{inventoryItemId}/location', {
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
    "https://crossly.net/api/v1/vault-markets/items/{inventoryItemId}/location",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/items/{inventoryItemId}/location", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/items/{inventoryItemId}/location');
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

uri = URI('https://crossly.net/api/v1/vault-markets/items/{inventoryItemId}/location')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/items/{inventoryItemId}/location"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketitemlocation](https://crossly.net/docs/ref-getvaultmarketitemlocation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
