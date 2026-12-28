<!-- Synced from https://crossly.net/docs/ref-createorderevent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Report up to 100 order events (shipped, cancelled, refunded, delivered) keyed by platform + platformOrderId. Each completes the matching open order command. One bad event never fails the rest.

> Read this page on crossly.net: **[crossly.net/docs/ref-createorderevent](https://crossly.net/docs/ref-createorderevent)**, the always-current version.

## Report up to 100 order events (shipped, cancelled, refunded, delivered) keyed by platform + platformOrderId. Each completes the matching open order command. One bad event never fails the rest.

**`POST https://crossly.net/api/v1/orders/events`** — Report up to 100 order events (shipped, cancelled, refunded, delivered) keyed by platform + platformOrderId. Each completes the matching open order command. One bad event never fails the rest.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `events` | CreateOrderEventRequestEvents[] | yes |  |
| `events.type` | string | yes | One of: `order.shipped` \| `order.delivered` \| `order.cancelled` \| `order.refunded`. |
| `events.eventId` | string | yes |  |
| `events.platform` | string | yes |  |
| `events.platformOrderId` | string | yes |  |
| `events.occurredAt` | string | no |  |
| `events.tracking` | object | no |  |
| `events.tracking.number` | string | yes |  |
| `events.tracking.carrier` | string | no |  |
| `events.platformRefundId` | string | no |  |
| `events.amount` | number | no |  |
| `events.reason` | string | no |  |

```json
{
  "events": [
    {
      "type": "order.shipped",
      "eventId": "string",
      "platform": "string",
      "platformOrderId": "string",
      "occurredAt": "string",
      "tracking": {
        "number": "string",
        "carrier": "string"
      },
      "platformRefundId": "string",
      "amount": 0,
      "reason": "string"
    }
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | CreateOrderEventResponseData[] | yes |  |
| `data.eventId` | string | yes |  |
| `data.status` | string | yes | One of: `stale` \| `rejected` \| `applied` \| `duplicate`. |
| `data.orderId` | string | no |  |
| `data.completedCommandId` | string | no | The open command this event completed, when there was one. |
| `data.error` | object | no |  |
| `data.error.code` | string | yes | One of: `app_token_required` \| `platform_not_supported` \| `item_not_found` \| `item_not_active` \| `item_not_owned` \| `snapshot_required` \| `managed_by_another_app` \| `listing_platform_conflict` \| `external_id_linked_elsewhere` \| `listing_not_found` \| `listing_not_managed` \| `not_managing_app` \| `listing_managed_elsewhere` \| `event_invalid` \| `command_not_found` \| `command_state_conflict` \| `order_not_found` \| `completion_invalid` \| `platform_unavailable`. |
| `data.error.message` | string | yes |  |

```json
{
  "data": [
    {
      "eventId": "string",
      "status": "stale",
      "orderId": "string",
      "completedCommandId": "string",
      "error": {
        "code": "app_token_required",
        "message": "string"
      }
    }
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
curl -X POST "https://crossly.net/api/v1/orders/events" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"events":[{"type":"order.shipped","eventId":"string","platform":"string","platformOrderId":"string","occurredAt":"string","tracking":{"number":"string","carrier":"string"},"platformRefundId":"string","amount":0,"reason":"string"}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/events', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"events":[{"type":"order.shipped","eventId":"string","platform":"string","platformOrderId":"string","occurredAt":"string","tracking":{"number":"string","carrier":"string"},"platformRefundId":"string","amount":0,"reason":"string"}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/orders/events",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"events": [{"type": "order.shipped", "eventId": "string", "platform": "string", "platformOrderId": "string", "occurredAt": "string", "tracking": {"number": "string", "carrier": "string"}, "platformRefundId": "string", "amount": 0, "reason": "string"}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/orders/events", strings.NewReader(`{"events":[{"type":"order.shipped","eventId":"string","platform":"string","platformOrderId":"string","occurredAt":"string","tracking":{"number":"string","carrier":"string"},"platformRefundId":"string","amount":0,"reason":"string"}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/events');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"events":[{"type":"order.shipped","eventId":"string","platform":"string","platformOrderId":"string","occurredAt":"string","tracking":{"number":"string","carrier":"string"},"platformRefundId":"string","amount":0,"reason":"string"}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/orders/events')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"events":[{"type":"order.shipped","eventId":"string","platform":"string","platformOrderId":"string","occurredAt":"string","tracking":{"number":"string","carrier":"string"},"platformRefundId":"string","amount":0,"reason":"string"}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/orders/events"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"events\":[{\"type\":\"order.shipped\",\"eventId\":\"string\",\"platform\":\"string\",\"platformOrderId\":\"string\",\"occurredAt\":\"string\",\"tracking\":{\"number\":\"string\",\"carrier\":\"string\"},\"platformRefundId\":\"string\",\"amount\":0,\"reason\":\"string\"}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createorderevent](https://crossly.net/docs/ref-createorderevent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
