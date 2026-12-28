<!-- Synced from https://crossly.net/docs/ref-createvaultmarketgradingorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Start a grading submission: cards (vault units or inventory items) to one grader at one service. Priced from the price book; vault units are held. Nothing is charged until you pay.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketgradingorder](https://crossly.net/docs/ref-createvaultmarketgradingorder)**, the always-current version.

## Start a grading submission: cards (vault units or inventory items) to one grader at one service. Priced from the price book; vault units are held. Nothing is charged until you pay.

**`POST https://crossly.net/api/v1/vault-markets/grading/orders`** — Start a grading submission: cards (vault units or inventory items) to one grader at one service. Priced from the price book; vault units are held. Nothing is charged until you pay.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `graderSlug` | string | yes |  |
| `tierSlug` | string | yes |  |
| `cards` | CreateVaultMarketGradingOrderRequestCards[] | yes |  |
| `cards.source` | string | yes | One of: `vault` \| `inventory`. |
| `cards.declaredValueCents` | number | yes |  |
| `cards.vaultItemId` | string | no |  |
| `cards.inventoryItemId` | string | no |  |
| `cards.notes` | string | no |  |
| `cards.addOns` | string[] | no |  |
| `addOns` | string[] | no |  |
| `note` | string | no |  |

```json
{
  "graderSlug": "string",
  "tierSlug": "string",
  "cards": [
    {
      "source": "vault",
      "declaredValueCents": 0,
      "vaultItemId": "string",
      "inventoryItemId": "string",
      "notes": "string",
      "addOns": [
        "string"
      ]
    }
  ],
  "addOns": [
    "string"
  ],
  "note": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `number` | string | yes |  |

```json
{
  "id": "string",
  "number": "string"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/grading/orders" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"graderSlug":"string","tierSlug":"string","cards":[{"source":"vault","declaredValueCents":0,"vaultItemId":"string","inventoryItemId":"string","notes":"string","addOns":["string"]}],"addOns":["string"],"note":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/grading/orders', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"graderSlug":"string","tierSlug":"string","cards":[{"source":"vault","declaredValueCents":0,"vaultItemId":"string","inventoryItemId":"string","notes":"string","addOns":["string"]}],"addOns":["string"],"note":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/vault-markets/grading/orders",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"graderSlug": "string", "tierSlug": "string", "cards": [{"source": "vault", "declaredValueCents": 0, "vaultItemId": "string", "inventoryItemId": "string", "notes": "string", "addOns": ["string"]}], "addOns": ["string"], "note": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/grading/orders", strings.NewReader(`{"graderSlug":"string","tierSlug":"string","cards":[{"source":"vault","declaredValueCents":0,"vaultItemId":"string","inventoryItemId":"string","notes":"string","addOns":["string"]}],"addOns":["string"],"note":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/grading/orders');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"graderSlug":"string","tierSlug":"string","cards":[{"source":"vault","declaredValueCents":0,"vaultItemId":"string","inventoryItemId":"string","notes":"string","addOns":["string"]}],"addOns":["string"],"note":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/vault-markets/grading/orders')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"graderSlug":"string","tierSlug":"string","cards":[{"source":"vault","declaredValueCents":0,"vaultItemId":"string","inventoryItemId":"string","notes":"string","addOns":["string"]}],"addOns":["string"],"note":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/grading/orders"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"graderSlug\":\"string\",\"tierSlug\":\"string\",\"cards\":[{\"source\":\"vault\",\"declaredValueCents\":0,\"vaultItemId\":\"string\",\"inventoryItemId\":\"string\",\"notes\":\"string\",\"addOns\":[\"string\"]}],\"addOns\":[\"string\"],\"note\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketgradingorder](https://crossly.net/docs/ref-createvaultmarketgradingorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
