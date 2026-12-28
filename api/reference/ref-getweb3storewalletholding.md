<!-- Synced from https://crossly.net/docs/ref-getweb3storewalletholding.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What a store wallet holds (chain + contract + token id), each marked in-inventory or not.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3storewalletholding](https://crossly.net/docs/ref-getweb3storewalletholding)**, the always-current version.

## What a store wallet holds (chain + contract + token id), each marked in-inventory or not.

**`GET https://crossly.net/api/v1/web3/store-wallets/{walletId}/holdings`** — What a store wallet holds (chain + contract + token id), each marked in-inventory or not.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `walletId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.walletId` | string | yes |  |
| `data.holdings` | GetWeb3WalletHoldingResponseDataHoldings[] | yes |  |
| `data.holdings.key` | string | yes |  |
| `data.holdings.chain` | string | yes |  |
| `data.holdings.contract` | string | yes |  |
| `data.holdings.tokenId` | string | yes |  |
| `data.holdings.standard` | string | yes |  |
| `data.holdings.balance` | number | yes |  |
| `data.holdings.name` | string | no |  |
| `data.holdings.collectionName` | string | no |  |
| `data.holdings.imageUrl` | string | no |  |
| `data.holdings.inInventory` | boolean | yes | Already an inventory item (live, not archived). |
| `data.chains` | GetWeb3WalletHoldingResponseDataChains[] | yes |  |
| `data.chains.chain` | string | yes |  |
| `data.chains.found` | number | yes |  |
| `data.chains.complete` | boolean | yes |  |
| `data.chains.error` | string | no |  |

```json
{
  "data": {
    "walletId": "string",
    "holdings": [
      {
        "key": "string",
        "chain": "string",
        "contract": "string",
        "tokenId": "string",
        "standard": "string",
        "balance": 0,
        "name": "string",
        "collectionName": "string",
        "imageUrl": "string",
        "inInventory": true
      }
    ],
    "chains": [
      {
        "chain": "string",
        "found": 0,
        "complete": true,
        "error": "string"
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/web3/store-wallets/{walletId}/holdings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/store-wallets/{walletId}/holdings', {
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
    "https://crossly.net/api/v1/web3/store-wallets/{walletId}/holdings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/store-wallets/{walletId}/holdings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/store-wallets/{walletId}/holdings');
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

uri = URI('https://crossly.net/api/v1/web3/store-wallets/{walletId}/holdings')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/store-wallets/{walletId}/holdings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3storewalletholding](https://crossly.net/docs/ref-getweb3storewalletholding). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
