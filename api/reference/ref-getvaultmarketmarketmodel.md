<!-- Synced from https://crossly.net/docs/ref-getvaultmarketmarketmodel.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# How a book key trades: its liquidity tier (A continuous, B call auction every 15 minutes, C daily call, D listings only), the call collecting now with its indicative price and volume and nominal close, the next call, the LULD band and any limit state, pause or halt.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketmarketmodel](https://crossly.net/docs/ref-getvaultmarketmarketmodel)**, the always-current version.

## How a book key trades: its liquidity tier (A continuous, B call auction every 15 minutes, C daily call, D listings only), the call collecting now with its indicative price and volume and nominal close, the next call, the LULD band and any limit state, pause or halt.

**`GET https://crossly.net/api/v1/vault-markets/market-model/{bookKey}`** — How a book key trades: its liquidity tier (A continuous, B call auction every 15 minutes, C daily call, D listings only), the call collecting now with its indicative price and volume and nominal close, the next call, the LULD band and any limit state, pause or halt.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `bookKey` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bookKey` | string | yes |  |
| `tier` | string | yes | One of: `C` \| `A` \| `B` \| `D`. |
| `label` | string | yes |  |
| `explainer` | string | yes |  |
| `score` | number | no |  |
| `tierSince` | string | yes |  |
| `risk` | object | yes |  |
| `risk.leverage` | boolean | yes |  |
| `risk.shorts` | boolean | yes |  |
| `risk.markRisk` | boolean | yes |  |
| `mode` | string | yes | One of: `call` \| `continuous`. |
| `call` | object | no |  |
| `call.id` | string | yes |  |
| `call.kind` | string | yes | One of: `daily` \| `open` \| `buy_in` \| `sell_off` \| `reopen` \| `periodic`. |
| `call.opensAt` | string | yes |  |
| `call.closesAt` | string | yes | The published close; the real one is up to 5 s either side of it, at random. |
| `call.closeJitterSeconds` | number | yes |  |
| `call.indicativeCents` | number | no |  |
| `call.indicativeVolume` | number | no |  |
| `call.imbalanceSide` | string | no | One of: `buy` \| `sell`. |
| `call.indicativeAt` | string | no |  |
| `call.band` | object | no |  |
| `call.band.lowerCents` | number | yes |  |
| `call.band.upperCents` | number | yes |  |
| `upcoming` | GetVaultMarketMarketModelResponseUpcoming[] | yes |  |
| `upcoming.id` | string | yes |  |
| `upcoming.kind` | string | yes | One of: `daily` \| `open` \| `buy_in` \| `sell_off` \| `reopen` \| `periodic`. |
| `upcoming.opensAt` | string | yes |  |
| `upcoming.closesAt` | string | yes | The published close; the real one is up to 5 s either side of it, at random. |
| `upcoming.closeJitterSeconds` | number | yes |  |
| `upcoming.indicativeCents` | number | no |  |
| `upcoming.indicativeVolume` | number | no |  |
| `upcoming.imbalanceSide` | string | no | One of: `buy` \| `sell`. |
| `upcoming.indicativeAt` | string | no |  |
| `upcoming.band` | object | no |  |
| `upcoming.band.lowerCents` | number | yes |  |
| `upcoming.band.upperCents` | number | yes |  |
| `nextCall` | object | no |  |
| `nextCall.kind` | string | yes | One of: `daily` \| `open` \| `buy_in` \| `sell_off` \| `reopen` \| `periodic`. |
| `nextCall.closesAt` | string | yes |  |
| `luld` | object | no |  |
| `luld.referenceCents` | number | no |  |
| `luld.band` | object | no |  |
| `luld.band.referenceCents` | number | yes |  |
| `luld.band.bandBps` | number | yes |  |
| `luld.band.lowerCents` | number | yes |  |
| `luld.band.upperCents` | number | yes |  |
| `luld.opening` | boolean | yes |  |
| `luld.phase` | string | yes | One of: `limit` \| `paused` \| `normal`. |
| `luld.limitSince` | string | no |  |
| `luld.pausedUntil` | string | no |  |
| `halt` | object | no |  |
| `halt.reason` | string | yes |  |
| `halt.until` | string | no |  |

```json
{
  "bookKey": "string",
  "tier": "C",
  "label": "string",
  "explainer": "string",
  "score": 0,
  "tierSince": "string",
  "risk": {
    "leverage": true,
    "shorts": true,
    "markRisk": true
  },
  "mode": "call",
  "call": {
    "id": "string",
    "kind": "daily",
    "opensAt": "string",
    "closesAt": "string",
    "closeJitterSeconds": 0,
    "indicativeCents": 0,
    "indicativeVolume": 0,
    "imbalanceSide": "buy",
    "indicativeAt": "string",
    "band": {
      "lowerCents": 0,
      "upperCents": 0
    }
  },
  "upcoming": [
    {
      "id": "string",
      "kind": "daily",
      "opensAt": "string",
      "closesAt": "string",
      "closeJitterSeconds": 0,
      "indicativeCents": 0,
      "indicativeVolume": 0,
      "imbalanceSide": "buy",
      "indicativeAt": "string",
      "band": {
        "lowerCents": 0,
        "upperCents": 0
      }
    }
  ],
  "nextCall": {
    "kind": "daily",
    "closesAt": "string"
  },
  "luld": {
    "referenceCents": 0,
    "band": {
      "referenceCents": 0,
      "bandBps": 0,
      "lowerCents": 0,
      "upperCents": 0
    },
    "opening": true,
    "phase": "limit",
    "limitSince": "string",
    "pausedUntil": "string"
  },
  "halt": {
    "reason": "string",
    "until": "2024-01-01T00:00:00Z"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/market-model/{bookKey}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/market-model/{bookKey}', {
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
    "https://crossly.net/api/v1/vault-markets/market-model/{bookKey}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/market-model/{bookKey}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/market-model/{bookKey}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/market-model/{bookKey}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/market-model/{bookKey}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketmarketmodel](https://crossly.net/docs/ref-getvaultmarketmarketmodel). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
