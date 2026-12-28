<!-- Synced from https://crossly.net/docs/ref-createvaultmarketsetgoalbasket.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Place the "complete my set" basket bid: one GTC limit buy per missing piece, under a hard budget, paid by one of your saved cards or your custodian account. Every leg passes pre-trade risk and the ID line like any order. Idempotent on clientBasketId. One working basket per goal; its legs are cancelled once the set is complete.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketsetgoalbasket](https://crossly.net/docs/ref-createvaultmarketsetgoalbasket)**, the always-current version.

## Place the "complete my set" basket bid: one GTC limit buy per missing piece, under a hard budget, paid by one of your saved cards or your custodian account. Every leg passes pre-trade risk and the ID line like any order. Idempotent on clientBasketId. One working basket per goal; its legs are cancelled once the set is complete.

**`POST https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket`** — Place the "complete my set" basket bid: one GTC limit buy per missing piece, under a hard budget, paid by one of your saved cards or your custodian account. Every leg passes pre-trade risk and the ID line like any order. Idempotent on clientBasketId. One working basket per goal; its legs are cancelled once the set is complete.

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
| `goalId` | string | yes |  |
| `clientBasketId` | string | yes |  |
| `status` | string | yes | One of: `completed` \| `cancelled` \| `ended` \| `working`. |
| `endReason` | string | no |  |
| `budgetCents` | number | yes |  |
| `maxBpsOverMark` | number | yes |  |
| `feeBoundBps` | number | yes |  |
| `funding` | string | yes | One of: `card` \| `custodian`. |
| `source` | string | yes |  |
| `committedCents` | number | yes |  |
| `spentCents` | number | yes |  |
| `leftCents` | number | yes |  |
| `counts` | object | yes |  |
| `counts.working` | number | yes |  |
| `counts.filled` | number | yes |  |
| `counts.cancelled` | number | yes |  |
| `counts.rejected` | number | yes |  |
| `createdAt` | string | yes |  |
| `endedAt` | string | no |  |
| `legs` | ListVaultMarketSetGoalBasketsItemLegs[] | yes |  |
| `legs.id` | string | yes |  |
| `legs.skuId` | string | yes |  |
| `legs.title` | string | yes |  |
| `legs.bookKey` | string | yes |  |
| `legs.markCents` | number | no |  |
| `legs.limitCents` | number | yes |  |
| `legs.orderId` | string | no |  |
| `legs.status` | string | yes | One of: `pending` \| `cancelled` \| `rejected` \| `filled` \| `working`. |
| `legs.error` | string | no |  |
| `legs.filledCents` | number | no |  |

```json
{
  "id": "string",
  "goalId": "string",
  "clientBasketId": "string",
  "status": "completed",
  "endReason": "string",
  "budgetCents": 0,
  "maxBpsOverMark": 0,
  "feeBoundBps": 0,
  "funding": "card",
  "source": "string",
  "committedCents": 0,
  "spentCents": 0,
  "leftCents": 0,
  "counts": {
    "working": 0,
    "filled": 0,
    "cancelled": 0,
    "rejected": 0
  },
  "createdAt": "string",
  "endedAt": "string",
  "legs": [
    {
      "id": "string",
      "skuId": "string",
      "title": "string",
      "bookKey": "string",
      "markCents": 0,
      "limitCents": 0,
      "orderId": "string",
      "status": "pending",
      "error": "string",
      "filledCents": 0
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
curl -X POST "https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket', {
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
    "https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket');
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

uri = URI('https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/set-goals/{id}/basket"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketsetgoalbasket](https://crossly.net/docs/ref-createvaultmarketsetgoalbasket). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
