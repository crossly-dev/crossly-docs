<!-- Synced from https://crossly.net/docs/ref-createvaultmarketoptionstrategypreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Preview a strategy before placing it: by template (underlying, kind, direction, strikes, expiries) or by legs. Returns each leg at its bid / ask, the net per unit (+ debit, - credit), the payoff at the first expiry, max profit and max loss (null = unbounded), breakevens, net Greeks, and the scenario margin of the whole strategy next to its legs margined one by one.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketoptionstrategypreview](https://crossly.net/docs/ref-createvaultmarketoptionstrategypreview)**, the always-current version.

## Preview a strategy before placing it: by template (underlying, kind, direction, strikes, expiries) or by legs. Returns each leg at its bid / ask, the net per unit (+ debit, - credit), the payoff at the first expiry, max profit and max loss (null = unbounded), breakevens, net Greeks, and the scenario margin of the whole strategy next to its legs margined one by one.

**`POST https://crossly.net/api/v1/vault-markets/options/strategies/preview`** — Preview a strategy before placing it: by template (underlying, kind, direction, strikes, expiries) or by legs. Returns each leg at its bid / ask, the net per unit (+ debit, - credit), the payoff at the first expiry, max profit and max loss (null = unbounded), breakevens, net Greeks, and the scenario margin of the whole strategy next to its legs margined one by one.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `kind` | string | yes | One of: `custom` \| `vertical` \| `calendar` \| `diagonal` \| `straddle` \| `strangle` \| `butterfly` \| `iron_condor` \| `collar` \| `roll`. |
| `underlying` | object | yes |  |
| `underlying.ref` | string | yes |  |
| `underlying.kind` | string | yes | One of: `key` \| `share` \| `index`. |
| `underlying.name` | string | yes |  |
| `underlying.spotCents` | number | yes |  |
| `quantity` | number | yes |  |
| `legs` | CreateVaultMarketOptionStrategyPreviewResponseLegs[] | yes |  |
| `legs.contract` | object | yes |  |
| `legs.contract.id` | string | yes |  |
| `legs.contract.symbol` | string | yes |  |
| `legs.contract.type` | string | yes | One of: `put` \| `call`. |
| `legs.contract.strikeCents` | number | yes |  |
| `legs.contract.expiryDay` | string | yes |  |
| `legs.contract.expiresAt` | string | yes |  |
| `legs.contract.cycle` | string | yes | One of: `weekly` \| `monthly`. |
| `legs.contract.status` | string | yes | One of: `expired` \| `open` \| `delisted` \| `settled` \| `frozen`. |
| `legs.contract.lastPriceCents` | number | no |  |
| `legs.contract.openInterestMilli` | number | yes |  |
| `legs.contract.partnerSymbol` | string | no |  |
| `legs.contract.seriesId` | string | yes |  |
| `legs.contract.underlyingKind` | string | yes | One of: `key` \| `share` \| `index`. |
| `legs.contract.underlying` | string | yes |  |
| `legs.contract.underlyingName` | string | yes |  |
| `legs.contract.code` | string | yes |  |
| `legs.side` | string | yes | One of: `buy` \| `sell`. |
| `legs.ratio` | number | yes |  |
| `legs.bidCents` | number | no |  |
| `legs.askCents` | number | no |  |
| `legs.refCents` | number | yes |  |
| `legs.marketCents` | number | yes |  |
| `legs.iv` | number | no |  |
| `marketNetCents` | number | yes | Per unit: + you pay (debit), - you receive (credit). |
| `netCents` | number | yes |  |
| `totalCents` | number | yes |  |
| `maxProfitCents` | number | no |  |
| `maxLossCents` | number | no |  |
| `breakevens` | number[] | yes |  |
| `payoff` | object | yes |  |
| `payoff.points` | CreateVaultMarketOptionQuoteResponseOneOf1PayoffPoints[] | yes |  |
| `payoff.points.spot` | number | yes |  |
| `payoff.points.pnlCents` | number | yes |  |
| `payoff.atExpiry` | string | yes |  |
| `payoff.exact` | boolean | yes |  |
| `greeks` | object | yes |  |
| `greeks.delta` | number | yes |  |
| `greeks.gamma` | number | yes |  |
| `greeks.vegaPerPoint` | number | yes |  |
| `greeks.thetaPerDay` | number | yes |  |
| `margin` | object | yes |  |
| `margin.strategyCents` | number | yes |  |
| `margin.legsAloneCents` | number | yes |  |
| `margin.savedCents` | number | yes |  |
| `margin.label` | string | yes |  |
| `comboKey` | string | yes |  |
| `canonicalSide` | string | yes |  |
| `comboBook` | object | yes |  |
| `comboBook.bestBidCents` | number | yes |  |
| `comboBook.bestAskCents` | number | yes |  |
| `venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `ivLabel` | string | yes |  |

```json
{
  "kind": "custom",
  "underlying": {
    "ref": "string",
    "kind": "key",
    "name": "string",
    "spotCents": 0
  },
  "quantity": 0,
  "legs": [
    {
      "contract": {
        "id": "string",
        "symbol": "string",
        "type": "put",
        "strikeCents": 0,
        "expiryDay": "string",
        "expiresAt": "string",
        "cycle": "weekly",
        "status": "expired",
        "lastPriceCents": 0,
        "openInterestMilli": 0,
        "partnerSymbol": "string",
        "seriesId": "string",
        "underlyingKind": "key",
        "underlying": "string",
        "underlyingName": "string",
        "code": "string"
      },
      "side": "buy",
      "ratio": 0,
      "bidCents": 0,
      "askCents": 0,
      "refCents": 0,
      "marketCents": 0,
      "iv": 0
    }
  ],
  "marketNetCents": 0,
  "netCents": 0,
  "totalCents": 0,
  "maxProfitCents": 0,
  "maxLossCents": 0,
  "breakevens": [
    0
  ],
  "payoff": {
    "points": [
      {
        "spot": 0,
        "pnlCents": 0
      }
    ],
    "atExpiry": "string",
    "exact": true
  },
  "greeks": {
    "delta": 0,
    "gamma": 0,
    "vegaPerPoint": 0,
    "thetaPerDay": 0
  },
  "margin": {
    "strategyCents": 0,
    "legsAloneCents": 0,
    "savedCents": 0,
    "label": "string"
  },
  "comboKey": "string",
  "canonicalSide": "string",
  "comboBook": {
    "bestBidCents": 0,
    "bestAskCents": 0
  },
  "venue": "self",
  "ivLabel": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/options/strategies/preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/options/strategies/preview', {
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
    "https://crossly.net/api/v1/vault-markets/options/strategies/preview",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/options/strategies/preview", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/options/strategies/preview');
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

uri = URI('https://crossly.net/api/v1/vault-markets/options/strategies/preview')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/options/strategies/preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketoptionstrategypreview](https://crossly.net/docs/ref-createvaultmarketoptionstrategypreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
