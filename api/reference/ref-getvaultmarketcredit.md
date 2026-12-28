<!-- Synced from https://crossly.net/docs/ref-getvaultmarketcredit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One loan or advance with its pledged units and its money log (draws, interest, repayments, sale proceeds).

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketcredit](https://crossly.net/docs/ref-getvaultmarketcredit)**, the always-current version.

## One loan or advance with its pledged units and its money log (draws, interest, repayments, sale proceeds).

**`GET https://crossly.net/api/v1/vault-markets/credit/{id}`** — One loan or advance with its pledged units and its money log (draws, interest, repayments, sale proceeds).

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
| `events` | GetVaultMarketCreditResponseEvents[] | yes |  |
| `events.createdAt` | string | yes |  |
| `events.bookedAt` | string | no |  |
| `events.kind` | string | yes |  |
| `events.cents` | number | yes |  |
| `events.status` | string | yes |  |
| `events.note` | string | no |  |
| `id` | string | yes |  |
| `kind` | string | yes | One of: `loan` \| `advance`. |
| `status` | string | yes |  |
| `closeReason` | string | no |  |
| `principalCents` | number | yes |  |
| `outstandingCents` | number | yes |  |
| `interestAccruedCents` | number | yes |  |
| `interestPaidCents` | number | yes |  |
| `owedCents` | number | yes |  |
| `aprBps` | number | no |  |
| `poolAprBps` | number | no |  |
| `memberDiscountBps` | number | yes |  |
| `collateralCents` | number | yes |  |
| `ltvBps` | number | yes |  |
| `maxLtvBps` | number | yes |  |
| `liquidationLtvBps` | number | yes |  |
| `liquidationAtCents` | number | no | Below this collateral value the loan is called. |
| `calledAt` | string | no |  |
| `callReason` | string | no |  |
| `sellFromAt` | string | no |  |
| `interestFreeUntil` | string | no |  |
| `dueAt` | string | no |  |
| `shortfallCents` | number | yes |  |
| `writedownCents` | number | yes | A loss recognised while a sell-off rests on its floor unsold (0 otherwise). |
| `openedAt` | string | no |  |
| `closedAt` | string | no |  |
| `createdAt` | string | yes |  |
| `units` | GetVaultMarketCreditResponseUnits[] | yes |  |
| `units.vaultItemId` | string | yes |  |
| `units.bookKey` | string | yes |  |
| `units.tier` | string | yes |  |
| `units.status` | string | yes |  |
| `units.markCents` | number | yes |  |
| `units.markCentsAtPledge` | number | yes |  |
| `units.selloffPriceCents` |  | yes |  |
| `units.sellingInRounds` | boolean | yes |  |
| `units.saleCents` | number | no |  |
| `units.proceedsCents` | number | no |  |

```json
{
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
curl -X GET "https://crossly.net/api/v1/vault-markets/credit/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/credit/{id}', {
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
    "https://crossly.net/api/v1/vault-markets/credit/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/credit/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/credit/{id}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/credit/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/credit/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketcredit](https://crossly.net/docs/ref-getvaultmarketcredit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
