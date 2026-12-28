<!-- Synced from https://crossly.net/docs/ref-getvaultmarketoptionchain.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The option chain for an underlying (index slug or book key): its expiries, and for one expiry (`expiry`, default the nearest) each strike's call and put with best bid / ask, last, open interest, the theoretical price at the reference vol, the implied vol of the mid (display only, never a mark) and the Greeks. Prices are cents per contract.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketoptionchain](https://crossly.net/docs/ref-getvaultmarketoptionchain)**, the always-current version.

## The option chain for an underlying (index slug or book key): its expiries, and for one expiry (`expiry`, default the nearest) each strike's call and put with best bid / ask, last, open interest, the theoretical price at the reference vol, the implied vol of the mid (display only, never a mark) and the Greeks. Prices are cents per contract.

**`GET https://crossly.net/api/v1/vault-markets/options/chain/{underlying}`** — The option chain for an underlying (index slug or book key): its expiries, and for one expiry (`expiry`, default the nearest) each strike's call and put with best bid / ask, last, open interest, the theoretical price at the reference vol, the implied vol of the mid (display only, never a mark) and the Greeks. Prices are cents per contract.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `underlying` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `underlying` | object | yes |  |
| `underlying.kind` | string | yes | One of: `key` \| `share` \| `index`. |
| `underlying.ref` | string | yes |  |
| `underlying.name` | string | yes |  |
| `underlying.code` | string | yes |  |
| `underlying.spotCents` | number | no |  |
| `underlying.spotAsOf` | string | no |  |
| `underlying.spotQuality` | string | yes |  |
| `underlying.spotSource` | string | yes | One of: `index_close` \| `mark` \| `share_vwap`. |
| `series` | object | yes |  |
| `series.id` | string | yes |  |
| `series.status` | string | yes |  |
| `series.refVol` | number | yes |  |
| `series.eligibility` | object | yes |  |
| `venue` | object | yes |  |
| `venue.mode` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `venue.partnerMissing` | string[] | yes |  |
| `venue.selfMissing` | string[] | yes |  |
| `venue.termsVersion` | string | no |  |
| `venue.practice` | boolean | yes |  |
| `rate` | number | yes |  |
| `expiries` | GetVaultMarketOptionChainResponseExpiries[] | yes |  |
| `expiries.day` | string | yes |  |
| `expiries.cycle` | string | yes |  |
| `expiries.contracts` | number | yes |  |
| `expiry` | string | yes |  |
| `rows` | GetVaultMarketOptionChainResponseRows[] | yes |  |
| `rows.strikeCents` | number | yes |  |
| `rows.call` | object | no |  |
| `rows.call.bidCents` | number | no |  |
| `rows.call.askCents` | number | no |  |
| `rows.call.bidQtyMilli` | number | no |  |
| `rows.call.askQtyMilli` | number | no |  |
| `rows.call.theoCents` | number | no |  |
| `rows.call.iv` | number | no |  |
| `rows.call.ivSource` | string | no |  |
| `rows.call.greeks` | object | no |  |
| `rows.call.tradable` | boolean | yes |  |
| `rows.call.id` | string | yes |  |
| `rows.call.symbol` | string | yes |  |
| `rows.call.type` | string | yes | One of: `put` \| `call`. |
| `rows.call.strikeCents` | number | yes |  |
| `rows.call.expiryDay` | string | yes |  |
| `rows.call.expiresAt` | string | yes |  |
| `rows.call.cycle` | string | yes | One of: `weekly` \| `monthly`. |
| `rows.call.status` | string | yes | One of: `expired` \| `open` \| `delisted` \| `settled` \| `frozen`. |
| `rows.call.lastPriceCents` | number | no |  |
| `rows.call.openInterestMilli` | number | yes |  |
| `rows.call.partnerSymbol` | string | no |  |
| `rows.call.seriesId` | string | yes |  |
| `rows.call.underlyingKind` | string | yes | One of: `key` \| `share` \| `index`. |
| `rows.call.underlying` | string | yes |  |
| `rows.call.underlyingName` | string | yes |  |
| `rows.call.code` | string | yes |  |
| `rows.put` | object | no |  |
| `rows.put.bidCents` | number | no |  |
| `rows.put.askCents` | number | no |  |
| `rows.put.bidQtyMilli` | number | no |  |
| `rows.put.askQtyMilli` | number | no |  |
| `rows.put.theoCents` | number | no |  |
| `rows.put.iv` | number | no |  |
| `rows.put.ivSource` | string | no |  |
| `rows.put.greeks` | object | no |  |
| `rows.put.tradable` | boolean | yes |  |
| `rows.put.id` | string | yes |  |
| `rows.put.symbol` | string | yes |  |
| `rows.put.type` | string | yes | One of: `put` \| `call`. |
| `rows.put.strikeCents` | number | yes |  |
| `rows.put.expiryDay` | string | yes |  |
| `rows.put.expiresAt` | string | yes |  |
| `rows.put.cycle` | string | yes | One of: `weekly` \| `monthly`. |
| `rows.put.status` | string | yes | One of: `expired` \| `open` \| `delisted` \| `settled` \| `frozen`. |
| `rows.put.lastPriceCents` | number | no |  |
| `rows.put.openInterestMilli` | number | yes |  |
| `rows.put.partnerSymbol` | string | no |  |
| `rows.put.seriesId` | string | yes |  |
| `rows.put.underlyingKind` | string | yes | One of: `key` \| `share` \| `index`. |
| `rows.put.underlying` | string | yes |  |
| `rows.put.underlyingName` | string | yes |  |
| `rows.put.code` | string | yes |  |
| `ivLabel` | string | yes |  |

```json
{
  "underlying": {
    "kind": "key",
    "ref": "string",
    "name": "string",
    "code": "string",
    "spotCents": 0,
    "spotAsOf": "string",
    "spotQuality": "string",
    "spotSource": "index_close"
  },
  "series": {
    "id": "string",
    "status": "string",
    "refVol": 0,
    "eligibility": {}
  },
  "venue": {
    "mode": "self",
    "partnerMissing": [
      "string"
    ],
    "selfMissing": [
      "string"
    ],
    "termsVersion": "string",
    "practice": true
  },
  "rate": 0,
  "expiries": [
    {
      "day": "string",
      "cycle": "string",
      "contracts": 0
    }
  ],
  "expiry": "string",
  "rows": [
    {
      "strikeCents": 0,
      "call": {
        "bidCents": 0,
        "askCents": 0,
        "bidQtyMilli": 0,
        "askQtyMilli": 0,
        "theoCents": 0,
        "iv": 0,
        "ivSource": "string",
        "greeks": {},
        "tradable": true,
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
      "put": {
        "bidCents": 0,
        "askCents": 0,
        "bidQtyMilli": 0,
        "askQtyMilli": 0,
        "theoCents": 0,
        "iv": 0,
        "ivSource": "string",
        "greeks": {},
        "tradable": true,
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
      }
    }
  ],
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
curl -X GET "https://crossly.net/api/v1/vault-markets/options/chain/{underlying}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/options/chain/{underlying}', {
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
    "https://crossly.net/api/v1/vault-markets/options/chain/{underlying}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/options/chain/{underlying}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/options/chain/{underlying}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/options/chain/{underlying}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/options/chain/{underlying}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketoptionchain](https://crossly.net/docs/ref-getvaultmarketoptionchain). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
