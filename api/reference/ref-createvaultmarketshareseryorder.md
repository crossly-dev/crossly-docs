<!-- Synced from https://crossly.net/docs/ref-createvaultmarketshareseryorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Place an order on a series’ share book: `side`, `type` limit or market (immediate-or-cancel inside a 10% band), `tif` gtc / gtd (`expiresAt`) / ioc, whole `shares` or a buy’s `amountCents` (turned into whole shares at the most it could pay), integer `limitCents` a share, `postOnly`. Fees: maker 0, taker 100 bps plus the broker-dealer pass-through. Self-trades are prevented. Pass `requestId` to make a retry safe.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketshareseryorder](https://crossly.net/docs/ref-createvaultmarketshareseryorder)**, the always-current version.

## Place an order on a series’ share book: `side`, `type` limit or market (immediate-or-cancel inside a 10% band), `tif` gtc / gtd (`expiresAt`) / ioc, whole `shares` or a buy’s `amountCents` (turned into whole shares at the most it could pay), integer `limitCents` a share, `postOnly`. Fees: maker 0, taker 100 bps plus the broker-dealer pass-through. Self-trades are prevented. Pass `requestId` to make a retry safe.

**`POST https://crossly.net/api/v1/vault-markets/shares/series/{id}/orders`** — Place an order on a series’ share book: `side`, `type` limit or market (immediate-or-cancel inside a 10% band), `tif` gtc / gtd (`expiresAt`) / ioc, whole `shares` or a buy’s `amountCents` (turned into whole shares at the most it could pay), integer `limitCents` a share, `postOnly`. Fees: maker 0, taker 100 bps plus the broker-dealer pass-through. Self-trades are prevented. Pass `requestId` to make a retry safe.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `side` | string | yes | One of: `buy` \| `sell`. |
| `type` | string | yes | One of: `limit` \| `market`. |
| `tif` | string | no | One of: `gtc` \| `gtd` \| `ioc`. |
| `shares` | number | no |  |
| `amountCents` | number | no |  |
| `limitCents` | number | no |  |
| `expiresAt` |  | no |  |
| `postOnly` | boolean | no |  |
| `requestId` |  | no |  |
| `jointVaultId` |  | no |  |

```json
{
  "side": "buy",
  "type": "limit",
  "tif": "gtc",
  "shares": 0,
  "amountCents": 0,
  "limitCents": 0,
  "expiresAt": {},
  "postOnly": true,
  "requestId": {},
  "jointVaultId": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `seriesId` | string | yes |  |
| `side` | string | yes | One of: `buy` \| `sell`. |
| `type` | string | yes | One of: `limit` \| `market`. |
| `tif` | string | yes | One of: `gtc` \| `gtd` \| `ioc`. |
| `postOnly` | boolean | yes |  |
| `shares` | number | yes |  |
| `filledShares` | number | yes |  |
| `remainingShares` | number | yes |  |
| `limitCents` | number | yes |  |
| `amountCents` | number | no |  |
| `avgFillCents` | number | no |  |
| `status` | string | yes |  |
| `rejectReason` | string | no |  |
| `expiresAt` | string | no |  |
| `jointVaultId` | string | no |  |
| `createdAt` | string | yes |  |

```json
{
  "id": "string",
  "seriesId": "string",
  "side": "buy",
  "type": "limit",
  "tif": "gtc",
  "postOnly": true,
  "shares": 0,
  "filledShares": 0,
  "remainingShares": 0,
  "limitCents": 0,
  "amountCents": 0,
  "avgFillCents": 0,
  "status": "string",
  "rejectReason": "string",
  "expiresAt": "string",
  "jointVaultId": "string",
  "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/shares/series/{id}/orders" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"side":"buy","type":"limit","tif":"gtc","shares":0,"amountCents":0,"limitCents":0,"expiresAt":{},"postOnly":true,"requestId":{},"jointVaultId":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/shares/series/{id}/orders', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"side":"buy","type":"limit","tif":"gtc","shares":0,"amountCents":0,"limitCents":0,"expiresAt":{},"postOnly":true,"requestId":{},"jointVaultId":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/shares/series/{id}/orders",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"side": "buy", "type": "limit", "tif": "gtc", "shares": 0, "amountCents": 0, "limitCents": 0, "expiresAt": {}, "postOnly": True, "requestId": {}, "jointVaultId": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/shares/series/{id}/orders", strings.NewReader(`{"side":"buy","type":"limit","tif":"gtc","shares":0,"amountCents":0,"limitCents":0,"expiresAt":{},"postOnly":true,"requestId":{},"jointVaultId":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/shares/series/{id}/orders');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"side":"buy","type":"limit","tif":"gtc","shares":0,"amountCents":0,"limitCents":0,"expiresAt":{},"postOnly":true,"requestId":{},"jointVaultId":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/shares/series/{id}/orders')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"side":"buy","type":"limit","tif":"gtc","shares":0,"amountCents":0,"limitCents":0,"expiresAt":{},"postOnly":true,"requestId":{},"jointVaultId":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/shares/series/{id}/orders"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"side\":\"buy\",\"type\":\"limit\",\"tif\":\"gtc\",\"shares\":0,\"amountCents\":0,\"limitCents\":0,\"expiresAt\":{},\"postOnly\":true,\"requestId\":{},\"jointVaultId\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketshareseryorder](https://crossly.net/docs/ref-createvaultmarketshareseryorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
