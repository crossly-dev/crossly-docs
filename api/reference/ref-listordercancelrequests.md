<!-- Synced from https://crossly.net/docs/ref-listordercancelrequests.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Buyer cancel requests still waiting on you, newest first.

> Read this page on crossly.net: **[crossly.net/docs/ref-listordercancelrequests](https://crossly.net/docs/ref-listordercancelrequests)**, the always-current version.

## Buyer cancel requests still waiting on you, newest first.

**`GET https://crossly.net/api/v1/orders/cancel-requests`** — Buyer cancel requests still waiting on you, newest first.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListOrderCancelRequestsItem[] | yes | The rows. |
| `data.eventId` | string | yes | The cancel_requested detected event. |
| `data.orderId` | string | yes |  |
| `data.platform` | string | yes |  |
| `data.state` | string | yes | One of: `open` \| `declined` \| `approved` \| `closed`. |
| `data.eventStatus` | string | yes | The detected event's own status (asked, acted, …). |
| `data.requestedAt` | string | yes | ISO. |
| `data.respondBy` | string | no | ISO deadline to answer: the marketplace's own when it reports one, else its known window; null when unknown. |
| `data.reason` | string | no | The buyer's reason, as the marketplace gave it. |
| `data.title` | string | no |  |
| `data.buyer` | string | no |  |
| `data.refund` | object | no | What the buyer gets back on an approve (the reported amount, else the order's sale price); null when unknown. |
| `data.refund.amount` | number | yes |  |
| `data.refund.currency` | string | no |  |
| `data.canApprove` | boolean | yes | Approve is possible: the order has not shipped and is not cancelled. |
| `data.approveOnPlatform` | boolean | yes | Crossly can cancel it on the marketplace itself (else the seller approves it there and Crossly records it). |
| `data.declineOnPlatform` | boolean | yes | Crossly can send a decline to the marketplace (no platform has the verb yet: always false today). |
| `data.response` | object | no |  |
| `data.response.decision` | string | yes | One of: `declined` \| `approved`. |
| `data.response.reason` | string | no |  |
| `data.response.at` | string | yes | ISO. |
| `data.response.by` | string | no | The person who answered (a teammate acting in the store, else the owner). |
| `data.response.onPlatform` | boolean | yes | The answer reached the marketplace (an approve Crossly cancelled there); false = the seller still has to. |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "eventId": "string",
      "orderId": "string",
      "platform": "string",
      "state": "open",
      "eventStatus": "string",
      "requestedAt": "string",
      "respondBy": "string",
      "reason": "string",
      "title": "string",
      "buyer": "string",
      "refund": {
        "amount": 0,
        "currency": "string"
      },
      "canApprove": true,
      "approveOnPlatform": true,
      "declineOnPlatform": true,
      "response": {
        "decision": "declined",
        "reason": "string",
        "at": "string",
        "by": "string",
        "onPlatform": true
      }
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/orders/cancel-requests" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/cancel-requests', {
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
    "https://crossly.net/api/v1/orders/cancel-requests",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/orders/cancel-requests", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/cancel-requests');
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

uri = URI('https://crossly.net/api/v1/orders/cancel-requests')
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
    .uri(URI.create("https://crossly.net/api/v1/orders/cancel-requests"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listordercancelrequests](https://crossly.net/docs/ref-listordercancelrequests). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
