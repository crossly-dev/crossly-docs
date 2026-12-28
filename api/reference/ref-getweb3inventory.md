<!-- Synced from https://crossly.net/docs/ref-getweb3inventory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The NFT behind an inventory item: its token, wallet, and open listings on every marketplace (null if it is not an NFT).

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3inventory](https://crossly.net/docs/ref-getweb3inventory)**, the always-current version.

## The NFT behind an inventory item: its token, wallet, and open listings on every marketplace (null if it is not an NFT).

**`GET https://crossly.net/api/v1/web3/inventory/{itemId}`** — The NFT behind an inventory item: its token, wallet, and open listings on every marketplace (null if it is not an NFT).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `itemId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `nft` | object | no |  |
| `nft.chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `nft.contract` | string | yes |  |
| `nft.tokenId` | string | yes |  |
| `nft.standard` | string | yes |  |
| `nft.balance` | number | yes |  |
| `nft.collectionName` | string | no |  |
| `nft.wallet` | string | no |  |
| `nft.removedAt` | string | no |  |
| `nft.path` | string | yes | Crossly Web3 item page — where it is listed, priced and cross-listed. |
| `nft.listings` | GetWeb3InventoryResponseNftListings[] | yes |  |
| `nft.listings.marketplace` | string | yes |  |
| `nft.listings.marketplaceName` | string | yes |  |
| `nft.listings.orderHash` | string | yes |  |
| `nft.listings.priceWei` | string | yes |  |
| `nft.listings.endPriceWei` | string | no |  |
| `nft.listings.endTime` | string | yes |  |
| `nft.listings.externalUrl` | string | no |  |
| `nft.recentSales` | GetWeb3InventoryResponseNftRecentSales[] | yes |  |
| `nft.recentSales.marketplace` | string | yes |  |
| `nft.recentSales.priceWei` | string | no |  |
| `nft.recentSales.occurredAt` | string | yes |  |
| `nft.recentSales.txHash` | string | no |  |

```json
{
  "nft": {
    "chain": "ethereum",
    "contract": "string",
    "tokenId": "string",
    "standard": "string",
    "balance": 0,
    "collectionName": "string",
    "wallet": "string",
    "removedAt": "2024-01-01T00:00:00Z",
    "path": "string",
    "listings": [
      {
        "marketplace": "string",
        "marketplaceName": "string",
        "orderHash": "string",
        "priceWei": "string",
        "endPriceWei": "string",
        "endTime": "2024-01-01T00:00:00Z",
        "externalUrl": "string"
      }
    ],
    "recentSales": [
      {
        "marketplace": "string",
        "priceWei": "string",
        "occurredAt": "2024-01-01T00:00:00Z",
        "txHash": "string"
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
curl -X GET "https://crossly.net/api/v1/web3/inventory/{itemId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/inventory/{itemId}', {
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
    "https://crossly.net/api/v1/web3/inventory/{itemId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/inventory/{itemId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/inventory/{itemId}');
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

uri = URI('https://crossly.net/api/v1/web3/inventory/{itemId}')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/inventory/{itemId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3inventory](https://crossly.net/docs/ref-getweb3inventory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
