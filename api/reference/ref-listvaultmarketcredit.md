<!-- Synced from https://crossly.net/docs/ref-listvaultmarketcredit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your vault loans and advances (live by default): what is owed, interest accrued, loan-to-value, the liquidation line and the collateral value it is called at.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketcredit](https://crossly.net/docs/ref-listvaultmarketcredit)**, the always-current version.

## Your vault loans and advances (live by default): what is owed, interest accrued, loan-to-value, the liquidation line and the collateral value it is called at.

**`GET https://crossly.net/api/v1/vault-markets/credit`** — Your vault loans and advances (live by default): what is owed, interest accrued, loan-to-value, the liquidation line and the collateral value it is called at.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketCreditItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.kind` | string | yes | One of: `loan` \| `advance`. |
| `data.status` | string | yes |  |
| `data.closeReason` | string | no |  |
| `data.principalCents` | number | yes |  |
| `data.outstandingCents` | number | yes |  |
| `data.interestAccruedCents` | number | yes |  |
| `data.interestPaidCents` | number | yes |  |
| `data.owedCents` | number | yes |  |
| `data.aprBps` | number | no |  |
| `data.poolAprBps` | number | no |  |
| `data.memberDiscountBps` | number | yes |  |
| `data.collateralCents` | number | yes |  |
| `data.ltvBps` | number | yes |  |
| `data.maxLtvBps` | number | yes |  |
| `data.liquidationLtvBps` | number | yes |  |
| `data.liquidationAtCents` | number | no | Below this collateral value the loan is called. |
| `data.calledAt` | string | no |  |
| `data.callReason` | string | no |  |
| `data.sellFromAt` | string | no |  |
| `data.interestFreeUntil` | string | no |  |
| `data.dueAt` | string | no |  |
| `data.shortfallCents` | number | yes |  |
| `data.writedownCents` | number | yes | A loss recognised while a sell-off rests on its floor unsold (0 otherwise). |
| `data.openedAt` | string | no |  |
| `data.closedAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.units` | GetVaultMarketCreditResponseUnits[] | yes |  |
| `data.units.vaultItemId` | string | yes |  |
| `data.units.bookKey` | string | yes |  |
| `data.units.tier` | string | yes |  |
| `data.units.status` | string | yes |  |
| `data.units.markCents` | number | yes |  |
| `data.units.markCentsAtPledge` | number | yes |  |
| `data.units.selloffPriceCents` |  | yes |  |
| `data.units.sellingInRounds` | boolean | yes |  |
| `data.units.saleCents` | number | no |  |
| `data.units.proceedsCents` | number | no |  |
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
curl -X GET "https://crossly.net/api/v1/vault-markets/credit" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/credit', {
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
    "https://crossly.net/api/v1/vault-markets/credit",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/credit", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/credit');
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

uri = URI('https://crossly.net/api/v1/vault-markets/credit')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/credit"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketcredit](https://crossly.net/docs/ref-listvaultmarketcredit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
