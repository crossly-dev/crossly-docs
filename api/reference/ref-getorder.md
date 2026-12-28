<!-- Synced from https://crossly.net/docs/ref-getorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get one order, with its sale price, fees, SKU and line items.

> Read this page on crossly.net: **[crossly.net/docs/ref-getorder](https://crossly.net/docs/ref-getorder)**, the always-current version.

## Get one order, with its sale price, fees, SKU and line items.

**`GET https://crossly.net/api/v1/orders/{id}`** — Get one order, with its sale price, fees, SKU and line items.

Each order carries its sale exactly as the order.created webhook sent it: salePrice, platformFee, taxCollected and shippingCharged in DOLLARS as JSON numbers (not decimal strings), feeSource ("exact" = the fee the marketplace charged, "estimated"), sku (the SKU of the listing), quantity (units), and lineItems: one entry per order row {lineKey, listingId, inventoryItemId, platformListingId (the MARKETPLACE listing id), sku (variant SKU, else the listing SKU), variantId, quantity, unitPrice (dollars per unit, rounded to the cent), total (dollars)}. A multi-item marketplace order is one order row per line sharing platformOrderId, each with its own lineKey. detailsPending: true (the sale was recorded before its price and buyer loaded), an order with no sale, or a sale with no listing behind it has null money and lineItems [] (sku and quantity are still given when known). channel is the business channel that sold it (retail, wholesale, auction, live, world, pos), purchaseOrderRef the buyer's PO number, and trade the on-account invoice behind a wholesale order {invoiceId, invoiceNumber, invoiceStatus (open, partial, overdue, paid, void), netDays, dueAt, totalCents, amountPaidCents, balanceCents} or null, and buyerCompany the trade buyer's business {id, name}: their company (id set), else their verified business name (id null), or null on a consumer order. orderNumber is the readable order number of a Crossly sale (NNN-NNNNNNN-NNNNNNN, the same number the buyer sees); null on other platforms, whose platformOrderId is readable. Show orderNumber ?? platformOrderId; platformOrderId stays the payment reference of a Crossly sale. clientReferenceId (on the order and on each line item) is YOUR id for the listing that sold, as you set it on POST or PATCH /v1/listings; null when you gave none. Match sales by it rather than by SKU. Each line item also carries dashboardUrl, the sold listing's page in the seller dashboard (https://crossly.net/listings/<id>/edit).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `clientReferenceId` | string | no |  |
| `appShare` | object | no |  |
| `appShare.appName` | string | yes |  |
| `appShare.amount` | number | yes |  |
| `appShare.estimated` | boolean | yes | True when no ledger row exists yet: the expected cut, not the taken one. |
| `carrierTracking` | string | yes | One of: `platform` \| `off` \| `none` \| `crossly` \| `crossly_label`. |
| `trade` | object | no |  |
| `trade.invoiceId` | string | yes |  |
| `trade.invoiceNumber` | string | yes |  |
| `trade.invoiceStatus` | string | yes | One of: `partial` \| `void` \| `open` \| `paid` \| `overdue`. |
| `trade.netDays` | number | no | Net days on the invoice; null = due on receipt. |
| `trade.dueAt` | string | no |  |
| `trade.totalCents` | number | yes |  |
| `trade.amountPaidCents` | number | yes |  |
| `trade.balanceCents` | number | yes |  |
| `buyerCompany` | object | no |  |
| `buyerCompany.id` | string | no |  |
| `buyerCompany.name` | string | yes |  |
| `buyerAddress` | object | no |  |
| `buyerAddress.name` | string | yes |  |
| `buyerAddress.line1` | string | yes |  |
| `buyerAddress.line2` | string | no |  |
| `buyerAddress.city` | string | yes |  |
| `buyerAddress.state` | string | yes |  |
| `buyerAddress.zip` | string | yes |  |
| `buyerAddress.country` | string | yes |  |
| `buyerAddress.phone` | string | no |  |
| `shippingCharged` | number | no |  |
| `sku` | string | no | The listing's SKU (order.created `sku`). |
| `quantity` | number | yes | Units on the order (order.created `quantity`). |
| `salePrice` | number | no | DOLLARS (numbers, as order.created sends them). null = not known (no sale row, or details pending). |
| `platformFee` | number | no |  |
| `taxCollected` | number | no |  |
| `feeSource` | string | no | 'exact' (the marketplace's charged fee) \| 'estimated'. |
| `detailsPending` | boolean | yes |  |
| `lineItems` | GetOrderResponseLineItems[] | yes |  |
| `lineItems.lineKey` | string | no |  |
| `lineItems.listingId` | string | yes |  |
| `lineItems.inventoryItemId` | string | no |  |
| `lineItems.platformListingId` | string | yes | The MARKETPLACE's listing id (eBay item id, Poshmark listing id, ...), not Crossly's. |
| `lineItems.sku` | string | no | The variant SKU the marketplace reported, else the listing's SKU. |
| `lineItems.variantId` | string | no |  |
| `lineItems.quantity` | number | yes |  |
| `lineItems.unitPrice` | number | yes | DOLLARS per unit (salePrice / quantity, rounded to the cent). |
| `lineItems.total` | number | yes | DOLLARS for the line: the sale price. |
| `lineItems.clientReferenceId` | string | no |  |
| `lineItems.dashboardUrl` | string | yes |  |
| `status` | string | yes |  |
| `id` | string | yes |  |
| `platform` | string | yes |  |
| `createdAt` | string | yes |  |
| `updatedAt` | string | yes |  |
| `userId` | string | yes |  |
| `notes` | string | no |  |
| `storefrontId` | string | no |  |
| `source` | string | no |  |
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
  "clientReferenceId": "string",
  "appShare": {
    "appName": "string",
    "amount": 0,
    "estimated": true
  },
  "carrierTracking": "platform",
  "trade": {
    "invoiceId": "string",
    "invoiceNumber": "string",
    "invoiceStatus": "partial",
    "netDays": 0,
    "dueAt": "string",
    "totalCents": 0,
    "amountPaidCents": 0,
    "balanceCents": 0
  },
  "buyerCompany": {
    "id": "string",
    "name": "string"
  },
  "buyerAddress": {
    "name": "string",
    "line1": "string",
    "line2": "string",
    "city": "string",
    "state": "string",
    "zip": "string",
    "country": "string",
    "phone": "string"
  },
  "shippingCharged": 0,
  "sku": "string",
  "quantity": 0,
  "salePrice": 0,
  "platformFee": 0,
  "taxCollected": 0,
  "feeSource": "string",
  "detailsPending": true,
  "lineItems": [
    {
      "lineKey": "string",
      "listingId": "string",
      "inventoryItemId": "string",
      "platformListingId": "string",
      "sku": "string",
      "variantId": "string",
      "quantity": 0,
      "unitPrice": 0,
      "total": 0,
      "clientReferenceId": "string",
      "dashboardUrl": "string"
    }
  ],
  "status": "string",
  "id": "string",
  "platform": "string",
  "createdAt": "2024-01-01T00:00:00Z",
  "updatedAt": "2024-01-01T00:00:00Z",
  "userId": "string",
  "notes": "string",
  "storefrontId": "string",
  "source": "string",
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
curl -X GET "https://crossly.net/api/v1/orders/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders/{id}', {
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
    "https://crossly.net/api/v1/orders/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/orders/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders/{id}');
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

uri = URI('https://crossly.net/api/v1/orders/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/orders/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getorder](https://crossly.net/docs/ref-getorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
