<!-- Synced from https://crossly.net/docs/ref-getvaultmarketdcmoptionsinput.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Options inputs for an index (indexes only, never a single item): Crossly realised volatility (raw and Geltner-desmoothed, from weekly returns), the forward (the partner future mark, else the Crossly close), Black-76 greeks on a strike x expiry grid and on every option the partner lists on the index. Model inputs, not quotes.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketdcmoptionsinput](https://crossly.net/docs/ref-getvaultmarketdcmoptionsinput)**, the always-current version.

## Options inputs for an index (indexes only, never a single item): Crossly realised volatility (raw and Geltner-desmoothed, from weekly returns), the forward (the partner future mark, else the Crossly close), Black-76 greeks on a strike x expiry grid and on every option the partner lists on the index. Model inputs, not quotes.

**`GET https://crossly.net/api/v1/vault-markets/dcm/options-inputs/{slug}`** — Options inputs for an index (indexes only, never a single item): Crossly realised volatility (raw and Geltner-desmoothed, from weekly returns), the forward (the partner future mark, else the Crossly close), Black-76 greeks on a strike x expiry grid and on every option the partner lists on the index. Model inputs, not quotes.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `label` | string | yes |  |
| `derived` | boolean | yes |  |
| `index` | string | yes |  |
| `dcm` | string | no |  |
| `vol` | object | yes |  |
| `vol.volBps` | number | no |  |
| `vol.basis` | string | no | One of: `raw` \| `desmoothed`. |
| `vol.annualisedVolBps` | number | no |  |
| `vol.desmoothedVolBps` | number | no |  |
| `vol.desmoothingPhi` | number | no |  |
| `vol.n` | number | yes |  |
| `vol.insufficient` | boolean | yes |  |
| `vol.reason` | string | no |  |
| `vol.firstWeek` | string | no |  |
| `vol.lastWeek` | string | no |  |
| `forward` | object | yes |  |
| `forward.value` | number | no |  |
| `forward.source` | string | yes | One of: `none` \| `partner_mark` \| `crossly_close`. |
| `forward.symbol` | string | no |  |
| `rateBps` | number | yes |  |
| `grid` | GetVaultMarketDcmOptionsInputResponseGrid[] | yes |  |
| `grid.expiryDays` | number | yes |  |
| `grid.strikePct` | number | yes |  |
| `grid.strike` | number | yes |  |
| `grid.sdMoveBps` | number | yes | One-standard-deviation move to expiry, in bps of the forward. |
| `grid.call` | object | no |  |
| `grid.call.price` | number | yes |  |
| `grid.call.delta` | number | yes |  |
| `grid.call.gamma` | number | yes |  |
| `grid.call.vega` | number | yes | Per 1 volatility point (1%). |
| `grid.call.theta` | number | yes | Per calendar day. |
| `grid.put` | object | no |  |
| `grid.put.price` | number | yes |  |
| `grid.put.delta` | number | yes |  |
| `grid.put.gamma` | number | yes |  |
| `grid.put.vega` | number | yes | Per 1 volatility point (1%). |
| `grid.put.theta` | number | yes | Per calendar day. |
| `listed` | GetVaultMarketDcmOptionsInputResponseListed[] | yes |  |
| `listed.symbol` | string | yes |  |
| `listed.optionType` | string | no | One of: `put` \| `call`. |
| `listed.strike` | number | no |  |
| `listed.expiry` | string | no |  |
| `listed.underlying` | string | no |  |
| `listed.greeks` | object | no |  |
| `listed.greeks.price` | number | yes |  |
| `listed.greeks.delta` | number | yes |  |
| `listed.greeks.gamma` | number | yes |  |
| `listed.greeks.vega` | number | yes | Per 1 volatility point (1%). |
| `listed.greeks.theta` | number | yes | Per calendar day. |
| `asOf` | string | yes |  |

```json
{
  "label": "string",
  "derived": true,
  "index": "string",
  "dcm": "string",
  "vol": {
    "volBps": 0,
    "basis": "raw",
    "annualisedVolBps": 0,
    "desmoothedVolBps": 0,
    "desmoothingPhi": 0,
    "n": 0,
    "insufficient": true,
    "reason": "string",
    "firstWeek": "string",
    "lastWeek": "string"
  },
  "forward": {
    "value": 0,
    "source": "none",
    "symbol": "string"
  },
  "rateBps": 0,
  "grid": [
    {
      "expiryDays": 0,
      "strikePct": 0,
      "strike": 0,
      "sdMoveBps": 0,
      "call": {
        "price": 0,
        "delta": 0,
        "gamma": 0,
        "vega": 0,
        "theta": 0
      },
      "put": {
        "price": 0,
        "delta": 0,
        "gamma": 0,
        "vega": 0,
        "theta": 0
      }
    }
  ],
  "listed": [
    {
      "symbol": "string",
      "optionType": "put",
      "strike": 0,
      "expiry": "string",
      "underlying": "string",
      "greeks": {
        "price": 0,
        "delta": 0,
        "gamma": 0,
        "vega": 0,
        "theta": 0
      }
    }
  ],
  "asOf": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/dcm/options-inputs/{slug}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/dcm/options-inputs/{slug}', {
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
    "https://crossly.net/api/v1/vault-markets/dcm/options-inputs/{slug}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/dcm/options-inputs/{slug}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/dcm/options-inputs/{slug}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/dcm/options-inputs/{slug}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/dcm/options-inputs/{slug}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketdcmoptionsinput](https://crossly.net/docs/ref-getvaultmarketdcmoptionsinput). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
