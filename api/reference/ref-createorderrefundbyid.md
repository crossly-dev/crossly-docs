<!-- Synced from https://crossly.net/docs/ref-createorderrefundbyid.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Refund an order, in full or in part. `amount` is dollars; omit it for everything left (or the line items' value). Crossly-marketplace orders refund the buyer's card; crossposted orders refund through the marketplace, or fail not_supported_on_platform. Never refunds past the order (refund_exceeds_remaining). The same request twice refunds once: send an Idempotency-Key (without one, the body is the key). A partial refund keeps the order's status. What the platform takes (full/partial, its own reason keys, a comment) is GET /v1/orders/{id}/refund-options; a request outside it fails partial_refund_unsupported, invalid_refund_reason or refund_exceeds_item_amount. Fires order.refunded.

> Read this page on crossly.net: **[crossly.net/docs/ref-createorderrefundbyid](https://crossly.net/docs/ref-createorderrefundbyid)**, the always-current version.

## Refund an order, in full or in part. `amount` is dollars; omit it for everything left (or the line items' value). Crossly-marketplace orders refund the buyer's card; crossposted orders refund through the marketplace, or fail not_supported_on_platform. Never refunds past the order (refund_exceeds_remaining). The same request twice refunds once: send an Idempotency-Key (without one, the body is the key). A partial refund keeps the order's status. What the platform takes (full/partial, its own reason keys, a comment) is GET /v1/orders/{id}/refund-options; a request outside it fails partial_refund_unsupported, invalid_refund_reason or refund_exceeds_item_amount. Fires order.refunded.

**`POST https://crossly.net/api/v1/orders/{id}/refunds`** — Refund an order, in full or in part. `amount` is dollars; omit it for everything left (or the line items' value). Crossly-marketplace orders refund the buyer's card; crossposted orders refund through the marketplace, or fail not_supported_on_platform. Never refunds past the order (refund_exceeds_remaining). The same request twice refunds once: send an Idempotency-Key (without one, the body is the key). A partial refund keeps the order's status. What the platform takes (full/partial, its own reason keys, a comment) is GET /v1/orders/{id}/refund-options; a request outside it fails partial_refund_unsupported, invalid_refund_reason or refund_exceeds_item_amount. Fires order.refunded.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `reason` | string | yes | Free text, or — on a platform that declares refund reasons (GET /v1/orders/:id/refund-options) — one of its keys. |
| `amount` | number | no | Dollars (12.5 = $12.50). Omit for everything left, or the line items' value. |
| `comment` | string | no | A note sent with the refund, on platforms whose refund takes one. |
| `lineItems` | CreateOrderRefundByIdRequestLineItems[] | no |  |
| `lineItems.quantity` | number | yes |  |
| `lineItems.orderId` | string | no |  |
| `lineItems.amount` | number | no |  |

```json
{
  "reason": "string",
  "amount": 0,
  "comment": "string",
  "lineItems": [
    {
      "quantity": 0,
      "orderId": "string",
      "amount": 0
    }
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `totalRefunded` | number | yes |  |
| `remaining` | number | no |  |
| `replayed` | boolean | yes |  |
| `id` | string | yes |  |
| `orderId` | string | yes |  |
| `amount` | number | yes |  |
| `full` | boolean | yes |  |
| `reason` | string | no |  |
| `lineItems` | ListOrderRefundsItemLineItems[] | no |  |
| `lineItems.orderId` | string | no | This order's id. An order is one line, so a line item names how many of its units. |
| `lineItems.quantity` | number | yes |  |
| `lineItems.amount` | number | no | Dollars for this line; defaults to the unit price × quantity. |
| `status` | string | yes |  |
| `platform` | string | yes |  |
| `platformRefundId` | string | no |  |
| `error` | string | no |  |
| `source` | string | yes |  |
| `createdAt` | string | yes |  |
| `completedAt` | string | no |  |

```json
{
  "totalRefunded": 0,
  "remaining": 0,
  "replayed": true,
  "id": "string",
  "orderId": "string",
  "amount": 0,
  "full": true,
  "reason": "string",
  "lineItems": [
    {
      "orderId": "string",
      "quantity": 0,
      "amount": 0
    }
  ],
  "status": "string",
  "platform": "string",
  "platformRefundId": "string",
  "error": "string",
  "source": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "completedAt": "2024-01-01T00:00:00Z"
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
curl -X POST "https://crossly.net/api/v1/orders/{id}/refunds" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"reason":"string","amount":0,"comment":"string","lineItems":[{"quantity":0,"orderId":"string","amount":0}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/{id}/refunds', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"reason":"string","amount":0,"comment":"string","lineItems":[{"quantity":0,"orderId":"string","amount":0}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/orders/{id}/refunds",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"reason": "string", "amount": 0, "comment": "string", "lineItems": [{"quantity": 0, "orderId": "string", "amount": 0}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/orders/{id}/refunds", strings.NewReader(`{"reason":"string","amount":0,"comment":"string","lineItems":[{"quantity":0,"orderId":"string","amount":0}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/{id}/refunds');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"reason":"string","amount":0,"comment":"string","lineItems":[{"quantity":0,"orderId":"string","amount":0}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/orders/{id}/refunds')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"reason":"string","amount":0,"comment":"string","lineItems":[{"quantity":0,"orderId":"string","amount":0}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/orders/{id}/refunds"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"reason\":\"string\",\"amount\":0,\"comment\":\"string\",\"lineItems\":[{\"quantity\":0,\"orderId\":\"string\",\"amount\":0}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createorderrefundbyid](https://crossly.net/docs/ref-createorderrefundbyid). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
