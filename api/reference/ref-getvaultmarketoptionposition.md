<!-- Synced from https://crossly.net/docs/ref-getvaultmarketoptionposition.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your options positions: signed milli-contracts, average open price, the price it is settled to (Crossly venue), the theoretical mark, unrealised and realised P&L in cents, the Greeks for your size, the protective-put flag and your auto-deleveraging queue lights. `status` open (default) / all, `subaccountId`.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketoptionposition](https://crossly.net/docs/ref-getvaultmarketoptionposition)**, the always-current version.

## Your options positions: signed milli-contracts, average open price, the price it is settled to (Crossly venue), the theoretical mark, unrealised and realised P&L in cents, the Greeks for your size, the protective-put flag and your auto-deleveraging queue lights. `status` open (default) / all, `subaccountId`.

**`GET https://crossly.net/api/v1/vault-markets/options/positions`** — Your options positions: signed milli-contracts, average open price, the price it is settled to (Crossly venue), the theoretical mark, unrealised and realised P&L in cents, the Greeks for your size, the protective-put flag and your auto-deleveraging queue lights. `status` open (default) / all, `subaccountId`.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `account` | object | yes |  |
| `account.label` | string | yes |  |
| `account.kind` | string | yes | One of: `individual` \| `subaccount`. |
| `account.subaccountId` | string | no |  |
| `positions` | GetVaultMarketOptionPositionResponsePositions[] | yes |  |
| `positions.id` | string | yes |  |
| `positions.venue` | string | yes | One of: `self` \| `partner`. |
| `positions.status` | string | yes |  |
| `positions.contract` | object | yes |  |
| `positions.contract.id` | string | yes |  |
| `positions.contract.symbol` | string | yes |  |
| `positions.contract.type` | string | yes | One of: `put` \| `call`. |
| `positions.contract.strikeCents` | number | yes |  |
| `positions.contract.expiryDay` | string | yes |  |
| `positions.contract.expiresAt` | string | yes |  |
| `positions.contract.cycle` | string | yes | One of: `weekly` \| `monthly`. |
| `positions.contract.status` | string | yes | One of: `expired` \| `open` \| `delisted` \| `settled` \| `frozen`. |
| `positions.contract.lastPriceCents` | number | no |  |
| `positions.contract.openInterestMilli` | number | yes |  |
| `positions.contract.partnerSymbol` | string | no |  |
| `positions.contract.seriesId` | string | yes |  |
| `positions.contract.underlyingKind` | string | yes | One of: `key` \| `share` \| `index`. |
| `positions.contract.underlying` | string | yes |  |
| `positions.contract.underlyingName` | string | yes |  |
| `positions.contract.code` | string | yes |  |
| `positions.qtyMilli` | number | yes |  |
| `positions.avgPriceCents` | number | yes |  |
| `positions.markCents` | number | no |  |
| `positions.unrealizedCents` | number | no |  |
| `positions.realizedCents` | number | yes |  |
| `positions.settledCents` | number | no |  |
| `positions.settledToCents` | number | no |  |
| `positions.hedgeFlag` | string | no |  |
| `positions.greeks` | object | no |  |
| `positions.greeks.delta` | number | yes |  |
| `positions.greeks.gamma` | number | yes |  |
| `positions.greeks.vegaPerPoint` | number | yes |  |
| `positions.greeks.thetaPerDay` | number | yes |  |
| `positions.adlLights` | number | yes |  |
| `positions.openedAt` | string | yes |  |

```json
{
  "account": {
    "label": "string",
    "kind": "individual",
    "subaccountId": "string"
  },
  "positions": [
    {
      "id": "string",
      "venue": "self",
      "status": "string",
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
      "qtyMilli": 0,
      "avgPriceCents": 0,
      "markCents": 0,
      "unrealizedCents": 0,
      "realizedCents": 0,
      "settledCents": 0,
      "settledToCents": 0,
      "hedgeFlag": "string",
      "greeks": {
        "delta": 0,
        "gamma": 0,
        "vegaPerPoint": 0,
        "thetaPerDay": 0
      },
      "adlLights": 0,
      "openedAt": "string"
    }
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
curl -X GET "https://crossly.net/api/v1/vault-markets/options/positions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/options/positions', {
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
    "https://crossly.net/api/v1/vault-markets/options/positions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/options/positions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/options/positions');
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

uri = URI('https://crossly.net/api/v1/vault-markets/options/positions')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/options/positions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketoptionposition](https://crossly.net/docs/ref-getvaultmarketoptionposition). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
