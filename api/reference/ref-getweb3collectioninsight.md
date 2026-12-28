<!-- Synced from https://crossly.net/docs/ref-getweb3collectioninsight.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# On-chain insights for a collection: holders, trait counts across the whole collection, recent transfers and a 30-day activity series.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3collectioninsight](https://crossly.net/docs/ref-getweb3collectioninsight)**, the always-current version.

## On-chain insights for a collection: holders, trait counts across the whole collection, recent transfers and a 30-day activity series.

**`GET https://crossly.net/api/v1/web3/collections/{chain}/{contract}/insights`** — On-chain insights for a collection: holders, trait counts across the whole collection, recent transfers and a 30-day activity series.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `chain` | path | string | yes |  |
| `contract` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `owners` | number | no |  |
| `holders` | object | no | EVM: top wallets and how holdings spread (migration 0466); null on Solana or before a refresh. |
| `holders.owners` | number | yes |  |
| `holders.top` | GetWeb3CollectionInsightResponseHoldersTop[] | yes | The 25 wallets holding the most tokens. |
| `holders.top.address` | string | yes |  |
| `holders.top.tokens` | number | yes |  |
| `holders.distribution` | GetWeb3CollectionInsightResponseHoldersDistribution[] | yes | How many wallets hold 1, 2–3, 4–10, 11–50 and 51+ tokens. |
| `holders.distribution.bucket` | string | yes |  |
| `holders.distribution.wallets` | number | yes |  |
| `totalSupply` | number | no |  |
| `traitCounts` | object | no |  |
| `transfers` | GetWeb3CollectionInsightResponseTransfers[] | yes | The activity feed: newest first, sales carry their price. |
| `transfers.kind` | string | yes | One of: `sale` \| `listing` \| `mint` \| `transfer` \| `burn`. |
| `transfers.tokenId` | string | yes |  |
| `transfers.from` | string | yes |  |
| `transfers.to` | string | yes |  |
| `transfers.txHash` | string | yes |  |
| `transfers.at` | string | no |  |
| `transfers.priceWei` | string | no | Wei (EVM) or lamports (Solana), for a sale or listing. |
| `transfers.marketplace` | string | no |  |
| `sales` | GetWeb3CollectionInsightResponseTransfers[] | yes |  |
| `sales.kind` | string | yes | One of: `sale` \| `listing` \| `mint` \| `transfer` \| `burn`. |
| `sales.tokenId` | string | yes |  |
| `sales.from` | string | yes |  |
| `sales.to` | string | yes |  |
| `sales.txHash` | string | yes |  |
| `sales.at` | string | no |  |
| `sales.priceWei` | string | no | Wei (EVM) or lamports (Solana), for a sale or listing. |
| `sales.marketplace` | string | no |  |
| `stats` | object | yes |  |
| `stats.sales30d` | number | yes |  |
| `stats.volume30dWei` | string | yes |  |
| `stats.avgSale30dWei` | string | no |  |
| `stats.lastSale` | object | no |  |
| `stats.lastSale.priceWei` | string | yes |  |
| `stats.lastSale.at` | string | no |  |
| `stats.lastSale.tokenId` | string | yes |  |
| `daily` | GetWeb3CollectionInsightResponseDaily[] | yes |  |
| `daily.day` | string | yes |  |
| `daily.transfers` | number | yes |  |
| `daily.mints` | number | yes |  |
| `daily.sales` | number | yes |  |
| `daily.volumeWei` | string | yes |  |
| `refreshedAt` | string | yes |  |

```json
{
  "owners": 0,
  "holders": {
    "owners": 0,
    "top": [
      {
        "address": "string",
        "tokens": 0
      }
    ],
    "distribution": [
      {
        "bucket": "string",
        "wallets": 0
      }
    ]
  },
  "totalSupply": 0,
  "traitCounts": {},
  "transfers": [
    {
      "kind": "sale",
      "tokenId": "string",
      "from": "string",
      "to": "string",
      "txHash": "string",
      "at": "string",
      "priceWei": "string",
      "marketplace": "string"
    }
  ],
  "sales": [
    {
      "kind": "sale",
      "tokenId": "string",
      "from": "string",
      "to": "string",
      "txHash": "string",
      "at": "string",
      "priceWei": "string",
      "marketplace": "string"
    }
  ],
  "stats": {
    "sales30d": 0,
    "volume30dWei": "string",
    "avgSale30dWei": "string",
    "lastSale": {
      "priceWei": "string",
      "at": "string",
      "tokenId": "string"
    }
  },
  "daily": [
    {
      "day": "string",
      "transfers": 0,
      "mints": 0,
      "sales": 0,
      "volumeWei": "string"
    }
  ],
  "refreshedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/web3/collections/{chain}/{contract}/insights" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/collections/{chain}/{contract}/insights', {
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
    "https://crossly.net/api/v1/web3/collections/{chain}/{contract}/insights",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/collections/{chain}/{contract}/insights", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/collections/{chain}/{contract}/insights');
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

uri = URI('https://crossly.net/api/v1/web3/collections/{chain}/{contract}/insights')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/collections/{chain}/{contract}/insights"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3collectioninsight](https://crossly.net/docs/ref-getweb3collectioninsight). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
