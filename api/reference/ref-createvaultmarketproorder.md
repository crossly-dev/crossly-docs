<!-- Synced from https://crossly.net/docs/ref-createvaultmarketproorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Place an order on a vault book: limit, market (protected, IOC), stop or stop-limit; GTC, GTD, IOC or FOK; post-only; an iceberg `displayQuantity`; a TWAP or VWAP algo over a window. Idempotent on `clientOrderId`. `subaccountId` trades for a firm sub-account you may trade (your role, its KYB, its limits, no firm halt; buys pay from its custodian account and land in it).

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketproorder](https://crossly.net/docs/ref-createvaultmarketproorder)**, the always-current version.

## Place an order on a vault book: limit, market (protected, IOC), stop or stop-limit; GTC, GTD, IOC or FOK; post-only; an iceberg `displayQuantity`; a TWAP or VWAP algo over a window. Idempotent on `clientOrderId`. `subaccountId` trades for a firm sub-account you may trade (your role, its KYB, its limits, no firm halt; buys pay from its custodian account and land in it).

**`POST https://crossly.net/api/v1/vault-markets/pro/orders`** — Place an order on a vault book: limit, market (protected, IOC), stop or stop-limit; GTC, GTD, IOC or FOK; post-only; an iceberg `displayQuantity`; a TWAP or VWAP algo over a window. Idempotent on `clientOrderId`. `subaccountId` trades for a firm sub-account you may trade (your role, its KYB, its limits, no firm halt; buys pay from its custodian account and land in it).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bookKey` | string | yes |  |
| `side` | string | yes | One of: `buy` \| `sell`. |
| `quantity` | number | yes |  |
| `type` | string | no | One of: `limit` \| `market` \| `stop` \| `stop_limit`. |
| `tif` | string | no | One of: `gtc` \| `gtd` \| `ioc` \| `fok`. |
| `limitCents` | number | no |  |
| `stopCents` | number | no |  |
| `postOnly` | boolean | no |  |
| `displayQuantity` | number | no |  |
| `expiresAt` | string | no |  |
| `algo` | string | no | One of: `twap` \| `vwap`. |
| `algoEndsAt` | string | no |  |
| `funding` | string | no | One of: `card` \| `custodian`. |
| `stripePaymentMethodId` | string | no |  |
| `clientOrderId` | string | no |  |
| `subaccountId` | string | no |  |

```json
{
  "bookKey": "string",
  "side": "buy",
  "quantity": 0,
  "type": "limit",
  "tif": "gtc",
  "limitCents": 0,
  "stopCents": 0,
  "postOnly": true,
  "displayQuantity": 0,
  "expiresAt": "string",
  "algo": "twap",
  "algoEndsAt": "string",
  "funding": "card",
  "stripePaymentMethodId": "string",
  "clientOrderId": "string",
  "subaccountId": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `clientOrderId` | string | no |  |
| `source` | string | yes |  |
| `bookKey` | string | yes |  |
| `side` | string | yes | One of: `buy` \| `sell`. |
| `type` | string | yes | One of: `limit` \| `market` \| `stop` \| `stop_limit`. |
| `tif` | string | yes | One of: `gtc` \| `gtd` \| `ioc` \| `fok`. |
| `postOnly` | boolean | yes |  |
| `quantity` | number | yes |  |
| `filledQuantity` | number | yes |  |
| `avgFillCents` | number | no |  |
| `limitCents` | number | no |  |
| `stopCents` | number | no |  |
| `displayQuantity` | number | no |  |
| `algo` | string | no | One of: `twap` \| `vwap`. |
| `algoEndsAt` | string | no |  |
| `funding` | string | yes |  |
| `status` | string | yes |  |
| `rejectReason` | string | no |  |
| `expiresAt` | string | no |  |
| `createdAt` | string | yes |  |
| `updatedAt` | string | yes |  |
| `holderAccountId` | string | no | The firm sub-account's holder account it is booked to (null = your own account). |

```json
{
  "id": "string",
  "clientOrderId": "string",
  "source": "string",
  "bookKey": "string",
  "side": "buy",
  "type": "limit",
  "tif": "gtc",
  "postOnly": true,
  "quantity": 0,
  "filledQuantity": 0,
  "avgFillCents": 0,
  "limitCents": 0,
  "stopCents": 0,
  "displayQuantity": 0,
  "algo": "twap",
  "algoEndsAt": "string",
  "funding": "string",
  "status": "string",
  "rejectReason": "string",
  "expiresAt": "string",
  "createdAt": "string",
  "updatedAt": "string",
  "holderAccountId": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/pro/orders" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"bookKey":"string","side":"buy","quantity":0,"type":"limit","tif":"gtc","limitCents":0,"stopCents":0,"postOnly":true,"displayQuantity":0,"expiresAt":"string","algo":"twap","algoEndsAt":"string","funding":"card","stripePaymentMethodId":"string","clientOrderId":"string","subaccountId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/pro/orders', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"bookKey":"string","side":"buy","quantity":0,"type":"limit","tif":"gtc","limitCents":0,"stopCents":0,"postOnly":true,"displayQuantity":0,"expiresAt":"string","algo":"twap","algoEndsAt":"string","funding":"card","stripePaymentMethodId":"string","clientOrderId":"string","subaccountId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/pro/orders",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"bookKey": "string", "side": "buy", "quantity": 0, "type": "limit", "tif": "gtc", "limitCents": 0, "stopCents": 0, "postOnly": True, "displayQuantity": 0, "expiresAt": "string", "algo": "twap", "algoEndsAt": "string", "funding": "card", "stripePaymentMethodId": "string", "clientOrderId": "string", "subaccountId": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/pro/orders", strings.NewReader(`{"bookKey":"string","side":"buy","quantity":0,"type":"limit","tif":"gtc","limitCents":0,"stopCents":0,"postOnly":true,"displayQuantity":0,"expiresAt":"string","algo":"twap","algoEndsAt":"string","funding":"card","stripePaymentMethodId":"string","clientOrderId":"string","subaccountId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/pro/orders');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"bookKey":"string","side":"buy","quantity":0,"type":"limit","tif":"gtc","limitCents":0,"stopCents":0,"postOnly":true,"displayQuantity":0,"expiresAt":"string","algo":"twap","algoEndsAt":"string","funding":"card","stripePaymentMethodId":"string","clientOrderId":"string","subaccountId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/pro/orders')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"bookKey":"string","side":"buy","quantity":0,"type":"limit","tif":"gtc","limitCents":0,"stopCents":0,"postOnly":true,"displayQuantity":0,"expiresAt":"string","algo":"twap","algoEndsAt":"string","funding":"card","stripePaymentMethodId":"string","clientOrderId":"string","subaccountId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/pro/orders"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"bookKey\":\"string\",\"side\":\"buy\",\"quantity\":0,\"type\":\"limit\",\"tif\":\"gtc\",\"limitCents\":0,\"stopCents\":0,\"postOnly\":true,\"displayQuantity\":0,\"expiresAt\":\"string\",\"algo\":\"twap\",\"algoEndsAt\":\"string\",\"funding\":\"card\",\"stripePaymentMethodId\":\"string\",\"clientOrderId\":\"string\",\"subaccountId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketproorder](https://crossly.net/docs/ref-createvaultmarketproorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
