<!-- Synced from https://crossly.net/docs/ref-getweb3creator.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A collection’s creator dashboard: sales by marketplace and day, estimated royalties, holders, and for a launch the mint revenue and what is waiting to be withdrawn (wei of the chain’s native currency).

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3creator](https://crossly.net/docs/ref-getweb3creator)**, the always-current version.

## A collection’s creator dashboard: sales by marketplace and day, estimated royalties, holders, and for a launch the mint revenue and what is waiting to be withdrawn (wei of the chain’s native currency).

**`GET https://crossly.net/api/v1/web3/creator/{chain}/{contract}`** — A collection’s creator dashboard: sales by marketplace and day, estimated royalties, holders, and for a launch the mint revenue and what is waiting to be withdrawn (wei of the chain’s native currency).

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
| `chain` | string | yes |  |
| `contract` | string | yes |  |
| `name` | string | no |  |
| `currency` | string | yes |  |
| `royaltyBps` | number | no |  |
| `royaltyEstimateWei` | string | yes |  |
| `sales` | object | yes |  |
| `sales.count` | number | yes |  |
| `sales.volumeWei` | string | yes |  |
| `sales.byMarketplace` | GetWeb3CreatorResponseSalesByMarketplace[] | yes |  |
| `sales.byMarketplace.marketplace` | string | yes |  |
| `sales.byMarketplace.count` | number | yes |  |
| `sales.byMarketplace.volumeWei` | string | yes |  |
| `daily` | GetCreatorCollectionResponseDataDashboardDaily[] | yes |  |
| `daily.day` | string | yes |  |
| `daily.sales` | number | yes |  |
| `daily.volumeWei` | string | yes |  |
| `recent` | GetCreatorCollectionResponseDataDashboardRecent[] | yes |  |
| `recent.tokenId` | string | no |  |
| `recent.priceWei` | string | no |  |
| `recent.marketplace` | string | yes |  |
| `recent.at` | string | yes |  |
| `recent.txHash` | string | no |  |
| `holders` | object | no |  |
| `holders.owners` | number | no |  |
| `holders.top` | GetWeb3CollectionInsightResponseHoldersTop[] | yes |  |
| `holders.top.address` | string | yes |  |
| `holders.top.tokens` | number | yes |  |
| `mint` | object | no |  |
| `mint.minted` | number | yes |  |
| `mint.maxSupply` | number | yes |  |
| `mint.revenueWei` | string | yes |  |
| `mint.withdrawableWei` | string | yes |  |
| `mint.platformBps` | number | yes |  |

```json
{
  "chain": "string",
  "contract": "string",
  "name": "string",
  "currency": "string",
  "royaltyBps": 0,
  "royaltyEstimateWei": "string",
  "sales": {
    "count": 0,
    "volumeWei": "string",
    "byMarketplace": [
      {
        "marketplace": "string",
        "count": 0,
        "volumeWei": "string"
      }
    ]
  },
  "daily": [
    {
      "day": "string",
      "sales": 0,
      "volumeWei": "string"
    }
  ],
  "recent": [
    {
      "tokenId": "string",
      "priceWei": "string",
      "marketplace": "string",
      "at": "string",
      "txHash": "string"
    }
  ],
  "holders": {
    "owners": 0,
    "top": [
      {
        "address": "string",
        "tokens": 0
      }
    ]
  },
  "mint": {
    "minted": 0,
    "maxSupply": 0,
    "revenueWei": "string",
    "withdrawableWei": "string",
    "platformBps": 0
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
curl -X GET "https://crossly.net/api/v1/web3/creator/{chain}/{contract}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/creator/{chain}/{contract}', {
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
    "https://crossly.net/api/v1/web3/creator/{chain}/{contract}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/creator/{chain}/{contract}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/creator/{chain}/{contract}');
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

uri = URI('https://crossly.net/api/v1/web3/creator/{chain}/{contract}')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/creator/{chain}/{contract}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3creator](https://crossly.net/docs/ref-getweb3creator). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
