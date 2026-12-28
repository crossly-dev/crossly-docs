<!-- Synced from https://crossly.net/docs/ref-updatereturn.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Transition return status (received/inspected/restocked) and bump inventory on restock.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatereturn](https://crossly.net/docs/ref-updatereturn)**, the always-current version.

## Transition return status (received/inspected/restocked) and bump inventory on restock.

**`PATCH https://crossly.net/api/v1/returns/{id}`** — Transition return status (received/inspected/restocked) and bump inventory on restock.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `reasonCode` | string | no | One of: `other` \| `changed_mind` \| `not_as_described` \| `wrong_size` \| `damaged_in_transit` \| `counterfeit_claim`. |
| `restockingFeeCents` | number | no | Cents the seller keeps from the refund. null clears it. |
| `refundOnReceipt` | boolean | no |  |
| `status` | string | no | One of: `cancelled` \| `requested` \| `received` \| `inspected` \| `damaged` \| `in_transit` \| `restocked` \| `resold`. |
| `reason` | string | no |  |
| `notes` | string | no |  |
| `restockedToInventoryItemId` | string | no |  |

```json
{
  "reasonCode": "other",
  "restockingFeeCents": 0,
  "refundOnReceipt": true,
  "status": "cancelled",
  "reason": "string",
  "notes": "string",
  "restockedToInventoryItemId": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/returns`.

```json
{
  "status": "string",
  "id": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "userId": "string",
  "notes": "string",
  "assigneeMemberId": "string",
  "refundAmount": "string",
  "orderId": "string",
  "reason": "string",
  "receivedAt": "2024-01-01T00:00:00Z",
  "restockedToInventoryItemId": "string",
  "requestedAt": "2024-01-01T00:00:00Z",
  "inspectedAt": "2024-01-01T00:00:00Z",
  "inspectedUnitId": "string",
  "inspectedIdentifier": "string",
  "identityCheck": "string",
  "restockedAt": "2024-01-01T00:00:00Z",
  "disputeCaseId": "string",
  "reasonCode": "string",
  "restockingFeeCents": 0,
  "refundOnReceipt": true,
  "refundIssuedAt": "2024-01-01T00:00:00Z",
  "returnLabelId": "string",
  "returnLabelUrl": "string",
  "returnTrackingNumber": "string",
  "returnCarrier": "string",
  "returnLabelCostCents": 0,
  "returnLabelPurchasedAt": "2024-01-01T00:00:00Z"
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
curl -X PATCH "https://crossly.net/api/v1/returns/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"reasonCode":"other","restockingFeeCents":0,"refundOnReceipt":true,"status":"cancelled","reason":"string","notes":"string","restockedToInventoryItemId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/returns/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"reasonCode":"other","restockingFeeCents":0,"refundOnReceipt":true,"status":"cancelled","reason":"string","notes":"string","restockedToInventoryItemId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/returns/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"reasonCode": "other", "restockingFeeCents": 0, "refundOnReceipt": True, "status": "cancelled", "reason": "string", "notes": "string", "restockedToInventoryItemId": "string"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/returns/{id}", strings.NewReader(`{"reasonCode":"other","restockingFeeCents":0,"refundOnReceipt":true,"status":"cancelled","reason":"string","notes":"string","restockedToInventoryItemId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/returns/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"reasonCode":"other","restockingFeeCents":0,"refundOnReceipt":true,"status":"cancelled","reason":"string","notes":"string","restockedToInventoryItemId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/returns/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"reasonCode":"other","restockingFeeCents":0,"refundOnReceipt":true,"status":"cancelled","reason":"string","notes":"string","restockedToInventoryItemId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/returns/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"reasonCode\":\"other\",\"restockingFeeCents\":0,\"refundOnReceipt\":true,\"status\":\"cancelled\",\"reason\":\"string\",\"notes\":\"string\",\"restockedToInventoryItemId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatereturn](https://crossly.net/docs/ref-updatereturn). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
