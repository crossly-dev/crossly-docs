<!-- Synced from https://crossly.net/shop/docs/ref-createbuyerrentalarrivalphoto.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Photograph a rental on arrival (URLs you uploaded): your side of the condition record.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyerrentalarrivalphoto](https://crossly.net/shop/docs/ref-createbuyerrentalarrivalphoto)**, the always-current version.

## Photograph a rental on arrival (URLs you uploaded): your side of the condition record.

**`POST https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos`** — Photograph a rental on arrival (URLs you uploaded): your side of the condition record.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.platformListingId` | string | yes |  |
| `data.renterUserId` | string | yes |  |
| `data.sellerUserId` | string | yes |  |
| `data.storefrontId` | string | no | 1056: the store the booking was made in — its offer's. SET NULL: a booking is money history and outlives its store. |
| `data.startDate` | string | yes |  |
| `data.endDate` | string | yes |  |
| `data.days` | number | yes |  |
| `data.rentCents` | number | yes |  |
| `data.shippingCents` | number | yes |  |
| `data.depositCents` | number | yes |  |
| `data.crosslyFeeCents` | number | yes |  |
| `data.status` | string | yes | pending_payment \| requested \| reserved \| out \| returned \| claimed \| closed \| cancelled \| declined \| expired |
| `data.stripePaymentIntentId` | string | no |  |
| `data.payoutAccountId` | string | no | 1060: the Stripe Connect account this row's money was sent to (the store's or the owner's), stamped at charge time. |
| `data.shipTo` | object | yes |  |
| `data.shipFrom` | object | no |  |
| `data.outboundLabelUrl` | string | no |  |
| `data.outboundTracking` | string | no |  |
| `data.returnLabelUrl` | string | no |  |
| `data.returnTracking` | string | no |  |
| `data.shippedAt` | string | no |  |
| `data.returnedAt` | string | no |  |
| `data.claimCents` | number | yes |  |
| `data.claimNote` | string | no |  |
| `data.claimPhotos` | string[] | yes |  |
| `data.claimedAt` | string | no |  |
| `data.claimDisputed` | boolean | yes |  |
| `data.depositRefundedCents` | number | yes |  |
| `data.approvalDueAt` | string | no | 0482: when a requested booking lapses if the seller hasn't approved it. |
| `data.conditionPhotosOut` | string[] | yes | 0482: the item's condition, photographed by the seller before it ships and by the renter on arrival. |
| `data.conditionPhotosIn` | string[] | yes |  |
| `data.closedAt` | string | no |  |
| `data.cancelledAt` | string | no |  |
| `data.createdAt` | string | yes |  |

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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/rentals/{id}/arrival-photos"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyerrentalarrivalphoto](https://crossly.net/shop/docs/ref-createbuyerrentalarrivalphoto). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
