<!-- Synced from https://crossly.net/docs/ref-createvaultmarketblock.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Place a block buy for an entity: one order booked to the first sub-account in `plan` (it pays from its custodian account), split across every sub-account in the plan at the average price, fees included, once it is done and the custodian confirmed each payment. Each share's cash moves between the entity's own custodian accounts; its units move only after that settles. Every sub-account must be one you may trade, and its share must fit its limits.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketblock](https://crossly.net/docs/ref-createvaultmarketblock)**, the always-current version.

## Place a block buy for an entity: one order booked to the first sub-account in `plan` (it pays from its custodian account), split across every sub-account in the plan at the average price, fees included, once it is done and the custodian confirmed each payment. Each share's cash moves between the entity's own custodian accounts; its units move only after that settles. Every sub-account must be one you may trade, and its share must fit its limits.

**`POST https://crossly.net/api/v1/vault-markets/blocks`** — Place a block buy for an entity: one order booked to the first sub-account in `plan` (it pays from its custodian account), split across every sub-account in the plan at the average price, fees included, once it is done and the custodian confirmed each payment. Each share's cash moves between the entity's own custodian accounts; its units move only after that settles. Every sub-account must be one you may trade, and its share must fit its limits.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `entityId` | string | yes |  |
| `order` | object | yes |  |
| `order.quantity` | number | yes |  |
| `order.side` | string | yes | One of: `buy` \| `sell`. |
| `order.bookKey` | string | yes |  |
| `order.type` | string | no | One of: `limit` \| `market` \| `stop` \| `stop_limit`. |
| `order.expiresAt` | string | no |  |
| `order.tif` | string | no | One of: `gtc` \| `gtd` \| `ioc` \| `fok`. |
| `order.clientOrderId` | string | no |  |
| `order.limitCents` | number | no |  |
| `order.postOnly` | boolean | no |  |
| `order.stopCents` | number | no |  |
| `order.displayQuantity` | number | no |  |
| `order.algo` | string | no | One of: `twap` \| `vwap`. |
| `order.algoEndsAt` | string | no |  |
| `plan` | CreateVaultMarketBlockRequestPlan[] | yes |  |
| `plan.subaccountId` | string | yes |  |
| `plan.quantity` | number | yes |  |
| `note` | string | no |  |

```json
{
  "entityId": "string",
  "order": {
    "quantity": 0,
    "side": "buy",
    "bookKey": "string",
    "type": "limit",
    "expiresAt": "string",
    "tif": "gtc",
    "clientOrderId": "string",
    "limitCents": 0,
    "postOnly": true,
    "stopCents": 0,
    "displayQuantity": 0,
    "algo": "twap",
    "algoEndsAt": "string"
  },
  "plan": [
    {
      "subaccountId": "string",
      "quantity": 0
    }
  ],
  "note": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `orderId` | string | yes |  |
| `entityId` | string | yes |  |
| `status` | string | yes |  |
| `note` | string | no |  |
| `fixAllocId` | string | no |  |
| `order` | object | no |  |
| `order.bookKey` | string | yes |  |
| `order.side` | string | yes | One of: `buy` \| `sell`. |
| `order.quantity` | number | yes |  |
| `order.filledQuantity` | number | yes |  |
| `order.avgFillCents` | number | no |  |
| `order.status` | string | yes |  |
| `order.limitCents` | number | no |  |
| `lines` | ListVaultMarketBlocksItemLines[] | yes |  |
| `lines.subaccountId` | string | yes |  |
| `lines.accountId` | string | yes |  |
| `lines.lead` | boolean | yes |  |
| `lines.plannedQuantity` | number | yes |  |
| `lines.allocatedQuantity` | number | no |  |
| `lines.avgPriceCents` | number | no |  |
| `lines.cashCents` | number | no |  |
| `lines.status` | string | yes |  |
| `lines.error` | string | no |  |
| `lines.allocatedAt` | string | no |  |
| `createdAt` | string | yes |  |
| `allocatedAt` | string | no |  |
| `method` | string | yes |  |

```json
{
  "orderId": "string",
  "entityId": "string",
  "status": "string",
  "note": "string",
  "fixAllocId": "string",
  "order": {
    "bookKey": "string",
    "side": "buy",
    "quantity": 0,
    "filledQuantity": 0,
    "avgFillCents": 0,
    "status": "string",
    "limitCents": 0
  },
  "lines": [
    {
      "subaccountId": "string",
      "accountId": "string",
      "lead": true,
      "plannedQuantity": 0,
      "allocatedQuantity": 0,
      "avgPriceCents": 0,
      "cashCents": 0,
      "status": "string",
      "error": "string",
      "allocatedAt": "string"
    }
  ],
  "createdAt": "string",
  "allocatedAt": "string",
  "method": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/blocks" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"entityId":"string","order":{"quantity":0,"side":"buy","bookKey":"string","type":"limit","expiresAt":"string","tif":"gtc","clientOrderId":"string","limitCents":0,"postOnly":true,"stopCents":0,"displayQuantity":0,"algo":"twap","algoEndsAt":"string"},"plan":[{"subaccountId":"string","quantity":0}],"note":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/blocks', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"entityId":"string","order":{"quantity":0,"side":"buy","bookKey":"string","type":"limit","expiresAt":"string","tif":"gtc","clientOrderId":"string","limitCents":0,"postOnly":true,"stopCents":0,"displayQuantity":0,"algo":"twap","algoEndsAt":"string"},"plan":[{"subaccountId":"string","quantity":0}],"note":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/blocks",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"entityId": "string", "order": {"quantity": 0, "side": "buy", "bookKey": "string", "type": "limit", "expiresAt": "string", "tif": "gtc", "clientOrderId": "string", "limitCents": 0, "postOnly": True, "stopCents": 0, "displayQuantity": 0, "algo": "twap", "algoEndsAt": "string"}, "plan": [{"subaccountId": "string", "quantity": 0}], "note": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/blocks", strings.NewReader(`{"entityId":"string","order":{"quantity":0,"side":"buy","bookKey":"string","type":"limit","expiresAt":"string","tif":"gtc","clientOrderId":"string","limitCents":0,"postOnly":true,"stopCents":0,"displayQuantity":0,"algo":"twap","algoEndsAt":"string"},"plan":[{"subaccountId":"string","quantity":0}],"note":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/blocks');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"entityId":"string","order":{"quantity":0,"side":"buy","bookKey":"string","type":"limit","expiresAt":"string","tif":"gtc","clientOrderId":"string","limitCents":0,"postOnly":true,"stopCents":0,"displayQuantity":0,"algo":"twap","algoEndsAt":"string"},"plan":[{"subaccountId":"string","quantity":0}],"note":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/blocks')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"entityId":"string","order":{"quantity":0,"side":"buy","bookKey":"string","type":"limit","expiresAt":"string","tif":"gtc","clientOrderId":"string","limitCents":0,"postOnly":true,"stopCents":0,"displayQuantity":0,"algo":"twap","algoEndsAt":"string"},"plan":[{"subaccountId":"string","quantity":0}],"note":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/blocks"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"entityId\":\"string\",\"order\":{\"quantity\":0,\"side\":\"buy\",\"bookKey\":\"string\",\"type\":\"limit\",\"expiresAt\":\"string\",\"tif\":\"gtc\",\"clientOrderId\":\"string\",\"limitCents\":0,\"postOnly\":true,\"stopCents\":0,\"displayQuantity\":0,\"algo\":\"twap\",\"algoEndsAt\":\"string\"},\"plan\":[{\"subaccountId\":\"string\",\"quantity\":0}],\"note\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketblock](https://crossly.net/docs/ref-createvaultmarketblock). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
