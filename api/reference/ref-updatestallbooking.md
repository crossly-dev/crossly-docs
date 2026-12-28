<!-- Synced from https://crossly.net/docs/ref-updatestallbooking.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change a booked stall before or while it is up: listingIds (up to 6 of your live listings), awning { colour, pattern }, booth { canopy, pattern, lights, counter, piece } (premium values need holding), sign, attendant.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatestallbooking](https://crossly.net/docs/ref-updatestallbooking)**, the always-current version.

## Change a booked stall before or while it is up: listingIds (up to 6 of your live listings), awning { colour, pattern }, booth { canopy, pattern, lights, counter, piece } (premium values need holding), sign, attendant.

**`PATCH https://crossly.net/api/v1/stalls/bookings/{id}`** — Change a booked stall before or while it is up: listingIds (up to 6 of your live listings), awning { colour, pattern }, booth { canopy, pattern, lights, counter, piece } (premium values need holding), sign, attendant.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `listingIds` | string[] | no |  |
| `awning` | object | no |  |
| `awning.colour` | string | yes | One of: `charcoal` \| `red` \| `orange` \| `yellow` \| `green` \| `teal` \| `blue` \| `purple` \| `pink` \| `cream`. |
| `awning.pattern` | string | yes | One of: `check` \| `stripe` \| `solid` \| `scallop`. |
| `booth` | object | no |  |
| `booth.canopy` | string | no |  |
| `booth.pattern` | string | no |  |
| `booth.lights` | string | no |  |
| `booth.counter` | string | no |  |
| `booth.piece` | string | no | An interactive piece's model key (shared stall-decor.ts isStallPiece); one home_prop copy. |
| `sign` | string | no |  |
| `attendant` | boolean | no |  |

```json
{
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
    "piece": "string"
  },
  "sign": "string",
  "attendant": true
}
```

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
curl -X PATCH "https://crossly.net/api/v1/stalls/bookings/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"listingIds":["string"],"awning":{"colour":"charcoal","pattern":"check"},"booth":{"canopy":"string","pattern":"string","lights":"string","counter":"string","piece":"string"},"sign":"string","attendant":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/stalls/bookings/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"listingIds":["string"],"awning":{"colour":"charcoal","pattern":"check"},"booth":{"canopy":"string","pattern":"string","lights":"string","counter":"string","piece":"string"},"sign":"string","attendant":true}),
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
    "Content-Type": "application/json",
    },
    json={"listingIds": ["string"], "awning": {"colour": "charcoal", "pattern": "check"}, "booth": {"canopy": "string", "pattern": "string", "lights": "string", "counter": "string", "piece": "string"}, "sign": "string", "attendant": True},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/stalls/bookings/{id}", strings.NewReader(`{"listingIds":["string"],"awning":{"colour":"charcoal","pattern":"check"},"booth":{"canopy":"string","pattern":"string","lights":"string","counter":"string","piece":"string"},"sign":"string","attendant":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/stalls/bookings/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"listingIds":["string"],"awning":{"colour":"charcoal","pattern":"check"},"booth":{"canopy":"string","pattern":"string","lights":"string","counter":"string","piece":"string"},"sign":"string","attendant":true}');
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
req['Content-Type'] = 'application/json'
req.body = '{"listingIds":["string"],"awning":{"colour":"charcoal","pattern":"check"},"booth":{"canopy":"string","pattern":"string","lights":"string","counter":"string","piece":"string"},"sign":"string","attendant":true}'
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
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"listingIds\":[\"string\"],\"awning\":{\"colour\":\"charcoal\",\"pattern\":\"check\"},\"booth\":{\"canopy\":\"string\",\"pattern\":\"string\",\"lights\":\"string\",\"counter\":\"string\",\"piece\":\"string\"},\"sign\":\"string\",\"attendant\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatestallbooking](https://crossly.net/docs/ref-updatestallbooking). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
