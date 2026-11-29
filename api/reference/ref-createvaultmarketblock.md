<!-- Synced from https://crossly.net/docs/ref-createvaultmarketblock.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Place a block buy for an entity: one order booked to the first sub-account in `plan` (it pays from its custodian account), split across every sub-account in the plan at the average price, fees included, once it is done and the custodian confirmed each payment. Each share's cash moves between the entity's own custodian accounts; its units move only after that settles. Every sub-account must be one you may trade, and its share must fit its limits.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketblock](https://crossly.net/docs/ref-createvaultmarketblock)**, the always-current version.

## Place a block buy for an entity: one order booked to the first sub-account in `plan` (it pays from its custodian account), split across every sub-account in the plan at the average price, fees included, once it is done and the custodian confirmed each payment. Each share's cash moves between the entity's own custodian accounts; its units move only after that settles. Every sub-account must be one you may trade, and its share must fit its limits.

**`POST https://crossly.net/api/v1/vault-markets/blocks`** — Place a block buy for an entity: one order booked to the first sub-account in `plan` (it pays from its custodian account), split across every sub-account in the plan at the average price, fees included, once it is done and the custodian confirmed each payment. Each share's cash moves between the entity's own custodian accounts; its units move only after that settles. Every sub-account must be one you may trade, and its share must fit its limits.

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
| `order.side` | string | yes |  |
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/vault-markets/blocks" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/blocks', {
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
    "https://crossly.net/api/v1/vault-markets/blocks",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/blocks", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/blocks');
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

uri = URI('https://crossly.net/api/v1/vault-markets/blocks')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/blocks"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketblock](https://crossly.net/docs/ref-createvaultmarketblock). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
