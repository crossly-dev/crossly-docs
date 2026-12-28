<!-- Synced from https://crossly.net/docs/ref-createvaultmarketoptionquote.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Price a ticket without placing it: give a price per contract or an implied vol (`quoteMode`), get the other back, the premium and fee, the Greeks for your size, the payoff at expiry and the margin it would need on your account (authoritative on the Crossly venue, an estimate when the partner clears). A bad entry is reported, not thrown.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketoptionquote](https://crossly.net/docs/ref-createvaultmarketoptionquote)**, the always-current version.

## Price a ticket without placing it: give a price per contract or an implied vol (`quoteMode`), get the other back, the premium and fee, the Greeks for your size, the payoff at expiry and the margin it would need on your account (authoritative on the Crossly venue, an estimate when the partner clears). A bad entry is reported, not thrown.

**`POST https://crossly.net/api/v1/vault-markets/options/quote`** — Price a ticket without placing it: give a price per contract or an implied vol (`quoteMode`), get the other back, the premium and fee, the Greeks for your size, the payoff at expiry and the margin it would need on your account (authoritative on the Crossly venue, an estimate when the partner clears). A bad entry is reported, not thrown.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contractId` | string | yes |  |
| `side` | string | yes | One of: `buy` \| `sell`. |
| `quantity` | number | yes |  |
| `quoteMode` | string | no | One of: `price` \| `iv`. |
| `priceCents` | number | no |  |
| `iv` | number | no |  |
| `subaccountId` | string | no |  |

```json
{
  "contractId": "string",
  "side": "buy",
  "quantity": 0,
  "quoteMode": "price",
  "priceCents": 0,
  "iv": 0,
  "subaccountId": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ok` | boolean | yes |  |
| `problem` | string | no |  |
| `message` | string | no |  |
| `contract` | object | yes |  |
| `contract.id` | string | yes |  |
| `contract.symbol` | string | yes |  |
| `contract.type` | string | yes | One of: `put` \| `call`. |
| `contract.strikeCents` | number | yes |  |
| `contract.expiryDay` | string | yes |  |
| `contract.expiresAt` | string | yes |  |
| `contract.cycle` | string | yes | One of: `weekly` \| `monthly`. |
| `contract.status` | string | yes | One of: `expired` \| `open` \| `delisted` \| `settled` \| `frozen`. |
| `contract.lastPriceCents` | number | no |  |
| `contract.openInterestMilli` | number | yes |  |
| `contract.partnerSymbol` | string | no |  |
| `contract.seriesId` | string | yes |  |
| `contract.underlyingKind` | string | yes | One of: `key` \| `share` \| `index`. |
| `contract.underlying` | string | yes |  |
| `contract.underlyingName` | string | yes |  |
| `contract.code` | string | yes |  |
| `spotCents` | number | no |  |
| `rate` | number | yes |  |
| `years` | number | yes |  |
| `refVol` | number | yes |  |
| `side` | string | no | One of: `buy` \| `sell`. |
| `qtyMilli` | number | no |  |
| `priceCents` | number | no |  |
| `iv` | number | no |  |
| `theoCents` | number | no |  |
| `premiumCents` | number | no |  |
| `feeCents` | number | no |  |
| `greeks` | object | no |  |
| `greeks.delta` | number | yes |  |
| `greeks.gamma` | number | yes |  |
| `greeks.vegaPerPoint` | number | yes |  |
| `greeks.thetaPerDay` | number | yes |  |
| `greeks.rhoPerPoint` | number | yes |  |
| `payoff` | object | no |  |
| `payoff.points` | CreateVaultMarketOptionQuoteResponseOneOf1PayoffPoints[] | yes |  |
| `payoff.points.spot` | number | yes |  |
| `payoff.points.pnlCents` | number | yes |  |
| `payoff.breakevens` | number[] | yes |  |
| `payoff.maxGainCents` | number | no |  |
| `payoff.maxLossCents` | number | no |  |
| `venue` | string | no | One of: `self` \| `partner` \| `paper`. |
| `ivLabel` | string | no |  |

```json
{
  "ok": true,
  "problem": "string",
  "message": "string",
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
  "spotCents": 0,
  "rate": 0,
  "years": 0,
  "refVol": 0,
  "side": "buy",
  "qtyMilli": 0,
  "priceCents": 0,
  "iv": 0,
  "theoCents": 0,
  "premiumCents": 0,
  "feeCents": 0,
  "greeks": {
    "delta": 0,
    "gamma": 0,
    "vegaPerPoint": 0,
    "thetaPerDay": 0,
    "rhoPerPoint": 0
  },
  "payoff": {
    "points": [
      {
        "spot": 0,
        "pnlCents": 0
      }
    ],
    "breakevens": [
      0
    ],
    "maxGainCents": 0,
    "maxLossCents": 0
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
curl -X POST "https://crossly.net/api/v1/vault-markets/options/quote" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"contractId":"string","side":"buy","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"subaccountId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/options/quote', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"contractId":"string","side":"buy","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"subaccountId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/options/quote",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"contractId": "string", "side": "buy", "quantity": 0, "quoteMode": "price", "priceCents": 0, "iv": 0, "subaccountId": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/options/quote", strings.NewReader(`{"contractId":"string","side":"buy","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"subaccountId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/options/quote');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"contractId":"string","side":"buy","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"subaccountId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/options/quote')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"contractId":"string","side":"buy","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"subaccountId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/options/quote"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"contractId\":\"string\",\"side\":\"buy\",\"quantity\":0,\"quoteMode\":\"price\",\"priceCents\":0,\"iv\":0,\"subaccountId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketoptionquote](https://crossly.net/docs/ref-createvaultmarketoptionquote). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
