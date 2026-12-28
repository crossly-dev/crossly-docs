<!-- Synced from https://crossly.net/docs/ref-getweb3staking.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your CBX stake: what is locked, its tier, the tier ladder and your past positions.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3staking](https://crossly.net/docs/ref-getweb3staking)**, the always-current version.

## Your CBX stake: what is locked, its tier, the tier ladder and your past positions.

**`GET https://crossly.net/api/v1/web3/staking`** — Your CBX stake: what is locked, its tier, the tier ladder and your past positions.

A stake locks EARNED CBX; it moves nothing and pays no yield. Each tier buys a withdrawal-fee discount and an earn-rate boost on future purchases, and has a cooldown before an unstake releases.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.decimals` | number | yes |  |
| `data.balanceBaseUnits` | string | yes |  |
| `data.history` | GetWeb3StakingResponseDataHistory[] | yes |  |
| `data.history.id` | string | yes |  |
| `data.history.status` | string | yes |  |
| `data.history.baseUnits` | string | yes |  |
| `data.history.tierSlug` | string | yes |  |
| `data.history.feeDiscountBps` | number | yes |  |
| `data.history.earnBoostBps` | number | yes |  |
| `data.history.stakedAt` | string | yes |  |
| `data.history.unstakeRequestedAt` | string | no |  |
| `data.history.unlocksAt` | string | no |  |
| `data.stakedBaseUnits` | string | yes |  |
| `data.availableBaseUnits` | string | yes |  |
| `data.tierSlug` | string | no |  |
| `data.feeDiscountBps` | number | yes |  |
| `data.earnBoostBps` | number | yes |  |
| `data.status` | string | no |  |
| `data.unlocksAt` | string | no |  |
| `data.tiers` | GetWeb3StakingResponseDataTiers[] | yes |  |
| `data.tiers.slug` | string | yes |  |
| `data.tiers.label` | string | yes |  |
| `data.tiers.minBaseUnits` | string | yes |  |
| `data.tiers.feeDiscountBps` | number | yes |  |
| `data.tiers.earnBoostBps` | number | yes |  |
| `data.tiers.cooldownDays` | number | yes |  |
| `data.tiers.perks` | string[] | yes |  |

```json
{
  "data": {
    "decimals": 0,
    "balanceBaseUnits": "string",
    "history": [
      {
        "id": "string",
        "status": "string",
        "baseUnits": "string",
        "tierSlug": "string",
        "feeDiscountBps": 0,
        "earnBoostBps": 0,
        "stakedAt": "string",
        "unstakeRequestedAt": "string",
        "unlocksAt": "string"
      }
    ],
    "stakedBaseUnits": "string",
    "availableBaseUnits": "string",
    "tierSlug": "string",
    "feeDiscountBps": 0,
    "earnBoostBps": 0,
    "status": "string",
    "unlocksAt": "string",
    "tiers": [
      {
        "slug": "string",
        "label": "string",
        "minBaseUnits": "string",
        "feeDiscountBps": 0,
        "earnBoostBps": 0,
        "cooldownDays": 0,
        "perks": [
          "string"
        ]
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/web3/staking" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/staking', {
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
    "https://crossly.net/api/v1/web3/staking",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/staking", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/staking');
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

uri = URI('https://crossly.net/api/v1/web3/staking')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/staking"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3staking](https://crossly.net/docs/ref-getweb3staking). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
