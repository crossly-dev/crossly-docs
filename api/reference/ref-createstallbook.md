<!-- Synced from https://crossly.net/docs/ref-createstallbook.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Book and pay for a pop-up stall: { street, spotIndex, rail, unit: "day", startDate, days } or { ..., unit: "event", eventIds }, optional booth { canopy, pattern, lights, counter, piece } (premium values need holding; checked before paying). Paid up front; full-access token and Idempotency-Key required.

> Read this page on crossly.net: **[crossly.net/docs/ref-createstallbook](https://crossly.net/docs/ref-createstallbook)**, the always-current version.

## Book and pay for a pop-up stall: { street, spotIndex, rail, unit: "day", startDate, days } or { ..., unit: "event", eventIds }, optional booth { canopy, pattern, lights, counter, piece } (premium values need holding; checked before paying). Paid up front; full-access token and Idempotency-Key required.

**`POST https://crossly.net/api/v1/stalls/book`** — Book and pay for a pop-up stall: { street, spotIndex, rail, unit: "day", startDate, days } or { ..., unit: "event", eventIds }, optional booth { canopy, pattern, lights, counter, piece } (premium values need holding; checked before paying). Paid up front; full-access token and Idempotency-Key required.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `booking` | object | yes |  |
| `booking.id` | string | yes |  |
| `booking.street` | string | yes |  |
| `booking.spotIndex` | number | yes |  |
| `booking.unit` | string | yes | One of: `day` \| `event`. |
| `booking.units` | CreateStallBookResponseBookingUnits[] | yes |  |
| `booking.units.key` | string | yes |  |
| `booking.units.startsAt` | string | yes |  |
| `booking.units.endsAt` | string | yes |  |
| `booking.units.cents` | number | yes |  |
| `booking.units.externalId` | string | no | CBX only: the spend's external id for this unit (one spend per unit). |
| `booking.units.paymentId` | string | no | CBX only, booked since gap 6: this unit's world_payments row (refunds go through refundWorld). |
| `booking.startsAt` | string | yes |  |
| `booking.endsAt` | string | yes |  |
| `booking.status` | string | yes | One of: `cancelled` \| `ended` \| `booked` \| `folded`. |
| `booking.rail` | string | yes | One of: `card` \| `cbx` \| `bucks`. |
| `booking.owner` | object | yes |  |
| `booking.owner.kind` | string | yes |  |
| `booking.owner.isCrossly` | boolean | yes |  |
| `booking.quote` | object | yes |  |
| `booking.quote.rate` | string | yes | 'day' rate or 'night' rate, per unit. One of: `day` \| `night`. |
| `booking.quote.count` | number | yes |  |
| `booking.quote.unitCents` | number[] | yes | What each unit costs, in order. |
| `booking.quote.lines` | object[] | yes |  |
| `booking.quote.totalCents` | number | yes |  |
| `booking.quote.premiumMultiplier` | number | yes |  |
| `booking.quote.demandPricing` | boolean | yes |  |
| `booking.quote.mode` | string | yes | One of: `both` \| `share` \| `rent`. |
| `booking.quote.shareBps` | number | yes | Owner's share of stall sales, bps; 0 in rent mode. |
| `booking.totalCents` | number | yes |  |
| `booking.refundedCents` | number | yes |  |
| `booking.cancellable` | boolean | yes |  |
| `booking.listingIds` | string[] | yes |  |
| `booking.boothKind` | string | yes | One of: `cart` \| `booth` \| `pavilion`. |
| `booking.capacity` | number | yes |  |
| `booking.awning` | object | no |  |
| `booking.awning.colour` | string | yes | One of: `charcoal` \| `red` \| `orange` \| `yellow` \| `green` \| `teal` \| `blue` \| `purple` \| `pink` \| `cream`. |
| `booking.awning.pattern` | string | yes | One of: `check` \| `stripe` \| `solid` \| `scallop`. |
| `booking.booth` | object | no |  |
| `booking.booth.canopy` | string | no |  |
| `booking.booth.pattern` | string | no | A PREMIUM awning pattern; `plain` (free) defers to the booking's awning pattern. |
| `booking.booth.lights` | string | no |  |
| `booking.booth.counter` | string | no |  |
| `booking.booth.piece` | string | no | An interactive piece's model key (interactivePieceFor), standing beside the cart. |
| `booking.booth.paint` | string | no | The sign's paint (STALL_SIGN_PAINTS): its board and its letters. Free. |
| `booking.booth.font` | string | no | The sign's typeface (sign-lettering.ts SIGN_FONTS): the letters are built in it. Free. |
| `booking.booth.mood` | string | no | The booth's lighting preset (STALL_MOODS): a light under the canopy on the counter. Free. |
| `booking.sign` | string | no |  |
| `booking.attendant` | boolean | yes |  |
| `booking.stats` | object | yes |  |
| `booking.stats.visits` | number | yes |  |
| `booking.stats.offers` | number | yes |  |
| `booking.createdAt` | string | yes |  |

```json
{
  "booking": {
    "id": "string",
    "street": "string",
    "spotIndex": 0,
    "unit": "day",
    "units": [
      {
        "key": "string",
        "startsAt": "string",
        "endsAt": "string",
        "cents": 0,
        "externalId": "string",
        "paymentId": "string"
      }
    ],
    "startsAt": "string",
    "endsAt": "string",
    "status": "cancelled",
    "rail": "card",
    "owner": {
      "kind": "string",
      "isCrossly": true
    },
    "quote": {
      "rate": "day",
      "count": 0,
      "unitCents": [
        0
      ],
      "lines": [
        {}
      ],
      "totalCents": 0,
      "premiumMultiplier": 0,
      "demandPricing": true,
      "mode": "both",
      "shareBps": 0
    },
    "totalCents": 0,
    "refundedCents": 0,
    "cancellable": true,
    "listingIds": [
      "string"
    ],
    "boothKind": "cart",
    "capacity": 0,
    "awning": {
      "colour": "charcoal",
      "pattern": "check"
    },
    "booth": {
      "canopy": "string",
      "pattern": "string",
      "lights": "string",
      "counter": "string",
      "piece": "string",
      "paint": "string",
      "font": "string",
      "mood": "string"
    },
    "sign": "string",
    "attendant": true,
    "stats": {
      "visits": 0,
      "offers": 0
    },
    "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/stalls/book" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/stalls/book', {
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
    "https://crossly.net/api/v1/stalls/book",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/stalls/book", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/stalls/book');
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

uri = URI('https://crossly.net/api/v1/stalls/book')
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
    .uri(URI.create("https://crossly.net/api/v1/stalls/book"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createstallbook](https://crossly.net/docs/ref-createstallbook). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
