<!-- Synced from https://crossly.net/docs/ref-updateorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Update order (status, notes, tracking).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateorder](https://crossly.net/docs/ref-updateorder)**, the always-current version.

## Update order (status, notes, tracking).

**`PATCH https://crossly.net/api/v1/orders/{id}`** — Update order (status, notes, tracking).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `notes` | string | no |  |
| `trackingNumber` | string | no |  |
| `carrier` | string | no |  |
| `status` | string | no | One of: `needs_fulfillment` \| `completed` \| `refunded` \| `shipped` \| `delivered` \| `disputed` \| `label_purchased` \| `in_transit`. |
| `labelCost` | number | no | What the seller paid for postage they bought themselves (dollars), with the tracking number it belongs to — or alone, to correct the cost on the order's tracking. Recorded on the parcel and counted as cost of sale (services/orders/shipments.ts recordManualShipment). |

```json
{
  "notes": "string",
  "trackingNumber": "string",
  "carrier": "string",
  "status": "needs_fulfillment",
  "labelCost": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `status` | string | yes |  |
| `id` | string | yes |  |
| `platform` | string | yes |  |
| `createdAt` | string | yes |  |
| `updatedAt` | string | yes |  |
| `userId` | string | yes |  |
| `notes` | string | no |  |
| `storefrontId` | string | no |  |
| `source` | string | no |  |
| `quantity` | number | yes |  |
| `assigneeMemberId` | string | no |  |
| `inventoryItemId` | string | no |  |
| `listingId` | string | no |  |
| `platformListingId` | string | no |  |
| `handlingTimeDays` | number | no |  |
| `platformOrderId` | string | no |  |
| `orderNumber` | string | no |  |
| `reportedByAppId` | string | no |  |
| `buyerUsername` | string | no |  |
| `pickupPoint` | object | no |  |
| `consolidationId` | string | no |  |
| `dutiesCents` | number | yes |  |
| `dutiesRefundedAt` | string | no |  |
| `salesChannel` | string | yes |  |
| `channelLocationId` | string | no |  |
| `channel` | string | yes |  |
| `invoiceId` | string | no |  |
| `buyerCompanyId` | string | no |  |
| `packagePresetId` | string | no |  |
| `carrier` | string | no |  |
| `service` | string | no |  |
| `trackingNumber` | string | no |  |
| `easypostShipmentId` | string | no |  |
| `easypostTrackerId` | string | no |  |
| `easypostRateId` | string | no |  |
| `shippingLabelUrl` | string | no |  |
| `labelPurchasedAt` | string | no |  |
| `shippedAt` | string | no |  |
| `estimatedDelivery` | string | no |  |
| `deliveredAt` | string | no |  |
| `carrierStatus` | string | no |  |
| `carrierStatusDetail` | string | no |  |
| `trackingHistory` | GetOrderResponseTrackingHistory[] | no |  |
| `trackingHistory.status` | string | yes |  |
| `trackingHistory.statusDetails` | string | no |  |
| `trackingHistory.statusDate` | string | no |  |
| `trackingHistory.location` | string | no |  |
| `deliveryLocation` | string | no |  |
| `deliverySignature` | string | no |  |
| `trackingSubmittedAt` | string | no |  |
| `trackingSubmitStatus` | string | no |  |
| `labelCost` | string | no |  |
| `costOfGoods` | string | no |  |
| `requestedCarrier` | string | no |  |
| `requestedService` | string | no |  |
| `shipByAt` | string | no |  |
| `shipByAlertedAt` | string | no |  |
| `oversoldBy` | number | yes |  |
| `lastStatusCheckAt` | string | no |  |
| `lastChatCheckAt` | string | no |  |
| `lastTrackingCheckAt` | string | no |  |
| `isDisputed` | boolean | yes |  |
| `disputeReason` | string | no |  |
| `disputePlatformCaseId` | string | no |  |
| `disputeResolvedAt` | string | no |  |
| `refundAmount` | string | no |  |
| `refundReason` | string | no |  |
| `refundPlatformId` | string | no |  |
| `refundedAt` | string | no |  |
| `cancelledAt` | string | no |  |
| `cancellationReason` | string | no |  |
| `arrivalConditionRequestedAt` | string | no |  |
| `arrivalConditionSubmittedAt` | string | no |  |
| `arrivalConditionDeclinedAt` | string | no |  |
| `deliveryPhotoUrl` | string | no |  |
| `deliveryPhotoSource` | string | no |  |
| `purchaseOrderRef` | string | no |  |
| `arrivalConditionPhotos` | string[] | yes |  |
| `buyerEmail` | string | no |  |
| `fulfillmentMethod` | string | yes |  |
| `platformConfirmedAt` | string | no |  |
| `deletedAt` | string | no |  |

```json
{
  "status": "string",
  "id": "string",
  "platform": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z",
  "userId": "string",
  "notes": "string",
  "storefrontId": "string",
  "source": "string",
  "quantity": 0,
  "assigneeMemberId": "string",
  "inventoryItemId": "string",
  "listingId": "string",
  "platformListingId": "string",
  "handlingTimeDays": 0,
  "platformOrderId": "string",
  "orderNumber": "string",
  "reportedByAppId": "string",
  "buyerUsername": "string",
  "pickupPoint": {},
  "consolidationId": "string",
  "dutiesCents": 0,
  "dutiesRefundedAt": "2024-01-01T00:00:00Z",
  "salesChannel": "string",
  "channelLocationId": "string",
  "channel": "string",
  "invoiceId": "string",
  "buyerCompanyId": "string",
  "packagePresetId": "string",
  "carrier": "string",
  "service": "string",
  "trackingNumber": "string",
  "easypostShipmentId": "string",
  "easypostTrackerId": "string",
  "easypostRateId": "string",
  "shippingLabelUrl": "string",
  "labelPurchasedAt": "2024-01-01T00:00:00Z",
  "shippedAt": "2024-01-01T00:00:00Z",
  "estimatedDelivery": "string",
  "deliveredAt": "2024-01-01T00:00:00Z",
  "carrierStatus": "string",
  "carrierStatusDetail": "string",
  "trackingHistory": [
    {
      "status": "string",
      "statusDetails": "string",
      "statusDate": "string",
      "location": "string"
    }
  ],
  "deliveryLocation": "string",
  "deliverySignature": "string",
  "trackingSubmittedAt": "2024-01-01T00:00:00Z",
  "trackingSubmitStatus": "string",
  "labelCost": "string",
  "costOfGoods": "string",
  "requestedCarrier": "string",
  "requestedService": "string",
  "shipByAt": "2024-01-01T00:00:00Z",
  "shipByAlertedAt": "2024-01-01T00:00:00Z",
  "oversoldBy": 0,
  "lastStatusCheckAt": "2024-01-01T00:00:00Z",
  "lastChatCheckAt": "2024-01-01T00:00:00Z",
  "lastTrackingCheckAt": "2024-01-01T00:00:00Z",
  "isDisputed": true,
  "disputeReason": "string",
  "disputePlatformCaseId": "string",
  "disputeResolvedAt": "2024-01-01T00:00:00Z",
  "refundAmount": "string",
  "refundReason": "string",
  "refundPlatformId": "string",
  "refundedAt": "2024-01-01T00:00:00Z",
  "cancelledAt": "2024-01-01T00:00:00Z",
  "cancellationReason": "string",
  "arrivalConditionRequestedAt": "2024-01-01T00:00:00Z",
  "arrivalConditionSubmittedAt": "2024-01-01T00:00:00Z",
  "arrivalConditionDeclinedAt": "2024-01-01T00:00:00Z",
  "deliveryPhotoUrl": "string",
  "deliveryPhotoSource": "string",
  "purchaseOrderRef": "string",
  "arrivalConditionPhotos": [
    "string"
  ],
  "buyerEmail": "string",
  "fulfillmentMethod": "string",
  "platformConfirmedAt": "2024-01-01T00:00:00Z",
  "deletedAt": "2024-01-01T00:00:00Z"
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
curl -X PATCH "https://crossly.net/api/v1/orders/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"notes":"string","trackingNumber":"string","carrier":"string","status":"needs_fulfillment","labelCost":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"notes":"string","trackingNumber":"string","carrier":"string","status":"needs_fulfillment","labelCost":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/orders/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"notes": "string", "trackingNumber": "string", "carrier": "string", "status": "needs_fulfillment", "labelCost": 0},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/orders/{id}", strings.NewReader(`{"notes":"string","trackingNumber":"string","carrier":"string","status":"needs_fulfillment","labelCost":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"notes":"string","trackingNumber":"string","carrier":"string","status":"needs_fulfillment","labelCost":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/orders/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"notes":"string","trackingNumber":"string","carrier":"string","status":"needs_fulfillment","labelCost":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/orders/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"notes\":\"string\",\"trackingNumber\":\"string\",\"carrier\":\"string\",\"status\":\"needs_fulfillment\",\"labelCost\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateorder](https://crossly.net/docs/ref-updateorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
