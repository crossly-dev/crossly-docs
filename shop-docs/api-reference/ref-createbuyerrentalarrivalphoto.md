<!-- Synced from https://crossly.net/shop/docs/ref-createbuyerrentalarrivalphoto.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Photograph a rental on arrival (URLs you uploaded): your side of the condition record.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyerrentalarrivalphoto](https://crossly.net/shop/docs/ref-createbuyerrentalarrivalphoto)**, the always-current version.

## Photograph a rental on arrival (URLs you uploaded): your side of the condition record.

**`POST https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos`** — Photograph a rental on arrival (URLs you uploaded): your side of the condition record.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `photos` | string[] | yes |  |

```json
{
  "photos": [
    "string"
  ]
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/buyer/rentals/{id}/delivered`.

```json
{
  "data": {
    "id": "string",
    "platformListingId": "string",
    "renterUserId": "string",
    "sellerUserId": "string",
    "storefrontId": "string",
    "startDate": "string",
    "endDate": "string",
    "days": 0,
    "rentCents": 0,
    "shippingCents": 0,
    "depositCents": 0,
    "crosslyFeeCents": 0,
    "status": "string",
    "stripePaymentIntentId": "string",
    "payoutAccountId": "string",
    "shipTo": {},
    "shipFrom": {},
    "outboundLabelUrl": "string",
    "outboundTracking": "string",
    "returnLabelUrl": "string",
    "returnTracking": "string",
    "shippedAt": "2024-01-01T00:00:00Z",
    "returnedAt": "2024-01-01T00:00:00Z",
    "claimCents": 0,
    "claimNote": "string",
    "claimPhotos": [
      "string"
    ],
    "claimedAt": "2024-01-01T00:00:00Z",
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
    "terms": {},
    "fulfilment": "string",
    "damageWaiver": true,
    "cleaningFeeCents": 0,
    "damageWaiverCents": 0,
    "lateFeeCents": 0,
    "rentRefundedCents": 0,
    "payoutTiming": "string",
    "payoutReleasedAt": "2024-01-01T00:00:00Z",
    "approvedAt": "2024-01-01T00:00:00Z",
    "deliveredAt": "2024-01-01T00:00:00Z",
    "returnShippedAt": "2024-01-01T00:00:00Z",
    "inspectedAt": "2024-01-01T00:00:00Z",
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
    "notReturnedAt": "2024-01-01T00:00:00Z",
    "orderId": "string",
    "closedAt": "2024-01-01T00:00:00Z",
    "cancelledAt": "2024-01-01T00:00:00Z",
    "createdAt": "2024-01-01T00:00:00Z"
  }
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X POST "https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"photos":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"photos":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"photos": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos", strings.NewReader(`{"photos":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"photos":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"photos":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"photos\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyerrentalarrivalphoto](https://crossly.net/shop/docs/ref-createbuyerrentalarrivalphoto). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
