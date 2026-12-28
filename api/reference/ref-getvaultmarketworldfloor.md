<!-- Synced from https://crossly.net/docs/ref-getvaultmarketworldfloor.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Trading Floor in Crossly World: trades (the newest trades on every vault book in the last day, at most 40, newest first: bookKey, name, priceCents, priceText, side -- buy when a buyer took an ask, sell when a seller hit a bid, cross for an auction -- and ageS), tickers (the big board: the most-traded markets, each with its last trade price, the change from the last trade before today in basis points, trades today and the display mark with its quality), bell (Market Open: ringing for ten minutes after a new key opens, with the key and its market link, and what opens next) and trades24h. Every price is a trade on the Crossly order book; it never shows who traded. Nothing can be traded in the room.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketworldfloor](https://crossly.net/docs/ref-getvaultmarketworldfloor)**, the always-current version.

## The Trading Floor in Crossly World: trades (the newest trades on every vault book in the last day, at most 40, newest first: bookKey, name, priceCents, priceText, side -- buy when a buyer took an ask, sell when a seller hit a bid, cross for an auction -- and ageS), tickers (the big board: the most-traded markets, each with its last trade price, the change from the last trade before today in basis points, trades today and the display mark with its quality), bell (Market Open: ringing for ten minutes after a new key opens, with the key and its market link, and what opens next) and trades24h. Every price is a trade on the Crossly order book; it never shows who traded. Nothing can be traded in the room.

**`GET https://crossly.net/api/v1/vault-markets/world/floor`** — The Trading Floor in Crossly World: trades (the newest trades on every vault book in the last day, at most 40, newest first: bookKey, name, priceCents, priceText, side -- buy when a buyer took an ask, sell when a seller hit a bid, cross for an auction -- and ageS), tickers (the big board: the most-traded markets, each with its last trade price, the change from the last trade before today in basis points, trades today and the display mark with its quality), bell (Market Open: ringing for ten minutes after a new key opens, with the key and its market link, and what opens next) and trades24h. Every price is a trade on the Crossly order book; it never shows who traded. Nothing can be traded in the room.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `trades` | GetVaultMarketWorldFloorResponseTrades[] | yes | Newest first, at most VM_FLOOR.maxRibbons, from the last day. |
| `trades.id` | string | yes |  |
| `trades.bookKey` | string | yes |  |
| `trades.name` | string | yes | The piece, its variant and grade (ASCII). |
| `trades.priceCents` | number | yes |  |
| `trades.priceText` | string | yes | "$1,234" (ASCII). |
| `trades.side` | string | yes | One of: `buy` \| `sell` \| `cross`. |
| `trades.ageS` | number | yes | Seconds since the match, at the read. |
| `tickers` | GetVaultMarketWorldFloorResponseTickers[] | yes |  |
| `tickers.bookKey` | string | yes |  |
| `tickers.name` | string | yes |  |
| `tickers.imageUrl` | string | no |  |
| `tickers.lastCents` | number | yes | The last trade's price. |
| `tickers.priceText` | string | yes |  |
| `tickers.changeBps` | number | no | The move from the last trade before today, or null when there was none. |
| `tickers.changeText` | string | yes | "+3.2%", "-1.5%", "0.0%" or "--". |
| `tickers.trades24h` | number | yes |  |
| `tickers.markCents` | number | no | The book's display mark, when its quality is A, B or C. |
| `tickers.markQuality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `tickers.href` | string | yes |  |
| `bell` | object | yes |  |
| `bell.ringing` | boolean | yes | A key went live in the last VM_FLOOR.bellRingS. |
| `bell.title` | string | no | The key that rang it (or the next to open). |
| `bell.line` | string | no | The board line for it (ASCII). |
| `bell.liveAt` | string | no | When the ringing key opened (ISO). Clients ring once per value. |
| `bell.marketHref` | string | no |  |
| `bell.next` | string | no | The next key to open, as a board line, when one is scheduled. |
| `trades24h` | number | yes | Trades on every vault book in the last 24 hours. |
| `updatedAt` | string | yes |  |

```json
{
  "trades": [
    {
      "id": "string",
      "bookKey": "string",
      "name": "string",
      "priceCents": 0,
      "priceText": "string",
      "side": "buy",
      "ageS": 0
    }
  ],
  "tickers": [
    {
      "bookKey": "string",
      "name": "string",
      "imageUrl": "string",
      "lastCents": 0,
      "priceText": "string",
      "changeBps": 0,
      "changeText": "string",
      "trades24h": 0,
      "markCents": 0,
      "markQuality": "none",
      "href": "string"
    }
  ],
  "bell": {
    "ringing": true,
    "title": "string",
    "line": "string",
    "liveAt": "string",
    "marketHref": "string",
    "next": "string"
  },
  "trades24h": 0,
  "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/world/floor" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/world/floor', {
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
    "https://crossly.net/api/v1/vault-markets/world/floor",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/world/floor", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/world/floor');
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

uri = URI('https://crossly.net/api/v1/vault-markets/world/floor')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/world/floor"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketworldfloor](https://crossly.net/docs/ref-getvaultmarketworldfloor). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
