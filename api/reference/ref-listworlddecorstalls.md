<!-- Synced from https://crossly.net/docs/ref-listworlddecorstalls.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your stall bookings, to dress their booths.

> Read this page on crossly.net: **[crossly.net/docs/ref-listworlddecorstalls](https://crossly.net/docs/ref-listworlddecorstalls)**, the always-current version.

## Your stall bookings, to dress their booths.

**`GET https://crossly.net/api/v1/world/decor/stalls`** — Your stall bookings, to dress their booths.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListStallMineItem[] | yes | The rows. |
| `data.stats` | object | yes |  |
| `data.stats.sales` | number | yes |  |
| `data.stats.visits` | number | yes |  |
| `data.stats.offers` | number | yes |  |
| `data.upcoming` | boolean | yes |  |
| `data.drawnBooth` | object | no |  |
| `data.drawnBooth.canopy` | string | no |  |
| `data.drawnBooth.pattern` | string | no | A PREMIUM awning pattern; `plain` (free) defers to the booking's awning pattern. |
| `data.drawnBooth.lights` | string | no |  |
| `data.drawnBooth.counter` | string | no |  |
| `data.drawnBooth.piece` | string | no | An interactive piece's model key (interactivePieceFor), standing beside the cart. |
| `data.drawnBooth.paint` | string | no | The sign's paint (STALL_SIGN_PAINTS): its board and its letters. Free. |
| `data.drawnBooth.font` | string | no | The sign's typeface (sign-lettering.ts SIGN_FONTS): the letters are built in it. Free. |
| `data.drawnBooth.mood` | string | no | The booth's lighting preset (STALL_MOODS): a light under the canopy on the counter. Free. |
| `data.boothTrimmed` | ListStallMineItemBoothTrimmed[] | yes |  |
| `data.boothTrimmed.field` | string | yes |  |
| `data.boothTrimmed.key` | string | yes |  |
| `data.boothTrimmed.value` | string | yes |  |
| `data.boothTrimmed.label` | string | yes |  |
| `data.id` | string | yes |  |
| `data.street` | string | yes |  |
| `data.spotIndex` | number | yes |  |
| `data.unit` | string | yes | One of: `day` \| `event`. |
| `data.units` | CreateStallBookResponseBookingUnits[] | yes |  |
| `data.units.key` | string | yes |  |
| `data.units.startsAt` | string | yes |  |
| `data.units.endsAt` | string | yes |  |
| `data.units.cents` | number | yes |  |
| `data.units.externalId` | string | no | CBX only: the spend's external id for this unit (one spend per unit). |
| `data.units.paymentId` | string | no | CBX only, booked since gap 6: this unit's world_payments row (refunds go through refundWorld). |
| `data.startsAt` | string | yes |  |
| `data.endsAt` | string | yes |  |
| `data.status` | string | yes | One of: `cancelled` \| `ended` \| `booked` \| `folded`. |
| `data.rail` | string | yes | One of: `card` \| `cbx` \| `bucks`. |
| `data.owner` | object | yes |  |
| `data.owner.kind` | string | yes |  |
| `data.owner.isCrossly` | boolean | yes |  |
| `data.quote` | object | yes |  |
| `data.quote.rate` | string | yes | 'day' rate or 'night' rate, per unit. One of: `day` \| `night`. |
| `data.quote.count` | number | yes |  |
| `data.quote.unitCents` | number[] | yes | What each unit costs, in order. |
| `data.quote.lines` | ListStallMineItemQuoteLines[] | yes |  |
| `data.quote.totalCents` | number | yes |  |
| `data.quote.premiumMultiplier` | number | yes |  |
| `data.quote.demandPricing` | boolean | yes |  |
| `data.quote.mode` | string | yes | One of: `both` \| `share` \| `rent`. |
| `data.quote.shareBps` | number | yes | Owner's share of stall sales, bps; 0 in rent mode. |
| `data.totalCents` | number | yes |  |
| `data.refundedCents` | number | yes |  |
| `data.cancellable` | boolean | yes |  |
| `data.listingIds` | string[] | yes |  |
| `data.boothKind` | string | yes | One of: `cart` \| `booth` \| `pavilion`. |
| `data.capacity` | number | yes |  |
| `data.awning` | object | no |  |
| `data.awning.colour` | string | yes | One of: `charcoal` \| `red` \| `orange` \| `yellow` \| `green` \| `teal` \| `blue` \| `purple` \| `pink` \| `cream`. |
| `data.awning.pattern` | string | yes | One of: `check` \| `stripe` \| `solid` \| `scallop`. |
| `data.booth` | object | no |  |
| `data.booth.canopy` | string | no |  |
| `data.booth.pattern` | string | no | A PREMIUM awning pattern; `plain` (free) defers to the booking's awning pattern. |
| `data.booth.lights` | string | no |  |
| `data.booth.counter` | string | no |  |
| `data.booth.piece` | string | no | An interactive piece's model key (interactivePieceFor), standing beside the cart. |
| `data.booth.paint` | string | no | The sign's paint (STALL_SIGN_PAINTS): its board and its letters. Free. |
| `data.booth.font` | string | no | The sign's typeface (sign-lettering.ts SIGN_FONTS): the letters are built in it. Free. |
| `data.booth.mood` | string | no | The booth's lighting preset (STALL_MOODS): a light under the canopy on the counter. Free. |
| `data.sign` | string | no |  |
| `data.attendant` | boolean | yes |  |
| `data.createdAt` | string | yes |  |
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
      "stats": {
        "sales": 0,
        "visits": 0,
        "offers": 0
      },
      "upcoming": true,
      "drawnBooth": {
        "canopy": "string",
        "pattern": "string",
        "lights": "string",
        "counter": "string",
        "piece": "string",
        "paint": "string",
        "font": "string",
        "mood": "string"
      },
      "boothTrimmed": [
        {
          "field": "string",
          "key": "string",
          "value": "string",
          "label": "string"
        }
      ],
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
          {
            "label": "string",
            "cents": 0
          }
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
      "createdAt": "string"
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
curl -X GET "https://crossly.net/api/v1/world/decor/stalls" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/decor/stalls', {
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
    "https://crossly.net/api/v1/world/decor/stalls",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/decor/stalls", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/decor/stalls');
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

uri = URI('https://crossly.net/api/v1/world/decor/stalls')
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
    .uri(URI.create("https://crossly.net/api/v1/world/decor/stalls"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listworlddecorstalls](https://crossly.net/docs/ref-listworlddecorstalls). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
