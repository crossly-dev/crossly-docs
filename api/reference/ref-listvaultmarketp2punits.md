<!-- Synced from https://crossly.net/docs/ref-listvaultmarketp2punits.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your vault units for P2P borrowing: whether each can be pledged now (and why not), the best offers covering it, and its loan when it has one.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketp2punits](https://crossly.net/docs/ref-listvaultmarketp2punits)**, the always-current version.

## Your vault units for P2P borrowing: whether each can be pledged now (and why not), the best offers covering it, and its loan when it has one.

**`GET https://crossly.net/api/v1/vault-markets/p2p/units`** — Your vault units for P2P borrowing: whether each can be pledged now (and why not), the best offers covering it, and its loan when it has one.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketP2pUnitsItem[] | yes | The rows. |
| `data.vaultItemId` | string | yes |  |
| `data.bookKey` | string | no |  |
| `data.name` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.eligible` | boolean | yes |  |
| `data.reason` | string | no |  |
| `data.offers` | ListVaultMarketP2pOffersItem[] | yes |  |
| `data.offers.name` | string | no |  |
| `data.offers.label` | string | no |  |
| `data.offers.imageUrl` | string | no |  |
| `data.offers.id` | string | yes |  |
| `data.offers.bookKey` | string | no |  |
| `data.offers.vaultItemId` | string | no |  |
| `data.offers.kind` | string | yes | One of: `item` \| `unit`. |
| `data.offers.principalCents` | number | yes |  |
| `data.offers.aprBps` | number | yes |  |
| `data.offers.dailyInterestCents` | number | yes |  |
| `data.offers.maxLoans` | number | yes |  |
| `data.offers.loansTaken` | number | yes |  |
| `data.offers.loansLeft` | number | yes |  |
| `data.offers.status` | string | yes |  |
| `data.offers.closeReason` | string | no |  |
| `data.offers.note` | string | no |  |
| `data.offers.expiresAt` | string | no |  |
| `data.offers.createdAt` | string | yes |  |
| `data.offers.mine` | boolean | yes |  |
| `data.loanId` | string | no |  |
| `data.loanStatus` | string | no |  |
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
      "vaultItemId": "string",
      "bookKey": "string",
      "name": "string",
      "imageUrl": "string",
      "eligible": true,
      "reason": "string",
      "offers": [
        {
          "name": "string",
          "label": "string",
          "imageUrl": "string",
          "id": "string",
          "bookKey": "string",
          "vaultItemId": "string",
          "kind": "item",
          "principalCents": 0,
          "aprBps": 0,
          "dailyInterestCents": 0,
          "maxLoans": 0,
          "loansTaken": 0,
          "loansLeft": 0,
          "status": "string",
          "closeReason": "string",
          "note": "string",
          "expiresAt": "string",
          "createdAt": "string",
          "mine": true
        }
      ],
      "loanId": "string",
      "loanStatus": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/p2p/units" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/p2p/units', {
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
    "https://crossly.net/api/v1/vault-markets/p2p/units",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/p2p/units", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/p2p/units');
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

uri = URI('https://crossly.net/api/v1/vault-markets/p2p/units')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/p2p/units"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketp2punits](https://crossly.net/docs/ref-listvaultmarketp2punits). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
