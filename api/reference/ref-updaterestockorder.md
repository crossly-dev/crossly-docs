<!-- Synced from https://crossly.net/docs/ref-updaterestockorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Update a restock purchase order, send it or close it.

> Read this page on crossly.net: **[crossly.net/docs/ref-updaterestockorder](https://crossly.net/docs/ref-updaterestockorder)**, the always-current version.

## Update a restock purchase order, send it or close it.

**`PATCH https://crossly.net/api/v1/restock-orders/{id}`** — Update a restock purchase order, send it or close it.

Lines and the supplier change only on a `draft` (409 `restock_order_locked` after); shipping until the first receipt. `status: ordered` sends a draft; `status: closed` finishes any open order, received in part or not at all. 409 `restock_order_closed` once closed.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `supplierName` | string | no |  |
| `supplierUserId` | string | no |  |
| `reference` | string | no |  |
| `shippingCents` | number | no |  |
| `note` | string | no |  |
| `expectedAt` | string | no |  |
| `lines` | CreateRestockOrderRequestLines[] | no | Replaces every line (a draft only). |
| `lines.qty` | number | yes |  |
| `lines.unitCostCents` | number | yes |  |
| `lines.inventoryItemId` | string | no | An existing item to restock. |
| `lines.newItem` | object | no | Or a new item, created when its first units are received. |
| `lines.newItem.title` | string | yes |  |
| `lines.newItem.sku` | string | no |  |
| `status` | string | no | ordered (send it) or closed (finish it, received in part or not at all). One of: `closed` \| `ordered`. |

```json
{
  "supplierName": "string",
  "supplierUserId": "string",
  "reference": "string",
  "shippingCents": 0,
  "note": "string",
  "expectedAt": "string",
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
  "status": "closed"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/restock-orders`.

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
curl -X PATCH "https://crossly.net/api/v1/restock-orders/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"supplierName":"string","supplierUserId":"string","reference":"string","shippingCents":0,"note":"string","expectedAt":"string","lines":[{"qty":0,"unitCostCents":0,"inventoryItemId":"string","newItem":{"title":"string","sku":"string"}}],"status":"closed"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/restock-orders/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"supplierName":"string","supplierUserId":"string","reference":"string","shippingCents":0,"note":"string","expectedAt":"string","lines":[{"qty":0,"unitCostCents":0,"inventoryItemId":"string","newItem":{"title":"string","sku":"string"}}],"status":"closed"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/restock-orders/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"supplierName": "string", "supplierUserId": "string", "reference": "string", "shippingCents": 0, "note": "string", "expectedAt": "string", "lines": [{"qty": 0, "unitCostCents": 0, "inventoryItemId": "string", "newItem": {"title": "string", "sku": "string"}}], "status": "closed"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/restock-orders/{id}", strings.NewReader(`{"supplierName":"string","supplierUserId":"string","reference":"string","shippingCents":0,"note":"string","expectedAt":"string","lines":[{"qty":0,"unitCostCents":0,"inventoryItemId":"string","newItem":{"title":"string","sku":"string"}}],"status":"closed"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/restock-orders/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"supplierName":"string","supplierUserId":"string","reference":"string","shippingCents":0,"note":"string","expectedAt":"string","lines":[{"qty":0,"unitCostCents":0,"inventoryItemId":"string","newItem":{"title":"string","sku":"string"}}],"status":"closed"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/restock-orders/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"supplierName":"string","supplierUserId":"string","reference":"string","shippingCents":0,"note":"string","expectedAt":"string","lines":[{"qty":0,"unitCostCents":0,"inventoryItemId":"string","newItem":{"title":"string","sku":"string"}}],"status":"closed"}'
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
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"supplierName\":\"string\",\"supplierUserId\":\"string\",\"reference\":\"string\",\"shippingCents\":0,\"note\":\"string\",\"expectedAt\":\"string\",\"lines\":[{\"qty\":0,\"unitCostCents\":0,\"inventoryItemId\":\"string\",\"newItem\":{\"title\":\"string\",\"sku\":\"string\"}}],\"status\":\"closed\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updaterestockorder](https://crossly.net/docs/ref-updaterestockorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
