<!-- Synced from https://crossly.net/docs/ref-createvaultmarketoptionpracticeorder.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Place a practice options order (the same ticket as a real one; fills against the practice maker at the reference vol). Play money only.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketoptionpracticeorder](https://crossly.net/docs/ref-createvaultmarketoptionpracticeorder)**, the always-current version.

## Place a practice options order (the same ticket as a real one; fills against the practice maker at the reference vol). Play money only.

**`POST https://crossly.net/api/v1/vault-markets/options/practice/orders`** — Place a practice options order (the same ticket as a real one; fills against the practice maker at the reference vol). Play money only.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `order` | object | yes |  |
| `order.id` | string | yes |  |
| `order.contractId` | string | yes |  |
| `order.side` | string | yes | One of: `buy` \| `sell`. |
| `order.priceCents` | number | yes |  |
| `order.qtyMilli` | number | yes |  |
| `order.filledMilli` | number | yes |  |
| `order.tif` | string | yes | One of: `gtc` \| `gtd` \| `ioc`. |
| `order.quoteMode` | string | yes | One of: `price` \| `iv`. |
| `order.iv` | number | no |  |
| `order.status` | string | yes |  |
| `order.cancelReason` | string | no |  |
| `order.createdAt` | string | yes |  |
| `practice` | boolean | yes |  |
| `quote` | object | yes |  |
| `quote.bidCents` | number | yes |  |
| `quote.askCents` | number | yes |  |
| `quote.theoCents` | number | yes |  |

```json
{
  "order": {
    "id": "string",
    "contractId": "string",
    "side": "buy",
    "priceCents": 0,
    "qtyMilli": 0,
    "filledMilli": 0,
    "tif": "gtc",
    "quoteMode": "price",
    "iv": 0,
    "status": "string",
    "cancelReason": "string",
    "createdAt": "string"
  },
  "practice": true,
  "quote": {
    "bidCents": 0,
    "askCents": 0,
    "theoCents": 0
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
curl -X POST "https://crossly.net/api/v1/vault-markets/options/practice/orders" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/options/practice/orders', {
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
    "https://crossly.net/api/v1/vault-markets/options/practice/orders",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/options/practice/orders", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/options/practice/orders');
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

uri = URI('https://crossly.net/api/v1/vault-markets/options/practice/orders')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/options/practice/orders"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketoptionpracticeorder](https://crossly.net/docs/ref-createvaultmarketoptionpracticeorder). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
