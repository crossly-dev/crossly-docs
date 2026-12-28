<!-- Synced from https://crossly.net/docs/ref-createvaultmarketindexbuy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Buy the basket: one limit buy per key in the index for 1-5 whole units each, at most `maxBpsOverMark` over each key's mark, IOC or GTC. Every unit is a real item that lands in your vault. Idempotent on `clientBasketId`; returns a result per key.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketindexbuy](https://crossly.net/docs/ref-createvaultmarketindexbuy)**, the always-current version.

## Buy the basket: one limit buy per key in the index for 1-5 whole units each, at most `maxBpsOverMark` over each key's mark, IOC or GTC. Every unit is a real item that lands in your vault. Idempotent on `clientBasketId`; returns a result per key.

**`POST https://crossly.net/api/v1/vault-markets/indexes/{slug}/buy`** — Buy the basket: one limit buy per key in the index for 1-5 whole units each, at most `maxBpsOverMark` over each key's mark, IOC or GTC. Every unit is a real item that lands in your vault. Idempotent on `clientBasketId`; returns a result per key.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `index` | string | yes |  |
| `basketId` | string | yes |  |
| `unitsPerKey` | number | yes |  |
| `maxBpsOverMark` | number | yes |  |
| `tif` | string | yes | One of: `gtc` \| `ioc`. |
| `maxTotalCents` | number | yes |  |
| `placed` | number | yes |  |
| `failed` | number | yes |  |
| `filledUnits` | number | yes |  |
| `results` | CreateVaultMarketIndexBuyResponseResults[] | yes |  |
| `results.bookKey` | string | yes |  |
| `results.ok` | boolean | yes |  |
| `results.markCents` | number | no |  |
| `results.limitCents` | number | no |  |
| `results.units` | number | yes |  |
| `results.error` | string | no |  |
| `results.code` | string | no |  |
| `results.order` | object | no |  |
| `results.order.id` | string | yes |  |
| `results.order.status` | string | yes |  |
| `results.order.filledQuantity` | number | yes |  |

```json
{
  "index": "string",
  "basketId": "string",
  "unitsPerKey": 0,
  "maxBpsOverMark": 0,
  "tif": "gtc",
  "maxTotalCents": 0,
  "placed": 0,
  "failed": 0,
  "filledUnits": 0,
  "results": [
    {
      "bookKey": "string",
      "ok": true,
      "markCents": 0,
      "limitCents": 0,
      "units": 0,
      "error": "string",
      "code": "string",
      "order": {
        "id": "string",
        "status": "string",
        "filledQuantity": 0
      }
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
curl -X POST "https://crossly.net/api/v1/vault-markets/indexes/{slug}/buy" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/indexes/{slug}/buy', {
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
    "https://crossly.net/api/v1/vault-markets/indexes/{slug}/buy",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/indexes/{slug}/buy", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/indexes/{slug}/buy');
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

uri = URI('https://crossly.net/api/v1/vault-markets/indexes/{slug}/buy')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/indexes/{slug}/buy"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketindexbuy](https://crossly.net/docs/ref-createvaultmarketindexbuy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
