<!-- Synced from https://crossly.net/docs/ref-getvaultmarketposition.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One position with its loans, auctions and custodian instruction log.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketposition](https://crossly.net/docs/ref-getvaultmarketposition)**, the always-current version.

## One position with its loans, auctions and custodian instruction log.

**`GET https://crossly.net/api/v1/vault-markets/positions/{id}`** — One position with its loans, auctions and custodian instruction log.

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
| `loans` | GetVaultMarketPositionResponseLoans[] | yes |  |
| `loans.status` | string | yes |  |
| `loans.id` | string | yes |  |
| `loans.closedAt` | string | no |  |
| `loans.openedAt` | string | yes |  |
| `loans.vaultItemId` | string | yes |  |
| `loans.holderAccountId` | string | no |  |
| `loans.positionId` | string | yes |  |
| `loans.bookKey` | string | yes |  |
| `loans.feesPaidCents` | number | yes |  |
| `loans.latePenaltyPaidCents` | number | yes |  |
| `loans.lenderUserId` | string | yes |  |
| `loans.aprBps` | number | yes |  |
| `loans.markCentsAtOpen` | number | yes |  |
| `loans.feesAccruedCents` | string | yes |  |
| `loans.lenderStorageCents` | number | yes |  |
| `loans.recalledAt` | string | no |  |
| `loans.recallDueAt` | string | no |  |
| `loans.returnedVaultItemId` | string | no |  |
| `loans.latePenaltyAccruedCents` | string | yes |  |
| `auctions` | GetVaultMarketPositionResponseAuctionsItem[] | yes |  |
| `auctions.status` | string | yes |  |
| `auctions.id` | string | yes |  |
| `auctions.kind` | string | yes | One of: `buy_in` \| `sell_off`. |
| `auctions.startedAt` | string | yes |  |
| `auctions.endsAt` | string | yes |  |
| `auctions.reason` | string | yes |  |
| `auctions.priceCents` |  | yes |  |
| `auctions.checkedAt` | string | no |  |
| `auctions.tradeId` | string | no |  |
| `auctions.bidId` | string | no |  |
| `auctions.askId` | string | no |  |
| `auctions.vaultItemId` | string | no |  |
| `auctions.positionId` | string | yes |  |
| `auctions.markCents` |  | yes |  |
| `auctions.settledAt` | string | no |  |
| `instructions` | GetVaultMarketPositionResponseInstructions[] | yes |  |
| `instructions.id` | string | yes |  |
| `instructions.kind` | string | yes |  |
| `instructions.status` | string | yes |  |
| `instructions.ref` | string | no |  |
| `instructions.error` | string | no |  |
| `instructions.createdAt` | string | yes |  |
| `legs` | GetVaultMarketPositionResponseLegs[] | yes |  |
| `legs.id` | string | yes |  |
| `legs.side` | string | yes | One of: `ask` \| `bid`. |
| `legs.status` | string | yes | One of: `cancelled` \| `filled` \| `working` \| `busted`. |
| `legs.priceCents` | number | no |  |
| `legs.proceedsCents` | number | no |  |
| `legs.poolLoanCents` | number | yes |  |
| `legs.filledAt` | string | no |  |
| `legs.movedToPositionId` | string | no |  |
| `splits` | GetVaultMarketPositionResponseSplits[] | yes |  |
| `splits.slicePositionId` | string | yes |  |
| `splits.parentPositionId` | string | yes |  |
| `splits.units` | number | yes |  |
| `splits.reason` | string | yes | One of: `close` \| `auction` \| `recall`. |
| `splits.status` | string | yes | One of: `split` \| `pending` \| `refused` \| `merged`. |
| `splits.action` | string | no | One of: `close` \| `auction`. |
| `splits.acted` | boolean | yes |  |
| `splits.createdAt` | string | yes |  |
| `id` | string | yes |  |
| `kind` | string | yes | One of: `short` \| `long`. |
| `status` | string | yes |  |
| `bookKey` | string | yes |  |
| `variantId` | string | yes |  |
| `condition` | string | yes |  |
| `gradeKey` | string | no |  |
| `units` | number | yes |  |
| `entryCents` | number | no |  |
| `exitCents` | number | no |  |
| `limitCents` | number | no |  |
| `leverageX100` | number | yes |  |
| `collateralUsdCents` | number | yes |  |
| `collateralCbxValueCents` | number | yes |  |
| `collateralCbxBaseUnits` | string | yes |  |
| `loanCents` | number | yes |  |
| `proceedsCents` | number | yes |  |
| `feesOwedCents` | number | yes |  |
| `feesPaidCents` | number | yes |  |
| `interestOwedCents` | number | yes |  |
| `interestPaidCents` | number | yes |  |
| `tier` | string | no |  |
| `markCents` | number | no |  |
| `healthBps` | number | no |  |
| `calledAt` | string | no |  |
| `unrealisedPnlCents` | number | no |  |
| `realizedPnlCents` | number | no |  |
| `collateralState` | string | yes | 'pending' while the custodian is still taking the collateral (the order is not on the book yet). |
| `settled` | boolean | yes |  |
| `needsOps` | boolean | yes |  |
| `shortfallUnpaidCents` | number | yes |  |
| `openedAt` | string | no |  |
| `closedAt` | string | no |  |
| `createdAt` | string | yes |  |

```json
{
  "loans": [
    {
      "status": "string",
      "id": "string",
      "closedAt": "2024-01-01T00:00:00Z",
      "openedAt": "2024-01-01T00:00:00Z",
      "vaultItemId": "string",
      "holderAccountId": "string",
      "positionId": "string",
      "bookKey": "string",
      "feesPaidCents": 0,
      "latePenaltyPaidCents": 0,
      "lenderUserId": "string",
      "aprBps": 0,
      "markCentsAtOpen": 0,
      "feesAccruedCents": "string",
      "lenderStorageCents": 0,
      "recalledAt": "2024-01-01T00:00:00Z",
      "recallDueAt": "2024-01-01T00:00:00Z",
      "returnedVaultItemId": "string",
      "latePenaltyAccruedCents": "string"
    }
  ],
  "auctions": [
    {
      "status": "string",
      "id": "string",
      "kind": "buy_in",
      "startedAt": "2024-01-01T00:00:00Z",
      "endsAt": "2024-01-01T00:00:00Z",
      "reason": "string",
      "priceCents": {},
      "checkedAt": "2024-01-01T00:00:00Z",
      "tradeId": "string",
      "bidId": "string",
      "askId": "string",
      "vaultItemId": "string",
      "positionId": "string",
      "markCents": {},
      "settledAt": "2024-01-01T00:00:00Z"
    }
  ],
  "instructions": [
    {
      "id": "string",
      "kind": "string",
      "status": "string",
      "ref": "string",
      "error": "string",
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ],
  "legs": [
    {
      "id": "string",
      "side": "ask",
      "status": "cancelled",
      "priceCents": 0,
      "proceedsCents": 0,
      "poolLoanCents": 0,
      "filledAt": "string",
      "movedToPositionId": "string"
    }
  ],
  "splits": [
    {
      "slicePositionId": "string",
      "parentPositionId": "string",
      "units": 0,
      "reason": "close",
      "status": "split",
      "action": "close",
      "acted": true,
      "createdAt": "string"
    }
  ],
  "id": "string",
  "kind": "short",
  "status": "string",
  "bookKey": "string",
  "variantId": "string",
  "condition": "string",
  "gradeKey": "string",
  "units": 0,
  "entryCents": 0,
  "exitCents": 0,
  "limitCents": 0,
  "leverageX100": 0,
  "collateralUsdCents": 0,
  "collateralCbxValueCents": 0,
  "collateralCbxBaseUnits": "string",
  "loanCents": 0,
  "proceedsCents": 0,
  "feesOwedCents": 0,
  "feesPaidCents": 0,
  "interestOwedCents": 0,
  "interestPaidCents": 0,
  "tier": "string",
  "markCents": 0,
  "healthBps": 0,
  "calledAt": "string",
  "unrealisedPnlCents": 0,
  "realizedPnlCents": 0,
  "collateralState": "string",
  "settled": true,
  "needsOps": true,
  "shortfallUnpaidCents": 0,
  "openedAt": "string",
  "closedAt": "string",
  "createdAt": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/positions/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/positions/{id}', {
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
    "https://crossly.net/api/v1/vault-markets/positions/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/positions/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/positions/{id}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/positions/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/positions/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketposition](https://crossly.net/docs/ref-getvaultmarketposition). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
