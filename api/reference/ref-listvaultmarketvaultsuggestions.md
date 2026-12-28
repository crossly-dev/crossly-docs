<!-- Synced from https://crossly.net/docs/ref-listvaultmarketvaultsuggestions.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What to send to the vault: your inventory items whose book key has a liquid vault market (tier A, B or C), best first. Each has a score (0 to 100) and its reasons, the market (tier, mark and its quality, best bid, best vault ask, spread), Instant Exit now, your list price, days listed without selling, and the vault fee. `meta.summary` counts what was left out and why. Inform only; send with POST /api/v1/vault-markets/supply/send.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketvaultsuggestions](https://crossly.net/docs/ref-listvaultmarketvaultsuggestions)**, the always-current version.

## What to send to the vault: your inventory items whose book key has a liquid vault market (tier A, B or C), best first. Each has a score (0 to 100) and its reasons, the market (tier, mark and its quality, best bid, best vault ask, spread), Instant Exit now, your list price, days listed without selling, and the vault fee. `meta.summary` counts what was left out and why. Inform only; send with POST /api/v1/vault-markets/supply/send.

**`GET https://crossly.net/api/v1/vault-markets/vault-suggestions`** — What to send to the vault: your inventory items whose book key has a liquid vault market (tier A, B or C), best first. Each has a score (0 to 100) and its reasons, the market (tier, mark and its quality, best bid, best vault ask, spread), Instant Exit now, your list price, days listed without selling, and the vault fee. `meta.summary` counts what was left out and why. Inform only; send with POST /api/v1/vault-markets/supply/send.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketVaultSuggestionsItem[] | yes | The rows. |
| `data.inventoryItemId` | string | yes |  |
| `data.title` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.unitsToSend` | number | yes | Units of the item not yet in the vault. |
| `data.bookKey` | string | yes |  |
| `data.variantId` | string | yes |  |
| `data.condition` | string | yes | The condition it would go into the vault as (the seller can change it when sending). |
| `data.gradeKey` | string | no |  |
| `data.market` | object | yes |  |
| `data.market.tier` | string | yes | One of: `C` \| `A` \| `B` \| `D`. |
| `data.market.tierLabel` | string | yes |  |
| `data.market.markCents` | number | no |  |
| `data.market.markQuality` | string | yes |  |
| `data.market.bestBidCents` | number | no |  |
| `data.market.bestAskCents` | number | no |  |
| `data.market.spreadBps` | number | no |  |
| `data.instantExit` | object | yes |  |
| `data.instantExit.available` | boolean | yes |  |
| `data.instantExit.priceCents` | number | no |  |
| `data.instantExit.shareOfMarkBps` | number | no |  |
| `data.instantExit.reason` | string | no |  |
| `data.instantExit.line` | string | yes |  |
| `data.listPriceCents` | number | no |  |
| `data.exitVsListBps` | number | no |  |
| `data.exitBasis` | string | no | One of: `mark` \| `list_price`. |
| `data.daysListed` | number | no |  |
| `data.vaultFee` | object | yes |  |
| `data.vaultFee.sellNowFeeBps` | number | yes |  |
| `data.vaultFee.sellNowFeeCents` | number | no |  |
| `data.vaultFee.listFeeBps` | number | yes |  |
| `data.vaultFee.storageCentsPerMonth` | number | yes |  |
| `data.vaultFee.netNowCents` | number | no | The best bid less the sell-now fee, null without a bid. |
| `data.vaultFee.line` | string | yes |  |
| `data.score` | number | yes |  |
| `data.strength` | string | yes | One of: `strong` \| `good` \| `worth_a_look`. |
| `data.parts` | object | yes |  |
| `data.parts.tier` | number | yes |  |
| `data.parts.exitVsList` | number | yes |  |
| `data.parts.spread` | number | yes |  |
| `data.parts.daysListed` | number | yes |  |
| `data.reasons` | string[] | yes |  |
| `data.marketPath` | string | yes | Where the market lives on the web (the buyer-side market page). |
| `data.fractionalize` | object | no | Round 13: a high-value item on a reliable A/B market could be fractionalized into Vault Shares once vaulted. |
| `data.fractionalize.estimatedShares` | number | yes |  |
| `data.fractionalize.estimatedPriceCents` | number | yes |  |
| `data.fractionalize.maxRetainedShares` | number | yes | The most the owner may keep. |
| `data.fractionalize.line` | string | yes |  |
| `data.fractionalize.path` | string | yes |  |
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
      "inventoryItemId": "string",
      "title": "string",
      "imageUrl": "string",
      "unitsToSend": 0,
      "bookKey": "string",
      "variantId": "string",
      "condition": "string",
      "gradeKey": "string",
      "market": {
        "tier": "C",
        "tierLabel": "string",
        "markCents": 0,
        "markQuality": "string",
        "bestBidCents": 0,
        "bestAskCents": 0,
        "spreadBps": 0
      },
      "instantExit": {
        "available": true,
        "priceCents": 0,
        "shareOfMarkBps": 0,
        "reason": "string",
        "line": "string"
      },
      "listPriceCents": 0,
      "exitVsListBps": 0,
      "exitBasis": "mark",
      "daysListed": 0,
      "vaultFee": {
        "sellNowFeeBps": 0,
        "sellNowFeeCents": 0,
        "listFeeBps": 0,
        "storageCentsPerMonth": 0,
        "netNowCents": 0,
        "line": "string"
      },
      "score": 0,
      "strength": "strong",
      "parts": {
        "tier": 0,
        "exitVsList": 0,
        "spread": 0,
        "daysListed": 0
      },
      "reasons": [
        "string"
      ],
      "marketPath": "string",
      "fractionalize": {
        "estimatedShares": 0,
        "estimatedPriceCents": 0,
        "maxRetainedShares": 0,
        "line": "string",
        "path": "string"
      }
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
curl -X GET "https://crossly.net/api/v1/vault-markets/vault-suggestions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/vault-suggestions', {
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
    "https://crossly.net/api/v1/vault-markets/vault-suggestions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/vault-suggestions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/vault-suggestions');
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

uri = URI('https://crossly.net/api/v1/vault-markets/vault-suggestions')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/vault-suggestions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketvaultsuggestions](https://crossly.net/docs/ref-listvaultmarketvaultsuggestions). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
