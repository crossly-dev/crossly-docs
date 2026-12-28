<!-- Synced from https://crossly.net/docs/ref-getvaultmarketoptioncombobook.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One strategy's combo book by its canonical key (`key`, from the preview or an order): bids and asks by net price and recent strategy trades.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketoptioncombobook](https://crossly.net/docs/ref-getvaultmarketoptioncombobook)**, the always-current version.

## One strategy's combo book by its canonical key (`key`, from the preview or an order): bids and asks by net price and recent strategy trades.

**`GET https://crossly.net/api/v1/vault-markets/options/combos/book`** — One strategy's combo book by its canonical key (`key`, from the preview or an order): bids and asks by net price and recent strategy trades.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `comboKey` | string | yes |  |
| `bids` | GetVaultMarketOptionContractBookResponseBids[] | yes |  |
| `bids.priceCents` | number | yes |  |
| `bids.qtyMilli` | number | yes |  |
| `bids.orders` | number | yes |  |
| `asks` | GetVaultMarketOptionContractBookResponseBids[] | yes |  |
| `asks.priceCents` | number | yes |  |
| `asks.qtyMilli` | number | yes |  |
| `asks.orders` | number | yes |  |
| `bestBidCents` | number | yes |  |
| `bestAskCents` | number | yes |  |
| `trades` | GetVaultMarketOptionComboBookResponseTrades[] | yes |  |
| `trades.id` | string | yes |  |
| `trades.priceCents` | number | yes |  |
| `trades.qtyMilli` | number | yes |  |
| `trades.route` | string | yes | One of: `rfq` \| `combo_book` \| `legged`. |
| `trades.at` | string | yes |  |

```json
{
  "comboKey": "string",
  "bids": [
    {
      "priceCents": 0,
      "qtyMilli": 0,
      "orders": 0
    }
  ],
  "asks": [
    {
      "priceCents": 0,
      "qtyMilli": 0,
      "orders": 0
    }
  ],
  "bestBidCents": 0,
  "bestAskCents": 0,
  "trades": [
    {
      "id": "string",
      "priceCents": 0,
      "qtyMilli": 0,
      "route": "rfq",
      "at": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/options/combos/book" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/options/combos/book', {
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
    "https://crossly.net/api/v1/vault-markets/options/combos/book",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/options/combos/book", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/options/combos/book');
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

uri = URI('https://crossly.net/api/v1/vault-markets/options/combos/book')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/options/combos/book"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketoptioncombobook](https://crossly.net/docs/ref-getvaultmarketoptioncombobook). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
