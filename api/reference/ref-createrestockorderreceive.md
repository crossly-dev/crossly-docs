<!-- Synced from https://crossly.net/docs/ref-createrestockorderreceive.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Receive units of a restock purchase order into stock.

> Read this page on crossly.net: **[crossly.net/docs/ref-createrestockorderreceive](https://crossly.net/docs/ref-createrestockorderreceive)**, the always-current version.

## Receive units of a restock purchase order into stock.

**`POST https://crossly.net/api/v1/restock-orders/{id}/receive`** — Receive units of a restock purchase order into stock.

`lines: [{ lineId, qty }]`, never more than a line still has due (400 `restock_order_receive_invalid`). Units come into Available, a new-item line creates its item, each item's cost moves to the weighted average with the landed unit cost, and the receipt posts to Books as an Inventory purchases expense (`booksPosted`). The order is `received` once nothing is due.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `lines` | CreateRestockOrderReceiveRequestLines[] | yes |  |
| `lines.lineId` | string | yes |  |
| `lines.qty` | number | yes |  |
| `note` | string | no |  |
| `syncMarketplaces` | boolean | no | Push the new quantities to the marketplaces. Default true. |

```json
{
  "lines": [
    {
      "lineId": "string",
      "qty": 0
    }
  ],
  "note": "string",
  "syncMarketplaces": true
}
```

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
| `data.receipt` | object | yes |  |
| `data.receipt.id` | string | yes |  |
| `data.receipt.units` | number | yes |  |
| `data.receipt.landedCents` | number | yes |  |
| `data.receipt.note` | string | no |  |
| `data.receipt.lines` | object[] | yes |  |
| `data.receipt.createdAt` | string | yes |  |
| `data.items` | CreateRestockOrderReceiveResponseDataItems[] | yes | Each item that came in: its new Available and unit cost. |
| `data.items.inventoryItemId` | string | yes |  |
| `data.items.title` | string | yes |  |
| `data.items.received` | number | yes |  |
| `data.items.available` | number | yes |  |
| `data.items.unitCostCents` | number | no |  |
| `data.booksPosted` | boolean | yes | The receipt's Inventory purchases expense was recorded in Books. |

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
    "receipt": {
      "id": "string",
      "units": 0,
      "landedCents": 0,
      "note": "string",
      "lines": [
        {}
      ],
      "createdAt": "string"
    },
    "items": [
      {
        "inventoryItemId": "string",
        "title": "string",
        "received": 0,
        "available": 0,
        "unitCostCents": 0
      }
    ],
    "booksPosted": true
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
curl -X POST "https://crossly.net/api/v1/restock-orders/{id}/receive" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"lines":[{"lineId":"string","qty":0}],"note":"string","syncMarketplaces":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/restock-orders/{id}/receive', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"lines":[{"lineId":"string","qty":0}],"note":"string","syncMarketplaces":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/restock-orders/{id}/receive",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"lines": [{"lineId": "string", "qty": 0}], "note": "string", "syncMarketplaces": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/restock-orders/{id}/receive", strings.NewReader(`{"lines":[{"lineId":"string","qty":0}],"note":"string","syncMarketplaces":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/restock-orders/{id}/receive');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"lines":[{"lineId":"string","qty":0}],"note":"string","syncMarketplaces":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/restock-orders/{id}/receive')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"lines":[{"lineId":"string","qty":0}],"note":"string","syncMarketplaces":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/restock-orders/{id}/receive"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"lines\":[{\"lineId\":\"string\",\"qty\":0}],\"note\":\"string\",\"syncMarketplaces\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createrestockorderreceive](https://crossly.net/docs/ref-createrestockorderreceive). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
