<!-- Synced from https://crossly.net/docs/ref-createtradeblockpostoffer.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Respond to a post with a concrete swap: items on each side (0..N), optional cash.

> Read this page on crossly.net: **[crossly.net/docs/ref-createtradeblockpostoffer](https://crossly.net/docs/ref-createtradeblockpostoffer)**, the always-current version.

## Respond to a post with a concrete swap: items on each side (0..N), optional cash.

**`POST https://crossly.net/api/v1/trade-block/posts/{id}/offers`** — Respond to a post with a concrete swap: items on each side (0..N), optional cash.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `proposerStripePaymentMethodId` | string | no |  |
| `cashCents` |  | no |  |
| `cashPayer` | string | no | One of: `responder` \| `poster`. |
| `note` | string | no |  |
| `fromItems` | CreateTradeBlockPostOfferRequestFromItems[] | no |  |
| `fromItems.variantId` | string | yes |  |
| `fromItems.condition` | string | no |  |
| `fromItems.gradeKey` | string | no |  |
| `fromItems.portfolioId` | string | no |  |
| `toItems` | CreateTradeBlockPostOfferRequestFromItems[] | no |  |
| `toItems.variantId` | string | yes |  |
| `toItems.condition` | string | no |  |
| `toItems.gradeKey` | string | no |  |
| `toItems.portfolioId` | string | no |  |

```json
{
  "proposerStripePaymentMethodId": "string",
  "cashCents": {},
  "cashPayer": "responder",
  "note": "string",
  "fromItems": [
    {
      "variantId": "string",
      "condition": "string",
      "gradeKey": "string",
      "portfolioId": "string"
    }
  ],
  "toItems": [
    {
      "variantId": "string",
      "condition": "string",
      "gradeKey": "string",
      "portfolioId": "string"
    }
  ]
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/workflow-chains`.

```json
{
  "id": "string"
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
curl -X POST "https://crossly.net/api/v1/trade-block/posts/{id}/offers" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"proposerStripePaymentMethodId":"string","cashCents":{},"cashPayer":"responder","note":"string","fromItems":[{"variantId":"string","condition":"string","gradeKey":"string","portfolioId":"string"}],"toItems":[{"variantId":"string","condition":"string","gradeKey":"string","portfolioId":"string"}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/trade-block/posts/{id}/offers', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"proposerStripePaymentMethodId":"string","cashCents":{},"cashPayer":"responder","note":"string","fromItems":[{"variantId":"string","condition":"string","gradeKey":"string","portfolioId":"string"}],"toItems":[{"variantId":"string","condition":"string","gradeKey":"string","portfolioId":"string"}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/trade-block/posts/{id}/offers",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"proposerStripePaymentMethodId": "string", "cashCents": {}, "cashPayer": "responder", "note": "string", "fromItems": [{"variantId": "string", "condition": "string", "gradeKey": "string", "portfolioId": "string"}], "toItems": [{"variantId": "string", "condition": "string", "gradeKey": "string", "portfolioId": "string"}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/trade-block/posts/{id}/offers", strings.NewReader(`{"proposerStripePaymentMethodId":"string","cashCents":{},"cashPayer":"responder","note":"string","fromItems":[{"variantId":"string","condition":"string","gradeKey":"string","portfolioId":"string"}],"toItems":[{"variantId":"string","condition":"string","gradeKey":"string","portfolioId":"string"}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/trade-block/posts/{id}/offers');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"proposerStripePaymentMethodId":"string","cashCents":{},"cashPayer":"responder","note":"string","fromItems":[{"variantId":"string","condition":"string","gradeKey":"string","portfolioId":"string"}],"toItems":[{"variantId":"string","condition":"string","gradeKey":"string","portfolioId":"string"}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/trade-block/posts/{id}/offers')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"proposerStripePaymentMethodId":"string","cashCents":{},"cashPayer":"responder","note":"string","fromItems":[{"variantId":"string","condition":"string","gradeKey":"string","portfolioId":"string"}],"toItems":[{"variantId":"string","condition":"string","gradeKey":"string","portfolioId":"string"}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/trade-block/posts/{id}/offers"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"proposerStripePaymentMethodId\":\"string\",\"cashCents\":{},\"cashPayer\":\"responder\",\"note\":\"string\",\"fromItems\":[{\"variantId\":\"string\",\"condition\":\"string\",\"gradeKey\":\"string\",\"portfolioId\":\"string\"}],\"toItems\":[{\"variantId\":\"string\",\"condition\":\"string\",\"gradeKey\":\"string\",\"portfolioId\":\"string\"}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createtradeblockpostoffer](https://crossly.net/docs/ref-createtradeblockpostoffer). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
