<!-- Synced from https://crossly.net/docs/ref-getorderproofofdelivery.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Proof-of-delivery evidence from the carrier's scan record (PDF, or JSON).

> Read this page on crossly.net: **[crossly.net/docs/ref-getorderproofofdelivery](https://crossly.net/docs/ref-getorderproofofdelivery)**, the always-current version.

## Proof-of-delivery evidence from the carrier's scan record (PDF, or JSON).

**`GET https://crossly.net/api/v1/orders/{id}/proof-of-delivery`** — Proof-of-delivery evidence from the carrier's scan record (PDF, or JSON).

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
| `orderId` | string | yes |  |
| `platform` | string | yes |  |
| `platformOrderId` | string | no |  |
| `itemTitle` | string | no |  |
| `buyerUsername` | string | no |  |
| `shipToPostalCode` | string | no | The ZIP we shipped to, for comparison against the delivery scan. |
| `shipToCityState` | string | no |  |
| `carrier` | string | no |  |
| `trackingNumber` | string | no |  |
| `trackingUrl` | string | no |  |
| `shippedAt` | string | no |  |
| `deliveredAt` | string | no |  |
| `deliveryLocation` | string | no |  |
| `signature` | string | no | Null means the carrier captured none — NOT that delivery is unproven. |
| `deliveryPhotoUrl` | string | no | The carrier's own artefacts, rehosted on our CDN (7C, services/dispute/delivery-evidence.ts): UPS's photo of the parcel at the door and the signature image, and the carrier's proof-of-delivery document (UPS letter, FedEx signed POD). Null when the carrier has none. |
| `signatureImageUrl` | string | no |  |
| `carrierDocumentUrl` | string | no |  |
| `receivedBy` | string | no |  |
| `scans` | GetOrderProofOfDeliveryResponseScans[] | yes |  |
| `scans.status` | string | yes |  |
| `scans.detail` | string | no |  |
| `scans.date` | string | no |  |
| `scans.location` | string | no |  |
| `postalCodeMatches` | boolean | no | Does the delivery scan's location contain the ZIP we shipped to? `null` when either side is missing, which is different from `false`. A false says the carrier delivered somewhere else — a serious claim — and it must never be produced by a missing field. |
| `gaps` | string[] | yes | Why this document is weak, stated plainly so the seller isn't surprised by the marketplace's response. |

```json
{
  "orderId": "string",
  "platform": "string",
  "platformOrderId": "string",
  "itemTitle": "string",
  "buyerUsername": "string",
  "shipToPostalCode": "string",
  "shipToCityState": "string",
  "carrier": "string",
  "trackingNumber": "string",
  "trackingUrl": "string",
  "shippedAt": "string",
  "deliveredAt": "string",
  "deliveryLocation": "string",
  "signature": "string",
  "deliveryPhotoUrl": "string",
  "signatureImageUrl": "string",
  "carrierDocumentUrl": "string",
  "receivedBy": "string",
  "scans": [
    {
      "status": "string",
      "detail": "string",
      "date": "string",
      "location": "string"
    }
  ],
  "postalCodeMatches": true,
  "gaps": [
    "string"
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
curl -X GET "https://crossly.net/api/v1/orders/{id}/proof-of-delivery" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/{id}/proof-of-delivery', {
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
    "https://crossly.net/api/v1/orders/{id}/proof-of-delivery",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/orders/{id}/proof-of-delivery", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/{id}/proof-of-delivery');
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

uri = URI('https://crossly.net/api/v1/orders/{id}/proof-of-delivery')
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
    .uri(URI.create("https://crossly.net/api/v1/orders/{id}/proof-of-delivery"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getorderproofofdelivery](https://crossly.net/docs/ref-getorderproofofdelivery). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
