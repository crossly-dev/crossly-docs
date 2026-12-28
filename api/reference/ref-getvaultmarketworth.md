<!-- Synced from https://crossly.net/docs/ref-getvaultmarketworth.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What one book key (variantId:condition:gradeKey, `bookKey`) is worth: the mark in cents with its quality (A from trades, B from firm quotes, C indicative, none) and band, what Instant Exit would pay for one unit now from the best resting bid (yours left out), and your units: how many you hold, how many are free to sell, their value at the mark and what selling every free one now would fetch from today’s bids. Plain-words `headline` and `lines`. Read only.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketworth](https://crossly.net/docs/ref-getvaultmarketworth)**, the always-current version.

## What one book key (variantId:condition:gradeKey, `bookKey`) is worth: the mark in cents with its quality (A from trades, B from firm quotes, C indicative, none) and band, what Instant Exit would pay for one unit now from the best resting bid (yours left out), and your units: how many you hold, how many are free to sell, their value at the mark and what selling every free one now would fetch from today’s bids. Plain-words `headline` and `lines`. Read only.

**`GET https://crossly.net/api/v1/vault-markets/worth`** — What one book key (variantId:condition:gradeKey, `bookKey`) is worth: the mark in cents with its quality (A from trades, B from firm quotes, C indicative, none) and band, what Instant Exit would pay for one unit now from the best resting bid (yours left out), and your units: how many you hold, how many are free to sell, their value at the mark and what selling every free one now would fetch from today’s bids. Plain-words `headline` and `lines`. Read only.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bookKey` | string | yes |  |
| `mark` | object | yes |  |
| `mark.cents` | number | no |  |
| `mark.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `mark.confidenceBps` | number | no |  |
| `mark.bandCents` | number | no | ± band in cents around the mark (cents x confidence), or null. |
| `mark.asOf` | string | no |  |
| `mark.seasoned` | boolean | yes |  |
| `mark.usableForRisk` | boolean | yes |  |
| `mark.impliedFrom` | object | no |  |
| `mark.impliedFrom.label` | string | yes |  |
| `instantExit` | object | yes |  |
| `instantExit.available` | boolean | yes |  |
| `instantExit.bestBidCents` | number | no |  |
| `instantExit.shareOfMarkBps` | number | no |  |
| `instantExit.unitsAtBest` | number | yes |  |
| `instantExit.dealerBid` | boolean | yes |  |
| `instantExit.floorBps` | number | yes |  |
| `instantExit.reason` | string | no |  |
| `mine` | object | no | Null when signed out. |
| `mine.units` | number | yes |  |
| `mine.sellableUnits` | number | yes |  |
| `mine.sellUnitId` | string | no | The unit Instant Exit would sell first (the oldest free one), or null. |
| `mine.sellableUnitIds` | string[] | yes |  |
| `mine.atMarkCents` | number | no |  |
| `mine.sellNow` | object | no |  |
| `mine.sellNow.proceedsCents` | number | yes |  |
| `mine.sellNow.units` | number | yes |  |
| `mine.sellNow.lowestCents` | number | no |  |
| `headline` | string | yes |  |
| `lines` | string[] | yes |  |

```json
{
  "bookKey": "string",
  "mark": {
    "cents": 0,
    "quality": "none",
    "confidenceBps": 0,
    "bandCents": 0,
    "asOf": "string",
    "seasoned": true,
    "usableForRisk": true,
    "impliedFrom": {
      "label": "string"
    }
  },
  "instantExit": {
    "available": true,
    "bestBidCents": 0,
    "shareOfMarkBps": 0,
    "unitsAtBest": 0,
    "dealerBid": true,
    "floorBps": 0,
    "reason": "string"
  },
  "mine": {
    "units": 0,
    "sellableUnits": 0,
    "sellUnitId": "string",
    "sellableUnitIds": [
      "string"
    ],
    "atMarkCents": 0,
    "sellNow": {
      "proceedsCents": 0,
      "units": 0,
      "lowestCents": 0
    }
  },
  "headline": "string",
  "lines": [
    "string"
  ]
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
curl -X GET "https://crossly.net/api/v1/vault-markets/worth" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/worth', {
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
    "https://crossly.net/api/v1/vault-markets/worth",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/worth", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/worth');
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

uri = URI('https://crossly.net/api/v1/vault-markets/worth')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/worth"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketworth](https://crossly.net/docs/ref-getvaultmarketworth). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
