<!-- Synced from https://crossly.net/docs/ref-createorderbulkcancel.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Check (confirm false, the default) or cancel (confirm true) up to 100 orders. Answers eligible and ineligible orders with the reason; on confirm only the eligible ones are cancelled. Crossly-marketplace orders refund the buyer and also need orders:refund.

> Read this page on crossly.net: **[crossly.net/docs/ref-createorderbulkcancel](https://crossly.net/docs/ref-createorderbulkcancel)**, the always-current version.

## Check (confirm false, the default) or cancel (confirm true) up to 100 orders. Answers eligible and ineligible orders with the reason; on confirm only the eligible ones are cancelled. Crossly-marketplace orders refund the buyer and also need orders:refund.

**`POST https://crossly.net/api/v1/orders/bulk-cancel`** — Check (confirm false, the default) or cancel (confirm true) up to 100 orders. Answers eligible and ineligible orders with the reason; on confirm only the eligible ones are cancelled. Crossly-marketplace orders refund the buyer and also need orders:refund.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `orderIds` | string[] | yes |  |
| `reason` | string | no | One platform cancel-reason code for the selection, passed through per order (the single cancel's rule). |
| `refund` | boolean | no | Allow refunding Crossly-marketplace buyers (their orders cannot cancel without it). Default true. |
| `confirm` | boolean | no | false / absent: check only. true: cancel the eligible orders. |

```json
{
  "orderIds": [
    "string"
  ],
  "reason": "string",
  "refund": true,
  "confirm": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `preview` | boolean | yes | True when nothing was cancelled: the answer is the check alone. |
| `eligible` | CreateOrderBulkCancelResponseEligible[] | yes |  |
| `eligible.orderId` | string | yes |  |
| `eligible.orderNumber` | string | no |  |
| `eligible.platform` | string | yes |  |
| `eligible.reasons` | string[] | yes | The reason codes the marketplace accepts for this order ([] = none known; the platform default applies). |
| `ineligible` | CreateOrderBulkCancelResponseIneligible[] | yes |  |
| `ineligible.orderId` | string | yes |  |
| `ineligible.orderNumber` | string | no |  |
| `ineligible.platform` | string | no |  |
| `ineligible.reason` | string | yes |  |
| `results` | CreateOrderBulkCancelResponseResults[] | no | confirm only: what happened to each eligible order. |
| `results.orderId` | string | yes |  |
| `results.ok` | boolean | yes |  |
| `results.platformCancel` | string | no | The marketplace outcome ('sent', 'failed', 'recorded_only', ...) when Crossly cancelled it. |
| `results.refundAmount` | number | no | Major units refunded to a Crossly-marketplace buyer. |
| `results.error` | string | no |  |
| `results.code` | string | no |  |
| `summary` | object | yes |  |
| `summary.total` | number | yes |  |
| `summary.eligible` | number | yes |  |
| `summary.ineligible` | number | yes |  |
| `summary.cancelled` | number | yes |  |
| `summary.failed` | number | yes |  |

```json
{
  "preview": true,
  "eligible": [
    {
      "orderId": "string",
      "orderNumber": "string",
      "platform": "string",
      "reasons": [
        "string"
      ]
    }
  ],
  "ineligible": [
    {
      "orderId": "string",
      "orderNumber": "string",
      "platform": "string",
      "reason": "string"
    }
  ],
  "results": [
    {
      "orderId": "string",
      "ok": true,
      "platformCancel": "string",
      "refundAmount": 0,
      "error": "string",
      "code": "string"
    }
  ],
  "summary": {
    "total": 0,
    "eligible": 0,
    "ineligible": 0,
    "cancelled": 0,
    "failed": 0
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
curl -X POST "https://crossly.net/api/v1/orders/bulk-cancel" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"orderIds":["string"],"reason":"string","refund":true,"confirm":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/bulk-cancel', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"orderIds":["string"],"reason":"string","refund":true,"confirm":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/orders/bulk-cancel",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"orderIds": ["string"], "reason": "string", "refund": True, "confirm": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/orders/bulk-cancel", strings.NewReader(`{"orderIds":["string"],"reason":"string","refund":true,"confirm":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/bulk-cancel');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"orderIds":["string"],"reason":"string","refund":true,"confirm":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/orders/bulk-cancel')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"orderIds":["string"],"reason":"string","refund":true,"confirm":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/orders/bulk-cancel"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"orderIds\":[\"string\"],\"reason\":\"string\",\"refund\":true,\"confirm\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createorderbulkcancel](https://crossly.net/docs/ref-createorderbulkcancel). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
