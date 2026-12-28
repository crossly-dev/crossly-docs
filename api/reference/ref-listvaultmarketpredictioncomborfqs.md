<!-- Synced from https://crossly.net/docs/ref-listvaultmarketpredictioncomborfqs.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Open combo requests makers can answer: legs, size and the legs' own combined price; never who asked. Your own answers are shown on them.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketpredictioncomborfqs](https://crossly.net/docs/ref-listvaultmarketpredictioncomborfqs)**, the always-current version.

## Open combo requests makers can answer: legs, size and the legs' own combined price; never who asked. Your own answers are shown on them.

**`GET https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs`** — Open combo requests makers can answer: legs, size and the legs' own combined price; never who asked. Your own answers are shown on them.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketPredictionComboRfqsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `data.playMoney` | boolean | yes |  |
| `data.legs` | ListVaultMarketPredictionComboRfqsItemLegs[] | yes |  |
| `data.legs.marketId` | string | yes |  |
| `data.legs.side` | string | yes | One of: `no` \| `yes`. |
| `data.legs.ticker` | string | no |  |
| `data.legs.title` | string | no |  |
| `data.legs.probBps` | number | no |  |
| `data.contracts` | number | yes |  |
| `data.fairBps` | number | no |  |
| `data.status` | string | yes |  |
| `data.expiresAt` | string | yes |  |
| `data.comboId` | string | no |  |
| `data.mine` | boolean | yes |  |
| `data.limitCents` | number | no |  |
| `data.quotes` | ListVaultMarketPredictionComboRfqsItemQuotes[] | yes |  |
| `data.quotes.id` | string | yes |  |
| `data.quotes.priceCents` | number | yes |  |
| `data.quotes.firmUntil` | string | yes |  |
| `data.quotes.status` | string | yes |  |
| `data.quotes.firm` | boolean | yes |  |
| `data.quotes.yours` | boolean | yes |  |
| `data.quotes.withinLimit` | boolean | no |  |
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
      "venue": "self",
      "playMoney": true,
      "legs": [
        {
          "marketId": "string",
          "side": "no",
          "ticker": "string",
          "title": "string",
          "probBps": 0
        }
      ],
      "contracts": 0,
      "fairBps": 0,
      "status": "string",
      "expiresAt": "string",
      "comboId": "string",
      "mine": true,
      "limitCents": 0,
      "quotes": [
        {
          "id": "string",
          "priceCents": 0,
          "firmUntil": "string",
          "status": "string",
          "firm": true,
          "yours": true,
          "withinLimit": true
        }
      ],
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
curl -X GET "https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs', {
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
    "https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs');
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

uri = URI('https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketpredictioncomborfqs](https://crossly.net/docs/ref-listvaultmarketpredictioncomborfqs). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
