<!-- Synced from https://crossly.net/docs/ref-listvaultmarketholdingsellsources.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your vault holdings a live show or a drop can sell straight from the vault: each unit with what it is worth (`valueCents`, `valueSource`), the Crossly listing of its inventory item (`platformListingId`, `listingId`, `priceCents`) and, when it cannot go on the block yet, why (`blocked`: not_sent_in | not_on_shelf | no_crossly_listing). Put one in a lineup with PUT /api/v1/live-streams/:id/lineup `fromVault`, or POST /api/v1/live-streams/next/lineup.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketholdingsellsources](https://crossly.net/docs/ref-listvaultmarketholdingsellsources)**, the always-current version.

## Your vault holdings a live show or a drop can sell straight from the vault: each unit with what it is worth (`valueCents`, `valueSource`), the Crossly listing of its inventory item (`platformListingId`, `listingId`, `priceCents`) and, when it cannot go on the block yet, why (`blocked`: not_sent_in | not_on_shelf | no_crossly_listing). Put one in a lineup with PUT /api/v1/live-streams/:id/lineup `fromVault`, or POST /api/v1/live-streams/next/lineup.

**`GET https://crossly.net/api/v1/vault-markets/holdings/sell-sources`** — Your vault holdings a live show or a drop can sell straight from the vault: each unit with what it is worth (`valueCents`, `valueSource`), the Crossly listing of its inventory item (`platformListingId`, `listingId`, `priceCents`) and, when it cannot go on the block yet, why (`blocked`: not_sent_in | not_on_shelf | no_crossly_listing). Put one in a lineup with PUT /api/v1/live-streams/:id/lineup `fromVault`, or POST /api/v1/live-streams/next/lineup.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketHoldingSellSourcesItem[] | yes | The rows. |
| `data.vaultItemId` | string | yes |  |
| `data.name` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.variantLabel` | string | no |  |
| `data.condition` | string | yes |  |
| `data.gradeKey` | string | no |  |
| `data.status` | string | yes |  |
| `data.situation` | string | yes |  |
| `data.valueCents` | number | no |  |
| `data.valueSource` | string | yes |  |
| `data.inventoryItemId` | string | no |  |
| `data.platformListingId` | string | no | The Crossly listing a show or a drop sells (the item's oldest live one), or null. |
| `data.listingId` | string | no | Its master listing (a drop picks master listing ids). |
| `data.listingTitle` | string | no |  |
| `data.priceCents` | number | no |  |
| `data.blocked` | string | no | Why it cannot go on the block yet, null when it can. One of: `not_sent_in` \| `not_on_shelf` \| `no_crossly_listing`. |
| `data.blockedReason` | string | no |  |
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
      "name": "string",
      "imageUrl": "string",
      "variantLabel": "string",
      "condition": "string",
      "gradeKey": "string",
      "status": "string",
      "situation": "string",
      "valueCents": 0,
      "valueSource": "string",
      "inventoryItemId": "string",
      "platformListingId": "string",
      "listingId": "string",
      "listingTitle": "string",
      "priceCents": 0,
      "blocked": "not_sent_in",
      "blockedReason": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/holdings/sell-sources" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/holdings/sell-sources', {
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
    "https://crossly.net/api/v1/vault-markets/holdings/sell-sources",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/holdings/sell-sources", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/holdings/sell-sources');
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

uri = URI('https://crossly.net/api/v1/vault-markets/holdings/sell-sources')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/holdings/sell-sources"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketholdingsellsources](https://crossly.net/docs/ref-listvaultmarketholdingsellsources). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
