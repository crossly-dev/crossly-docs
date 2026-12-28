<!-- Synced from https://crossly.net/shop/docs/ref-createbuyercheckout.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Buy a listing without being present.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyercheckout](https://crossly.net/shop/docs/ref-createbuyercheckout)**, the always-current version.

## Buy a listing without being present.

**`POST https://crossly.net/api/v1/buyer/checkout`** — Buy a listing without being present.

An Idempotency-Key header is REQUIRED — this endpoint refuses without one, because a retried request would otherwise buy the item twice and a retry is the most likely thing an automated buyer does. Derive the key from what you are buying and reuse it across retries; a fresh random value per attempt satisfies the check and keeps the bug. The item is QUOTED first and the delivered total is checked against both your maxTotalCents and this key's limits before anything is charged. Pass shippingServiceId to choose the shipping speed (default: the cheapest). On a listing with options (catalog detail `variants`), pass listingVariantId: without one the quote is refused and `details.options` names them. A card that demands 3-D Secure cannot be charged unattended; that answers 402 with `authentication_required` and the purchase must be finished on Crossly. Optional payInCurrency (e.g. "eur") charges the card in that currency at the rate quoted in this request, including a 3% conversion charge; the response then carries chargeCurrency + chargeAmountMinor. Limits and maxTotalCents stay in USD cents. Pre-orders cannot be paid in another currency (422 currency_unavailable).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listingSlug` | string | yes |  |
| `paymentMethodId` | string | yes | A method the buyer already saved. NOT card data — see the file header. |
| `listingVariantId` | string | no | The option to buy, on a listing with options (GET /api/v1/buyer/catalog/listings/:slug `variants[].id`). Required there: refused (400, `details.options`) naming the options when it is missing or no longer offered. |
| `quantity` |  | no |  |
| `authentication` | string | no | V9: 'direct' skips a seller-required authentication on an eligible item; 'add' buys one (fee in the quote). One of: `direct` \| `add`. |
| `protectionPlanId` | string | no | V15: a protection plan id offered for the item (from the quote's protectionOptions); the premium is added to the charge. |
| `gift` | object | no | V24: send it as a gift — the recipient is emailed a teaser (no price) and it is revealed on delivery. |
| `gift.recipientName` | string | yes |  |
| `gift.recipientEmail` | string | yes |  |
| `gift.message` | string | no |  |
| `gift.teaserAt` | string | no |  |
| `gift.senderName` | string | no |  |
| `shipTo` | object | no | Omitted for local pickup: nothing is being posted. `state` and `zip` are required where the country needs them (US: both; GB: a postcode, no state) — see GET /api/v1/reference/countries. |
| `shipTo.name` | string | yes |  |
| `shipTo.street1` | string | yes |  |
| `shipTo.city` | string | yes |  |
| `shipTo.street2` | string | no |  |
| `shipTo.state` | string | no |  |
| `shipTo.zip` | string | no |  |
| `shipTo.country` | string | no |  |
| `shipTo.phone` | string | no | Needed for a same-day courier (services/courier.ts); optional otherwise. |
| `localPickup` | boolean | no |  |
| `shippingServiceId` | string | no | Shipping service id (e.g. `standard`, `expedited`) from `GET /api/v1/buyer/catalog/listings/:slug/shipping` (or the shop product-page quote). Omitted = the cheapest service. An id the seller does not offer to `shipTo.country` is refused with a 400 before anything is charged. |
| `pickupPoint` | object | no | Hold the parcel at this carrier pickup point (GET /api/v1/buyer/pickup-points). Wins over shippingServiceId. |
| `pickupPoint.carrier` | string | yes | One of: `ups` \| `fedex`. |
| `pickupPoint.id` | string | yes |  |
| `pickupPoint.name` | string | yes |  |
| `pickupPoint.address` | object | yes |  |
| `pickupPoint.address.line1` | string | yes |  |
| `pickupPoint.address.city` | string | yes |  |
| `pickupPoint.address.state` | string | yes |  |
| `pickupPoint.address.zip` | string | yes |  |
| `pickupPoint.address.country` | string | yes |  |
| `pickupPoint.address.line2` | string | no |  |
| `pickupPoint.distanceMi` | number | no |  |
| `pickupPoint.hours` | string | no |  |
| `maxTotalCents` |  | no | Refuse if the delivered total exceeds this. The caller's own ceiling, checked against the real quote before anything is charged. Distinct from the key's spend cap: this one is about THIS purchase being worth making — an automated buyer that saw $40 on a monitor and arrives to find $95 of shipping should not buy it, and should not have to discover that from a receipt. |
| `payInCurrency` | string | no | Pay in this currency instead of US dollars (ISO 4217, e.g. 'eur'). The card is charged the quote's exact converted total (incl. a 3% conversion charge) at the rate quoted inside this same request. maxTotalCents and every spend cap stay in USD cents. Refused (422 currency_unavailable) rather than silently charged in USD when it cannot be honoured. |

```json
{
  "listingSlug": "string",
  "paymentMethodId": "string",
  "listingVariantId": "string",
  "quantity": {},
  "authentication": "direct",
  "protectionPlanId": "string",
  "gift": {
    "recipientName": "string",
    "recipientEmail": "string",
    "message": "string",
    "teaserAt": "string",
    "senderName": "string"
  },
  "shipTo": {
    "name": "string",
    "street1": "string",
    "city": "string",
    "street2": "string",
    "state": "string",
    "zip": "string",
    "country": "string",
    "phone": "string"
  },
  "localPickup": true,
  "shippingServiceId": "string",
  "pickupPoint": {
    "carrier": "ups",
    "id": "string",
    "name": "string",
    "address": {
      "line1": "string",
      "city": "string",
      "state": "string",
      "zip": "string",
      "country": "string",
      "line2": "string"
    },
    "distanceMi": 0,
    "hours": "string"
  },
  "maxTotalCents": {},
  "payInCurrency": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listingSlug` | string | yes |  |
| `quantity` | number | yes |  |
| `totalCents` | number | yes |  |
| `currency` | string | yes |  |
| `chargeCurrency` | string | yes |  |
| `chargeAmountMinor` | number | yes |  |
| `paymentStatus` | string | yes |  |
| `paymentIntentId` | string | no |  |
| `orderId` | string | no |  |

```json
{
  "listingSlug": "string",
  "quantity": 0,
  "totalCents": 0,
  "currency": "string",
  "chargeCurrency": "string",
  "chargeAmountMinor": 0,
  "paymentStatus": "string",
  "paymentIntentId": "string",
  "orderId": "string"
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
curl -X POST "https://crossly.net/api/v1/buyer/checkout" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"listingSlug":"string","paymentMethodId":"string","listingVariantId":"string","quantity":{},"authentication":"direct","protectionPlanId":"string","gift":{"recipientName":"string","recipientEmail":"string","message":"string","teaserAt":"string","senderName":"string"},"shipTo":{"name":"string","street1":"string","city":"string","street2":"string","state":"string","zip":"string","country":"string","phone":"string"},"localPickup":true,"shippingServiceId":"string","pickupPoint":{"carrier":"ups","id":"string","name":"string","address":{"line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string"},"distanceMi":0,"hours":"string"},"maxTotalCents":{},"payInCurrency":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/checkout', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"listingSlug":"string","paymentMethodId":"string","listingVariantId":"string","quantity":{},"authentication":"direct","protectionPlanId":"string","gift":{"recipientName":"string","recipientEmail":"string","message":"string","teaserAt":"string","senderName":"string"},"shipTo":{"name":"string","street1":"string","city":"string","street2":"string","state":"string","zip":"string","country":"string","phone":"string"},"localPickup":true,"shippingServiceId":"string","pickupPoint":{"carrier":"ups","id":"string","name":"string","address":{"line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string"},"distanceMi":0,"hours":"string"},"maxTotalCents":{},"payInCurrency":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/buyer/checkout",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"listingSlug": "string", "paymentMethodId": "string", "listingVariantId": "string", "quantity": {}, "authentication": "direct", "protectionPlanId": "string", "gift": {"recipientName": "string", "recipientEmail": "string", "message": "string", "teaserAt": "string", "senderName": "string"}, "shipTo": {"name": "string", "street1": "string", "city": "string", "street2": "string", "state": "string", "zip": "string", "country": "string", "phone": "string"}, "localPickup": True, "shippingServiceId": "string", "pickupPoint": {"carrier": "ups", "id": "string", "name": "string", "address": {"line1": "string", "city": "string", "state": "string", "zip": "string", "country": "string", "line2": "string"}, "distanceMi": 0, "hours": "string"}, "maxTotalCents": {}, "payInCurrency": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/checkout", strings.NewReader(`{"listingSlug":"string","paymentMethodId":"string","listingVariantId":"string","quantity":{},"authentication":"direct","protectionPlanId":"string","gift":{"recipientName":"string","recipientEmail":"string","message":"string","teaserAt":"string","senderName":"string"},"shipTo":{"name":"string","street1":"string","city":"string","street2":"string","state":"string","zip":"string","country":"string","phone":"string"},"localPickup":true,"shippingServiceId":"string","pickupPoint":{"carrier":"ups","id":"string","name":"string","address":{"line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string"},"distanceMi":0,"hours":"string"},"maxTotalCents":{},"payInCurrency":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/checkout');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"listingSlug":"string","paymentMethodId":"string","listingVariantId":"string","quantity":{},"authentication":"direct","protectionPlanId":"string","gift":{"recipientName":"string","recipientEmail":"string","message":"string","teaserAt":"string","senderName":"string"},"shipTo":{"name":"string","street1":"string","city":"string","street2":"string","state":"string","zip":"string","country":"string","phone":"string"},"localPickup":true,"shippingServiceId":"string","pickupPoint":{"carrier":"ups","id":"string","name":"string","address":{"line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string"},"distanceMi":0,"hours":"string"},"maxTotalCents":{},"payInCurrency":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/checkout')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"listingSlug":"string","paymentMethodId":"string","listingVariantId":"string","quantity":{},"authentication":"direct","protectionPlanId":"string","gift":{"recipientName":"string","recipientEmail":"string","message":"string","teaserAt":"string","senderName":"string"},"shipTo":{"name":"string","street1":"string","city":"string","street2":"string","state":"string","zip":"string","country":"string","phone":"string"},"localPickup":true,"shippingServiceId":"string","pickupPoint":{"carrier":"ups","id":"string","name":"string","address":{"line1":"string","city":"string","state":"string","zip":"string","country":"string","line2":"string"},"distanceMi":0,"hours":"string"},"maxTotalCents":{},"payInCurrency":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/checkout"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"listingSlug\":\"string\",\"paymentMethodId\":\"string\",\"listingVariantId\":\"string\",\"quantity\":{},\"authentication\":\"direct\",\"protectionPlanId\":\"string\",\"gift\":{\"recipientName\":\"string\",\"recipientEmail\":\"string\",\"message\":\"string\",\"teaserAt\":\"string\",\"senderName\":\"string\"},\"shipTo\":{\"name\":\"string\",\"street1\":\"string\",\"city\":\"string\",\"street2\":\"string\",\"state\":\"string\",\"zip\":\"string\",\"country\":\"string\",\"phone\":\"string\"},\"localPickup\":true,\"shippingServiceId\":\"string\",\"pickupPoint\":{\"carrier\":\"ups\",\"id\":\"string\",\"name\":\"string\",\"address\":{\"line1\":\"string\",\"city\":\"string\",\"state\":\"string\",\"zip\":\"string\",\"country\":\"string\",\"line2\":\"string\"},\"distanceMi\":0,\"hours\":\"string\"},\"maxTotalCents\":{},\"payInCurrency\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyercheckout](https://crossly.net/shop/docs/ref-createbuyercheckout). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
