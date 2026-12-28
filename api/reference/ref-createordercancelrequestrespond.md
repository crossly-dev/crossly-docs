<!-- Synced from https://crossly.net/docs/ref-createordercancelrequestrespond.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Approve or decline the buyer's cancel request. Approve cancels the order on the marketplace (Crossly-marketplace orders refund the buyer: also needs orders:refund) and restocks; decline is recorded and nextStep says to decline it on the marketplace, which Crossly cannot do there yet.

> Read this page on crossly.net: **[crossly.net/docs/ref-createordercancelrequestrespond](https://crossly.net/docs/ref-createordercancelrequestrespond)**, the always-current version.

## Approve or decline the buyer's cancel request. Approve cancels the order on the marketplace (Crossly-marketplace orders refund the buyer: also needs orders:refund) and restocks; decline is recorded and nextStep says to decline it on the marketplace, which Crossly cannot do there yet.

**`POST https://crossly.net/api/v1/orders/{id}/cancel-request/respond`** — Approve or decline the buyer's cancel request. Approve cancels the order on the marketplace (Crossly-marketplace orders refund the buyer: also needs orders:refund) and restocks; decline is recorded and nextStep says to decline it on the marketplace, which Crossly cannot do there yet.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `decision` | string | yes | One of: `decline` \| `approve`. |
| `reason` | string | no | Decline: a CANCEL_REQUEST_DECLINE_REASONS value or your own words. Approve: a note kept with the answer. |
| `recordOnly` | boolean | no | Approve where Crossly cannot cancel on the marketplace: you approved it there; record it, send nothing. |

```json
{
  "decision": "decline",
  "reason": "string",
  "recordOnly": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `request` | object | yes |  |
| `request.eventId` | string | yes | The cancel_requested detected event. |
| `request.orderId` | string | yes |  |
| `request.platform` | string | yes |  |
| `request.state` | string | yes | One of: `open` \| `declined` \| `approved` \| `closed`. |
| `request.eventStatus` | string | yes | The detected event's own status (asked, acted, …). |
| `request.requestedAt` | string | yes | ISO. |
| `request.respondBy` | string | no | ISO deadline to answer: the marketplace's own when it reports one, else its known window; null when unknown. |
| `request.reason` | string | no | The buyer's reason, as the marketplace gave it. |
| `request.title` | string | no |  |
| `request.buyer` | string | no |  |
| `request.refund` | object | no | What the buyer gets back on an approve (the reported amount, else the order's sale price); null when unknown. |
| `request.refund.amount` | number | yes |  |
| `request.refund.currency` | string | no |  |
| `request.canApprove` | boolean | yes | Approve is possible: the order has not shipped and is not cancelled. |
| `request.approveOnPlatform` | boolean | yes | Crossly can cancel it on the marketplace itself (else the seller approves it there and Crossly records it). |
| `request.declineOnPlatform` | boolean | yes | Crossly can send a decline to the marketplace (no platform has the verb yet: always false today). |
| `request.response` | object | no |  |
| `request.response.decision` | string | yes | One of: `declined` \| `approved`. |
| `request.response.reason` | string | no |  |
| `request.response.at` | string | yes | ISO. |
| `request.response.by` | string | no | The person who answered (a teammate acting in the store, else the owner). |
| `request.response.onPlatform` | boolean | yes | The answer reached the marketplace (an approve Crossly cancelled there); false = the seller still has to. |
| `platformDone` | boolean | yes | The answer reached the marketplace. |
| `nextStep` | string | no | What the seller still has to do on the marketplace, in a sentence; null when nothing. |

```json
{
  "request": {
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
  },
  "platformDone": true,
  "nextStep": "string"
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
curl -X POST "https://crossly.net/api/v1/orders/{id}/cancel-request/respond" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"decision":"decline","reason":"string","recordOnly":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/{id}/cancel-request/respond', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"decision":"decline","reason":"string","recordOnly":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/orders/{id}/cancel-request/respond",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"decision": "decline", "reason": "string", "recordOnly": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/orders/{id}/cancel-request/respond", strings.NewReader(`{"decision":"decline","reason":"string","recordOnly":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/{id}/cancel-request/respond');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"decision":"decline","reason":"string","recordOnly":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/orders/{id}/cancel-request/respond')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"decision":"decline","reason":"string","recordOnly":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/orders/{id}/cancel-request/respond"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"decision\":\"decline\",\"reason\":\"string\",\"recordOnly\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createordercancelrequestrespond](https://crossly.net/docs/ref-createordercancelrequestrespond). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
