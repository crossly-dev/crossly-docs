<!-- Synced from https://crossly.net/docs/ref-createvaultmarketoptionorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Place an options order: `contractId`, `side`, `quantity` in contracts (three decimals), a `priceCents` or an `iv` (`quoteMode`), `tif` gtc / gtd (with `expiresAt`) / ioc, `postOnly`. Idempotent on `clientOrderId`. On the Crossly venue it matches price-time with self-trade prevention after a scenario-margin check; on the partner venue it routes to the partner (accept its `termsVersion`). `subaccountId` trades for a firm sub-account you may trade.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketoptionorder](https://crossly.net/docs/ref-createvaultmarketoptionorder)**, the always-current version.

## Place an options order: `contractId`, `side`, `quantity` in contracts (three decimals), a `priceCents` or an `iv` (`quoteMode`), `tif` gtc / gtd (with `expiresAt`) / ioc, `postOnly`. Idempotent on `clientOrderId`. On the Crossly venue it matches price-time with self-trade prevention after a scenario-margin check; on the partner venue it routes to the partner (accept its `termsVersion`). `subaccountId` trades for a firm sub-account you may trade.

**`POST https://crossly.net/api/v1/vault-markets/options/orders`** — Place an options order: `contractId`, `side`, `quantity` in contracts (three decimals), a `priceCents` or an `iv` (`quoteMode`), `tif` gtc / gtd (with `expiresAt`) / ioc, `postOnly`. Idempotent on `clientOrderId`. On the Crossly venue it matches price-time with self-trade prevention after a scenario-margin check; on the partner venue it routes to the partner (accept its `termsVersion`). `subaccountId` trades for a firm sub-account you may trade.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `contractId` | string | yes |  |
| `side` | string | yes | One of: `buy` \| `sell`. |
| `quantity` | number | yes |  |
| `quoteMode` | string | no | One of: `price` \| `iv`. |
| `priceCents` | number | no |  |
| `iv` | number | no |  |
| `subaccountId` | string | no |  |
| `tif` | string | no | One of: `gtc` \| `gtd` \| `ioc`. |
| `postOnly` | boolean | no |  |
| `expiresAt` | string | no |  |
| `clientOrderId` | string | no |  |
| `termsVersion` | string | no | Partner venue: the routing terms version you accept. |

```json
{
  "contractId": "string",
  "side": "buy",
  "quantity": 0,
  "quoteMode": "price",
  "priceCents": 0,
  "iv": 0,
  "subaccountId": "string",
  "tif": "gtc",
  "postOnly": true,
  "expiresAt": "string",
  "clientOrderId": "string",
  "termsVersion": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `order` | object | yes |  |
| `order.id` | string | yes |  |
| `order.contractId` | string | yes |  |
| `order.venue` | string | yes | One of: `self` \| `partner`. |
| `order.side` | string | yes | One of: `buy` \| `sell`. |
| `order.priceCents` | number | yes |  |
| `order.qtyMilli` | number | yes |  |
| `order.filledMilli` | number | yes |  |
| `order.tif` | string | yes | One of: `gtc` \| `gtd` \| `ioc`. |
| `order.postOnly` | boolean | yes |  |
| `order.expiresAt` | string | no |  |
| `order.status` | string | yes | One of: `cancelled` \| `rejected` \| `filled` \| `working` \| `partially_filled` \| `routed`. |
| `order.cancelReason` | string | no |  |
| `order.quoteMode` | string | yes | One of: `price` \| `iv`. |
| `order.iv` | number | no |  |
| `order.source` | string | yes |  |
| `order.forced` | boolean | yes |  |
| `order.clientOrderId` | string | no |  |
| `order.partnerOrderRef` | string | no |  |
| `order.holderAccountId` | string | no |  |
| `order.createdAt` | string | yes |  |
| `order.updatedAt` | string | yes |  |
| `fills` |  | yes |  |
| `duplicate` | boolean | yes |  |
| `routedTo` | string | no |  |

```json
{
  "order": {
    "id": "string",
    "contractId": "string",
    "venue": "self",
    "side": "buy",
    "priceCents": 0,
    "qtyMilli": 0,
    "filledMilli": 0,
    "tif": "gtc",
    "postOnly": true,
    "expiresAt": "string",
    "status": "cancelled",
    "cancelReason": "string",
    "quoteMode": "price",
    "iv": 0,
    "source": "string",
    "forced": true,
    "clientOrderId": "string",
    "partnerOrderRef": "string",
    "holderAccountId": "string",
    "createdAt": "string",
    "updatedAt": "string"
  },
  "fills": {},
  "duplicate": true,
  "routedTo": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/options/orders" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"contractId":"string","side":"buy","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"subaccountId":"string","tif":"gtc","postOnly":true,"expiresAt":"string","clientOrderId":"string","termsVersion":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/options/orders', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"contractId":"string","side":"buy","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"subaccountId":"string","tif":"gtc","postOnly":true,"expiresAt":"string","clientOrderId":"string","termsVersion":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/options/orders",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"contractId": "string", "side": "buy", "quantity": 0, "quoteMode": "price", "priceCents": 0, "iv": 0, "subaccountId": "string", "tif": "gtc", "postOnly": True, "expiresAt": "string", "clientOrderId": "string", "termsVersion": "string"},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/options/orders", strings.NewReader(`{"contractId":"string","side":"buy","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"subaccountId":"string","tif":"gtc","postOnly":true,"expiresAt":"string","clientOrderId":"string","termsVersion":"string"}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/options/orders');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"contractId":"string","side":"buy","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"subaccountId":"string","tif":"gtc","postOnly":true,"expiresAt":"string","clientOrderId":"string","termsVersion":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/options/orders')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"contractId":"string","side":"buy","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"subaccountId":"string","tif":"gtc","postOnly":true,"expiresAt":"string","clientOrderId":"string","termsVersion":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/options/orders"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"contractId\":\"string\",\"side\":\"buy\",\"quantity\":0,\"quoteMode\":\"price\",\"priceCents\":0,\"iv\":0,\"subaccountId\":\"string\",\"tif\":\"gtc\",\"postOnly\":true,\"expiresAt\":\"string\",\"clientOrderId\":\"string\",\"termsVersion\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketoptionorder](https://crossly.net/docs/ref-createvaultmarketoptionorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
