<!-- Synced from https://crossly.net/docs/ref-createvaultmarketpredictioncomborfqaccept.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Take one live, firm answer to your combo request (`quoteId`): both stakes are locked and the combo opens. Returns the combo.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketpredictioncomborfqaccept](https://crossly.net/docs/ref-createvaultmarketpredictioncomborfqaccept)**, the always-current version.

## Take one live, firm answer to your combo request (`quoteId`): both stakes are locked and the combo opens. Returns the combo.

**`POST https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs/{id}/accept`** — Take one live, firm answer to your combo request (`quoteId`): both stakes are locked and the combo opens. Returns the combo.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `playMoney` | boolean | yes |  |
| `role` | string | no |  |
| `contracts` | number | yes |  |
| `priceCents` | number | yes |  |
| `priceBps` | number | yes |  |
| `buyerStakeCents` | number | yes |  |
| `makerStakeCents` | number | yes |  |
| `potCents` | number | yes |  |
| `feeCents` | number | yes |  |
| `yourStakeCents` | number | no |  |
| `legs` | ListVaultMarketPredictionCombosItemLegs[] | yes |  |
| `legs.marketId` | string | yes |  |
| `legs.side` | string | yes | One of: `no` \| `yes`. |
| `legs.ticker` | string | no |  |
| `legs.title` | string | no |  |
| `legs.probBps` | number | no |  |
| `legs.outcome` | string | no | One of: `void` \| `no` \| `yes`. |
| `adjustments` | object[] | yes |  |
| `status` | string | yes | One of: `void` \| `open` \| `won` \| `lost`. |
| `payoutCents` | number | no |  |
| `youWon` | boolean | no |  |
| `settledAt` | string | no |  |
| `createdAt` | string | yes |  |
| `rule` | string | yes |  |

```json
{
  "id": "string",
  "venue": "self",
  "playMoney": true,
  "role": "string",
  "contracts": 0,
  "priceCents": 0,
  "priceBps": 0,
  "buyerStakeCents": 0,
  "makerStakeCents": 0,
  "potCents": 0,
  "feeCents": 0,
  "yourStakeCents": 0,
  "legs": [
    {
      "marketId": "string",
      "side": "no",
      "ticker": "string",
      "title": "string",
      "probBps": 0,
      "outcome": "void"
    }
  ],
  "adjustments": [
    {}
  ],
  "status": "void",
  "payoutCents": 0,
  "youWon": true,
  "settledAt": "string",
  "createdAt": "string",
  "rule": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs/{id}/accept" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs/{id}/accept', {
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
    "https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs/{id}/accept",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs/{id}/accept", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs/{id}/accept');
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

uri = URI('https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs/{id}/accept')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/predictions/combos/rfqs/{id}/accept"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketpredictioncomborfqaccept](https://crossly.net/docs/ref-createvaultmarketpredictioncomborfqaccept). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
