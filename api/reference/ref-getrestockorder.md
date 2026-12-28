<!-- Synced from https://crossly.net/docs/ref-getrestockorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get a restock purchase order with its lines and receipts.

> Read this page on crossly.net: **[crossly.net/docs/ref-getrestockorder](https://crossly.net/docs/ref-getrestockorder)**, the always-current version.

## Get a restock purchase order with its lines and receipts.

**`GET https://crossly.net/api/v1/restock-orders/{id}`** — Get a restock purchase order with its lines and receipts.

Each line is an existing item (`inventoryItemId`) or a new one (`newItem`, created on its first receipt), with `qty`, `unitCostCents`, `receivedQty`, its share of the shipping and `landedUnitCostCents`, the cost each unit is received at. `receipts` lists what came in, newest first.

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
| `data.order` | object | yes |  |
| `data.order.id` | string | yes |  |
| `data.order.storeId` | string | no |  |
| `data.order.supplierName` | string | yes |  |
| `data.order.supplierUserId` | string | no |  |
| `data.order.reference` | string | no |  |
| `data.order.status` | string | yes | One of: `draft` \| `closed` \| `received` \| `ordered`. |
| `data.order.subtotalCents` | number | yes |  |
| `data.order.shippingCents` | number | yes |  |
| `data.order.totalCents` | number | yes |  |
| `data.order.fundingDrawId` | string | no |  |
| `data.order.note` | string | no |  |
| `data.order.expectedAt` | string | no |  |
| `data.order.lineCount` | number | yes |  |
| `data.order.unitsOrdered` | number | yes |  |
| `data.order.unitsReceived` | number | yes |  |
| `data.order.orderedAt` | string | no |  |
| `data.order.receivedAt` | string | no |  |
| `data.order.closedAt` | string | no |  |
| `data.order.createdAt` | string | yes |  |
| `data.order.updatedAt` | string | yes |  |
| `data.lines` | GetRestockOrderResponseDataLines[] | yes |  |
| `data.lines.id` | string | yes |  |
| `data.lines.inventoryItemId` | string | no |  |
| `data.lines.newItem` | object | no |  |
| `data.lines.title` | string | yes |  |
| `data.lines.sku` | string | no |  |
| `data.lines.image` | string | no |  |
| `data.lines.qty` | number | yes |  |
| `data.lines.unitCostCents` | number | yes |  |
| `data.lines.receivedQty` | number | yes |  |
| `data.lines.outstandingQty` | number | yes | Units still due. |
| `data.lines.shippingShareCents` | number | yes | This line's share of the order's shipping. |
| `data.lines.landedUnitCostCents` | number | yes | Unit cost + shipping share per unit: the cost each unit is received at. |
| `data.receipts` | CreateRestockOrderReceiveResponseDataReceipt[] | yes |  |
| `data.receipts.id` | string | yes |  |
| `data.receipts.units` | number | yes |  |
| `data.receipts.landedCents` | number | yes |  |
| `data.receipts.note` | string | no |  |
| `data.receipts.lines` | object[] | yes |  |
| `data.receipts.createdAt` | string | yes |  |

```json
{
  "data": {
    "order": {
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
    },
    "lines": [
      {
        "id": "string",
        "inventoryItemId": "string",
        "newItem": {
          "title": "string",
          "sku": "string"
        },
        "title": "string",
        "sku": "string",
        "image": "string",
        "qty": 0,
        "unitCostCents": 0,
        "receivedQty": 0,
        "outstandingQty": 0,
        "shippingShareCents": 0,
        "landedUnitCostCents": 0
      }
    ],
    "receipts": [
      {
        "id": "string",
        "units": 0,
        "landedCents": 0,
        "note": "string",
        "lines": [
          {}
        ],
        "createdAt": "string"
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/restock-orders/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/restock-orders/{id}', {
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
    "https://crossly.net/api/v1/restock-orders/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/restock-orders/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/restock-orders/{id}');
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

uri = URI('https://crossly.net/api/v1/restock-orders/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/restock-orders/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getrestockorder](https://crossly.net/docs/ref-getrestockorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
