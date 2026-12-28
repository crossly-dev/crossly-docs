<!-- Synced from https://crossly.net/docs/ref-getweb3balance.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Every CBX you have, in one read, with the three balances kept apart.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3balance](https://crossly.net/docs/ref-getweb3balance)**, the always-current version.

## Every CBX you have, in one read, with the three balances kept apart.

**`GET https://crossly.net/api/v1/web3/balances`** — Every CBX you have, in one read, with the three balances kept apart.

`credit`: EARNED (withdrawable once matured; `withdrawableBaseUnits` is earned minus anything staked) and GRANTED (in-platform spend only, never withdrawable). `connected`: headroom on your connected-wallet delegation, a ceiling on what Crossly may pull, never a balance. `wallets`: each linked wallet with its own on-chain CBX (`status` read / not_solana / not_live / unavailable). `totals.allBaseUnits` is credit + wallets and never adds the delegation headroom. Amounts are base-unit strings (`decimals`).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.available` | boolean | yes | False while CBX is not provisioned on this deployment; `reason` says why. |
| `data.reason` | string | no |  |
| `data.decimals` | number | yes |  |
| `data.chainLive` | boolean | yes | A CBX mint exists, so wallets can hold it. |
| `data.credit` | object | yes | Platform-held CBX: EARNED (withdrawable once matured, minus anything staked) and GRANTED (spend-only). |
| `data.credit.earnedBaseUnits` | string | yes |  |
| `data.credit.stakedBaseUnits` | string | yes |  |
| `data.credit.withdrawableBaseUnits` | string | yes |  |
| `data.credit.grantedBaseUnits` | string | yes |  |
| `data.credit.fundingRestrictedBaseUnits` | string | yes | Crossly Funding CBX: spendable only on the approved uses of your funding line, never withdrawn. |
| `data.connected` | object | yes | CONNECTED: headroom on the delegation over your own wallet. A ceiling on what we may pull, not a balance. |
| `data.connected.headroomBaseUnits` | string | yes |  |
| `data.wallets` | GetWeb3BalanceResponseDataWallets[] | yes |  |
| `data.wallets.walletId` | string | yes |  |
| `data.wallets.family` | string | yes | One of: `solana` \| `evm`. |
| `data.wallets.address` | string | yes |  |
| `data.wallets.label` | string | no |  |
| `data.wallets.isCrosslyWallet` | boolean | yes |  |
| `data.wallets.heldBaseUnits` | string | no |  |
| `data.wallets.status` | string | yes | One of: `unavailable` \| `read` \| `not_live` \| `not_solana`. |
| `data.wallets.withdrawalAddress` | boolean | yes |  |
| `data.wallets.delegationHeadroomBaseUnits` | string | no |  |
| `data.wallets.native` | object[] | yes |  |
| `data.totals` | object | yes |  |
| `data.totals.creditBaseUnits` | string | yes | EARNED + GRANTED: CBX Crossly holds for you. |
| `data.totals.walletsBaseUnits` | string | yes | Sum of every linked wallet's own on-chain CBX that could be read. |
| `data.totals.allBaseUnits` | string | yes | Credit + wallets: every CBX that is yours or yours to spend. CONNECTED headroom is never added (it is permission over wallet tokens already counted). |
| `data.totals.spendableBaseUnits` | string | yes | What a Crossly checkout could draw, in planSpend order: granted, then earned (unstaked), then connected headroom. |
| `data.totals.unreadWallets` | number | yes | Wallets whose CBX could not be read, so the wallet total is a floor. |

```json
{
  "data": {
    "available": true,
    "reason": "string",
    "decimals": 0,
    "chainLive": true,
    "credit": {
      "earnedBaseUnits": "string",
      "stakedBaseUnits": "string",
      "withdrawableBaseUnits": "string",
      "grantedBaseUnits": "string",
      "fundingRestrictedBaseUnits": "string"
    },
    "connected": {
      "headroomBaseUnits": "string"
    },
    "wallets": [
      {
        "walletId": "string",
        "family": "solana",
        "address": "string",
        "label": "string",
        "isCrosslyWallet": true,
        "heldBaseUnits": "string",
        "status": "unavailable",
        "withdrawalAddress": true,
        "delegationHeadroomBaseUnits": "string",
        "native": [
          {}
        ]
      }
    ],
    "totals": {
      "creditBaseUnits": "string",
      "walletsBaseUnits": "string",
      "allBaseUnits": "string",
      "spendableBaseUnits": "string",
      "unreadWallets": 0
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
curl -X GET "https://crossly.net/api/v1/web3/balances" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/balances', {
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
    "https://crossly.net/api/v1/web3/balances",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/balances", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/balances');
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

uri = URI('https://crossly.net/api/v1/web3/balances')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/balances"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3balance](https://crossly.net/docs/ref-getweb3balance). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
