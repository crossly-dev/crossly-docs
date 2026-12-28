<!-- Synced from https://crossly.net/docs/ref-getvaultmarketwidgetsummary.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The home-screen widget summary: portfolio value at the mark with its move since the previous marks (cents and bps) and the share resting on reliable A/B marks, the three biggest movers among what you hold (the market movers when you hold nothing; `movers.source` says which), and one watchlist key (`?key=` a book key on your watchlist; else your newest watch) with a 14-day sparkline. Every price is from the Crossly order book and carries its mark quality (A, B, C or none). Cached for five minutes.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketwidgetsummary](https://crossly.net/docs/ref-getvaultmarketwidgetsummary)**, the always-current version.

## The home-screen widget summary: portfolio value at the mark with its move since the previous marks (cents and bps) and the share resting on reliable A/B marks, the three biggest movers among what you hold (the market movers when you hold nothing; `movers.source` says which), and one watchlist key (`?key=` a book key on your watchlist; else your newest watch) with a 14-day sparkline. Every price is from the Crossly order book and carries its mark quality (A, B, C or none). Cached for five minutes.

**`GET https://crossly.net/api/v1/vault-markets/widget/summary`** — The home-screen widget summary: portfolio value at the mark with its move since the previous marks (cents and bps) and the share resting on reliable A/B marks, the three biggest movers among what you hold (the market movers when you hold nothing; `movers.source` says which), and one watchlist key (`?key=` a book key on your watchlist; else your newest watch) with a 14-day sparkline. Every price is from the Crossly order book and carries its mark quality (A, B, C or none). Cached for five minutes.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `asOf` | string | yes |  |
| `portfolio` | object | yes |  |
| `portfolio.valueCents` | number | yes |  |
| `portfolio.costCents` | number | yes |  |
| `portfolio.pnlCents` | number | yes |  |
| `portfolio.units` | number | yes |  |
| `portfolio.unitsOnLoan` | number | yes |  |
| `portfolio.change24hCents` | number | no | The move in value since the previous day's marks, over units marked on both days; null when none were. |
| `portfolio.change24hBps` | number | no |  |
| `portfolio.reliableShareBps` | number | no | Share of the value resting on reliable (A/B) marks, in bps; null when nothing is marked. |
| `movers` | object | yes |  |
| `movers.source` | string | yes | One of: `market` \| `holdings`. |
| `movers.items` | GetVaultMarketWidgetSummaryResponseMoversItems[] | yes |  |
| `movers.items.bookKey` | string | yes |  |
| `movers.items.name` | string | no |  |
| `movers.items.label` | string | no |  |
| `movers.items.markCents` | number | no |  |
| `movers.items.markQuality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `movers.items.change24hBps` | number | no |  |
| `movers.items.units` | number | yes | Units you hold of it; 0 on the market board. |
| `movers.items.appPath` | string | yes | The buyer app's screen for it (the widget opens `crosslyshop:/` + this). |
| `movers.items.webUrl` | string | yes |  |
| `watch` | object | no |  |
| `watch.bookKey` | string | yes |  |
| `watch.name` | string | no |  |
| `watch.label` | string | no |  |
| `watch.markCents` | number | no |  |
| `watch.markQuality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `watch.change24hBps` | number | no |  |
| `watch.change7dBps` | number | no |  |
| `watch.sparkline` | number[] | yes | The last daily marks, oldest first, in cents. |
| `watch.chosen` | boolean | yes | True when it is the key you picked for the widget; false when your pick is no longer watched and the newest watch stands in. |
| `watch.appPath` | string | yes |  |
| `watch.webUrl` | string | yes |  |
| `watchCount` | number | yes | How many keys are on the watchlist (the app offers a picker when there are any). |
| `refreshAfterSeconds` | number | yes |  |
| `source` | string | yes |  |
| `links` | object | yes |  |
| `links.appPath` | string | yes |  |
| `links.webUrl` | string | yes |  |

```json
{
  "asOf": "string",
  "portfolio": {
    "valueCents": 0,
    "costCents": 0,
    "pnlCents": 0,
    "units": 0,
    "unitsOnLoan": 0,
    "change24hCents": 0,
    "change24hBps": 0,
    "reliableShareBps": 0
  },
  "movers": {
    "source": "market",
    "items": [
      {
        "bookKey": "string",
        "name": "string",
        "label": "string",
        "markCents": 0,
        "markQuality": "none",
        "change24hBps": 0,
        "units": 0,
        "appPath": "string",
        "webUrl": "string"
      }
    ]
  },
  "watch": {
    "bookKey": "string",
    "name": "string",
    "label": "string",
    "markCents": 0,
    "markQuality": "none",
    "change24hBps": 0,
    "change7dBps": 0,
    "sparkline": [
      0
    ],
    "chosen": true,
    "appPath": "string",
    "webUrl": "string"
  },
  "watchCount": 0,
  "refreshAfterSeconds": 0,
  "source": "string",
  "links": {
    "appPath": "string",
    "webUrl": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/widget/summary" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/widget/summary', {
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
    "https://crossly.net/api/v1/vault-markets/widget/summary",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/widget/summary", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/widget/summary');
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

uri = URI('https://crossly.net/api/v1/vault-markets/widget/summary')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/widget/summary"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketwidgetsummary](https://crossly.net/docs/ref-getvaultmarketwidgetsummary). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
