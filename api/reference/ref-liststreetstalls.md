<!-- Synced from https://crossly.net/docs/ref-liststreetstalls.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Today's pop-up stalls on a street (each with its live listings, awning, sign and seller), plus the spots still free today. meta carries the street, the phase (day / night_market / swap_meet) and the free spots.

> Read this page on crossly.net: **[crossly.net/docs/ref-liststreetstalls](https://crossly.net/docs/ref-liststreetstalls)**, the always-current version.

## Today's pop-up stalls on a street (each with its live listings, awning, sign and seller), plus the spots still free today. meta carries the street, the phase (day / night_market / swap_meet) and the free spots.

**`GET https://crossly.net/api/v1/streets/{slug}/stalls`** — Today's pop-up stalls on a street (each with its live listings, awning, sign and seller), plus the spots still free today. meta carries the street, the phase (day / night_market / swap_meet) and the free spots.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListStreetStallsItem[] | yes | The rows. |
| `data.bookingId` | string | yes |  |
| `data.spotIndex` | number | yes |  |
| `data.kind` | string | yes | One of: `day` \| `night_market` \| `swap_meet`. |
| `data.position` | number[] | yes |  |
| `data.rotationY` | number | yes |  |
| `data.footprint` | object | yes |  |
| `data.footprint.w` | number | yes |  |
| `data.footprint.d` | number | yes |  |
| `data.opensAt` | string | yes |  |
| `data.closesAt` | string | yes |  |
| `data.open` | boolean | yes |  |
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
| `data.piece` | object | no | The interactive piece it hosts, where it stands; null for Price Guess and an empty cabinet. |
| `data.piece.model` | string | yes |  |
| `data.piece.position` | number[] | yes |  |
| `data.piece.rotationY` | number | yes |  |
| `data.sign` | string | no |  |
| `data.attendant` | boolean | yes |  |
| `data.seller` | object | yes |  |
| `data.seller.name` | string | yes |  |
| `data.seller.shop` | object | no |  |
| `data.seller.level` | number | yes |  |
| `data.listings` | ListStreetStallsItemListings[] | yes |  |
| `data.listings.listingId` | string | yes |  |
| `data.listings.slug` | string | yes |  |
| `data.listings.title` | string | yes |  |
| `data.listings.priceCents` | number | yes |  |
| `data.listings.imageUrl` | string | no |  |
| `data.listings.model` | string | yes |  |
| `data.soldToday` | number | yes |  |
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
      "bookingId": "string",
      "spotIndex": 0,
      "kind": "day",
      "position": [
        0
      ],
      "rotationY": 0,
      "footprint": {
        "w": 0,
        "d": 0
      },
      "opensAt": "string",
      "closesAt": "string",
      "open": true,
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
      "piece": {
        "model": "string",
        "position": [
          0
        ],
        "rotationY": 0
      },
      "sign": "string",
      "attendant": true,
      "seller": {
        "name": "string",
        "shop": {
          "name": "string",
          "slug": "string"
        },
        "level": 0
      },
      "listings": [
        {
          "listingId": "string",
          "slug": "string",
          "title": "string",
          "priceCents": 0,
          "imageUrl": "string",
          "model": "string"
        }
      ],
      "soldToday": 0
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
curl -X GET "https://crossly.net/api/v1/streets/{slug}/stalls" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/streets/{slug}/stalls', {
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
    "https://crossly.net/api/v1/streets/{slug}/stalls",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/streets/{slug}/stalls", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/streets/{slug}/stalls');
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

uri = URI('https://crossly.net/api/v1/streets/{slug}/stalls')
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
    .uri(URI.create("https://crossly.net/api/v1/streets/{slug}/stalls"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-liststreetstalls](https://crossly.net/docs/ref-liststreetstalls). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
