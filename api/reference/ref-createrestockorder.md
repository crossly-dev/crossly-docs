<!-- Synced from https://crossly.net/docs/ref-createrestockorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a restock purchase order.

> Read this page on crossly.net: **[crossly.net/docs/ref-createrestockorder](https://crossly.net/docs/ref-createrestockorder)**, the always-current version.

## Create a restock purchase order.

**`POST https://crossly.net/api/v1/restock-orders`** — Create a restock purchase order.

A supplier, `lines` (each an existing `inventoryItemId` or a `newItem` { title, sku }, with `qty` and `unitCostCents`), optional `shippingCents` (split over the lines by value into the landed cost), `reference`, `expectedAt` and `note`. `status: ordered` creates it already sent; default `draft`.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `lines` | CreateRestockOrderRequestLines[] | yes |  |
| `lines.qty` | number | yes |  |
| `lines.unitCostCents` | number | yes |  |
| `lines.inventoryItemId` | string | no | An existing item to restock. |
| `lines.newItem` | object | no | Or a new item, created when its first units are received. |
| `lines.newItem.title` | string | yes |  |
| `lines.newItem.sku` | string | no |  |
| `supplierName` | string | yes |  |
| `status` | string | no | Create it already sent to the supplier. Default draft. One of: `draft` \| `ordered`. |
| `supplierUserId` | string | no | The supplier's Crossly account (a wholesaler that accepts Crossly Funding). |
| `reference` | string | no |  |
| `shippingCents` | number | no |  |
| `note` | string | no |  |
| `expectedAt` | string | no |  |

```json
{
  "lines": [
    {
      "qty": 0,
      "unitCostCents": 0,
      "inventoryItemId": "string",
      "newItem": {
        "title": "string",
        "sku": "string"
      }
    }
  ],
  "supplierName": "string",
  "status": "draft",
  "supplierUserId": "string",
  "reference": "string",
  "shippingCents": 0,
  "note": "string",
  "expectedAt": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.storeId` | string | no |  |
| `data.supplierName` | string | yes |  |
| `data.supplierUserId` | string | no |  |
| `data.reference` | string | no |  |
| `data.status` | string | yes | One of: `draft` \| `closed` \| `received` \| `ordered`. |
| `data.subtotalCents` | number | yes |  |
| `data.shippingCents` | number | yes |  |
| `data.totalCents` | number | yes |  |
| `data.fundingDrawId` | string | no |  |
| `data.note` | string | no |  |
| `data.expectedAt` | string | no |  |
| `data.lineCount` | number | yes |  |
| `data.unitsOrdered` | number | yes |  |
| `data.unitsReceived` | number | yes |  |
| `data.orderedAt` | string | no |  |
| `data.receivedAt` | string | no |  |
| `data.closedAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "storeId": "string",
    "supplierName": "string",
    "supplierUserId": "string",
    "reference": "string",
    "status": "draft",
    "subtotalCents": 0,
    "shippingCents": 0,
    "totalCents": 0,
    "fundingDrawId": "string",
    "note": "string",
    "expectedAt": "string",
    "lineCount": 0,
    "unitsOrdered": 0,
    "unitsReceived": 0,
    "orderedAt": "string",
    "receivedAt": "string",
    "closedAt": "string",
    "createdAt": "string",
    "updatedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/restock-orders" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"lines":[{"qty":0,"unitCostCents":0,"inventoryItemId":"string","newItem":{"title":"string","sku":"string"}}],"supplierName":"string","status":"draft","supplierUserId":"string","reference":"string","shippingCents":0,"note":"string","expectedAt":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/restock-orders', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"lines":[{"qty":0,"unitCostCents":0,"inventoryItemId":"string","newItem":{"title":"string","sku":"string"}}],"supplierName":"string","status":"draft","supplierUserId":"string","reference":"string","shippingCents":0,"note":"string","expectedAt":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/restock-orders",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"lines": [{"qty": 0, "unitCostCents": 0, "inventoryItemId": "string", "newItem": {"title": "string", "sku": "string"}}], "supplierName": "string", "status": "draft", "supplierUserId": "string", "reference": "string", "shippingCents": 0, "note": "string", "expectedAt": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/restock-orders", strings.NewReader(`{"lines":[{"qty":0,"unitCostCents":0,"inventoryItemId":"string","newItem":{"title":"string","sku":"string"}}],"supplierName":"string","status":"draft","supplierUserId":"string","reference":"string","shippingCents":0,"note":"string","expectedAt":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/restock-orders');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"lines":[{"qty":0,"unitCostCents":0,"inventoryItemId":"string","newItem":{"title":"string","sku":"string"}}],"supplierName":"string","status":"draft","supplierUserId":"string","reference":"string","shippingCents":0,"note":"string","expectedAt":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/restock-orders')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"lines":[{"qty":0,"unitCostCents":0,"inventoryItemId":"string","newItem":{"title":"string","sku":"string"}}],"supplierName":"string","status":"draft","supplierUserId":"string","reference":"string","shippingCents":0,"note":"string","expectedAt":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/restock-orders"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"lines\":[{\"qty\":0,\"unitCostCents\":0,\"inventoryItemId\":\"string\",\"newItem\":{\"title\":\"string\",\"sku\":\"string\"}}],\"supplierName\":\"string\",\"status\":\"draft\",\"supplierUserId\":\"string\",\"reference\":\"string\",\"shippingCents\":0,\"note\":\"string\",\"expectedAt\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createrestockorder](https://crossly.net/docs/ref-createrestockorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
