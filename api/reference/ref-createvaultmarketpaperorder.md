<!-- Synced from https://crossly.net/docs/ref-createvaultmarketpaperorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Place a paper order (play money only). It takes visible real liquidity now at book prices with the taker fee simulated; a GTC limit rests the rest with a queue-position estimate, filled later as the real tape reaches it. Sells only paper units you hold (no paper shorts). Never touches the real book. Returns `{ order, fills }`.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketpaperorder](https://crossly.net/docs/ref-createvaultmarketpaperorder)**, the always-current version.

## Place a paper order (play money only). It takes visible real liquidity now at book prices with the taker fee simulated; a GTC limit rests the rest with a queue-position estimate, filled later as the real tape reaches it. Sells only paper units you hold (no paper shorts). Never touches the real book. Returns `{ order, fills }`.

**`POST https://crossly.net/api/v1/vault-markets/paper/orders`** — Place a paper order (play money only). It takes visible real liquidity now at book prices with the taker fee simulated; a GTC limit rests the rest with a queue-position estimate, filled later as the real tape reaches it. Sells only paper units you hold (no paper shorts). Never touches the real book. Returns `{ order, fills }`.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `playMoney` | boolean | yes |  |
| `label` | string | yes |  |
| `order` | object | yes |  |
| `order.id` | string | yes |  |
| `order.bookKey` | string | yes |  |
| `order.side` | string | yes | One of: `buy` \| `sell`. |
| `order.type` | string | yes | One of: `limit` \| `market`. |
| `order.tif` | string | yes | One of: `gtc` \| `ioc`. |
| `order.limitCents` | number | no |  |
| `order.quantity` | number | yes |  |
| `order.filledQuantity` | number | yes |  |
| `order.status` | string | yes |  |
| `order.queueAtPlace` | number | yes |  |
| `order.queueAhead` | number | yes |  |
| `order.clientOrderId` | string | no |  |
| `order.cancelReason` | string | no |  |
| `order.expiresAt` | string | no |  |
| `order.createdAt` | string | yes |  |
| `order.doneAt` | string | no |  |
| `order.playMoney` | boolean | yes |  |
| `fills` | ListVaultMarketPaperFillsItem[] | yes |  |
| `fills.id` | string | yes |  |
| `fills.orderId` | string | yes |  |
| `fills.bookKey` | string | yes |  |
| `fills.side` | string | yes | One of: `buy` \| `sell`. |
| `fills.quantity` | number | yes |  |
| `fills.priceCents` | number | yes |  |
| `fills.feeCents` | number | yes |  |
| `fills.liquidity` | string | yes |  |
| `fills.source` | string | yes |  |
| `fills.filledAt` | string | yes |  |
| `fills.playMoney` | boolean | yes |  |

```json
{
  "playMoney": true,
  "label": "string",
  "order": {
    "id": "string",
    "bookKey": "string",
    "side": "buy",
    "type": "limit",
    "tif": "gtc",
    "limitCents": 0,
    "quantity": 0,
    "filledQuantity": 0,
    "status": "string",
    "queueAtPlace": 0,
    "queueAhead": 0,
    "clientOrderId": "string",
    "cancelReason": "string",
    "expiresAt": "string",
    "createdAt": "string",
    "doneAt": "string",
    "playMoney": true
  },
  "fills": [
    {
      "id": "string",
      "orderId": "string",
      "bookKey": "string",
      "side": "buy",
      "quantity": 0,
      "priceCents": 0,
      "feeCents": 0,
      "liquidity": "string",
      "source": "string",
      "filledAt": "string",
      "playMoney": true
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
curl -X POST "https://crossly.net/api/v1/vault-markets/paper/orders" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/paper/orders', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/vault-markets/paper/orders",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/paper/orders", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/paper/orders');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/vault-markets/paper/orders')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/paper/orders"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketpaperorder](https://crossly.net/docs/ref-createvaultmarketpaperorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
