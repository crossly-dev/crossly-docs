<!-- Synced from https://crossly.net/docs/ref-getordershipment.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List the parcels an order shipped in.

> Read this page on crossly.net: **[crossly.net/docs/ref-getordershipment](https://crossly.net/docs/ref-getordershipment)**, the always-current version.

## List the parcels an order shipped in.

**`GET https://crossly.net/api/v1/orders/{id}/shipments`** — List the parcels an order shipped in.

An order can ship in more than one box: eBay allows a second label, Poshmark sells up to ten additional ones, and a bundle can need two. The order record carries only the PRIMARY parcel, so this is the only place the rest are visible. totalLabelCostCents sums every non-voided parcel — reading label cost off the order understates a multi-parcel order by a whole label.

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
| `data` | GetOrderShipmentResponseData[] | yes |  |
| `data.id` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.userId` | string | yes |  |
| `data.source` | string | yes |  |
| `data.weightOz` | string | no |  |
| `data.carrier` | string | no |  |
| `data.service` | string | no |  |
| `data.trackingNumber` | string | no |  |
| `data.orderId` | string | yes |  |
| `data.lengthIn` | string | no |  |
| `data.widthIn` | string | no |  |
| `data.heightIn` | string | no |  |
| `data.labelUrl` | string | no |  |
| `data.labelQrUrl` | string | no |  |
| `data.labelCostCents` | number | no |  |
| `data.shippoShipmentId` | string | no |  |
| `data.trackingRegisteredAt` | string | no |  |
| `data.voidedAt` | string | no |  |
| `data.presetId` | string | no |  |
| `data.labelPrintedAt` | string | no |  |
| `data.labelPrintJobId` | string | no |  |
| `totalLabelCostCents` | number | yes |  |

```json
{
  "data": [
    {
      "id": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "userId": "string",
      "source": "string",
      "weightOz": "string",
      "carrier": "string",
      "service": "string",
      "trackingNumber": "string",
      "orderId": "string",
      "lengthIn": "string",
      "widthIn": "string",
      "heightIn": "string",
      "labelUrl": "string",
      "labelQrUrl": "string",
      "labelCostCents": 0,
      "shippoShipmentId": "string",
      "trackingRegisteredAt": "2024-01-01T00:00:00Z",
      "voidedAt": "2024-01-01T00:00:00Z",
      "presetId": "string",
      "labelPrintedAt": "2024-01-01T00:00:00Z",
      "labelPrintJobId": "string"
    }
  ],
  "totalLabelCostCents": 0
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
curl -X GET "https://crossly.net/api/v1/orders/{id}/shipments" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/{id}/shipments', {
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
    "https://crossly.net/api/v1/orders/{id}/shipments",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/orders/{id}/shipments", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/{id}/shipments');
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

uri = URI('https://crossly.net/api/v1/orders/{id}/shipments')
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
    .uri(URI.create("https://crossly.net/api/v1/orders/{id}/shipments"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getordershipment](https://crossly.net/docs/ref-getordershipment). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
