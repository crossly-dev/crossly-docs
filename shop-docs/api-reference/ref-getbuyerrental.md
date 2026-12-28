<!-- Synced from https://crossly.net/shop/docs/ref-getbuyerrental.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One of your rentals: timeline, payments, the return label, extension and buy-out terms.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyerrental](https://crossly.net/shop/docs/ref-getbuyerrental)**, the always-current version.

## One of your rentals: timeline, payments, the return label, extension and buy-out terms.

**`GET https://crossly.net/api/v1/buyer/rentals/{id}`** — One of your rentals: timeline, payments, the return label, extension and buy-out terms.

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
| `data.listingId` | string | no |  |
| `data.threadId` | string | no |  |
| `data.shipping` | object | yes |  |
| `data.shipping.outboundTracking` | string | no |  |
| `data.shipping.returnTracking` | string | no |  |
| `data.shipping.outboundLabelUrl` | string | no |  |
| `data.shipping.returnLabelUrl` | string | no |  |
| `data.shipping.shippedAt` | string | no |  |
| `data.shipping.deliveredAt` | string | no |  |
| `data.shipping.returnShippedAt` | string | no |  |
| `data.shipping.returnedAt` | string | no |  |
| `data.depositStatus` | string | yes | One of: `held` \| `claimed` \| `returned` \| `waived` \| `claim_open`. |
| `data.statusLabel` | string | yes |  |
| `data.overdue` | boolean | yes |  |
| `data.renterName` | string | no |  |
| `data.timeline` | GetBuyerRentalResponseDataTimeline[] | yes |  |
| `data.timeline.key` | string | yes | One of: `requested` \| `approved` \| `shipped` \| `delivered` \| `returned` \| `inspected` \| `settled` \| `return_shipped` \| `in_use`. |
| `data.timeline.label` | string | yes |  |
| `data.timeline.at` | string | no |  |
| `data.timeline.done` | boolean | yes |  |
| `data.timeline.current` | boolean | yes |  |
| `data.events` | GetBuyerRentalResponseDataEvents[] | yes |  |
| `data.events.id` | string | yes |  |
| `data.events.kind` | string | yes |  |
| `data.events.actor` | string | yes |  |
| `data.events.data` | object | yes |  |
| `data.events.at` | string | yes |  |
| `data.extensions` | GetBuyerRentalResponseDataExtensions[] | yes |  |
| `data.extensions.id` | string | yes |  |
| `data.extensions.days` | number | yes |  |
| `data.extensions.cents` | number | yes |  |
| `data.extensions.freeDays` | number | yes |  |
| `data.extensions.status` | string | yes |  |
| `data.extensions.createdAt` | string | yes |  |
| `data.extensions.decidedAt` | string | no |  |
| `data.extension` | object | yes |  |
| `data.extension.allowed` | boolean | yes |  |
| `data.extension.perDayCents` | number | yes |  |
| `data.extension.autoApprove` | boolean | yes |  |
| `data.extension.nextBookingStart` | string | yes |  |
| `data.buyout` | object | yes |  |
| `data.buyout.priceCents` | number | yes |  |
| `data.buyout.creditCents` | number | yes |  |
| `data.buyout.dueCents` | number | yes |  |
| `data.buyout.enabled` | boolean | yes |  |
| `data.inspection` | BuyerRentalResponseDataInspection[] | yes |  |
| `data.inspection.item` | string | yes |  |
| `data.inspection.ok` | boolean | yes |  |
| `data.checklist` | string[] | yes |  |
| `data.returnPolicy` | string | no |  |
| `data.policy` | object | no |  |
| `data.claimWindowDays` | number | yes |  |
| `data.cancellation` | object | yes | Free cancellation and the buy-out, so the widget can say it before payment. |
| `data.cancellation.preset` | string | yes | One of: `custom` \| `moderate` \| `strict` \| `flexible`. |
| `data.cancellation.tiers` | CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiers[] | yes |  |
| `data.claimWindowEndsAt` | string | no |  |
| `data.daysLeft` | number | no |  |
| `data.actions` | string[] | yes |  |
| `data.payments` | object | yes |  |
| `data.payments.crosslyFeeCents` | number | no |  |
| `data.payments.payoutTiming` | string | no |  |
| `data.payments.payoutReleasedAt` | string | no |  |
| `data.payments.rentCents` | number | yes |  |
| `data.payments.cleaningFeeCents` | number | yes |  |
| `data.payments.damageWaiverCents` | number | yes |  |
| `data.payments.shippingCents` | number | yes |  |
| `data.payments.depositCents` | number | yes |  |
| `data.payments.lateFeeCents` | number | yes |  |
| `data.payments.claimCents` | number | yes |  |
| `data.payments.depositRefundedCents` | number | yes |  |
| `data.payments.rentRefundedCents` | number | yes |  |
| `data.payments.buyoutCents` | number | no |  |
| `data.shippedAt` | string | no |  |
| `data.returnedAt` | string | no |  |
| `data.closedAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.shipTo` | object | no |  |
| `data.platformListingId` | string | no |  |
| `data.payoutTiming` | string | no |  |
| `data.payoutReleasedAt` | string | no |  |
| `data.orderId` | string | no |  |
| `data.crosslyFeeCents` | number | no |  |
| `data.id` | string | yes |  |
| `data.status` | string | yes |  |
| `data.slug` | string | no |  |
| `data.title` | string | yes |  |
| `data.imageUrl` | string | yes |  |
| `data.startDate` | string | yes |  |
| `data.endDate` | string | yes |  |
| `data.days` | number | yes |  |
| `data.rentCents` | number | yes |  |
| `data.shippingCents` | number | yes |  |
| `data.depositCents` | number | yes |  |
| `data.outboundTracking` | string | no |  |
| `data.returnTracking` | string | no |  |
| `data.labelUrl` | string | no |  |
| `data.claimCents` | number | yes |  |
| `data.claimNote` | string | no |  |
| `data.claimPhotos` | string[] | yes |  |
| `data.claimDisputed` | boolean | yes |  |
| `data.conditionPhotosOut` | string[] | yes |  |
| `data.conditionPhotosIn` | string[] | yes |  |
| `data.approvalDueAt` | string | no |  |
| `data.depositRefundedCents` | number | yes |  |
| `data.unit` | number | yes |  |
| `data.fulfilment` | string | yes |  |
| `data.cleaningFeeCents` | number | yes |  |
| `data.damageWaiver` | boolean | yes |  |
| `data.damageWaiverCents` | number | yes |  |
| `data.lateFeeCents` | number | yes |  |
| `data.rentRefundedCents` | number | yes |  |
| `data.buyoutCents` | number | no |  |
| `data.charges` | object | yes |  |
| `data.conditionPhotosReturn` | string[] | yes |  |
| `data.approvedAt` | string | no |  |
| `data.deliveredAt` | string | no |  |
| `data.returnShippedAt` | string | no |  |
| `data.inspectedAt` | string | no |  |
| `data.boughtOutAt` | string | no |  |

```json
{
  "data": {
    "listingId": "string",
    "threadId": "string",
    "shipping": {
      "outboundTracking": "string",
      "returnTracking": "string",
      "outboundLabelUrl": "string",
      "returnLabelUrl": "string",
      "shippedAt": "string",
      "deliveredAt": "string",
      "returnShippedAt": "string",
      "returnedAt": "string"
    },
    "depositStatus": "held",
    "statusLabel": "string",
    "overdue": true,
    "renterName": "string",
    "timeline": [
      {
        "key": "requested",
        "label": "string",
        "at": "string",
        "done": true,
        "current": true
      }
    ],
    "events": [
      {
        "id": "string",
        "kind": "string",
        "actor": "string",
        "data": {},
        "at": "string"
      }
    ],
    "extensions": [
      {
        "id": "string",
        "days": 0,
        "cents": 0,
        "freeDays": 0,
        "status": "string",
        "createdAt": "string",
        "decidedAt": "string"
      }
    ],
    "extension": {
      "allowed": true,
      "perDayCents": 0,
      "autoApprove": true,
      "nextBookingStart": "string"
    },
    "buyout": {
      "priceCents": 0,
      "creditCents": 0,
      "dueCents": 0,
      "enabled": true
    },
    "inspection": [
      {
        "item": "string",
        "ok": true
      }
    ],
    "checklist": [
      "string"
    ],
    "returnPolicy": "string",
    "policy": {},
    "claimWindowDays": 0,
    "cancellation": {
      "preset": "custom",
      "tiers": [
        {
          "daysBefore": 0,
          "refundBps": 0
        }
      ]
    },
    "claimWindowEndsAt": "string",
    "daysLeft": 0,
    "actions": [
      "string"
    ],
    "payments": {
      "crosslyFeeCents": 0,
      "payoutTiming": "string",
      "payoutReleasedAt": "string",
      "rentCents": 0,
      "cleaningFeeCents": 0,
      "damageWaiverCents": 0,
      "shippingCents": 0,
      "depositCents": 0,
      "lateFeeCents": 0,
      "claimCents": 0,
      "depositRefundedCents": 0,
      "rentRefundedCents": 0,
      "buyoutCents": 0
    },
    "shippedAt": "string",
    "returnedAt": "string",
    "closedAt": "string",
    "createdAt": "string",
    "shipTo": {},
    "platformListingId": "string",
    "payoutTiming": "string",
    "payoutReleasedAt": "string",
    "orderId": "string",
    "crosslyFeeCents": 0,
    "id": "string",
    "status": "string",
    "slug": "string",
    "title": "string",
    "imageUrl": "string",
    "startDate": "string",
    "endDate": "string",
    "days": 0,
    "rentCents": 0,
    "shippingCents": 0,
    "depositCents": 0,
    "outboundTracking": "string",
    "returnTracking": "string",
    "labelUrl": "string",
    "claimCents": 0,
    "claimNote": "string",
    "claimPhotos": [
      "string"
    ],
    "claimDisputed": true,
    "conditionPhotosOut": [
      "string"
    ],
    "conditionPhotosIn": [
      "string"
    ],
    "approvalDueAt": "string",
    "depositRefundedCents": 0,
    "unit": 0,
    "fulfilment": "string",
    "cleaningFeeCents": 0,
    "damageWaiver": true,
    "damageWaiverCents": 0,
    "lateFeeCents": 0,
    "rentRefundedCents": 0,
    "buyoutCents": 0,
    "charges": {},
    "conditionPhotosReturn": [
      "string"
    ],
    "approvedAt": "string",
    "deliveredAt": "string",
    "returnShippedAt": "string",
    "inspectedAt": "string",
    "boughtOutAt": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/rentals/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/rentals/{id}', {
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
    "https://crossly.net/api/v1/buyer/rentals/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/rentals/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/rentals/{id}');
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

uri = URI('https://crossly.net/api/v1/buyer/rentals/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/rentals/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyerrental](https://crossly.net/shop/docs/ref-getbuyerrental). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
