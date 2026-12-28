<!-- Synced from https://crossly.net/docs/ref-createfundingpoolstake.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Stake earned CBX into the funding pool. Refused, with the reason, until the pool is live and staking is open.

> Read this page on crossly.net: **[crossly.net/docs/ref-createfundingpoolstake](https://crossly.net/docs/ref-createfundingpoolstake)**, the always-current version.

## Stake earned CBX into the funding pool. Refused, with the reason, until the pool is live and staking is open.

**`POST https://crossly.net/api/v1/funding/pool/stake`** — Stake earned CBX into the funding pool. Refused, with the reason, until the pool is live and staking is open.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `baseUnits` | string | yes |  |
| `acceptedDisclosure` | boolean | yes |  |
| `idempotencyKey` | string | yes |  |
| `lockupDays` |  | no |  |

```json
{
  "baseUnits": "string",
  "acceptedDisclosure": true,
  "idempotencyKey": "string",
  "lockupDays": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.duplicate` | boolean | yes |  |
| `data.view` | object | yes |  |
| `data.view.pool` | object | yes |  |
| `data.view.message` | string | yes |  |
| `data.view.disclosure` | string[] | yes |  |
| `data.view.apyBps` | number | no |  |
| `data.view.apyWindowDays` | number | yes |  |
| `data.view.lockupOptions` | number[] | yes |  |
| `data.view.position` | object | no |  |
| `data.view.unstakeRequests` | FundingPoolResponseDataUnstakeRequests[] | yes |  |
| `data.view.history` | FundingPoolResponseDataHistory[] | yes |  |
| `data.view.waitlist` | object | no |  |

```json
{
  "data": {
    "duplicate": true,
    "view": {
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
curl -X POST "https://crossly.net/api/v1/funding/pool/stake" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"baseUnits":"string","acceptedDisclosure":true,"idempotencyKey":"string","lockupDays":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/funding/pool/stake', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"baseUnits":"string","acceptedDisclosure":true,"idempotencyKey":"string","lockupDays":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/funding/pool/stake",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"baseUnits": "string", "acceptedDisclosure": True, "idempotencyKey": "string", "lockupDays": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/funding/pool/stake", strings.NewReader(`{"baseUnits":"string","acceptedDisclosure":true,"idempotencyKey":"string","lockupDays":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/funding/pool/stake');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"baseUnits":"string","acceptedDisclosure":true,"idempotencyKey":"string","lockupDays":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/funding/pool/stake')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"baseUnits":"string","acceptedDisclosure":true,"idempotencyKey":"string","lockupDays":{}}'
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
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"baseUnits\":\"string\",\"acceptedDisclosure\":true,\"idempotencyKey\":\"string\",\"lockupDays\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createfundingpoolstake](https://crossly.net/docs/ref-createfundingpoolstake). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
