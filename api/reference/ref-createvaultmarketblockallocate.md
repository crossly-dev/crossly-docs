<!-- Synced from https://crossly.net/docs/ref-createvaultmarketblockallocate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Allocate a done block now (the keeper does it too). Returns `{ outcome, block }`: allocated, waiting (a payment or transfer is not settled yet), nothing_filled or none.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketblockallocate](https://crossly.net/docs/ref-createvaultmarketblockallocate)**, the always-current version.

## Allocate a done block now (the keeper does it too). Returns `{ outcome, block }`: allocated, waiting (a payment or transfer is not settled yet), nothing_filled or none.

**`POST https://crossly.net/api/v1/vault-markets/blocks/{orderId}/allocate`** — Allocate a done block now (the keeper does it too). Returns `{ outcome, block }`: allocated, waiting (a payment or transfer is not settled yet), nothing_filled or none.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `orderId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `outcome` | string | yes | One of: `none` \| `waiting` \| `allocated` \| `nothing_filled`. |
| `block` | object | yes |  |
| `block.orderId` | string | yes |  |
| `block.entityId` | string | yes |  |
| `block.status` | string | yes |  |
| `block.note` | string | no |  |
| `block.fixAllocId` | string | no |  |
| `block.order` | object | no |  |
| `block.order.bookKey` | string | yes |  |
| `block.order.side` | string | yes | One of: `buy` \| `sell`. |
| `block.order.quantity` | number | yes |  |
| `block.order.filledQuantity` | number | yes |  |
| `block.order.avgFillCents` | number | no |  |
| `block.order.status` | string | yes |  |
| `block.order.limitCents` | number | no |  |
| `block.lines` | ListVaultMarketBlocksItemLines[] | yes |  |
| `block.lines.subaccountId` | string | yes |  |
| `block.lines.accountId` | string | yes |  |
| `block.lines.lead` | boolean | yes |  |
| `block.lines.plannedQuantity` | number | yes |  |
| `block.lines.allocatedQuantity` | number | no |  |
| `block.lines.avgPriceCents` | number | no |  |
| `block.lines.cashCents` | number | no |  |
| `block.lines.status` | string | yes |  |
| `block.lines.error` | string | no |  |
| `block.lines.allocatedAt` | string | no |  |
| `block.createdAt` | string | yes |  |
| `block.allocatedAt` | string | no |  |
| `block.method` | string | yes |  |

```json
{
  "outcome": "none",
  "block": {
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
curl -X POST "https://crossly.net/api/v1/vault-markets/blocks/{orderId}/allocate" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/blocks/{orderId}/allocate', {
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
    "https://crossly.net/api/v1/vault-markets/blocks/{orderId}/allocate",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/blocks/{orderId}/allocate", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/blocks/{orderId}/allocate');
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

uri = URI('https://crossly.net/api/v1/vault-markets/blocks/{orderId}/allocate')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/blocks/{orderId}/allocate"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketblockallocate](https://crossly.net/docs/ref-createvaultmarketblockallocate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
