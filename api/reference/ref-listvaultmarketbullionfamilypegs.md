<!-- Synced from https://crossly.net/docs/ref-listvaultmarketbullionfamilypegs.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your family-wide spot-pegged quotes (live, or all with status=all): one quote resting across a bullion family books at one condition, with units left, the peg, its status and every leg (the pegged quote on each book).

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketbullionfamilypegs](https://crossly.net/docs/ref-listvaultmarketbullionfamilypegs)**, the always-current version.

## Your family-wide spot-pegged quotes (live, or all with status=all): one quote resting across a bullion family books at one condition, with units left, the peg, its status and every leg (the pegged quote on each book).

**`GET https://crossly.net/api/v1/vault-markets/bullion/family-pegs`** — Your family-wide spot-pegged quotes (live, or all with status=all): one quote resting across a bullion family books at one condition, with units left, the peg, its status and every leg (the pegged quote on each book).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketBullionFamilyPegsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.slug` | string | yes |  |
| `data.condition` | string | yes |  |
| `data.side` | string | yes |  |
| `data.quantity` | number | yes |  |
| `data.filled` | number | yes |  |
| `data.remaining` | number | yes |  |
| `data.kind` | string | yes |  |
| `data.premiumCents` | number | no |  |
| `data.premiumBps` | number | no |  |
| `data.floorCents` | number | no |  |
| `data.capCents` | number | no |  |
| `data.peg` | string | yes |  |
| `data.funding` | string | yes |  |
| `data.status` | string | yes |  |
| `data.stoppedReason` | string | no |  |
| `data.note` | string | yes |  |
| `data.legs` | ListVaultMarketBullionPegsItem[] | yes |  |
| `data.legs.id` | string | yes |  |
| `data.legs.bookKey` | string | yes |  |
| `data.legs.side` | string | yes |  |
| `data.legs.quantity` | number | yes |  |
| `data.legs.filled` | number | yes |  |
| `data.legs.kind` | string | yes |  |
| `data.legs.premiumCents` | number | no |  |
| `data.legs.premiumBps` | number | no |  |
| `data.legs.floorCents` | number | no |  |
| `data.legs.capCents` | number | no |  |
| `data.legs.peg` | string | yes |  |
| `data.legs.funding` | string | yes |  |
| `data.legs.orderId` | string | no |  |
| `data.legs.status` | string | yes |  |
| `data.legs.pulledReason` | string | no |  |
| `data.legs.lastPriceCents` | number | no |  |
| `data.legs.lastSpotCents` | number | no |  |
| `data.legs.pricedAt` | string | no |  |
| `data.legs.familyPegId` | string | no |  |
| `data.legs.createdAt` | string | yes |  |
| `data.legs.updatedAt` | string | yes |  |
| `data.resting` | number | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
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
      "slug": "string",
      "condition": "string",
      "side": "string",
      "quantity": 0,
      "filled": 0,
      "remaining": 0,
      "kind": "string",
      "premiumCents": 0,
      "premiumBps": 0,
      "floorCents": 0,
      "capCents": 0,
      "peg": "string",
      "funding": "string",
      "status": "string",
      "stoppedReason": "string",
      "note": "string",
      "legs": [
        {
          "id": "string",
          "bookKey": "string",
          "side": "string",
          "quantity": 0,
          "filled": 0,
          "kind": "string",
          "premiumCents": 0,
          "premiumBps": 0,
          "floorCents": 0,
          "capCents": 0,
          "peg": "string",
          "funding": "string",
          "orderId": "string",
          "status": "string",
          "pulledReason": "string",
          "lastPriceCents": 0,
          "lastSpotCents": 0,
          "pricedAt": "string",
          "familyPegId": "string",
          "createdAt": "string",
          "updatedAt": "string"
        }
      ],
      "resting": 0,
      "createdAt": "string",
      "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/bullion/family-pegs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/bullion/family-pegs', {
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
    "https://crossly.net/api/v1/vault-markets/bullion/family-pegs",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/bullion/family-pegs", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/bullion/family-pegs');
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

uri = URI('https://crossly.net/api/v1/vault-markets/bullion/family-pegs')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/bullion/family-pegs"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketbullionfamilypegs](https://crossly.net/docs/ref-listvaultmarketbullionfamilypegs). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
