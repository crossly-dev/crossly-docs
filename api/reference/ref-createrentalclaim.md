<!-- Synced from https://crossly.net/docs/ref-createrentalclaim.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Claim part or all of the deposit (cents, a note, photo URLs): within 3 days of the return, or 14 days after the end if it never came back.

> Read this page on crossly.net: **[crossly.net/docs/ref-createrentalclaim](https://crossly.net/docs/ref-createrentalclaim)**, the always-current version.

## Claim part or all of the deposit (cents, a note, photo URLs): within 3 days of the return, or 14 days after the end if it never came back.

**`POST https://crossly.net/api/v1/rentals/{id}/claim`** — Claim part or all of the deposit (cents, a note, photo URLs): within 3 days of the return, or 14 days after the end if it never came back.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cents` | number | yes |  |
| `note` | string | yes |  |
| `photos` | string[] | no |  |

```json
{
  "cents": 0,
  "note": "string",
  "photos": [
    "string"
  ]
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/rentals/{id}/labels`.

```json
{
  "data": {
    "status": "string",
    "id": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "storefrontId": "string",
    "days": 0,
    "platformListingId": "string",
    "shippedAt": "2024-01-01T00:00:00Z",
    "deliveredAt": "2024-01-01T00:00:00Z",
    "cancelledAt": "2024-01-01T00:00:00Z",
    "orderId": "string",
    "inspectedAt": "2024-01-01T00:00:00Z",
    "returnLabelUrl": "string",
    "sellerUserId": "string",
    "stripePaymentIntentId": "string",
    "payoutAccountId": "string",
    "crosslyFeeCents": 0,
    "shippingCents": 0,
    "closedAt": "2024-01-01T00:00:00Z",
    "approvedAt": "2024-01-01T00:00:00Z",
    "terms": {},
    "depositCents": 0,
    "outboundLabelUrl": "string",
    "claimedAt": "2024-01-01T00:00:00Z",
    "fulfilment": "string",
    "shipTo": {},
    "renterUserId": "string",
    "startDate": "string",
    "endDate": "string",
    "rentCents": 0,
    "shipFrom": {},
    "outboundTracking": "string",
    "returnTracking": "string",
    "returnedAt": "2024-01-01T00:00:00Z",
    "claimCents": 0,
    "claimNote": "string",
    "claimPhotos": [
      "string"
    ],
    "claimDisputed": true,
    "depositRefundedCents": 0,
    "approvalDueAt": "2024-01-01T00:00:00Z",
    "conditionPhotosOut": [
      "string"
    ],
    "conditionPhotosIn": [
      "string"
    ],
    "unitIndex": 0,
    "charges": {},
    "damageWaiver": true,
    "cleaningFeeCents": 0,
    "damageWaiverCents": 0,
    "lateFeeCents": 0,
    "rentRefundedCents": 0,
    "payoutTiming": "string",
    "payoutReleasedAt": "2024-01-01T00:00:00Z",
    "returnShippedAt": "2024-01-01T00:00:00Z",
    "conditionPhotosReturn": [
      "string"
    ],
    "inspection": [
      {
        "item": "string",
        "ok": true
      }
    ],
    "boughtOutAt": "2024-01-01T00:00:00Z",
    "buyoutCents": 0,
    "notReturnedAt": "2024-01-01T00:00:00Z"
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
curl -X POST "https://crossly.net/api/v1/rentals/{id}/claim" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"cents":0,"note":"string","photos":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/rentals/{id}/claim', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"cents":0,"note":"string","photos":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/rentals/{id}/claim",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"cents": 0, "note": "string", "photos": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/rentals/{id}/claim", strings.NewReader(`{"cents":0,"note":"string","photos":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/rentals/{id}/claim');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"cents":0,"note":"string","photos":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/rentals/{id}/claim')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"cents":0,"note":"string","photos":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/rentals/{id}/claim"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"cents\":0,\"note\":\"string\",\"photos\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createrentalclaim](https://crossly.net/docs/ref-createrentalclaim). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
