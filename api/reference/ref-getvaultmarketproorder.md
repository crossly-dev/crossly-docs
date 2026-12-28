<!-- Synced from https://crossly.net/docs/ref-getvaultmarketproorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One order with its full event log.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketproorder](https://crossly.net/docs/ref-getvaultmarketproorder)**, the always-current version.

## One order with its full event log.

**`GET https://crossly.net/api/v1/vault-markets/pro/orders/{id}`** — One order with its full event log.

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
| `waitsForCall` | object | no | On a call-mode key (tier B / C, or an A key mid-call) the opening order rests for the next call and can only fill at its uncross: which call, and a plain-words note for the position view. Null on a continuous key. |
| `waitsForCall.kind` | string | yes | One of: `daily` \| `open` \| `buy_in` \| `sell_off` \| `reopen` \| `periodic`. |
| `waitsForCall.closesAt` | string | yes | The call's published close (the real one is up to a few seconds either side). |
| `waitsForCall.note` | string | yes |  |
| `events` | ListVaultMarketProEventsItem[] | yes |  |
| `events.kind` | string | yes |  |
| `events.createdAt` | string | yes |  |
| `events.userId` | string | yes |  |
| `events.quantity` | number | no |  |
| `events.orderId` | string | yes |  |
| `events.detail` | object | no |  |
| `events.priceCents` | number | no |  |
| `events.tradeId` | string | no |  |
| `events.seq` | number | yes |  |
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
  "waitsForCall": {
    "kind": "daily",
    "closesAt": "string",
    "note": "string"
  },
  "events": [
    {
      "kind": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "userId": "string",
      "quantity": 0,
      "orderId": "string",
      "detail": {},
      "priceCents": 0,
      "tradeId": "string",
      "seq": 0
    }
  ],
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
curl -X GET "https://crossly.net/api/v1/vault-markets/pro/orders/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/pro/orders/{id}', {
  method: 'GET',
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
    "GET",
    "https://crossly.net/api/v1/vault-markets/pro/orders/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/pro/orders/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/pro/orders/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'GET');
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

uri = URI('https://crossly.net/api/v1/vault-markets/pro/orders/{id}')
req = Net::HTTP::Get.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/pro/orders/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketproorder](https://crossly.net/docs/ref-getvaultmarketproorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
