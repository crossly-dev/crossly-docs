<!-- Synced from https://crossly.net/docs/ref-createvaultmarketunitsellnow.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sell one unit of this item now into the best bid (Instant Exit: an immediate-or-cancel pro order), never below `minCents`. Returns `{ status: filled | missed, filledCents, quote, order }`.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketunitsellnow](https://crossly.net/docs/ref-createvaultmarketunitsellnow)**, the always-current version.

## Sell one unit of this item now into the best bid (Instant Exit: an immediate-or-cancel pro order), never below `minCents`. Returns `{ status: filled | missed, filledCents, quote, order }`.

**`POST https://crossly.net/api/v1/vault-markets/units/{id}/sell-now`** — Sell one unit of this item now into the best bid (Instant Exit: an immediate-or-cancel pro order), never below `minCents`. Returns `{ status: filled | missed, filledCents, quote, order }`.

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
| `status` | string | yes | One of: `missed` \| `filled`. |
| `filledCents` | number | no |  |
| `quote` | object | yes |  |
| `quote.bookKey` | string | yes |  |
| `quote.markCents` | number | no |  |
| `quote.bestBidCents` | number | no |  |
| `quote.unitsAtBest` | number | yes | Units bid at the best price (how many can go at once). |
| `quote.shareOfMarkBps` | number | no |  |
| `quote.dealerBid` | boolean | yes | A verified dealer's standing bid is at the best price. |
| `quote.committedDealers` | number | yes | Dealers keeping an Instant Exit band on this key right now. |
| `quote.levels` | CreateVaultMarketInstantExitResponseQuoteLevels[] | yes |  |
| `quote.levels.priceCents` | number | yes |  |
| `quote.levels.units` | number | yes |  |
| `quote.levels.dealer` | boolean | yes |  |
| `quote.floorBps` | number | yes | The lowest share of the mark this key's Instant Exit sells at (its tier's band). |
| `quote.available` | boolean | yes |  |
| `quote.reason` | string | no |  |
| `order` | object | yes |  |
| `order.id` | string | yes |  |
| `order.clientOrderId` | string | no |  |
| `order.source` | string | yes |  |
| `order.bookKey` | string | yes |  |
| `order.side` | string | yes | One of: `buy` \| `sell`. |
| `order.type` | string | yes | One of: `limit` \| `market` \| `stop` \| `stop_limit`. |
| `order.tif` | string | yes | One of: `gtc` \| `gtd` \| `ioc` \| `fok`. |
| `order.postOnly` | boolean | yes |  |
| `order.quantity` | number | yes |  |
| `order.filledQuantity` | number | yes |  |
| `order.avgFillCents` | number | no |  |
| `order.limitCents` | number | no |  |
| `order.stopCents` | number | no |  |
| `order.displayQuantity` | number | no |  |
| `order.algo` | string | no | One of: `twap` \| `vwap`. |
| `order.algoEndsAt` | string | no |  |
| `order.funding` | string | yes |  |
| `order.status` | string | yes |  |
| `order.rejectReason` | string | no |  |
| `order.expiresAt` | string | no |  |
| `order.createdAt` | string | yes |  |
| `order.updatedAt` | string | yes |  |
| `order.holderAccountId` | string | no | The firm sub-account's holder account it is booked to (null = your own account). |

```json
{
  "status": "missed",
  "filledCents": 0,
  "quote": {
    "bookKey": "string",
    "markCents": 0,
    "bestBidCents": 0,
    "unitsAtBest": 0,
    "shareOfMarkBps": 0,
    "dealerBid": true,
    "committedDealers": 0,
    "levels": [
      {
        "priceCents": 0,
        "units": 0,
        "dealer": true
      }
    ],
    "floorBps": 0,
    "available": true,
    "reason": "string"
  },
  "order": {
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
curl -X POST "https://crossly.net/api/v1/vault-markets/units/{id}/sell-now" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/units/{id}/sell-now', {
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
    "https://crossly.net/api/v1/vault-markets/units/{id}/sell-now",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/units/{id}/sell-now", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/units/{id}/sell-now');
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

uri = URI('https://crossly.net/api/v1/vault-markets/units/{id}/sell-now')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/units/{id}/sell-now"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketunitsellnow](https://crossly.net/docs/ref-createvaultmarketunitsellnow). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
