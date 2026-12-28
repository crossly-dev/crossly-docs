<!-- Synced from https://crossly.net/shop/docs/ref-createbuyerrentaldelivered.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Confirm your rental arrived.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyerrentaldelivered](https://crossly.net/shop/docs/ref-createbuyerrentaldelivered)**, the always-current version.

## Confirm your rental arrived.

**`POST https://crossly.net/api/v1/buyer/rentals/{id}/delivered`** — Confirm your rental arrived.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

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
| `data.status` | string | yes |  |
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
| `data.unitIndex` | number | yes | 1129: the unit of the offer this booking holds (1-based). |
| `data.charges` | object | yes | 1129: the quote it was charged at — lines, fees, waiver, discounts (shared/rentals RentalQuote). |
| `data.terms` | object | yes | 1129: the resolved options at booking (cancellation tiers, late fees, buy-out), so a later edit never rewrites a booking's terms. |
| `data.fulfilment` | string | yes | 1129: 'ship' \| 'pickup'. |
| `data.damageWaiver` | boolean | yes |  |
| `data.cleaningFeeCents` | number | yes |  |
| `data.damageWaiverCents` | number | yes |  |
| `data.lateFeeCents` | number | yes |  |
| `data.rentRefundedCents` | number | yes | 1129: rent handed back (cancellation tier, early return). |
| `data.payoutTiming` | string | yes | 1129: 'on_start' (transferred with the charge) \| 'on_return' (held until it is back). |
| `data.payoutReleasedAt` | string | no |  |
| `data.approvedAt` | string | no |  |
| `data.deliveredAt` | string | no |  |
| `data.returnShippedAt` | string | no |  |
| `data.inspectedAt` | string | no |  |
| `data.conditionPhotosReturn` | string[] | yes | 1129: the seller's photos of it as it came back. |
| `data.inspection` | BuyerRentalResponseDataInspection[] | yes | 1129: the inspection checklist as ticked ({ item, ok }). |
| `data.inspection.item` | string | yes |  |
| `data.inspection.ok` | boolean | yes |  |
| `data.boughtOutAt` | string | no |  |
| `data.buyoutCents` | number | no |  |
| `data.notReturnedAt` | string | no |  |
| `data.orderId` | string | no | 1129: the Orders row this booking shows as (orders.channel 'rental'). |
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
curl -X POST "https://crossly.net/api/v1/buyer/rentals/{id}/delivered" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/rentals/{id}/delivered', {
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
    "https://crossly.net/api/v1/buyer/rentals/{id}/delivered",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/rentals/{id}/delivered", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/rentals/{id}/delivered');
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

uri = URI('https://crossly.net/api/v1/buyer/rentals/{id}/delivered')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/rentals/{id}/delivered"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyerrentaldelivered](https://crossly.net/shop/docs/ref-createbuyerrentaldelivered). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
