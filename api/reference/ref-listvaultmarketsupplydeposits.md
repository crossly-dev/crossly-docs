<!-- Synced from https://crossly.net/docs/ref-listvaultmarketsupplydeposits.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your units sent to the vault, newest first, each with its state and its key's Instant Exit line ("Instant Exit now: $X (N% of mark)" or "No market yet"). Filter with `inventoryItemIds` (comma-separated).

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketsupplydeposits](https://crossly.net/docs/ref-listvaultmarketsupplydeposits)**, the always-current version.

## Your units sent to the vault, newest first, each with its state and its key's Instant Exit line ("Instant Exit now: $X (N% of mark)" or "No market yet"). Filter with `inventoryItemIds` (comma-separated).

**`GET https://crossly.net/api/v1/vault-markets/supply/deposits`** — Your units sent to the vault, newest first, each with its state and its key's Instant Exit line ("Instant Exit now: $X (N% of mark)" or "No market yet"). Filter with `inventoryItemIds` (comma-separated).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `inventoryItemIds` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketSupplyDepositsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.vaultItemId` | string | yes |  |
| `data.inventoryItemId` | string | no |  |
| `data.batchId` | string | no |  |
| `data.partnerId` | string | no |  |
| `data.bookKey` | string | yes |  |
| `data.status` | string | yes | One of: `stored` \| `cancelled` \| `listed` \| `shipped` \| `inbound` \| `sold_on_book` \| `channel_sold`. |
| `data.unitStatus` | string | yes |  |
| `data.lendEnabled` | boolean | yes |  |
| `data.name` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.variantLabel` | string | no |  |
| `data.autoListBps` | number | no |  |
| `data.lendWhenIdle` | boolean | yes |  |
| `data.setupNote` | string | no |  |
| `data.setUpAt` | string | no |  |
| `data.channelPlatform` | string | no |  |
| `data.channelSoldAt` | string | no |  |
| `data.outboundTracking` | string | no |  |
| `data.exit` | object | no |  |
| `data.exit.quality` | string | yes |  |
| `data.exit.asOf` | string | no |  |
| `data.exit.line` | string | yes |  |
| `data.exit.markCents` | number | no |  |
| `data.exit.bestBidCents` | number | no |  |
| `data.exit.shareOfMarkBps` | number | no | The best bid as a share of the mark (bps). |
| `data.exit.available` | boolean | yes |  |
| `data.exit.reason` | string | no |  |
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
      "storefrontId": "string",
      "vaultItemId": "string",
      "inventoryItemId": "string",
      "batchId": "string",
      "partnerId": "string",
      "bookKey": "string",
      "status": "stored",
      "unitStatus": "string",
      "lendEnabled": true,
      "name": "string",
      "imageUrl": "string",
      "variantLabel": "string",
      "autoListBps": 0,
      "lendWhenIdle": true,
      "setupNote": "string",
      "setUpAt": "string",
      "channelPlatform": "string",
      "channelSoldAt": "string",
      "outboundTracking": "string",
      "exit": {
        "quality": "string",
        "asOf": "string",
        "line": "string",
        "markCents": 0,
        "bestBidCents": 0,
        "shareOfMarkBps": 0,
        "available": true,
        "reason": "string"
      },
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
curl -X GET "https://crossly.net/api/v1/vault-markets/supply/deposits" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/supply/deposits', {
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
    "https://crossly.net/api/v1/vault-markets/supply/deposits",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/supply/deposits", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/supply/deposits');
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

uri = URI('https://crossly.net/api/v1/vault-markets/supply/deposits')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/supply/deposits"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketsupplydeposits](https://crossly.net/docs/ref-listvaultmarketsupplydeposits). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
