<!-- Synced from https://crossly.net/docs/ref-createvaultmarketpredictionpositionclose.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Close a position: your resting sells on the market are cancelled and everything you hold is sold now (market, 10-cent band) or at `priceCents`. Returns the sell order.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketpredictionpositionclose](https://crossly.net/docs/ref-createvaultmarketpredictionpositionclose)**, the always-current version.

## Close a position: your resting sells on the market are cancelled and everything you hold is sold now (market, 10-cent band) or at `priceCents`. Returns the sell order.

**`POST https://crossly.net/api/v1/vault-markets/predictions/positions/close`** — Close a position: your resting sells on the market are cancelled and everything you hold is sold now (market, 10-cent band) or at `priceCents`. Returns the sell order.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `marketId` | string | yes |  |
| `venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `action` | string | yes |  |
| `side` | string | yes | One of: `no` \| `yes`. |
| `priceCents` | number | yes |  |
| `bookPriceCents` | number | yes |  |
| `reduceOnly` | boolean | yes |  |
| `type` | string | yes |  |
| `tif` | string | yes |  |
| `postOnly` | boolean | yes |  |
| `quantity` | number | yes |  |
| `filled` | number | yes |  |
| `status` | string | yes |  |
| `expiresAt` | string | no |  |
| `clientOrderId` | string | no |  |
| `lockedCents` | number | yes |  |
| `feeCents` | number | yes |  |
| `costCents` | number | yes |  |
| `cancelReason` | string | no |  |
| `source` | string | yes |  |
| `createdAt` | string | yes |  |
| `doneAt` | string | no |  |
| `playMoney` | boolean | yes |  |
| `fills` | CreateVaultMarketPredictionOrderResponseFills[] | yes |  |
| `fills.id` | string | yes |  |
| `fills.contracts` | number | yes |  |
| `fills.yesPriceCents` | number | yes |  |
| `fills.role` | string | yes |  |
| `fills.feeCents` | number | yes |  |
| `fills.kind` | string | yes |  |
| `fills.at` | string | yes |  |

```json
{
  "id": "string",
  "marketId": "string",
  "venue": "self",
  "action": "string",
  "side": "no",
  "priceCents": 0,
  "bookPriceCents": 0,
  "reduceOnly": true,
  "type": "string",
  "tif": "string",
  "postOnly": true,
  "quantity": 0,
  "filled": 0,
  "status": "string",
  "expiresAt": "string",
  "clientOrderId": "string",
  "lockedCents": 0,
  "feeCents": 0,
  "costCents": 0,
  "cancelReason": "string",
  "source": "string",
  "createdAt": "string",
  "doneAt": "string",
  "playMoney": true,
  "fills": [
    {
      "id": "string",
      "contracts": 0,
      "yesPriceCents": 0,
      "role": "string",
      "feeCents": 0,
      "kind": "string",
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
curl -X POST "https://crossly.net/api/v1/vault-markets/predictions/positions/close" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/predictions/positions/close', {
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
    "https://crossly.net/api/v1/vault-markets/predictions/positions/close",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/predictions/positions/close", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/predictions/positions/close');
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

uri = URI('https://crossly.net/api/v1/vault-markets/predictions/positions/close')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/predictions/positions/close"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketpredictionpositionclose](https://crossly.net/docs/ref-createvaultmarketpredictionpositionclose). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
