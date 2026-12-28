<!-- Synced from https://crossly.net/docs/ref-listvaultmarketp2ploans.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your P2P loans as borrower and/or lender (`role`), live by default (`status`): what is owed now, daily interest, the refinancing auction when called, and the item mark for information only (it never triggers anything).

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketp2ploans](https://crossly.net/docs/ref-listvaultmarketp2ploans)**, the always-current version.

## Your P2P loans as borrower and/or lender (`role`), live by default (`status`): what is owed now, daily interest, the refinancing auction when called, and the item mark for information only (it never triggers anything).

**`GET https://crossly.net/api/v1/vault-markets/p2p/loans`** — Your P2P loans as borrower and/or lender (`role`), live by default (`status`): what is owed now, daily interest, the refinancing auction when called, and the item mark for information only (it never triggers anything).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketP2pLoansItem[] | yes | The rows. |
| `data.name` | string | no |  |
| `data.label` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.id` | string | yes |  |
| `data.role` | string | yes | One of: `viewer` \| `borrower` \| `lender`. |
| `data.status` | string | yes | One of: `active` \| `cancelled` \| `funding` \| `auction` \| `repaid` \| `foreclosed` \| `repaying` \| `refinancing` \| `refi_pending` \| `refinanced`. |
| `data.closeReason` | string | no |  |
| `data.bookKey` | string | yes |  |
| `data.vaultItemId` | string | yes |  |
| `data.principalCents` | number | yes |  |
| `data.aprBps` | number | yes |  |
| `data.dailyInterestCents` | number | yes |  |
| `data.owed` | object | no |  |
| `data.owed.principalCents` | number | yes |  |
| `data.owed.interestCents` | number | yes |  |
| `data.owed.totalCents` | number | yes |  |
| `data.payoffCents` | number | no |  |
| `data.interestPaidCents` | number | yes |  |
| `data.principalRepaidCents` | number | yes |  |
| `data.minRepayCents` | number | no |  |
| `data.startedAt` | string | no |  |
| `data.closedAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.auction` | object | no |  |
| `data.auction.payoffNowCents` | number | no |  |
| `data.auction.phase` | string | yes | One of: `running` \| `none` \| `ended`. |
| `data.auction.rateBps` | number | no |  |
| `data.auction.startAprBps` | number | no |  |
| `data.auction.ceilingBps` | number | yes |  |
| `data.auction.calledAt` | string | no |  |
| `data.auction.endsAt` | string | no |  |
| `data.auction.msLeft` | number | no |  |
| `data.refiAuction` | object | no |  |
| `data.refiAuction.payoffNowCents` | number | no |  |
| `data.refiAuction.phase` | string | yes | One of: `running` \| `none` \| `ended`. |
| `data.refiAuction.rateBps` | number | no |  |
| `data.refiAuction.startAprBps` | number | no |  |
| `data.refiAuction.ceilingBps` | number | yes |  |
| `data.refiAuction.calledAt` | string | no |  |
| `data.refiAuction.endsAt` | string | no |  |
| `data.refiAuction.msLeft` | number | no |  |
| `data.refinancedFromLoanId` | string | no |  |
| `data.refinancedToLoanId` | string | no |  |
| `data.markCents` | number | no |  |
| `data.markQuality` | string | no |  |
| `data.ltvBps` | number | no |  |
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
      "name": "string",
      "label": "string",
      "imageUrl": "string",
      "id": "string",
      "role": "viewer",
      "status": "active",
      "closeReason": "string",
      "bookKey": "string",
      "vaultItemId": "string",
      "principalCents": 0,
      "aprBps": 0,
      "dailyInterestCents": 0,
      "owed": {
        "principalCents": 0,
        "interestCents": 0,
        "totalCents": 0
      },
      "payoffCents": 0,
      "interestPaidCents": 0,
      "principalRepaidCents": 0,
      "minRepayCents": 0,
      "startedAt": "string",
      "closedAt": "string",
      "createdAt": "string",
      "auction": {
        "payoffNowCents": 0,
        "phase": "running",
        "rateBps": 0,
        "startAprBps": 0,
        "ceilingBps": 0,
        "calledAt": "string",
        "endsAt": "string",
        "msLeft": 0
      },
      "refiAuction": {
        "payoffNowCents": 0,
        "phase": "running",
        "rateBps": 0,
        "startAprBps": 0,
        "ceilingBps": 0,
        "calledAt": "string",
        "endsAt": "string",
        "msLeft": 0
      },
      "refinancedFromLoanId": "string",
      "refinancedToLoanId": "string",
      "markCents": 0,
      "markQuality": "string",
      "ltvBps": 0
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
curl -X GET "https://crossly.net/api/v1/vault-markets/p2p/loans" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/p2p/loans', {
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
    "https://crossly.net/api/v1/vault-markets/p2p/loans",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/p2p/loans", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/p2p/loans');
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

uri = URI('https://crossly.net/api/v1/vault-markets/p2p/loans')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/p2p/loans"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketp2ploans](https://crossly.net/docs/ref-listvaultmarketp2ploans). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
