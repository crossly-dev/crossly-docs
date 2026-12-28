<!-- Synced from https://crossly.net/docs/ref-createreturn.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Open a return record on an order (rejects if another open return exists).

> Read this page on crossly.net: **[crossly.net/docs/ref-createreturn](https://crossly.net/docs/ref-createreturn)**, the always-current version.

## Open a return record on an order (rejects if another open return exists).

**`POST https://crossly.net/api/v1/returns`** — Open a return record on an order (rejects if another open return exists).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `orderId` | string | yes |  |
| `reasonCode` | string | no | One of: `other` \| `changed_mind` \| `not_as_described` \| `wrong_size` \| `damaged_in_transit` \| `counterfeit_claim`. |
| `restockingFeeCents` | number | no | Cents the seller keeps from the refund. null clears it. |
| `refundOnReceipt` | boolean | no |  |
| `reason` | string | no |  |

```json
{
  "orderId": "string",
  "reasonCode": "other",
  "restockingFeeCents": 0,
  "refundOnReceipt": true,
  "reason": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `status` | string | yes |  |
| `id` | string | yes |  |
| `createdAt` | string | yes |  |
| `userId` | string | yes |  |
| `notes` | string | no |  |
| `assigneeMemberId` | string | no |  |
| `refundAmount` | string | no |  |
| `orderId` | string | yes |  |
| `reason` | string | no |  |
| `receivedAt` | string | no |  |
| `restockedToInventoryItemId` | string | no |  |
| `requestedAt` | string | yes |  |
| `inspectedAt` | string | no |  |
| `inspectedUnitId` | string | no |  |
| `inspectedIdentifier` | string | no |  |
| `identityCheck` | string | yes |  |
| `restockedAt` | string | no |  |
| `disputeCaseId` | string | no |  |
| `reasonCode` | string | no |  |
| `restockingFeeCents` | number | no |  |
| `refundOnReceipt` | boolean | yes |  |
| `refundIssuedAt` | string | no |  |
| `returnLabelId` | string | no |  |
| `returnLabelUrl` | string | no |  |
| `returnTrackingNumber` | string | no |  |
| `returnCarrier` | string | no |  |
| `returnLabelCostCents` | number | no |  |
| `returnLabelPurchasedAt` | string | no |  |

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
curl -X POST "https://crossly.net/api/v1/returns" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"orderId":"string","reasonCode":"other","restockingFeeCents":0,"refundOnReceipt":true,"reason":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/returns', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"orderId":"string","reasonCode":"other","restockingFeeCents":0,"refundOnReceipt":true,"reason":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/returns",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"orderId": "string", "reasonCode": "other", "restockingFeeCents": 0, "refundOnReceipt": True, "reason": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/returns", strings.NewReader(`{"orderId":"string","reasonCode":"other","restockingFeeCents":0,"refundOnReceipt":true,"reason":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/returns');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"orderId":"string","reasonCode":"other","restockingFeeCents":0,"refundOnReceipt":true,"reason":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/returns')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"orderId":"string","reasonCode":"other","restockingFeeCents":0,"refundOnReceipt":true,"reason":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/returns"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"orderId\":\"string\",\"reasonCode\":\"other\",\"restockingFeeCents\":0,\"refundOnReceipt\":true,\"reason\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createreturn](https://crossly.net/docs/ref-createreturn). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
