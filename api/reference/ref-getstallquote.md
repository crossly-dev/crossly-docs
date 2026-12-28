<!-- Synced from https://crossly.net/docs/ref-getstallquote.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Quote a stall: street, spot, and either unit=day with start (YYYY-MM-DD) and days, or unit=event with events (comma-separated event ids). Returns the line items in cents, the rails the spot accepts and whether it is bookable.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstallquote](https://crossly.net/docs/ref-getstallquote)**, the always-current version.

## Quote a stall: street, spot, and either unit=day with start (YYYY-MM-DD) and days, or unit=event with events (comma-separated event ids). Returns the line items in cents, the rails the spot accepts and whether it is bookable.

**`GET https://crossly.net/api/v1/stalls/quote`** — Quote a stall: street, spot, and either unit=day with start (YYYY-MM-DD) and days, or unit=event with events (comma-separated event ids). Returns the line items in cents, the rails the spot accepts and whether it is bookable.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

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
| `quote.owner.kind` | string | yes | One of: `platform` \| `plot` \| `street`. |
| `quote.owner.isCrossly` | boolean | yes |  |
| `quote.open` | boolean | yes |  |
| `quote.units` | GetStallQuoteResponseQuoteUnits[] | yes |  |
| `quote.units.key` | string | yes |  |
| `quote.units.startsAt` | string | yes |  |
| `quote.units.endsAt` | string | yes |  |
| `quote.units.cents` | number | yes |  |
| `quote.quote` | object | yes |  |
| `quote.quote.rate` | string | yes | 'day' rate or 'night' rate, per unit. One of: `day` \| `night`. |
| `quote.quote.count` | number | yes |  |
| `quote.quote.unitCents` | number[] | yes | What each unit costs, in order. |
| `quote.quote.lines` | object[] | yes |  |
| `quote.quote.totalCents` | number | yes |  |
| `quote.quote.premiumMultiplier` | number | yes |  |
| `quote.quote.demandPricing` | boolean | yes |  |
| `quote.quote.mode` | string | yes | One of: `both` \| `share` \| `rent`. |
| `quote.quote.shareBps` | number | yes | Owner's share of stall sales, bps; 0 in rent mode. |
| `quote.rails` | GetStallQuoteResponseQuoteRailsItem[] | yes |  |
| `quote.boothKind` | string | yes | One of: `cart` \| `booth` \| `pavilion`. |
| `quote.capacity` | number | yes |  |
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
      "mode": "both",
      "shareBps": 0
    },
    "rails": [
      "card"
    ],
    "boothKind": "cart",
    "capacity": 0,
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

---

<sub>Source: [https://crossly.net/docs/ref-getstallquote](https://crossly.net/docs/ref-getstallquote). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
