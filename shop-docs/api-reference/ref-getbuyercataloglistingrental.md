<!-- Synced from https://crossly.net/shop/docs/ref-getbuyercataloglistingrental.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Whether a listing is for rent: day and week rates, the refundable deposit, length limits, the turnaround buffer, the dates already booked, and `policy`: the store return and payment policies the rental inherits (return line, protections, arrival photos, claim window, accepted methods). null when it is not for rent.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyercataloglistingrental](https://crossly.net/shop/docs/ref-getbuyercataloglistingrental)**, the always-current version.

## Whether a listing is for rent: day and week rates, the refundable deposit, length limits, the turnaround buffer, the dates already booked, and `policy`: the store return and payment policies the rental inherits (return line, protections, arrival photos, claim window, accepted methods). null when it is not for rent.

**`GET https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental`** — Whether a listing is for rent: day and week rates, the refundable deposit, length limits, the turnaround buffer, the dates already booked, and `policy`: the store return and payment policies the rental inherits (return line, protections, arrival photos, claim window, accepted methods). null when it is not for rent.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.dailyCents` | number | yes |  |
| `data.weeklyCents` | number | no |  |
| `data.depositCents` | number | no |  |
| `data.minDays` | number | yes |  |
| `data.maxDays` | number | yes |  |
| `data.bufferDays` | number | yes |  |
| `data.rentOnly` | boolean | yes |  |
| `data.requireApproval` | boolean | yes |  |
| `data.available` | boolean | yes |  |
| `data.returnPolicy` | string | no |  |
| `data.policy` | object | no |  |
| `data.policy.returnPolicy` | string | no |  |
| `data.policy.returnPolicyName` | string | no |  |
| `data.policy.protections` | string[] | yes |  |
| `data.policy.arrivalPhotos` | object | yes |  |
| `data.policy.claimWindowDays` | number | no |  |
| `data.policy.payment` | string | no |  |
| `data.policy.acceptedMethods` | string[] | yes |  |
| `data.booked` | GetBuyerCatalogListingRentalResponseDataBooked[] | yes |  |
| `data.booked.start` | string | yes |  |
| `data.booked.end` | string | yes |  |
| `data.options` | object | yes |  |
| `data.options.tierOnly` | boolean | yes |  |
| `data.options.ratingRequired` | number | no |  |
| `data.options.mode` | string | yes | One of: `rent_only` \| `sale_and_rent`. |
| `data.options.dailyCents` | number | yes |  |
| `data.options.weeklyCents` | number | no |  |
| `data.options.monthlyCents` | number | no |  |
| `data.options.weekendCents` | number | no | A Friday–Sunday (or Saturday–Sunday) booking of up to 3 days, when it's cheaper than the day rate. |
| `data.options.minDays` | number | yes |  |
| `data.options.maxDays` | number | yes |  |
| `data.options.lengthDiscounts` | GetBuyerCatalogListingRentalResponseDataOptionsLengthDiscounts[] | yes | Long-rental discounts: the best tier whose minDays ≤ the booking's length applies. |
| `data.options.seasonal` | GetBuyerCatalogListingRentalResponseDataOptionsSeasonal[] | yes | Seasonal / peak pricing: days inside a range are priced up (+bps) or down (−bps). |
| `data.options.lastMinute` | object | no | A booking that starts within `withinDays` of today gets `bps` off. |
| `data.options.earlyReturn` | string | yes | Unused days when it comes back early: none, half of them, or all of them. One of: `full` \| `partial` \| `none`. |
| `data.options.deposit` | object | yes |  |
| `data.options.depositWaiveRepeatRenters` | boolean | yes | Waive it for renters who have returned a rental cleanly before. |
| `data.options.damageWaiver` | object | yes | The renter can buy the deposit down: pay `feeCents` (per day when perDay) and the deposit drops to `depositAfterCents`. |
| `data.options.cleaningFeeCents` | number | yes |  |
| `data.options.lateFeePerDayCents` | number | yes |  |
| `data.options.lateGraceHours` | number | yes |  |
| `data.options.lostItemCents` | number | no | What a never-returned item costs; null = the listing price. |
| `data.options.quantity` | number | yes | Units that can be out at once. |
| `data.options.bufferBeforeDays` | number | yes |  |
| `data.options.bufferAfterDays` | number | yes |  |
| `data.options.blackouts` | GetBuyerCatalogListingRentalResponseDataBooked[] | yes |  |
| `data.options.leadDays` | number | yes | Minimum days between booking and start (it has to reach the renter). |
| `data.options.advanceDays` | number | yes | How far ahead a start may be booked. |
| `data.options.startDays` | number[] | yes | Allowed start weekdays (0 = Sunday … 6 = Saturday); empty = any day. |
| `data.options.shipping` | boolean | yes | Ship both ways (Crossly buys both labels). |
| `data.options.pickup` | object | yes |  |
| `data.options.shippingPaidBy` | string | yes | One of: `seller` \| `renter`. |
| `data.options.insurance` | boolean | yes | Insure both legs (the label's declared value is the deposit). |
| `data.options.newRenterMaxConcurrent` | number | yes |  |
| `data.options.approval` | string | yes | One of: `instant` \| `approval`. |
| `data.options.photosOut` | object | yes |  |
| `data.options.photosArrival` | boolean | yes |  |
| `data.options.photosReturn` | boolean | yes |  |
| `data.options.photosBack` | object | yes | Photos the seller takes at inspection when it comes back: at least 2, the same as on the way out. |
| `data.options.checklist` | string[] | yes | A checklist the seller ticks at inspection (e.g. "lens cap", "strap"). |
| `data.options.extensions` | object | yes |  |
| `data.options.buyout` | object | yes |  |
| `data.options.cancellation` | object | yes |  |
| `data.options.lateEscalation` | GetBuyerCatalogListingRentalResponseDataOptionsLateEscalation[] | yes |  |
| `data.options.returnPolicy` | string | no |  |
| `data.unitsFree` | object | yes |  |

```json
{
  "data": {
    "dailyCents": 0,
    "weeklyCents": 0,
    "depositCents": 0,
    "minDays": 0,
    "maxDays": 0,
    "bufferDays": 0,
    "rentOnly": true,
    "requireApproval": true,
    "available": true,
    "returnPolicy": "string",
    "policy": {
      "returnPolicy": "string",
      "returnPolicyName": "string",
      "protections": [
        "string"
      ],
      "arrivalPhotos": {
        "required": true,
        "windowHours": 0
      },
      "claimWindowDays": 0,
      "payment": "string",
      "acceptedMethods": [
        "string"
      ]
    },
    "booked": [
      {
        "start": "string",
        "end": "string"
      }
    ],
    "options": {
      "tierOnly": true,
      "ratingRequired": 0,
      "mode": "rent_only",
      "dailyCents": 0,
      "weeklyCents": 0,
      "monthlyCents": 0,
      "weekendCents": 0,
      "minDays": 0,
      "maxDays": 0,
      "lengthDiscounts": [
        {
          "minDays": 0,
          "bps": 0
        }
      ],
      "seasonal": [
        {
          "start": "string",
          "end": "string",
          "label": "string",
          "adjustBps": 0
        }
      ],
      "lastMinute": {
        "withinDays": 0,
        "bps": 0
      },
      "earlyReturn": "full",
      "deposit": {
        "kind": "amount",
        "amountCents": 0,
        "percentBps": 0
      },
      "depositWaiveRepeatRenters": true,
      "damageWaiver": {
        "enabled": true,
        "feeCents": 0,
        "perDay": true,
        "depositAfterCents": 0
      },
      "cleaningFeeCents": 0,
      "lateFeePerDayCents": 0,
      "lateGraceHours": 0,
      "lostItemCents": 0,
      "quantity": 0,
      "bufferBeforeDays": 0,
      "bufferAfterDays": 0,
      "blackouts": [
        {
          "start": "string",
          "end": "string"
        }
      ],
      "leadDays": 0,
      "advanceDays": 0,
      "startDays": [
        0
      ],
      "shipping": true,
      "pickup": {
        "enabled": true,
        "address": "string",
        "windows": "string"
      },
      "shippingPaidBy": "seller",
      "insurance": true,
      "newRenterMaxConcurrent": 0,
      "approval": "instant",
      "photosOut": {
        "count": 0,
        "guidance": "string"
      },
      "photosArrival": true,
      "photosReturn": true,
      "photosBack": {
        "count": 0
      },
      "checklist": [
        "string"
      ],
      "extensions": {
        "allowed": true,
        "perDayCents": 0,
        "autoApprove": true
      },
      "buyout": {
        "enabled": true,
        "priceCents": 0,
        "creditBps": 0
      },
      "cancellation": {
        "preset": "custom",
        "tiers": [
          {}
        ]
      },
      "lateEscalation": [
        {
          "afterDays": 0,
          "action": "fee"
        }
      ],
      "returnPolicy": "string"
    },
    "unitsFree": {}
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
curl -X GET "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental', {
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
    "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyercataloglistingrental](https://crossly.net/shop/docs/ref-getbuyercataloglistingrental). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
