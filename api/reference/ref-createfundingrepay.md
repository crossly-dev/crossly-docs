<!-- Synced from https://crossly.net/docs/ref-createfundingrepay.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Repay. source "balance" (default) takes it from your available Stripe payout balance and applies it at once. source "card" returns a PaymentIntent client secret to confirm with Stripe; source "checkout" returns checkoutUrl, a hosted Stripe Checkout page the seller pays on (no Stripe SDK needed). source "cbx" pays early from your EARNED CBX at the obligation rate (granted and funding CBX never repay a line) and applies at once. Card and checkout apply when the payment succeeds. Never more than you owe; idempotent on idempotencyKey.

> Read this page on crossly.net: **[crossly.net/docs/ref-createfundingrepay](https://crossly.net/docs/ref-createfundingrepay)**, the always-current version.

## Repay. source "balance" (default) takes it from your available Stripe payout balance and applies it at once. source "card" returns a PaymentIntent client secret to confirm with Stripe; source "checkout" returns checkoutUrl, a hosted Stripe Checkout page the seller pays on (no Stripe SDK needed). source "cbx" pays early from your EARNED CBX at the obligation rate (granted and funding CBX never repay a line) and applies at once. Card and checkout apply when the payment succeeds. Never more than you owe; idempotent on idempotencyKey.

**`POST https://crossly.net/api/v1/funding/repay`** — Repay. source "balance" (default) takes it from your available Stripe payout balance and applies it at once. source "card" returns a PaymentIntent client secret to confirm with Stripe; source "checkout" returns checkoutUrl, a hosted Stripe Checkout page the seller pays on (no Stripe SDK needed). source "cbx" pays early from your EARNED CBX at the obligation rate (granted and funding CBX never repay a line) and applies at once. Card and checkout apply when the payment succeeds. Never more than you owe; idempotent on idempotencyKey.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `amountCents` | number | yes |  |
| `idempotencyKey` | string | yes |  |
| `source` | string | no | One of: `card` \| `cbx` \| `balance` \| `checkout`. |

```json
{
  "amountCents": 0,
  "idempotencyKey": "string",
  "source": "card"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.repayment` | object | yes |  |
| `data.repayment.id` | string | yes |  |
| `data.repayment.source` | string | yes |  |
| `data.repayment.amountCents` | number | yes |  |
| `data.repayment.appliedCents` | number | yes |  |
| `data.repayment.refundedCents` | number | yes |  |
| `data.repayment.status` | string | yes |  |
| `data.repayment.stripePaymentIntentId` | string | no |  |
| `data.repayment.failure` | string | no |  |
| `data.repayment.createdAt` | string | yes |  |
| `data.repayment.settledAt` | string | no |  |
| `data.clientSecret` | string | no |  |
| `data.paymentIntentId` | string | yes |  |
| `data.checkoutUrl` |  | yes |  |

```json
{
  "data": {
    "repayment": {
      "id": "string",
      "source": "string",
      "amountCents": 0,
      "appliedCents": 0,
      "refundedCents": 0,
      "status": "string",
      "stripePaymentIntentId": "string",
      "failure": "string",
      "createdAt": "string",
      "settledAt": "string"
    },
    "clientSecret": "string",
    "paymentIntentId": "string",
    "checkoutUrl": {}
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
curl -X POST "https://crossly.net/api/v1/funding/repay" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"amountCents":0,"idempotencyKey":"string","source":"card"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/funding/repay', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"amountCents":0,"idempotencyKey":"string","source":"card"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/funding/repay",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"amountCents": 0, "idempotencyKey": "string", "source": "card"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/funding/repay", strings.NewReader(`{"amountCents":0,"idempotencyKey":"string","source":"card"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/funding/repay');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"amountCents":0,"idempotencyKey":"string","source":"card"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/funding/repay')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"amountCents":0,"idempotencyKey":"string","source":"card"}'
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
    .uri(URI.create("https://crossly.net/api/v1/funding/repay"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"amountCents\":0,\"idempotencyKey\":\"string\",\"source\":\"card\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createfundingrepay](https://crossly.net/docs/ref-createfundingrepay). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
