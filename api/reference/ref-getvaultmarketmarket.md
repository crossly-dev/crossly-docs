<!-- Synced from https://crossly.net/docs/ref-getvaultmarketmarket.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One book key (variantId:condition:gradeKey): its mark and history, lending depth and borrow rate, open interest and live auctions.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketmarket](https://crossly.net/docs/ref-getvaultmarketmarket)**, the always-current version.

## One book key (variantId:condition:gradeKey): its mark and history, lending depth and borrow rate, open interest and live auctions.

**`GET https://crossly.net/api/v1/vault-markets/market`** — One book key (variantId:condition:gradeKey): its mark and history, lending depth and borrow rate, open interest and live auctions.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `mark` | object | yes |  |
| `mark.bookKey` | string | yes |  |
| `mark.markCents` | number | no |  |
| `mark.source` | string | yes | One of: `none` \| `ask` \| `mid` \| `last` \| `bid` \| `twap` \| `implied`. |
| `mark.change24hBps` | number | no |  |
| `mark.change7dBps` | number | no |  |
| `mark.at` | string | yes |  |
| `mark.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `mark.confidenceBps` | number | no |  |
| `mark.usableForRisk` | boolean | yes |  |
| `mark.seasoned` | boolean | yes |  |
| `markRead` | object | yes |  |
| `markRead.cents` | number | no |  |
| `markRead.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `markRead.confidenceBps` | number | no |  |
| `markRead.asOf` | string | no |  |
| `markRead.source` | string | yes |  |
| `markRead.seasoned` | boolean | yes |  |
| `markRead.usableForRisk` | boolean | yes |  |
| `markRead.ltvAllowed` | boolean | yes | Whether the mark may back a loan at all (C marks carry 0 LTV). |
| `markRead.impliedFrom` | object | no |  |
| `markRead.impliedFrom.relatedKey` | string | yes |  |
| `markRead.impliedFrom.relation` | string | yes |  |
| `markRead.impliedFrom.label` | string | no |  |
| `markRead.impliedFrom.ratio` | number | yes |  |
| `markRead.impliedFrom.impliedCents` | number | yes |  |
| `history` | GetVaultMarketMarketResponseHistory[] | yes |  |
| `history.day` | string | yes |  |
| `history.cents` | number | no |  |
| `history.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `lending` | object | yes |  |
| `lending.stock` | number | yes |  |
| `lending.lent` | number | yes |  |
| `lending.lendable` | number | yes |  |
| `lending.room` | number | yes |  |
| `lending.utilBps` | number | yes |  |
| `lending.aprBps` | number | yes |  |
| `tier` | object | yes |  |
| `tier.tier` | string | yes | One of: `thin` \| `closed` \| `standard` \| `deep`. |
| `tier.shortInitialBps` | number | yes | Short collateral to open, over the mark (proceeds included). |
| `tier.shortMaintenanceBps` | number | yes |  |
| `tier.longMaintenanceEquityBps` | number | yes | A leveraged long's maintenance equity share. |
| `tier.maxLeverageX100` | number | yes | The most leverage this key allows (x100). |
| `tier.tradable` | boolean | yes | Whether units may be lent / leverage used at all. |
| `tier.trades30d` | number | yes |  |
| `tier.vaultUnits` | number | yes |  |
| `tier.counterparties30d` | number | yes |  |
| `tier.liquidityTier` | string | no | One of: `C` \| `A` \| `B` \| `D`. |
| `tier.shortable` | boolean | yes |  |
| `tier.leverable` | boolean | yes |  |
| `openInterest` | object | yes |  |
| `openInterest.shorts` | number | yes |  |
| `openInterest.longs` | number | yes |  |
| `auctions` | GetVaultMarketMarketResponseAuctions[] | yes |  |
| `auctions.id` | string | yes |  |
| `auctions.kind` | string | yes | One of: `buy_in` \| `sell_off`. |
| `auctions.endsAt` | string | yes |  |
| `label` | string | yes |  |
| `skuId` | string | yes |  |
| `skuName` | string | no |  |
| `imageUrl` | string | no |  |
| `key` | object | yes |  |
| `key.variantId` | string | yes |  |
| `key.condition` | string | yes |  |
| `key.gradeKey` | string | no |  |
| `bookKey` | string | yes |  |

```json
{
  "mark": {
    "bookKey": "string",
    "markCents": 0,
    "source": "none",
    "change24hBps": 0,
    "change7dBps": 0,
    "at": "string",
    "quality": "none",
    "confidenceBps": 0,
    "usableForRisk": true,
    "seasoned": true
  },
  "markRead": {
    "cents": 0,
    "quality": "none",
    "confidenceBps": 0,
    "asOf": "2024-01-01T00:00:00Z",
    "source": "string",
    "seasoned": true,
    "usableForRisk": true,
    "ltvAllowed": true,
    "impliedFrom": {
      "relatedKey": "string",
      "relation": "string",
      "label": "string",
      "ratio": 0,
      "impliedCents": 0
    }
  },
  "history": [
    {
      "day": "string",
      "cents": 0,
      "quality": "none"
    }
  ],
  "lending": {
    "stock": 0,
    "lent": 0,
    "lendable": 0,
    "room": 0,
    "utilBps": 0,
    "aprBps": 0
  },
  "tier": {
    "tier": "thin",
    "shortInitialBps": 0,
    "shortMaintenanceBps": 0,
    "longMaintenanceEquityBps": 0,
    "maxLeverageX100": 0,
    "tradable": true,
    "trades30d": 0,
    "vaultUnits": 0,
    "counterparties30d": 0,
    "liquidityTier": "C",
    "shortable": true,
    "leverable": true
  },
  "openInterest": {
    "shorts": 0,
    "longs": 0
  },
  "auctions": [
    {
      "id": "string",
      "kind": "buy_in",
      "endsAt": "2024-01-01T00:00:00Z"
    }
  ],
  "label": "string",
  "skuId": "string",
  "skuName": "string",
  "imageUrl": "string",
  "key": {
    "variantId": "string",
    "condition": "string",
    "gradeKey": "string"
  },
  "bookKey": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/market" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/market', {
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
    "https://crossly.net/api/v1/vault-markets/market",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/market", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/market');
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

uri = URI('https://crossly.net/api/v1/vault-markets/market')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/market"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketmarket](https://crossly.net/docs/ref-getvaultmarketmarket). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
