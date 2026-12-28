<!-- Synced from https://crossly.net/shop/docs/ref-listbuyerpackopenings.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your pulls: what you got, its value, sell-back status, and the fairness proof for each (the server seed once rotated).

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-listbuyerpackopenings](https://crossly.net/shop/docs/ref-listbuyerpackopenings)**, the always-current version.

## Your pulls: what you got, its value, sell-back status, and the fairness proof for each (the server seed once rotated).

**`GET https://crossly.net/api/v1/buyer/pack-openings`** — Your pulls: what you got, its value, sell-back status, and the fairness proof for each (the server seed once rotated).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListBuyerPackOpeningsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.packTitle` | string | yes |  |
| `data.packSlug` | string | yes |  |
| `data.status` | string | yes |  |
| `data.priceCents` | number | yes |  |
| `data.valueCents` | number | no |  |
| `data.buybackCents` | number | no |  |
| `data.itemTitle` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.tierName` | string | no |  |
| `data.vaultItemId` | string | no |  |
| `data.openedAt` | string | no |  |
| `data.proof` | object | yes |  |
| `data.proof.serverSeedHash` | string | yes |  |
| `data.proof.serverSeed` | string | no |  |
| `data.proof.clientSeed` | string | yes |  |
| `data.proof.nonce` | number | yes |  |
| `data.proof.tierItemIds` | string[] | no |  |
| `data.proof.tierWeights` | ListBuyerPackOpeningsItemProofTierWeights[] | no |  |
| `data.proof.tierId` | string | no |  |
| `data.proof.poolItemId` | string | no |  |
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
      "packTitle": "string",
      "packSlug": "string",
      "status": "string",
      "priceCents": 0,
      "valueCents": 0,
      "buybackCents": 0,
      "itemTitle": "string",
      "imageUrl": "string",
      "tierName": "string",
      "vaultItemId": "string",
      "openedAt": "string",
      "proof": {
        "serverSeedHash": "string",
        "serverSeed": "string",
        "clientSeed": "string",
        "nonce": 0,
        "tierItemIds": [
          "string"
        ],
        "tierWeights": [
          {
            "id": "string",
            "weight": 0
          }
        ],
        "tierId": "string",
        "poolItemId": "string"
      }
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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/pack-openings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/pack-openings', {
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
    "https://crossly.net/api/v1/buyer/pack-openings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/pack-openings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/pack-openings');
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

uri = URI('https://crossly.net/api/v1/buyer/pack-openings')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/pack-openings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-listbuyerpackopenings](https://crossly.net/shop/docs/ref-listbuyerpackopenings). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
