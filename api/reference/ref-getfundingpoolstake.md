<!-- Synced from https://crossly.net/docs/ref-getfundingpoolstake.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your position in the funding pool, the trailing APY reading (never a promise), lockup, unstake queue, history and the risk disclosure.

> Read this page on crossly.net: **[crossly.net/docs/ref-getfundingpoolstake](https://crossly.net/docs/ref-getfundingpoolstake)**, the always-current version.

## Your position in the funding pool, the trailing APY reading (never a promise), lockup, unstake queue, history and the risk disclosure.

**`GET https://crossly.net/api/v1/funding/pool/stake`** — Your position in the funding pool, the trailing APY reading (never a promise), lockup, unstake queue, history and the risk disclosure.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.pool` | object | yes |  |
| `data.pool.live` | boolean | yes |  |
| `data.pool.reason` | string | no | Why it is not live; null when live. One of: `no_mint` \| `no_pool` \| `no_price` \| `no_capacity`. |
| `data.pool.capacityCents` | number | yes | What can be lent right now (cents at the 24h floor rate, net of the reserve and the utilisation cap). |
| `data.pool.lineCapCents` | number | yes | The most one line can be sized to (cents). |
| `data.pool.poolValueCents` | number | yes | Pool value: the drawable tokens at the floor rate (cents). |
| `data.pool.outstandingCents` | number | yes | Principal out on every line (cents, the engine's own ledger). |
| `data.pool.utilisationBps` | number | yes | outstanding / (outstanding + pool value), bps. |
| `data.pool.reserveRatioBps` | number | yes |  |
| `data.pool.maxUtilisationBps` | number | yes |  |
| `data.pool.defaultReserveCents` | number | yes | Provision against default on what is outstanding (cents, shown, never lent). |
| `data.pool.sourceLabel` | string | yes | Where the money comes from, in words. |
| `data.pool.stakingOpen` | boolean | yes | Staker deposits accepted (live AND an operator enabled staker shares). |
| `data.pool.drawableBaseUnits` | string | yes | The drawable base units, as a decimal string (bigint over JSON). |
| `data.pool.stakedBaseUnits` | string | yes | Staked base units held by the pool, as a decimal string. |
| `data.pool.allowedUses` | string[] | no | Uses the pool allows platform-wide (null = all). |
| `data.pool.supplierAllowlist` | string[] | no | Suppliers the pool allows (null = any that accepts funding). |
| `data.pool.centsPerToken` | number | no | The rate used (cents per whole token, the 24h floor); null without one. |
| `data.pool.asOf` | string | yes |  |
| `data.message` | string | yes |  |
| `data.disclosure` | string[] | yes |  |
| `data.apyBps` | number | no |  |
| `data.apyWindowDays` | number | yes |  |
| `data.lockupOptions` | number[] | yes |  |
| `data.position` | object | no |  |
| `data.position.shares` | string | yes |  |
| `data.position.principalBaseUnits` | string | yes |  |
| `data.position.lockupDays` | number | yes |  |
| `data.position.lockedUntil` | string | no |  |
| `data.position.createdAt` | string | yes |  |
| `data.unstakeRequests` | FundingPoolResponseDataUnstakeRequests[] | yes |  |
| `data.unstakeRequests.id` | string | yes |  |
| `data.unstakeRequests.shares` | string | yes |  |
| `data.unstakeRequests.status` | string | yes | One of: `cancelled` \| `queued` \| `paid`. |
| `data.unstakeRequests.requestedAt` | string | yes |  |
| `data.unstakeRequests.paidBaseUnits` | string | no |  |
| `data.unstakeRequests.paidAt` | string | no |  |
| `data.history` | FundingPoolResponseDataHistory[] | yes |  |
| `data.history.id` | string | yes |  |
| `data.history.kind` | string | yes | One of: `treasury_allocation` \| `dao_allocation` \| `allocation_release` \| `draw_out` \| `staker_deposit` \| `staker_withdrawal` \| `repayment_in` \| `interest_in` \| `default_loss`. |
| `data.history.deltaBaseUnits` | string | yes |  |
| `data.history.memo` | string | no |  |
| `data.history.createdAt` | string | yes |  |
| `data.waitlist` | object | no |  |
| `data.waitlist.position` | number | yes |  |
| `data.waitlist.joinedAt` | string | yes |  |

```json
{
  "data": {
    "pool": {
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
    },
    "message": "string",
    "disclosure": [
      "string"
    ],
    "apyBps": 0,
    "apyWindowDays": 0,
    "lockupOptions": [
      0
    ],
    "position": {
      "shares": "string",
      "principalBaseUnits": "string",
      "lockupDays": 0,
      "lockedUntil": "string",
      "createdAt": "string"
    },
    "unstakeRequests": [
      {
        "id": "string",
        "shares": "string",
        "status": "cancelled",
        "requestedAt": "string",
        "paidBaseUnits": "string",
        "paidAt": "string"
      }
    ],
    "history": [
      {
        "id": "string",
        "kind": "treasury_allocation",
        "deltaBaseUnits": "string",
        "memo": "string",
        "createdAt": "string"
      }
    ],
    "waitlist": {
      "position": 0,
      "joinedAt": "string"
    }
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
curl -X GET "https://crossly.net/api/v1/funding/pool/stake" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/funding/pool/stake', {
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
    "https://crossly.net/api/v1/funding/pool/stake",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/funding/pool/stake", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/funding/pool/stake');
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

uri = URI('https://crossly.net/api/v1/funding/pool/stake')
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
    .uri(URI.create("https://crossly.net/api/v1/funding/pool/stake"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getfundingpoolstake](https://crossly.net/docs/ref-getfundingpoolstake). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
