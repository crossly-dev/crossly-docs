<!-- Synced from https://crossly.net/docs/ref-createvaultmarketpredictionconversion.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Split ($1 a set buys one Yes in every bucket of an expiry), merge (one Yes in every bucket gives back $1 a set before settlement) or convert (No in one bucket becomes Yes in every other) on a full bucket set. `venue` paper or live. Returns the conversion and the event after it.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketpredictionconversion](https://crossly.net/docs/ref-createvaultmarketpredictionconversion)**, the always-current version.

## Split ($1 a set buys one Yes in every bucket of an expiry), merge (one Yes in every bucket gives back $1 a set before settlement) or convert (No in one bucket becomes Yes in every other) on a full bucket set. `venue` paper or live. Returns the conversion and the event after it.

**`POST https://crossly.net/api/v1/vault-markets/predictions/conversions`** — Split ($1 a set buys one Yes in every bucket of an expiry), merge (one Yes in every bucket gives back $1 a set before settlement) or convert (No in one bucket becomes Yes in every other) on a full bucket set. `venue` paper or live. Returns the conversion and the event after it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `conversion` | object | yes |  |
| `conversion.id` | string | yes |  |
| `conversion.eventId` | string | yes |  |
| `conversion.venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `conversion.playMoney` | boolean | yes |  |
| `conversion.kind` | string | yes | One of: `split` \| `merge` \| `convert`. |
| `conversion.sets` | number | yes |  |
| `conversion.fromMarketId` | string | no |  |
| `conversion.cashCents` | number | yes |  |
| `conversion.lockCents` | number | yes |  |
| `conversion.realizedCents` | number | yes |  |
| `conversion.status` | string | yes |  |
| `conversion.reason` | string | no |  |
| `conversion.createdAt` | string | yes |  |
| `conversion.doneAt` | string | no |  |
| `event` | object | yes |  |
| `event.eventId` | string | yes |  |
| `event.expiryDay` | string | yes |  |
| `event.seriesCode` | string | yes |  |
| `event.unit` | string | yes | One of: `points` \| `cents`. |
| `event.venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `event.playMoney` | boolean | yes |  |
| `event.bucketSet` | boolean | yes |  |
| `event.markets` | GetVaultMarketPredictionEventResponseMarkets[] | yes |  |
| `event.markets.id` | string | yes |  |
| `event.markets.ticker` | string | yes |  |
| `event.markets.title` | string | yes |  |
| `event.markets.shape` | string | yes | One of: `range` \| `bucket` \| `close_above` \| `close_below` \| `touch` \| `outperform`. |
| `event.markets.strike` | number | no |  |
| `event.markets.strikeLow` | number | no |  |
| `event.markets.strikeHigh` | number | no |  |
| `event.markets.status` | string | yes |  |
| `event.markets.yes` | number | yes |  |
| `event.markets.no` | number | yes |  |
| `event.markets.costCents` | number | yes |  |
| `event.risk` | object | yes |  |
| `event.risk.costCents` | number | yes | What was paid for what is held now, cents. |
| `event.risk.guaranteedCents` | number | yes | The least the holdings pay back whatever the value (cents). |
| `event.risk.bestCents` | number | yes | The most they can pay back. |
| `event.risk.worstLossCents` | number | yes | cost - guaranteed, never below 0: what can really be lost. |
| `event.risk.bestGainCents` | number | yes | best - cost: what can be won at most (may be negative). |
| `event.risk.grossAtRiskCents` | number | yes | The sum of every market's own cost: what is at risk without netting. |
| `event.risk.nettedCents` | number | yes | grossAtRisk - worstLoss: what netting gives back as room. |
| `event.mergeableSets` | number | yes |  |
| `event.conversions` | object | no |  |
| `event.conversions.split` | string | yes |  |
| `event.conversions.merge` | string | yes |  |
| `event.conversions.convert` | string | yes |  |
| `event.note` | string | yes |  |

```json
{
  "conversion": {
    "id": "string",
    "eventId": "string",
    "venue": "self",
    "playMoney": true,
    "kind": "split",
    "sets": 0,
    "fromMarketId": "string",
    "cashCents": 0,
    "lockCents": 0,
    "realizedCents": 0,
    "status": "string",
    "reason": "string",
    "createdAt": "string",
    "doneAt": "string"
  },
  "event": {
    "eventId": "string",
    "expiryDay": "string",
    "seriesCode": "string",
    "unit": "points",
    "venue": "self",
    "playMoney": true,
    "bucketSet": true,
    "markets": [
      {
        "id": "string",
        "ticker": "string",
        "title": "string",
        "shape": "range",
        "strike": 0,
        "strikeLow": 0,
        "strikeHigh": 0,
        "status": "string",
        "yes": 0,
        "no": 0,
        "costCents": 0
      }
    ],
    "risk": {
      "costCents": 0,
      "guaranteedCents": 0,
      "bestCents": 0,
      "worstLossCents": 0,
      "bestGainCents": 0,
      "grossAtRiskCents": 0,
      "nettedCents": 0
    },
    "mergeableSets": 0,
    "conversions": {
      "split": "string",
      "merge": "string",
      "convert": "string"
    },
    "note": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/predictions/conversions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/predictions/conversions', {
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
    "https://crossly.net/api/v1/vault-markets/predictions/conversions",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/predictions/conversions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/predictions/conversions');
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

uri = URI('https://crossly.net/api/v1/vault-markets/predictions/conversions')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/predictions/conversions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketpredictionconversion](https://crossly.net/docs/ref-createvaultmarketpredictionconversion). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
