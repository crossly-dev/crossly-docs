<!-- Synced from https://crossly.net/docs/ref-listorders.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# List orders, each with its sale price, fees, SKU and line items.

> Read this page on crossly.net: **[crossly.net/docs/ref-listorders](https://crossly.net/docs/ref-listorders)**, the always-current version.

## List orders, each with its sale price, fees, SKU and line items.

**`GET https://crossly.net/api/v1/orders`** — List orders, each with its sale price, fees, SKU and line items.

Each order carries its sale exactly as the order.created webhook sent it: salePrice, platformFee, taxCollected and shippingCharged in DOLLARS as JSON numbers (not decimal strings), feeSource ("exact" = the fee the marketplace charged, "estimated"), sku (the SKU of the listing), quantity (units), and lineItems: one entry per order row {lineKey, listingId, inventoryItemId, platformListingId (the MARKETPLACE listing id), sku (variant SKU, else the listing SKU), variantId, quantity, unitPrice (dollars per unit, rounded to the cent), total (dollars)}. A multi-item marketplace order is one order row per line sharing platformOrderId, each with its own lineKey. detailsPending: true (the sale was recorded before its price and buyer loaded), an order with no sale, or a sale with no listing behind it has null money and lineItems [] (sku and quantity are still given when known). channel is the business channel that sold it (retail, wholesale, auction, live, world, pos), purchaseOrderRef the buyer's PO number, and trade the on-account invoice behind a wholesale order {invoiceId, invoiceNumber, invoiceStatus (open, partial, overdue, paid, void), netDays, dueAt, totalCents, amountPaidCents, balanceCents} or null, and buyerCompany the trade buyer's business {id, name}: their company (id set), else their verified business name (id null), or null on a consumer order. orderNumber is the readable order number of a Crossly sale (NNN-NNNNNNN-NNNNNNN, the same number the buyer sees); null on other platforms, whose platformOrderId is readable. Show orderNumber ?? platformOrderId; platformOrderId stays the payment reference of a Crossly sale. clientReferenceId (on the order and on each line item) is YOUR id for the listing that sold, as you set it on POST or PATCH /v1/listings; null when you gave none. Match sales by it rather than by SKU. Each line item also carries dashboardUrl, the sold listing's page in the seller dashboard (https://crossly.net/listings/<id>/edit).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `page` | query | integer | no |  |
| `limit` | query | integer | no |  |
| `status` | query | string | no |  |
| `platform` | query | string | no |  |
| `channel` | query | string | no | Only orders sold through this business channel (e.g. wholesale). |
| `details` | query | string | no | pending = only orders whose sale details (price, buyer) have not loaded yet. |
| `unlinked` | query | string | no | 1 or true = only orders whose sale is not linked to any listing (an orphan sale). |
| `orderNumber` | query | string | no | Find an order by the number the buyer quotes: a Crossly order number (NNN-NNNNNNN-NNNNNNN, also accepted without dashes or with a leading #) or a marketplace order id (exact match on platformOrderId). |
| `updatedSince` | query | string | no | Only orders created or changed at or after this time (ISO 8601): poll with the time of your last call to catch new orders and status/tracking changes. |
| `assignee` | query | string | no | Work assignment: 'me' (your own seat), 'none' (unassigned), 'any' (assigned to someone) or a team member id. |
| `clientReferenceId` | query | string | no | Only rows whose listing carries this clientReferenceId of yours (your own item id, set on POST or PATCH /v1/listings). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListOrdersItem[] | yes | The rows. |
| `data.clientReferenceId` | string | no |  |
| `data.appShare` | object | no |  |
| `data.appShare.appName` | string | yes |  |
| `data.appShare.amount` | number | yes |  |
| `data.appShare.estimated` | boolean | yes | True when no ledger row exists yet: the expected cut, not the taken one. |
| `data.trade` | object | no |  |
| `data.trade.invoiceId` | string | yes |  |
| `data.trade.invoiceNumber` | string | yes |  |
| `data.trade.invoiceStatus` | string | yes | One of: `partial` \| `void` \| `open` \| `paid` \| `overdue`. |
| `data.trade.netDays` | number | no | Net days on the invoice; null = due on receipt. |
| `data.trade.dueAt` | string | no |  |
| `data.trade.totalCents` | number | yes |  |
| `data.trade.amountPaidCents` | number | yes |  |
| `data.trade.balanceCents` | number | yes |  |
| `data.buyerCompany` | object | no |  |
| `data.buyerCompany.id` | string | no |  |
| `data.buyerCompany.name` | string | yes |  |
| `data.buyerAddress` | object | no |  |
| `data.buyerAddress.name` | string | yes |  |
| `data.buyerAddress.line1` | string | yes |  |
| `data.buyerAddress.line2` | string | no |  |
| `data.buyerAddress.city` | string | yes |  |
| `data.buyerAddress.state` | string | yes |  |
| `data.buyerAddress.zip` | string | yes |  |
| `data.buyerAddress.country` | string | yes |  |
| `data.buyerAddress.phone` | string | no |  |
| `data.shippingCharged` | number | no |  |
| `data.sku` | string | no | The listing's SKU (order.created `sku`). |
| `data.quantity` | number | yes | Units purchased in this order (default 1). Drives how many units the Available→Reserved→Sold state machine moves. See migration 0139. Units on the order (order.created `quantity`). |
| `data.salePrice` | number | no | DOLLARS (numbers, as order.created sends them). null = not known (no sale row, or details pending). |
| `data.platformFee` | number | no |  |
| `data.taxCollected` | number | no |  |
| `data.feeSource` | string | no | 'exact' (the marketplace's charged fee) \| 'estimated'. |
| `data.detailsPending` | boolean | yes |  |
| `data.lineItems` | GetOrderResponseLineItems[] | no |  |
| `data.lineItems.lineKey` | string | no |  |
| `data.lineItems.listingId` | string | yes |  |
| `data.lineItems.inventoryItemId` | string | no |  |
| `data.lineItems.platformListingId` | string | yes | The MARKETPLACE's listing id (eBay item id, Poshmark listing id, ...), not Crossly's. |
| `data.lineItems.sku` | string | no | The variant SKU the marketplace reported, else the listing's SKU. |
| `data.lineItems.variantId` | string | no |  |
| `data.lineItems.quantity` | number | yes |  |
| `data.lineItems.unitPrice` | number | yes | DOLLARS per unit (salePrice / quantity, rounded to the cent). |
| `data.lineItems.total` | number | yes | DOLLARS for the line: the sale price. |
| `data.lineItems.clientReferenceId` | string | no |  |
| `data.lineItems.dashboardUrl` | string | yes |  |
| `data.id` | string | yes |  |
| `data.userId` | string | yes |  |
| `data.inventoryItemId` | string | no |  |
| `data.listingId` | string | no |  |
| `data.platformListingId` | string | no |  |
| `data.platform` | string | yes |  |
| `data.platformOrderId` | string | no |  |
| `data.orderNumber` | string | no | 1570: a Crossly sale's readable checkout number (services/order-numbers); null elsewhere. platformOrderId = pi id. |
| `data.reportedByAppId` | string | no | 1066 (order relay): the developer app that reported this order through an inbound item.sold (FK oauth_apps.id ON DELETE SET NULL in SQL). Null for every order Crossly detected itself. Read by action authority. |
| `data.storefrontId` | string | no | Crossly orders only: the seller's storefront this sale came from. Null for every non-crossly platform. See db/schema/storefronts.ts. |
| `data.buyerUsername` | string | no |  |
| `data.pickupPoint` | object | no | C8 (0448): the carrier location the parcel is held at — services/pickup-points.ts. |
| `data.consolidationId` | string | no | D4 (0448): set when this seller ships to the consolidation hub, not the buyer — services/hub/. |
| `data.dutiesCents` | number | yes | X4 (0479): import duties + taxes + fees the buyer paid at checkout for this parcel (services/landed-cost/); the label ships DDP. |
| `data.dutiesRefundedAt` | string | no | X4: refunded because the order never shipped. |
| `data.status` | string | yes |  |
| `data.salesChannel` | string | yes | Where the sale happened, as distinct from which platform it was on. Shopify POS orders arrive through the same Orders API as web orders, so before this they were detected as ordinary online sales and landed in `needs_fulfillment` — queued for a shipment that will never happen, because the customer already walked out with the item. 'online' for everything else, which is what every pre-existing row is. |
| `data.channelLocationId` | string | no | POS location that rang it up. Null for online sales. |
| `data.channel` | string | yes | 1121 — which BUSINESS channel sold it: retail \| wholesale \| auction \| live \| world \| pos (@crosslister/shared/wholesale ORDER_CHANNELS). Orthogonal to `salesChannel` (online vs in person): a wholesale order is usually online. Written at sale record time (sale/detect/order-write.ts). |
| `data.invoiceId` | string | no | 1121 — the on-account invoice this order was placed on (crossly_invoices.id). |
| `data.buyerCompanyId` | string | no | 1121 — the buyer company (W7 crossly_buyer_companies; no FK until that table exists). |
| `data.packagePresetId` | string | no |  |
| `data.carrier` | string | no |  |
| `data.service` | string | no |  |
| `data.trackingNumber` | string | no |  |
| `data.easypostShipmentId` | string | no |  |
| `data.easypostTrackerId` | string | no |  |
| `data.easypostRateId` | string | no |  |
| `data.shippingLabelUrl` | string | no |  |
| `data.labelPurchasedAt` | string | no |  |
| `data.shippedAt` | string | no |  |
| `data.estimatedDelivery` | string | no |  |
| `data.deliveredAt` | string | no |  |
| `data.carrierStatus` | string | no |  |
| `data.carrierStatusDetail` | string | no |  |
| `data.trackingHistory` | GetOrderResponseTrackingHistory[] | no | Every carrier scan, newest first (migration 0243). The two columns above are the CURRENT state, overwritten on each refresh. For a dispute that proves nothing: "delivered" with no date, no location and no chain of scans is a claim, not evidence. Shippo returns the full history on every track call; it used to be discarded. |
| `data.trackingHistory.status` | string | yes |  |
| `data.trackingHistory.statusDetails` | string | no |  |
| `data.trackingHistory.statusDate` | string | no |  |
| `data.trackingHistory.location` | string | no |  |
| `data.deliveryLocation` | string | no | Where the carrier says it was left, when they say. |
| `data.deliverySignature` | string | no | Signature name, where the service captured one. Most residential deliveries have none — absence is not evidence of non-delivery. |
| `data.trackingSubmittedAt` | string | no |  |
| `data.trackingSubmitStatus` | string | no |  |
| `data.labelCost` | string | no |  |
| `data.costOfGoods` | string | no |  |
| `data.requestedCarrier` | string | no |  |
| `data.requestedService` | string | no |  |
| `data.handlingTimeDays` | number | no |  |
| `data.shipByAt` | string | no |  |
| `data.shipByAlertedAt` | string | no |  |
| `data.oversoldBy` | number | yes | Units this order could NOT be covered from stock — an oversell (0 = normal). Set at detection by recordSale's shortfall; the seller must cancel or refund. See migration 0156. |
| `data.lastStatusCheckAt` | string | no | Last time this order's status was reconciled against the platform. NULL = never. Drives the targeted sweeper for orders that fall off page 1 of the sold-list walk. See migration 0157. |
| `data.lastChatCheckAt` | string | no | Last time this order's platform CHAT thread was pulled. NULL = never. Separate from lastStatusCheckAt because the cadences differ by an order of magnitude — a buyer question needs answering in minutes, a status reconcile can wait an hour. See migration 0158. |
| `data.lastTrackingCheckAt` | string | no | Last time the shipping-tracking poller refreshed this order's tracking. NULL = never. The sweep's cursor (oldest first, NULLS FIRST) so in-transit orders past the batch size can't starve. See migration 1611. |
| `data.isDisputed` | boolean | yes |  |
| `data.disputeReason` | string | no |  |
| `data.disputePlatformCaseId` | string | no |  |
| `data.disputeResolvedAt` | string | no |  |
| `data.refundAmount` | string | no |  |
| `data.refundReason` | string | no |  |
| `data.refundPlatformId` | string | no |  |
| `data.refundedAt` | string | no |  |
| `data.cancelledAt` | string | no |  |
| `data.cancellationReason` | string | no |  |
| `data.notes` | string | no |  |
| `data.arrivalConditionRequestedAt` | string | no | The arrival-condition ask, recorded on the ORDER rather than read off the seller's toggle at review time. The seller can flip that toggle later; what a reviewer needs is what was asked of THIS buyer on THIS delivery — including that they were asked and declined. |
| `data.arrivalConditionSubmittedAt` | string | no |  |
| `data.arrivalConditionDeclinedAt` | string | no |  |
| `data.deliveryPhotoUrl` | string | no | The courier's proof-of-delivery photo, when one can be obtained. Third-party provenance, which makes it the strongest seal frame we can get — see services/evidence/delivery-photo.ts. |
| `data.deliveryPhotoSource` | string | no | Where it came from: 'carrier_api:ups' \| 'trackified' \| 'platform:<p>' \| 'pasted' \| 'uploaded' (shared delivery-photo-source.ts). |
| `data.purchaseOrderRef` | string | no | The buyer's OWN purchase-order reference. A trade buyer's accounts department reconciles on their number, not ours. An order without it is one somebody has to chase by hand, which is the difference between getting paid on day 30 and day 75. |
| `data.arrivalConditionPhotos` | string[] | yes | Buyer's arrival photos. Always read as a set, for one delivery. |
| `data.buyerEmail` | string | no |  |
| `data.fulfillmentMethod` | string | yes | `'ship'` \| `'pickup'` \| `'mixed'` — a DERIVED summary of this order's lines, for reads that only need the headline. The authority is `crossly_order_items.fulfillment_method`: a buyer can collect part of one seller's order and have the rest posted, so the order-level value is 'mixed' whenever its lines disagree. Anything that acts on the difference — buying a label, packing a parcel — must read the lines, not this (migrations 0219, 0220). |
| `data.source` | string | no | 1074 — 'email' = the sale was found by the email monitor, not reported by the platform: the order is incomplete (no buyer address, label or confirmed fees) until the platform reports it. NULL = platform-reported. |
| `data.platformConfirmedAt` | string | no | 1074 — when the platform itself reported this email-found order (same order id). Clears the banner. |
| `data.assigneeMemberId` | string | no | The teammate this order is assigned to (team_members.id, migration 1613); NULL = unassigned. Written only through the work-assignment service (api-orders services/work-assignment). Hot table: nullable, no default; the partial index is built CONCURRENTLY in 1613. |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.deletedAt` | string | no | Soft-delete tombstone for bulk-delete on /orders. UI list + count queries filter WHERE deleted_at IS NULL. |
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
      "clientReferenceId": "string",
      "appShare": {
        "appName": "string",
        "amount": 0,
        "estimated": true
      },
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
      "id": "string",
      "userId": "string",
      "inventoryItemId": "string",
      "listingId": "string",
      "platformListingId": "string",
      "platform": "string",
      "platformOrderId": "string",
      "orderNumber": "string",
      "reportedByAppId": "string",
      "storefrontId": "string",
      "buyerUsername": "string",
      "pickupPoint": {},
      "consolidationId": "string",
      "dutiesCents": 0,
      "dutiesRefundedAt": "2024-01-01T00:00:00Z",
      "status": "string",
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
      "handlingTimeDays": 0,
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
      "notes": "string",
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
      "source": "string",
      "platformConfirmedAt": "2024-01-01T00:00:00Z",
      "assigneeMemberId": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "updatedAt": "2024-01-01T00:00:00Z",
      "deletedAt": "2024-01-01T00:00:00Z"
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
curl -X GET "https://crossly.net/api/v1/orders" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/orders', {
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
    "https://crossly.net/api/v1/orders",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/orders", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/orders');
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

uri = URI('https://crossly.net/api/v1/orders')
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
    .uri(URI.create("https://crossly.net/api/v1/orders"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listorders](https://crossly.net/docs/ref-listorders). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
