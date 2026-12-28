<!-- Synced from https://crossly.net/docs/ref-getweb3portfolio.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your NFTs with value (Crossly floor, else recent sales) and cost (what a linked wallet paid), realised sales, and USD totals at each day’s coin price.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3portfolio](https://crossly.net/docs/ref-getweb3portfolio)**, the always-current version.

## Your NFTs with value (Crossly floor, else recent sales) and cost (what a linked wallet paid), realised sales, and USD totals at each day’s coin price.

**`GET https://crossly.net/api/v1/web3/portfolio`** — Your NFTs with value (Crossly floor, else recent sales) and cost (what a linked wallet paid), realised sales, and USD totals at each day’s coin price.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `totals` | object | yes |  |
| `totals.valueUsd` | number | no |  |
| `totals.costUsd` | number | no |  |
| `totals.unrealizedUsd` | number | no |  |
| `totals.realizedUsd` | number | no |  |
| `totals.holdings` | number | yes |  |
| `totals.valued` | number | yes |  |
| `holdings` | GetWeb3PortfolioResponseHoldings[] | yes |  |
| `holdings.chain` | string | yes |  |
| `holdings.contract` | string | yes |  |
| `holdings.tokenId` | string | yes |  |
| `holdings.name` | string | no |  |
| `holdings.collectionName` | string | no |  |
| `holdings.imageUrl` | string | no |  |
| `holdings.valueWei` | string | no |  |
| `holdings.valuedBy` | string | no | One of: `floor` \| `avg_sale` \| `last_sale`. |
| `holdings.valueUsd` | number | no |  |
| `holdings.costWei` | string | no |  |
| `holdings.costUsd` | number | no |  |
| `holdings.acquiredAt` | string | no |  |
| `realized` | GetWeb3PortfolioResponseRealized[] | yes |  |
| `realized.chain` | string | yes |  |
| `realized.contract` | string | yes |  |
| `realized.tokenId` | string | yes |  |
| `realized.name` | string | no |  |
| `realized.soldAt` | string | yes |  |
| `realized.marketplace` | string | yes |  |
| `realized.proceedsWei` | string | no |  |
| `realized.costWei` | string | no |  |
| `realized.acquiredAt` | string | no |  |
| `realized.gainWei` | string | no |  |
| `realized.proceedsUsd` | number | no |  |
| `realized.costUsd` | number | no |  |
| `realized.gainUsd` | number | no |  |
| `realized.txHash` | string | no |  |

```json
{
  "totals": {
    "valueUsd": 0,
    "costUsd": 0,
    "unrealizedUsd": 0,
    "realizedUsd": 0,
    "holdings": 0,
    "valued": 0
  },
  "holdings": [
    {
      "chain": "string",
      "contract": "string",
      "tokenId": "string",
      "name": "string",
      "collectionName": "string",
      "imageUrl": "string",
      "valueWei": "string",
      "valuedBy": "floor",
      "valueUsd": 0,
      "costWei": "string",
      "costUsd": 0,
      "acquiredAt": "string"
    }
  ],
  "realized": [
    {
      "chain": "string",
      "contract": "string",
      "tokenId": "string",
      "name": "string",
      "soldAt": "string",
      "marketplace": "string",
      "proceedsWei": "string",
      "costWei": "string",
      "acquiredAt": "string",
      "gainWei": "string",
      "proceedsUsd": 0,
      "costUsd": 0,
      "gainUsd": 0,
      "txHash": "string"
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
curl -X GET "https://crossly.net/api/v1/web3/portfolio" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/portfolio', {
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
    "https://crossly.net/api/v1/web3/portfolio",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/portfolio", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/portfolio');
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

uri = URI('https://crossly.net/api/v1/web3/portfolio')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/portfolio"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3portfolio](https://crossly.net/docs/ref-getweb3portfolio). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
