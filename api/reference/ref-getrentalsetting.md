<!-- Synced from https://crossly.net/docs/ref-getrentalsetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The store’s rental defaults (every item inherits them) and its payout timing.

> Read this page on crossly.net: **[crossly.net/docs/ref-getrentalsetting](https://crossly.net/docs/ref-getrentalsetting)**, the always-current version.

## The store’s rental defaults (every item inherits them) and its payout timing.

**`GET https://crossly.net/api/v1/rentals/settings`** — The store’s rental defaults (every item inherits them) and its payout timing.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.defaults` | object | yes |  |
| `data.defaults.mode` | string | no | One of: `rent_only` \| `sale_and_rent`. |
| `data.defaults.dailyCents` | number | no |  |
| `data.defaults.weeklyCents` | number | no |  |
| `data.defaults.monthlyCents` | number | no |  |
| `data.defaults.weekendCents` | number | no | A Friday–Sunday (or Saturday–Sunday) booking of up to 3 days, when it's cheaper than the day rate. |
| `data.defaults.minDays` | number | no |  |
| `data.defaults.maxDays` | number | no |  |
| `data.defaults.lengthDiscounts` | GetRentalSettingResponseDataDefaultsLengthDiscounts[] | no | Long-rental discounts: the best tier whose minDays ≤ the booking's length applies. |
| `data.defaults.seasonal` | GetRentalSettingResponseDataDefaultsSeasonal[] | no | Seasonal / peak pricing: days inside a range are priced up (+bps) or down (−bps). |
| `data.defaults.lastMinute` | object | no | A booking that starts within `withinDays` of today gets `bps` off. |
| `data.defaults.earlyReturn` | string | no | Unused days when it comes back early: none, half of them, or all of them. One of: `full` \| `partial` \| `none`. |
| `data.defaults.deposit` | object | no |  |
| `data.defaults.depositWaiveLoyaltyTierId` | string | no | Waive the deposit for members of this loyalty tier (track D's loyalty club; null = never). |
| `data.defaults.depositWaiveRepeatRenters` | boolean | no | Waive it for renters who have returned a rental cleanly before. |
| `data.defaults.damageWaiver` | object | no | The renter can buy the deposit down: pay `feeCents` (per day when perDay) and the deposit drops to `depositAfterCents`. |
| `data.defaults.cleaningFeeCents` | number | no |  |
| `data.defaults.lateFeePerDayCents` | number | no |  |
| `data.defaults.lateGraceHours` | number | no |  |
| `data.defaults.lostItemCents` | number | no | What a never-returned item costs; null = the listing price. |
| `data.defaults.quantity` | number | no | Units that can be out at once. |
| `data.defaults.bufferBeforeDays` | number | no |  |
| `data.defaults.bufferAfterDays` | number | no |  |
| `data.defaults.blackouts` | StartEnd[] | no |  |
| `data.defaults.leadDays` | number | no | Minimum days between booking and start (it has to reach the renter). |
| `data.defaults.advanceDays` | number | no | How far ahead a start may be booked. |
| `data.defaults.startDays` | number[] | no | Allowed start weekdays (0 = Sunday … 6 = Saturday); empty = any day. |
| `data.defaults.shipping` | boolean | no | Ship both ways (Crossly buys both labels). |
| `data.defaults.pickup` | object | no |  |
| `data.defaults.shippingPaidBy` | string | no | One of: `seller` \| `renter`. |
| `data.defaults.insurance` | boolean | no | Insure both legs (the label's declared value is the deposit). |
| `data.defaults.minRenterRating` | number | no |  |
| `data.defaults.newRenterMaxConcurrent` | number | no |  |
| `data.defaults.approval` | string | no | One of: `instant` \| `approval`. |
| `data.defaults.loyaltyTierOnlyId` | string | no | Only members of this loyalty tier may book (null = anyone verified). |
| `data.defaults.photosOut` | object | no |  |
| `data.defaults.photosArrival` | boolean | no |  |
| `data.defaults.photosReturn` | boolean | no |  |
| `data.defaults.photosBack` | object | no | Photos the seller takes at inspection when it comes back: at least 2, the same as on the way out. |
| `data.defaults.checklist` | string[] | no | A checklist the seller ticks at inspection (e.g. "lens cap", "strap"). |
| `data.defaults.extensions` | object | no |  |
| `data.defaults.buyout` | object | no |  |
| `data.defaults.cancellation` | object | no |  |
| `data.defaults.lateEscalation` | GetRentalSettingResponseDataDefaultsLateEscalation[] | no |  |
| `data.defaults.returnPolicy` | string | no |  |
| `data.payoutTiming` | string | yes | One of: `on_start` \| `on_return`. |
| `data.onStartAllowed` | boolean | yes | Whether on_start is open to this seller (the platform rule), and why not when it isn't. |
| `data.onStartNote` | string | no |  |
| `data.updatedAt` | string | no |  |

```json
{
  "data": {
    "defaults": {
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
      "depositWaiveLoyaltyTierId": "string",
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
      "minRenterRating": 0,
      "newRenterMaxConcurrent": 0,
      "approval": "instant",
      "loyaltyTierOnlyId": "string",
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
    "payoutTiming": "on_start",
    "onStartAllowed": true,
    "onStartNote": "string",
    "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/rentals/settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/rentals/settings', {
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
    "https://crossly.net/api/v1/rentals/settings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/rentals/settings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/rentals/settings');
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

uri = URI('https://crossly.net/api/v1/rentals/settings')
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
    .uri(URI.create("https://crossly.net/api/v1/rentals/settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getrentalsetting](https://crossly.net/docs/ref-getrentalsetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
