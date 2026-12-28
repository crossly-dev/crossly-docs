<!-- Synced from https://crossly.net/docs/ref-createvaultmarketprooco.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Two orders on one key, one cancels the other: when one fills or its stop triggers, the other is cancelled (a partial fill shrinks it).

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketprooco](https://crossly.net/docs/ref-createvaultmarketprooco)**, the always-current version.

## Two orders on one key, one cancels the other: when one fills or its stop triggers, the other is cancelled (a partial fill shrinks it).

**`POST https://crossly.net/api/v1/vault-markets/pro/oco`** — Two orders on one key, one cancels the other: when one fills or its stop triggers, the other is cancelled (a partial fill shrinks it).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `a` | object | yes |  |
| `a.id` | string | yes |  |
| `a.clientOrderId` | string | no |  |
| `a.source` | string | yes |  |
| `a.bookKey` | string | yes |  |
| `a.side` | string | yes | One of: `buy` \| `sell`. |
| `a.type` | string | yes | One of: `limit` \| `market` \| `stop` \| `stop_limit`. |
| `a.tif` | string | yes | One of: `gtc` \| `gtd` \| `ioc` \| `fok`. |
| `a.postOnly` | boolean | yes |  |
| `a.quantity` | number | yes |  |
| `a.filledQuantity` | number | yes |  |
| `a.avgFillCents` | number | no |  |
| `a.limitCents` | number | no |  |
| `a.stopCents` | number | no |  |
| `a.displayQuantity` | number | no |  |
| `a.algo` | string | no | One of: `twap` \| `vwap`. |
| `a.algoEndsAt` | string | no |  |
| `a.funding` | string | yes |  |
| `a.status` | string | yes |  |
| `a.rejectReason` | string | no |  |
| `a.expiresAt` | string | no |  |
| `a.createdAt` | string | yes |  |
| `a.updatedAt` | string | yes |  |
| `a.holderAccountId` | string | no | The firm sub-account's holder account it is booked to (null = your own account). |
| `b` | object | yes |  |
| `b.id` | string | yes |  |
| `b.clientOrderId` | string | no |  |
| `b.source` | string | yes |  |
| `b.bookKey` | string | yes |  |
| `b.side` | string | yes | One of: `buy` \| `sell`. |
| `b.type` | string | yes | One of: `limit` \| `market` \| `stop` \| `stop_limit`. |
| `b.tif` | string | yes | One of: `gtc` \| `gtd` \| `ioc` \| `fok`. |
| `b.postOnly` | boolean | yes |  |
| `b.quantity` | number | yes |  |
| `b.filledQuantity` | number | yes |  |
| `b.avgFillCents` | number | no |  |
| `b.limitCents` | number | no |  |
| `b.stopCents` | number | no |  |
| `b.displayQuantity` | number | no |  |
| `b.algo` | string | no | One of: `twap` \| `vwap`. |
| `b.algoEndsAt` | string | no |  |
| `b.funding` | string | yes |  |
| `b.status` | string | yes |  |
| `b.rejectReason` | string | no |  |
| `b.expiresAt` | string | no |  |
| `b.createdAt` | string | yes |  |
| `b.updatedAt` | string | yes |  |
| `b.holderAccountId` | string | no | The firm sub-account's holder account it is booked to (null = your own account). |
| `link` | object | yes |  |
| `link.id` | string | yes |  |
| `link.kind` | string | yes |  |
| `link.status` | string | yes |  |
| `link.bookKey` | string | yes |  |
| `link.entryOrderId` | string | no |  |
| `link.orderAId` | string | no |  |
| `link.orderBId` | string | no |  |
| `link.positionId` | string | no |  |
| `link.takeProfitCents` | number | no |  |
| `link.stopLossCents` | number | no |  |
| `link.trailBps` | number | no |  |
| `link.trailCents` | number | no |  |
| `link.watermarkCents` | number | no |  |
| `link.fired` | string | no |  |
| `link.reason` | string | no |  |
| `link.armedAt` | string | no |  |
| `link.doneAt` | string | no |  |
| `link.createdAt` | string | yes |  |

```json
{
  "a": {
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
  },
  "b": {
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
  },
  "link": {
    "id": "string",
    "kind": "string",
    "status": "string",
    "bookKey": "string",
    "entryOrderId": "string",
    "orderAId": "string",
    "orderBId": "string",
    "positionId": "string",
    "takeProfitCents": 0,
    "stopLossCents": 0,
    "trailBps": 0,
    "trailCents": 0,
    "watermarkCents": 0,
    "fired": "string",
    "reason": "string",
    "armedAt": "string",
    "doneAt": "string",
    "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/pro/oco" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/pro/oco', {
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
    "https://crossly.net/api/v1/vault-markets/pro/oco",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/pro/oco", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/pro/oco');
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

uri = URI('https://crossly.net/api/v1/vault-markets/pro/oco')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/pro/oco"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketprooco](https://crossly.net/docs/ref-createvaultmarketprooco). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
