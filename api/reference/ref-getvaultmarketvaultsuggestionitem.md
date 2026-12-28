<!-- Synced from https://crossly.net/docs/ref-getvaultmarketvaultsuggestionitem.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One inventory item: its vault suggestion, or in plain words why there is none (`status`: suggested, not_found, no_stock, not_matched, in_vault or no_market).

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketvaultsuggestionitem](https://crossly.net/docs/ref-getvaultmarketvaultsuggestionitem)**, the always-current version.

## One inventory item: its vault suggestion, or in plain words why there is none (`status`: suggested, not_found, no_stock, not_matched, in_vault or no_market).

**`GET https://crossly.net/api/v1/vault-markets/vault-suggestions/items/{id}`** — One inventory item: its vault suggestion, or in plain words why there is none (`status`: suggested, not_found, no_stock, not_matched, in_vault or no_market).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `inventoryItemId` | string | yes |  |
| `status` | string | yes | One of: `not_found` \| `suggested` \| `in_vault` \| `no_stock` \| `not_matched` \| `no_market`. |
| `message` | string | yes | Plain words: why it is or is not suggested. |
| `suggestion` | object | no |  |
| `suggestion.inventoryItemId` | string | yes |  |
| `suggestion.title` | string | no |  |
| `suggestion.imageUrl` | string | no |  |
| `suggestion.unitsToSend` | number | yes | Units of the item not yet in the vault. |
| `suggestion.bookKey` | string | yes |  |
| `suggestion.variantId` | string | yes |  |
| `suggestion.condition` | string | yes | The condition it would go into the vault as (the seller can change it when sending). |
| `suggestion.gradeKey` | string | no |  |
| `suggestion.market` | object | yes |  |
| `suggestion.market.tier` | string | yes | One of: `C` \| `A` \| `B` \| `D`. |
| `suggestion.market.tierLabel` | string | yes |  |
| `suggestion.market.markCents` | number | no |  |
| `suggestion.market.markQuality` | string | yes |  |
| `suggestion.market.bestBidCents` | number | no |  |
| `suggestion.market.bestAskCents` | number | no |  |
| `suggestion.market.spreadBps` | number | no |  |
| `suggestion.instantExit` | object | yes |  |
| `suggestion.instantExit.available` | boolean | yes |  |
| `suggestion.instantExit.priceCents` | number | no |  |
| `suggestion.instantExit.shareOfMarkBps` | number | no |  |
| `suggestion.instantExit.reason` | string | no |  |
| `suggestion.instantExit.line` | string | yes |  |
| `suggestion.listPriceCents` | number | no |  |
| `suggestion.exitVsListBps` | number | no |  |
| `suggestion.exitBasis` | string | no | One of: `mark` \| `list_price`. |
| `suggestion.daysListed` | number | no |  |
| `suggestion.vaultFee` | object | yes |  |
| `suggestion.vaultFee.sellNowFeeBps` | number | yes |  |
| `suggestion.vaultFee.sellNowFeeCents` | number | no |  |
| `suggestion.vaultFee.listFeeBps` | number | yes |  |
| `suggestion.vaultFee.storageCentsPerMonth` | number | yes |  |
| `suggestion.vaultFee.netNowCents` | number | no | The best bid less the sell-now fee, null without a bid. |
| `suggestion.vaultFee.line` | string | yes |  |
| `suggestion.score` | number | yes |  |
| `suggestion.strength` | string | yes | One of: `strong` \| `good` \| `worth_a_look`. |
| `suggestion.parts` | object | yes |  |
| `suggestion.parts.tier` | number | yes |  |
| `suggestion.parts.exitVsList` | number | yes |  |
| `suggestion.parts.spread` | number | yes |  |
| `suggestion.parts.daysListed` | number | yes |  |
| `suggestion.reasons` | string[] | yes |  |
| `suggestion.marketPath` | string | yes | Where the market lives on the web (the buyer-side market page). |
| `suggestion.fractionalize` | object | no | Round 13: a high-value item on a reliable A/B market could be fractionalized into Vault Shares once vaulted. |
| `suggestion.fractionalize.estimatedShares` | number | yes |  |
| `suggestion.fractionalize.estimatedPriceCents` | number | yes |  |
| `suggestion.fractionalize.maxRetainedShares` | number | yes | The most the owner may keep. |
| `suggestion.fractionalize.line` | string | yes |  |
| `suggestion.fractionalize.path` | string | yes |  |

```json
{
  "inventoryItemId": "string",
  "status": "not_found",
  "message": "string",
  "suggestion": {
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
curl -X GET "https://crossly.net/api/v1/vault-markets/vault-suggestions/items/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/vault-suggestions/items/{id}', {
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
    "https://crossly.net/api/v1/vault-markets/vault-suggestions/items/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/vault-suggestions/items/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/vault-suggestions/items/{id}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/vault-suggestions/items/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/vault-suggestions/items/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketvaultsuggestionitem](https://crossly.net/docs/ref-getvaultmarketvaultsuggestionitem). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
