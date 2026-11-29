<!-- Synced from https://crossly.net/docs/ref-stalls.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Stalls

> Read this page on crossly.net: **[crossly.net/docs/ref-stalls](https://crossly.net/docs/ref-stalls)**, the always-current version.

## Today's pop-up stalls on a street (each with its live listings, awning, sign and seller), plus the spots still free today. meta carries the street, the phase (day / night_market / swap_meet) and the free spots.

**`GET https://crossly.net/api/v1/streets/{slug}/stalls`** — Today's pop-up stalls on a street (each with its live listings, awning, sign and seller), plus the spots still free today. meta carries the street, the phase (day / night_market / swap_meet) and the free spots.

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
| `data.kind` | string | yes |  |
| `data.position` | number[] | yes |  |
| `data.rotationY` | number | yes |  |
| `data.footprint` | object | yes |  |
| `data.footprint.w` | number | yes |  |
| `data.footprint.d` | number | yes |  |
| `data.opensAt` | string | yes |  |
| `data.closesAt` | string | yes |  |
| `data.open` | boolean | yes |  |
| `data.awning` | object | no |  |
| `data.awning.colour` | string | yes |  |
| `data.awning.pattern` | string | yes |  |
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

## Current and upcoming street events (Night Market, Swap Meet) on a street, soonest first.

**`GET https://crossly.net/api/v1/streets/{slug}/events`** — Current and upcoming street events (Night Market, Swap Meet) on a street, soonest first.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListStreetEventsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.kind` | string | yes |  |
| `data.title` | string | yes |  |
| `data.startsAt` | string | yes |  |
| `data.endsAt` | string | yes |  |
| `data.live` | boolean | yes |  |
| `data.scheduled` | boolean | yes | Weekly platform event (true) or owner-scheduled (false). |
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
      "id": "string",
      "kind": "night_market",
      "title": "string",
      "startsAt": "string",
      "endsAt": "string",
      "live": true,
      "scheduled": true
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/streets/{slug}/events" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/streets/{slug}/events', {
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
    "https://crossly.net/api/v1/streets/{slug}/events",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/streets/{slug}/events", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/streets/{slug}/events');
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

uri = URI('https://crossly.net/api/v1/streets/{slug}/events')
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
    .uri(URI.create("https://crossly.net/api/v1/streets/{slug}/events"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Quote a stall: street, spot, and either unit=day with start (YYYY-MM-DD) and days, or unit=event with events (comma-separated event ids). Returns the line items in cents, the rails the spot accepts and whether it is bookable.

**`GET https://crossly.net/api/v1/stalls/quote`** — Quote a stall: street, spot, and either unit=day with start (YYYY-MM-DD) and days, or unit=event with events (comma-separated event ids). Returns the line items in cents, the rails the spot accepts and whether it is bookable.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `street` | query | string | yes |  |
| `spot` | query | integer | yes |  |
| `unit` | query | string | no |  |
| `start` | query | string | no | YYYY-MM-DD (unit=day). |
| `days` | query | integer | no | How many days (unit=day). |
| `events` | query | string | no | Comma-separated street event ids (unit=event). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `quote` | object | yes |  |
| `quote.street` | string | yes |  |
| `quote.spotIndex` | number | yes |  |
| `quote.owner` | object | yes |  |
| `quote.owner.kind` | string | yes |  |
| `quote.owner.isCrossly` | boolean | yes |  |
| `quote.open` | boolean | yes |  |
| `quote.units` | GetStallQuoteResponseQuoteUnits[] | yes |  |
| `quote.units.key` | string | yes |  |
| `quote.units.startsAt` | string | yes |  |
| `quote.units.endsAt` | string | yes |  |
| `quote.units.cents` | number | yes |  |
| `quote.quote` | object | yes |  |
| `quote.quote.rate` | string | yes | 'day' rate or 'night' rate, per unit. |
| `quote.quote.count` | number | yes |  |
| `quote.quote.unitCents` | number[] | yes | What each unit costs, in order. |
| `quote.quote.lines` | object[] | yes |  |
| `quote.quote.totalCents` | number | yes |  |
| `quote.quote.premiumMultiplier` | number | yes |  |
| `quote.quote.demandPricing` | boolean | yes |  |
| `quote.quote.mode` | string | yes |  |
| `quote.quote.shareBps` | number | yes | Owner's share of stall sales, bps; 0 in rent mode. |
| `quote.rails` | GetStallQuoteResponseQuoteRailsItem[] | yes |  |
| `quote.bookable` | boolean | yes |  |
| `quote.unbookableReason` | string | no |  |

```json
{
  "quote": {
    "street": "string",
    "spotIndex": 0,
    "owner": {
      "kind": "platform",
      "isCrossly": true
    },
    "open": true,
    "units": [
      {
        "key": "string",
        "startsAt": "string",
        "endsAt": "string",
        "cents": 0
      }
    ],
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
      "mode": "share",
      "shareBps": 0
    },
    "rails": [
      "cbx"
    ],
    "bookable": true,
    "unbookableReason": "string"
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/stalls/quote?street=<street>&spot=<spot>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/stalls/quote?street=<street>&spot=<spot>', {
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
    "https://crossly.net/api/v1/stalls/quote?street=<street>&spot=<spot>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/stalls/quote?street=<street>&spot=<spot>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/stalls/quote?street=<street>&spot=<spot>');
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

uri = URI('https://crossly.net/api/v1/stalls/quote?street=<street>&spot=<spot>')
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
    .uri(URI.create("https://crossly.net/api/v1/stalls/quote?street=<street>&spot=<spot>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Your stall bookings, newest first, with visits, offers and sales while the stall was up.

**`GET https://crossly.net/api/v1/stalls/mine`** — Your stall bookings, newest first, with visits, offers and sales while the stall was up.

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/world/decor/stalls`.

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
          "externalId": "string"
        }
      ],
      "startsAt": "string",
      "endsAt": "string",
      "status": "cancelled",
      "rail": "cbx",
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
        "mode": "share",
        "shareBps": 0
      },
      "totalCents": 0,
      "refundedCents": 0,
      "cancellable": true,
      "listingIds": [
        "string"
      ],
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X GET "https://crossly.net/api/v1/stalls/mine" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/stalls/mine', {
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
    "https://crossly.net/api/v1/stalls/mine",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/stalls/mine", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/stalls/mine');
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

uri = URI('https://crossly.net/api/v1/stalls/mine')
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
    .uri(URI.create("https://crossly.net/api/v1/stalls/mine"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Book and pay for a pop-up stall: { street, spotIndex, rail, unit: "day", startDate, days } or { ..., unit: "event", eventIds }, optional booth { canopy, pattern, lights, counter, piece } (premium values need holding; checked before paying). Paid up front; full-access token and Idempotency-Key required.

**`POST https://crossly.net/api/v1/stalls/book`** — Book and pay for a pop-up stall: { street, spotIndex, rail, unit: "day", startDate, days } or { ..., unit: "event", eventIds }, optional booth { canopy, pattern, lights, counter, piece } (premium values need holding; checked before paying). Paid up front; full-access token and Idempotency-Key required.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `booking` | object | yes |  |
| `booking.id` | string | yes |  |
| `booking.street` | string | yes |  |
| `booking.spotIndex` | number | yes |  |
| `booking.unit` | string | yes |  |
| `booking.units` | CreateStallBookResponseBookingUnits[] | yes |  |
| `booking.units.key` | string | yes |  |
| `booking.units.startsAt` | string | yes |  |
| `booking.units.endsAt` | string | yes |  |
| `booking.units.cents` | number | yes |  |
| `booking.units.externalId` | string | no | CBX only: the spend's external id for this unit (one spend per unit). |
| `booking.startsAt` | string | yes |  |
| `booking.endsAt` | string | yes |  |
| `booking.status` | string | yes |  |
| `booking.rail` | string | yes |  |
| `booking.owner` | object | yes |  |
| `booking.owner.kind` | string | yes |  |
| `booking.owner.isCrossly` | boolean | yes |  |
| `booking.quote` | object | yes |  |
| `booking.quote.rate` | string | yes | 'day' rate or 'night' rate, per unit. |
| `booking.quote.count` | number | yes |  |
| `booking.quote.unitCents` | number[] | yes | What each unit costs, in order. |
| `booking.quote.lines` | object[] | yes |  |
| `booking.quote.totalCents` | number | yes |  |
| `booking.quote.premiumMultiplier` | number | yes |  |
| `booking.quote.demandPricing` | boolean | yes |  |
| `booking.quote.mode` | string | yes |  |
| `booking.quote.shareBps` | number | yes | Owner's share of stall sales, bps; 0 in rent mode. |
| `booking.totalCents` | number | yes |  |
| `booking.refundedCents` | number | yes |  |
| `booking.cancellable` | boolean | yes |  |
| `booking.listingIds` | string[] | yes |  |
| `booking.awning` | object | no |  |
| `booking.awning.colour` | string | yes |  |
| `booking.awning.pattern` | string | yes |  |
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
        "externalId": "string"
      }
    ],
    "startsAt": "string",
    "endsAt": "string",
    "status": "cancelled",
    "rail": "cbx",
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
      "mode": "share",
      "shareBps": 0
    },
    "totalCents": 0,
    "refundedCents": 0,
    "cancellable": true,
    "listingIds": [
      "string"
    ],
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

## Change a booked stall before or while it is up: listingIds (up to 6 of your live listings), awning { colour, pattern }, booth { canopy, pattern, lights, counter, piece } (premium values need holding), sign, attendant.

**`PATCH https://crossly.net/api/v1/stalls/bookings/{id}`** — Change a booked stall before or while it is up: listingIds (up to 6 of your live listings), awning { colour, pattern }, booth { canopy, pattern, lights, counter, piece } (premium values need holding), sign, attendant.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/stalls/book`.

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
        "externalId": "string"
      }
    ],
    "startsAt": "string",
    "endsAt": "string",
    "status": "cancelled",
    "rail": "cbx",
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
      "mode": "share",
      "shareBps": 0
    },
    "totalCents": 0,
    "refundedCents": 0,
    "cancellable": true,
    "listingIds": [
      "string"
    ],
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X PATCH "https://crossly.net/api/v1/stalls/bookings/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/stalls/bookings/{id}', {
  method: 'PATCH',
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
    "PATCH",
    "https://crossly.net/api/v1/stalls/bookings/{id}",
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/stalls/bookings/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/stalls/bookings/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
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

uri = URI('https://crossly.net/api/v1/stalls/bookings/{id}')
req = Net::HTTP::Patch.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/stalls/bookings/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PATCH", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

## Cancel a stall before it opens: a full refund on the rail it was paid on. Final once it has opened.

**`POST https://crossly.net/api/v1/stalls/bookings/{id}/cancel`** — Cancel a stall before it opens: a full refund on the rail it was paid on. Final once it has opened.

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `cancelled` | boolean | yes |  |
| `refundedCents` | number | yes |  |
| `rail` | string | yes |  |

```json
{
  "cancelled": true,
  "refundedCents": 0,
  "rail": "string"
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/stalls/bookings/{id}/cancel" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/stalls/bookings/{id}/cancel', {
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
    "https://crossly.net/api/v1/stalls/bookings/{id}/cancel",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/stalls/bookings/{id}/cancel", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/stalls/bookings/{id}/cancel');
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

uri = URI('https://crossly.net/api/v1/stalls/bookings/{id}/cancel')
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
    .uri(URI.create("https://crossly.net/api/v1/stalls/bookings/{id}/cancel"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-stalls](https://crossly.net/docs/ref-stalls). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
