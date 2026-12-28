<!-- Synced from https://crossly.net/docs/ref-createvaultmarketoptioncoveredcall.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Write a covered call: lock a stored vault unit (`vaultItemId`) as collateral and sell up to one call on its own key (`contractId`, `quantity` <= 1) at a price or an implied vol. The unit cannot be sold, moved, lent or withdrawn until the call is bought back or expires; if assigned you pay cash, or the unit sells at the vault auction to cover.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketoptioncoveredcall](https://crossly.net/docs/ref-createvaultmarketoptioncoveredcall)**, the always-current version.

## Write a covered call: lock a stored vault unit (`vaultItemId`) as collateral and sell up to one call on its own key (`contractId`, `quantity` <= 1) at a price or an implied vol. The unit cannot be sold, moved, lent or withdrawn until the call is bought back or expires; if assigned you pay cash, or the unit sells at the vault auction to cover.

**`POST https://crossly.net/api/v1/vault-markets/options/covered-calls`** — Write a covered call: lock a stored vault unit (`vaultItemId`) as collateral and sell up to one call on its own key (`contractId`, `quantity` <= 1) at a price or an implied vol. The unit cannot be sold, moved, lent or withdrawn until the call is bought back or expires; if assigned you pay cash, or the unit sells at the vault auction to cover.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `vaultItemId` | string | yes |  |
| `contractId` | string | yes |  |
| `quantity` | number | no |  |
| `quoteMode` | string | no | One of: `price` \| `iv`. |
| `priceCents` | number | no |  |
| `iv` | number | no |  |
| `tif` | string | no | One of: `gtc` \| `gtd` \| `ioc`. |
| `expiresAt` | string | no |  |
| `termsVersion` | string | no |  |

```json
{
  "vaultItemId": "string",
  "contractId": "string",
  "quantity": 0,
  "quoteMode": "price",
  "priceCents": 0,
  "iv": 0,
  "tif": "gtc",
  "expiresAt": "string",
  "termsVersion": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/vault-markets/options/orders`.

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
curl -X POST "https://crossly.net/api/v1/vault-markets/options/covered-calls" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"vaultItemId":"string","contractId":"string","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"tif":"gtc","expiresAt":"string","termsVersion":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/options/covered-calls', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"vaultItemId":"string","contractId":"string","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"tif":"gtc","expiresAt":"string","termsVersion":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/options/covered-calls",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"vaultItemId": "string", "contractId": "string", "quantity": 0, "quoteMode": "price", "priceCents": 0, "iv": 0, "tif": "gtc", "expiresAt": "string", "termsVersion": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/options/covered-calls", strings.NewReader(`{"vaultItemId":"string","contractId":"string","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"tif":"gtc","expiresAt":"string","termsVersion":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/options/covered-calls');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"vaultItemId":"string","contractId":"string","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"tif":"gtc","expiresAt":"string","termsVersion":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/options/covered-calls')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"vaultItemId":"string","contractId":"string","quantity":0,"quoteMode":"price","priceCents":0,"iv":0,"tif":"gtc","expiresAt":"string","termsVersion":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/options/covered-calls"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"vaultItemId\":\"string\",\"contractId\":\"string\",\"quantity\":0,\"quoteMode\":\"price\",\"priceCents\":0,\"iv\":0,\"tif\":\"gtc\",\"expiresAt\":\"string\",\"termsVersion\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketoptioncoveredcall](https://crossly.net/docs/ref-createvaultmarketoptioncoveredcall). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
