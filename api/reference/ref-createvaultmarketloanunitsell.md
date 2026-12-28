<!-- Synced from https://crossly.net/docs/ref-createvaultmarketloanunitsell.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sell a pledged unit to repay its loan: it is listed at `priceCents` (at least the sale floor) and stays pledged until it sells; the proceeds repay the loan first and the rest is yours. Calling it again re-prices it.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketloanunitsell](https://crossly.net/docs/ref-createvaultmarketloanunitsell)**, the always-current version.

## Sell a pledged unit to repay its loan: it is listed at `priceCents` (at least the sale floor) and stays pledged until it sells; the proceeds repay the loan first and the rest is yours. Calling it again re-prices it.

**`POST https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/sell`** — Sell a pledged unit to repay its loan: it is listed at `priceCents` (at least the sale floor) and stays pledged until it sells; the proceeds repay the loan first and the rest is yours. Calling it again re-prices it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |
| `vaultItemId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `askId` | string | yes |  |
| `matched` | boolean | yes |  |
| `floorCents` | number | yes |  |
| `loan` | object | yes |  |
| `loan.events` | GetVaultMarketCreditResponseEvents[] | yes |  |
| `loan.events.createdAt` | string | yes |  |
| `loan.events.bookedAt` | string | no |  |
| `loan.events.kind` | string | yes |  |
| `loan.events.cents` | number | yes |  |
| `loan.events.status` | string | yes |  |
| `loan.events.note` | string | no |  |
| `loan.id` | string | yes |  |
| `loan.kind` | string | yes | One of: `loan` \| `advance`. |
| `loan.status` | string | yes |  |
| `loan.closeReason` | string | no |  |
| `loan.principalCents` | number | yes |  |
| `loan.outstandingCents` | number | yes |  |
| `loan.interestAccruedCents` | number | yes |  |
| `loan.interestPaidCents` | number | yes |  |
| `loan.owedCents` | number | yes |  |
| `loan.aprBps` | number | no |  |
| `loan.poolAprBps` | number | no |  |
| `loan.memberDiscountBps` | number | yes |  |
| `loan.collateralCents` | number | yes |  |
| `loan.ltvBps` | number | yes |  |
| `loan.maxLtvBps` | number | yes |  |
| `loan.liquidationLtvBps` | number | yes |  |
| `loan.liquidationAtCents` | number | no | Below this collateral value the loan is called. |
| `loan.calledAt` | string | no |  |
| `loan.callReason` | string | no |  |
| `loan.sellFromAt` | string | no |  |
| `loan.interestFreeUntil` | string | no |  |
| `loan.dueAt` | string | no |  |
| `loan.shortfallCents` | number | yes |  |
| `loan.writedownCents` | number | yes | A loss recognised while a sell-off rests on its floor unsold (0 otherwise). |
| `loan.openedAt` | string | no |  |
| `loan.closedAt` | string | no |  |
| `loan.createdAt` | string | yes |  |
| `loan.units` | GetVaultMarketCreditResponseUnits[] | yes |  |
| `loan.units.vaultItemId` | string | yes |  |
| `loan.units.bookKey` | string | yes |  |
| `loan.units.tier` | string | yes |  |
| `loan.units.status` | string | yes |  |
| `loan.units.markCents` | number | yes |  |
| `loan.units.markCentsAtPledge` | number | yes |  |
| `loan.units.selloffPriceCents` |  | yes |  |
| `loan.units.sellingInRounds` | boolean | yes |  |
| `loan.units.saleCents` | number | no |  |
| `loan.units.proceedsCents` | number | no |  |

```json
{
  "askId": "string",
  "matched": true,
  "floorCents": 0,
  "loan": {
    "events": [
      {
        "createdAt": "string",
        "bookedAt": "string",
        "kind": "string",
        "cents": 0,
        "status": "string",
        "note": "string"
      }
    ],
    "id": "string",
    "kind": "loan",
    "status": "string",
    "closeReason": "string",
    "principalCents": 0,
    "outstandingCents": 0,
    "interestAccruedCents": 0,
    "interestPaidCents": 0,
    "owedCents": 0,
    "aprBps": 0,
    "poolAprBps": 0,
    "memberDiscountBps": 0,
    "collateralCents": 0,
    "ltvBps": 0,
    "maxLtvBps": 0,
    "liquidationLtvBps": 0,
    "liquidationAtCents": 0,
    "calledAt": "string",
    "callReason": "string",
    "sellFromAt": "string",
    "interestFreeUntil": "string",
    "dueAt": "string",
    "shortfallCents": 0,
    "writedownCents": 0,
    "openedAt": "string",
    "closedAt": "string",
    "createdAt": "string",
    "units": [
      {
        "vaultItemId": "string",
        "bookKey": "string",
        "tier": "string",
        "status": "string",
        "markCents": 0,
        "markCentsAtPledge": 0,
        "selloffPriceCents": {},
        "sellingInRounds": true,
        "saleCents": 0,
        "proceedsCents": 0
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
curl -X POST "https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/sell" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/sell', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/sell",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/sell", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/sell');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/sell')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/loans/{id}/units/{vaultItemId}/sell"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketloanunitsell](https://crossly.net/docs/ref-createvaultmarketloanunitsell). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
