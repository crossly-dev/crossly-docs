<!-- Synced from https://crossly.net/docs/ref-getfundingpool.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Crossly Funding pool: live or not and why (no token yet, no pool, no price, no capacity), capacity, utilisation, the reserve, and the uses and suppliers it allows.

> Read this page on crossly.net: **[crossly.net/docs/ref-getfundingpool](https://crossly.net/docs/ref-getfundingpool)**, the always-current version.

## The Crossly Funding pool: live or not and why (no token yet, no pool, no price, no capacity), capacity, utilisation, the reserve, and the uses and suppliers it allows.

**`GET https://crossly.net/api/v1/funding/pool`** — The Crossly Funding pool: live or not and why (no token yet, no pool, no price, no capacity), capacity, utilisation, the reserve, and the uses and suppliers it allows.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.live` | boolean | yes |  |
| `data.reason` | string | no | Why it is not live; null when live. One of: `no_mint` \| `no_pool` \| `no_price` \| `no_capacity`. |
| `data.capacityCents` | number | yes | What can be lent right now (cents at the 24h floor rate, net of the reserve and the utilisation cap). |
| `data.lineCapCents` | number | yes | The most one line can be sized to (cents). |
| `data.poolValueCents` | number | yes | Pool value: the drawable tokens at the floor rate (cents). |
| `data.outstandingCents` | number | yes | Principal out on every line (cents, the engine's own ledger). |
| `data.utilisationBps` | number | yes | outstanding / (outstanding + pool value), bps. |
| `data.reserveRatioBps` | number | yes |  |
| `data.maxUtilisationBps` | number | yes |  |
| `data.defaultReserveCents` | number | yes | Provision against default on what is outstanding (cents, shown, never lent). |
| `data.sourceLabel` | string | yes | Where the money comes from, in words. |
| `data.stakingOpen` | boolean | yes | Staker deposits accepted (live AND an operator enabled staker shares). |
| `data.drawableBaseUnits` | string | yes | The drawable base units, as a decimal string (bigint over JSON). |
| `data.stakedBaseUnits` | string | yes | Staked base units held by the pool, as a decimal string. |
| `data.allowedUses` | string[] | no | Uses the pool allows platform-wide (null = all). |
| `data.supplierAllowlist` | string[] | no | Suppliers the pool allows (null = any that accepts funding). |
| `data.centsPerToken` | number | no | The rate used (cents per whole token, the 24h floor); null without one. |
| `data.asOf` | string | yes |  |

```json
{
  "data": {
    "live": true,
    "reason": "no_mint",
    "capacityCents": 0,
    "lineCapCents": 0,
    "poolValueCents": 0,
    "outstandingCents": 0,
    "utilisationBps": 0,
    "reserveRatioBps": 0,
    "maxUtilisationBps": 0,
    "defaultReserveCents": 0,
    "sourceLabel": "string",
    "stakingOpen": true,
    "drawableBaseUnits": "string",
    "stakedBaseUnits": "string",
    "allowedUses": [
      "string"
    ],
    "supplierAllowlist": [
      "string"
    ],
    "centsPerToken": 0,
    "asOf": "string"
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
curl -X GET "https://crossly.net/api/v1/funding/pool" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/funding/pool', {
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
    "https://crossly.net/api/v1/funding/pool",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/funding/pool", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/funding/pool');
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

uri = URI('https://crossly.net/api/v1/funding/pool')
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
    .uri(URI.create("https://crossly.net/api/v1/funding/pool"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getfundingpool](https://crossly.net/docs/ref-getfundingpool). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
