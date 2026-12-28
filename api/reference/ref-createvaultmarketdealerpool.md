<!-- Synced from https://crossly.net/docs/ref-createvaultmarketdealerpool.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Open a curve pool on a key (approved dealers, ID checked): linear (delta in cents) or exponential (delta in bps), spot, fee, levels per side, units it may sell, and a buy budget from your custodian account. Its ladder goes up at once.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketdealerpool](https://crossly.net/docs/ref-createvaultmarketdealerpool)**, the always-current version.

## Open a curve pool on a key (approved dealers, ID checked): linear (delta in cents) or exponential (delta in bps), spot, fee, levels per side, units it may sell, and a buy budget from your custodian account. Its ladder goes up at once.

**`POST https://crossly.net/api/v1/vault-markets/dealer/pools`** — Open a curve pool on a key (approved dealers, ID checked): linear (delta in cents) or exponential (delta in bps), spot, fee, levels per side, units it may sell, and a buy budget from your custodian account. Its ladder goes up at once.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `bookKey` | string | yes |  |
| `kind` | string | yes |  |
| `delta` | number | yes |  |
| `feeBps` | number | yes |  |
| `spotCents` | number | yes |  |
| `startSpotCents` | number | yes |  |
| `depth` | number | yes |  |
| `units` | number | yes |  |
| `cashCents` | number | yes |  |
| `minPriceCents` | number | no |  |
| `maxPriceCents` | number | no |  |
| `unitsBought` | number | yes |  |
| `unitsSold` | number | yes |  |
| `boughtCents` | number | yes |  |
| `soldCents` | number | yes |  |
| `valueCents` | number | yes |  |
| `status` | string | yes |  |
| `state` | string | yes |  |
| `stateReason` | string | no |  |
| `recycleProceeds` | boolean | yes |  |
| `recycle` | object | yes |  |
| `recycle.recycledCents` | number | yes |  |
| `recycle.pendingCents` | number | yes |  |
| `recycle.problems` | number | yes |  |
| `opsPause` | object | no |  |
| `opsPause.at` | string | yes |  |
| `opsPause.reason` | string | no |  |
| `ladder` | object | yes |  |
| `ladder.bids` | ListVaultMarketDealerPoolsItemLadderBids[] | yes |  |
| `ladder.bids.side` | string | yes | One of: `ask` \| `bid`. |
| `ladder.bids.level` | number | yes | 0 = nearest the spot. |
| `ladder.bids.priceCents` | number | yes |  |
| `ladder.bids.spotAfterCents` | number | yes | Spot once this level fills. |
| `ladder.asks` | ListVaultMarketDealerPoolsItemLadderBids[] | yes |  |
| `ladder.asks.side` | string | yes | One of: `ask` \| `bid`. |
| `ladder.asks.level` | number | yes | 0 = nearest the spot. |
| `ladder.asks.priceCents` | number | yes |  |
| `ladder.asks.spotAfterCents` | number | yes | Spot once this level fills. |
| `ladder.bidLimit` | string | no | One of: `floor` \| `ceiling` \| `no_units` \| `no_cash` \| `curve_end`. |
| `ladder.askLimit` | string | no | One of: `floor` \| `ceiling` \| `no_units` \| `no_cash` \| `curve_end`. |
| `legs` | ListVaultMarketDealerPoolsItemLegs[] | yes |  |
| `legs.orderId` | string | yes |  |
| `legs.side` | string | yes |  |
| `legs.level` | number | yes |  |
| `legs.priceCents` | number | yes |  |
| `legs.createdAt` | string | yes |  |
| `checkedAt` | string | no |  |
| `createdAt` | string | yes |  |
| `closedAt` | string | no |  |

```json
{
  "id": "string",
  "bookKey": "string",
  "kind": "string",
  "delta": 0,
  "feeBps": 0,
  "spotCents": 0,
  "startSpotCents": 0,
  "depth": 0,
  "units": 0,
  "cashCents": 0,
  "minPriceCents": 0,
  "maxPriceCents": 0,
  "unitsBought": 0,
  "unitsSold": 0,
  "boughtCents": 0,
  "soldCents": 0,
  "valueCents": 0,
  "status": "string",
  "state": "string",
  "stateReason": "string",
  "recycleProceeds": true,
  "recycle": {
    "recycledCents": 0,
    "pendingCents": 0,
    "problems": 0
  },
  "opsPause": {
    "at": "string",
    "reason": "string"
  },
  "ladder": {
    "bids": [
      {
        "side": "ask",
        "level": 0,
        "priceCents": 0,
        "spotAfterCents": 0
      }
    ],
    "asks": [
      {
        "side": "ask",
        "level": 0,
        "priceCents": 0,
        "spotAfterCents": 0
      }
    ],
    "bidLimit": "floor",
    "askLimit": "floor"
  },
  "legs": [
    {
      "orderId": "string",
      "side": "string",
      "level": 0,
      "priceCents": 0,
      "createdAt": "string"
    }
  ],
  "checkedAt": "string",
  "createdAt": "string",
  "closedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/dealer/pools" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/dealer/pools', {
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
    "https://crossly.net/api/v1/vault-markets/dealer/pools",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/dealer/pools", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/dealer/pools');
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

uri = URI('https://crossly.net/api/v1/vault-markets/dealer/pools')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/dealer/pools"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketdealerpool](https://crossly.net/docs/ref-createvaultmarketdealerpool). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
