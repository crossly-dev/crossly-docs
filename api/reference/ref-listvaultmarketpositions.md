<!-- Synced from https://crossly.net/docs/ref-listvaultmarketpositions.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your positions, live (default) or closed.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketpositions](https://crossly.net/docs/ref-listvaultmarketpositions)**, the always-current version.

## Your positions, live (default) or closed.

**`GET https://crossly.net/api/v1/vault-markets/positions`** — Your positions, live (default) or closed.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketPositionsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.kind` | string | yes | One of: `short` \| `long`. |
| `data.status` | string | yes |  |
| `data.bookKey` | string | yes |  |
| `data.variantId` | string | yes |  |
| `data.condition` | string | yes |  |
| `data.gradeKey` | string | no |  |
| `data.units` | number | yes |  |
| `data.entryCents` | number | no |  |
| `data.exitCents` | number | no |  |
| `data.limitCents` | number | no |  |
| `data.leverageX100` | number | yes |  |
| `data.collateralUsdCents` | number | yes |  |
| `data.collateralCbxValueCents` | number | yes |  |
| `data.collateralCbxBaseUnits` | string | yes |  |
| `data.loanCents` | number | yes |  |
| `data.proceedsCents` | number | yes |  |
| `data.feesOwedCents` | number | yes |  |
| `data.feesPaidCents` | number | yes |  |
| `data.interestOwedCents` | number | yes |  |
| `data.interestPaidCents` | number | yes |  |
| `data.tier` | string | no |  |
| `data.markCents` | number | no |  |
| `data.healthBps` | number | no |  |
| `data.calledAt` | string | no |  |
| `data.unrealisedPnlCents` | number | no |  |
| `data.realizedPnlCents` | number | no |  |
| `data.collateralState` | string | yes | 'pending' while the custodian is still taking the collateral (the order is not on the book yet). |
| `data.settled` | boolean | yes |  |
| `data.needsOps` | boolean | yes |  |
| `data.shortfallUnpaidCents` | number | yes |  |
| `data.openedAt` | string | no |  |
| `data.closedAt` | string | no |  |
| `data.createdAt` | string | yes |  |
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
curl -X GET "https://crossly.net/api/v1/vault-markets/positions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/positions', {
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
    "https://crossly.net/api/v1/vault-markets/positions",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/positions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/positions');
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

uri = URI('https://crossly.net/api/v1/vault-markets/positions')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/positions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketpositions](https://crossly.net/docs/ref-listvaultmarketpositions). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
