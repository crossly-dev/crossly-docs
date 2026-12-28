<!-- Synced from https://crossly.net/docs/ref-createvaultmarketoptionpracticecombo.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A practice strategy (play money): the same ticket as a real one, filled at the practice maker's quotes when the net is inside the limit.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketoptionpracticecombo](https://crossly.net/docs/ref-createvaultmarketoptionpracticecombo)**, the always-current version.

## A practice strategy (play money): the same ticket as a real one, filled at the practice maker's quotes when the net is inside the limit.

**`POST https://crossly.net/api/v1/vault-markets/options/practice/combos`** — A practice strategy (play money): the same ticket as a real one, filled at the practice maker's quotes when the net is inside the limit.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `combo` | object | yes |  |
| `combo.id` | string | yes |  |
| `combo.venue` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `combo.strategy` | string | yes |  |
| `combo.comboKey` | string | yes |  |
| `combo.side` | string | yes | One of: `buy` \| `sell`. |
| `combo.legs` | ListVaultMarketOptionCombosItemLegs[] | yes | The legs as you hold them. |
| `combo.legs.contractId` | string | yes |  |
| `combo.legs.side` | string | yes | One of: `buy` \| `sell`. |
| `combo.legs.ratio` | number | yes |  |
| `combo.netCents` | number | yes | Per combo unit, in your terms: + you pay (a debit), - you receive (a credit). |
| `combo.canonicalPriceCents` | number | yes |  |
| `combo.qtyMilli` | number | yes |  |
| `combo.filledMilli` | number | yes |  |
| `combo.tif` | string | yes | One of: `gtc` \| `gtd` \| `ioc`. |
| `combo.expiresAt` | string | no |  |
| `combo.status` | string | yes | One of: `cancelled` \| `rejected` \| `filled` \| `working` \| `partially_filled`. |
| `combo.cancelReason` | string | no |  |
| `combo.rollOfPositionId` | string | no |  |
| `combo.clientOrderId` | string | no |  |
| `combo.holderAccountId` | string | no |  |
| `combo.createdAt` | string | yes |  |
| `combo.updatedAt` | string | yes |  |
| `practice` | boolean | yes |  |
| `makerNetCents` | number | yes |  |
| `legPricesCents` | number[] | yes |  |

```json
{
  "combo": {
    "id": "string",
    "venue": "self",
    "strategy": "string",
    "comboKey": "string",
    "side": "buy",
    "legs": [
      {
        "contractId": "string",
        "side": "buy",
        "ratio": 0
      }
    ],
    "netCents": 0,
    "canonicalPriceCents": 0,
    "qtyMilli": 0,
    "filledMilli": 0,
    "tif": "gtc",
    "expiresAt": "string",
    "status": "cancelled",
    "cancelReason": "string",
    "rollOfPositionId": "string",
    "clientOrderId": "string",
    "holderAccountId": "string",
    "createdAt": "string",
    "updatedAt": "string"
  },
  "practice": true,
  "makerNetCents": 0,
  "legPricesCents": [
    0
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
curl -X POST "https://crossly.net/api/v1/vault-markets/options/practice/combos" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/options/practice/combos', {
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
    "https://crossly.net/api/v1/vault-markets/options/practice/combos",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/options/practice/combos", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/options/practice/combos');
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

uri = URI('https://crossly.net/api/v1/vault-markets/options/practice/combos')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/options/practice/combos"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketoptionpracticecombo](https://crossly.net/docs/ref-createvaultmarketoptionpracticecombo). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
