<!-- Synced from https://crossly.net/docs/ref-listwalletdefaults.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your default wallet per purpose (royalties, deploys, drops, game rewards, staking, CBX withdrawals), with per-collection and per-game overrides and what each resolves to today.

> Read this page on crossly.net: **[crossly.net/docs/ref-listwalletdefaults](https://crossly.net/docs/ref-listwalletdefaults)**, the always-current version.

## Your default wallet per purpose (royalties, deploys, drops, game rewards, staking, CBX withdrawals), with per-collection and per-game overrides and what each resolves to today.

**`GET https://crossly.net/api/v1/wallet/defaults`** — Your default wallet per purpose (royalties, deploys, drops, game rewards, staking, CBX withdrawals), with per-collection and per-game overrides and what each resolves to today.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWalletDefaultsItem[] | yes | The rows. |
| `data.purpose` | string | yes | One of: `holder_perks` \| `staking` \| `creator_royalties` \| `collection_deploy` \| `drop_receive` \| `game_rewards` \| `cbx_withdrawals` \| `store_selling` \| `store_proceeds` \| `property` \| `vault_receipts` \| `nft_import` \| `buyer_receive`. |
| `data.label` | string | yes |  |
| `data.help` | string | yes |  |
| `data.families` | ListWalletDefaultsItemFamiliesItem[] | yes |  |
| `data.refKinds` | ListWalletDefaultsItemRefKindsItem[] | yes |  |
| `data.stored` | string | yes | Where the choice is kept: `cbx_subject` rows are changed through the CBX withdrawal link, not here. |
| `data.resolved` | object | no | What resolves today (the stored choice, the only wallet, the Crossly wallet), or null = none. |
| `data.resolved.source` | string | yes | One of: `default` \| `override` \| `store_default` \| `store_oldest` \| `only_wallet` \| `crossly_wallet` \| `cbx_subject`. |
| `data.resolved.label` | string | no |  |
| `data.resolved.address` | string | yes |  |
| `data.resolved.family` | string | yes | One of: `solana` \| `evm`. |
| `data.resolved.walletId` | string | yes |  |
| `data.resolved.isCrosslyWallet` | boolean | yes |  |
| `data.storedWalletId` | string | no | The explicitly stored default (null = falling back). |
| `data.overrides` | ListWalletDefaultsItemOverrides[] | yes |  |
| `data.overrides.refKind` | string | yes | One of: `game` \| `collection`. |
| `data.overrides.refKey` | string | yes |  |
| `data.overrides.walletId` | string | yes |  |
| `data.overrides.updatedAt` | string | yes |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "purpose": "holder_perks",
      "label": "string",
      "help": "string",
      "families": [
        "solana"
      ],
      "refKinds": [
        "game"
      ],
      "stored": "string",
      "resolved": {
        "source": "default",
        "label": "string",
        "address": "string",
        "family": "solana",
        "walletId": "string",
        "isCrosslyWallet": true
      },
      "storedWalletId": "string",
      "overrides": [
        {
          "refKind": "game",
          "refKey": "string",
          "walletId": "string",
          "updatedAt": "string"
        }
      ]
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/wallet/defaults" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/wallet/defaults', {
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
    "https://crossly.net/api/v1/wallet/defaults",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/wallet/defaults", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/wallet/defaults');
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

uri = URI('https://crossly.net/api/v1/wallet/defaults')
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
    .uri(URI.create("https://crossly.net/api/v1/wallet/defaults"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listwalletdefaults](https://crossly.net/docs/ref-listwalletdefaults). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
