<!-- Synced from https://crossly.net/docs/ref-getvaultmarketsupplyshipment.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One shipment into the vault, with each unit and whether it was received.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketsupplyshipment](https://crossly.net/docs/ref-getvaultmarketsupplyshipment)**, the always-current version.

## One shipment into the vault, with each unit and whether it was received.

**`GET https://crossly.net/api/v1/vault-markets/supply/shipments/{id}`** — One shipment into the vault, with each unit and whether it was received.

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
| `receivedUnits` | number | yes |  |
| `items` | GetVaultMarketSupplyShipmentResponseItems[] | yes |  |
| `items.depositId` | string | yes |  |
| `items.inventoryItemId` | string | no |  |
| `items.vaultItemId` | string | yes |  |
| `items.name` | string | no |  |
| `items.imageUrl` | string | no |  |
| `items.declaredValueCents` | number | no |  |
| `items.status` | string | yes | One of: `graded` \| `listed` \| `received` \| `authenticated` \| `in_transit` \| `shipping_out`. |
| `items.received` | boolean | yes |  |
| `items.receivedAt` | string | no |  |
| `id` | string | yes |  |
| `method` | string | yes | One of: `label` \| `dropoff`. |
| `units` | number | yes |  |
| `labelUrl` | string | no |  |
| `trackingCode` | string | no |  |
| `carrier` | string | no |  |
| `labelError` | string | no |  |
| `dropoffCode` | string | no |  |
| `dropoffPartner` | object | no |  |
| `dropoffPartner.id` | string | yes |  |
| `dropoffPartner.shopName` | string | no |  |
| `insured` | boolean | yes |  |
| `declaredValueCents` | number | no |  |
| `createdAt` | string | yes |  |

```json
{
  "receivedUnits": 0,
  "items": [
    {
      "depositId": "string",
      "inventoryItemId": "string",
      "vaultItemId": "string",
      "name": "string",
      "imageUrl": "string",
      "declaredValueCents": 0,
      "status": "graded",
      "received": true,
      "receivedAt": "string"
    }
  ],
  "id": "string",
  "method": "label",
  "units": 0,
  "labelUrl": "string",
  "trackingCode": "string",
  "carrier": "string",
  "labelError": "string",
  "dropoffCode": "string",
  "dropoffPartner": {
    "id": "string",
    "shopName": "string"
  },
  "insured": true,
  "declaredValueCents": 0,
  "createdAt": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/supply/shipments/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/supply/shipments/{id}', {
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
    "https://crossly.net/api/v1/vault-markets/supply/shipments/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/supply/shipments/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/supply/shipments/{id}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/supply/shipments/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/supply/shipments/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketsupplyshipment](https://crossly.net/docs/ref-getvaultmarketsupplyshipment). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
