<!-- Synced from https://crossly.net/docs/ref-createweb3raribledraft.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Draft a Rarible V2 listing for an NFT in your linked wallet: the EIP-712 order to sign and whether Rarible's transfer proxy is approved.

> Read this page on crossly.net: **[crossly.net/docs/ref-createweb3raribledraft](https://crossly.net/docs/ref-createweb3raribledraft)**, the always-current version.

## Draft a Rarible V2 listing for an NFT in your linked wallet: the EIP-712 order to sign and whether Rarible's transfer proxy is approved.

**`POST https://crossly.net/api/v1/web3/rarible/draft`** — Draft a Rarible V2 listing for an NFT in your linked wallet: the EIP-712 order to sign and whether Rarible's transfer proxy is approved.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum`. |
| `maker` | string | yes |  |
| `contract` | string | yes |  |
| `tokenId` | string | yes |  |
| `standard` | string | yes | One of: `erc721` \| `erc1155`. |
| `priceWei` | string | yes |  |
| `days` |  | yes |  |

```json
{
  "chain": "ethereum",
  "maker": "string",
  "contract": "string",
  "tokenId": "string",
  "standard": "erc721",
  "priceWei": "string",
  "days": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `order` | object | yes |  |
| `order.chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum`. |
| `order.maker` | string | yes |  |
| `order.contract` | string | yes |  |
| `order.tokenId` | string | yes |  |
| `order.standard` | string | yes | One of: `erc721` \| `erc1155`. |
| `order.priceWei` | string | yes | The price in the chain's native coin, in wei. |
| `order.salt` | string | yes |  |
| `order.start` | number | yes | Unix seconds. |
| `order.end` | number | yes |  |
| `typedData` | object | yes |  |
| `typedData.domain` | object | yes |  |
| `typedData.domain.name` | string | yes |  |
| `typedData.domain.version` | string | yes |  |
| `typedData.domain.chainId` | number | yes |  |
| `typedData.domain.verifyingContract` | string | yes |  |
| `typedData.types` | object | yes |  |
| `typedData.types.AssetType` | object[] | yes |  |
| `typedData.types.Asset` | object[] | yes |  |
| `typedData.types.Order` | object[] | yes |  |
| `typedData.primaryType` | string | yes |  |
| `typedData.message` | object | yes |  |
| `typedData.message.maker` | string | yes |  |
| `typedData.message.makeAsset` | object | yes |  |
| `typedData.message.taker` | string | yes |  |
| `typedData.message.takeAsset` | object | yes |  |
| `typedData.message.salt` | string | yes |  |
| `typedData.message.start` | string | yes |  |
| `typedData.message.end` | string | yes |  |
| `typedData.message.dataType` | string | yes |  |
| `typedData.message.data` | string | yes |  |
| `approval` | object | yes |  |
| `approval.operator` | string | yes |  |
| `approval.approved` | boolean | yes |  |

```json
{
  "order": {
    "chain": "ethereum",
    "maker": "string",
    "contract": "string",
    "tokenId": "string",
    "standard": "erc721",
    "priceWei": "string",
    "salt": "string",
    "start": 0,
    "end": 0
  },
  "typedData": {
    "domain": {
      "name": "string",
      "version": "string",
      "chainId": 0,
      "verifyingContract": "string"
    },
    "types": {
      "AssetType": [
        {}
      ],
      "Asset": [
        {}
      ],
      "Order": [
        {}
      ]
    },
    "primaryType": "string",
    "message": {
      "maker": "string",
      "makeAsset": {
        "assetType": {},
        "value": "string"
      },
      "taker": "string",
      "takeAsset": {
        "assetType": {},
        "value": "string"
      },
      "salt": "string",
      "start": "string",
      "end": "string",
      "dataType": "string",
      "data": "string"
    }
  },
  "approval": {
    "operator": "string",
    "approved": true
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
curl -X POST "https://crossly.net/api/v1/web3/rarible/draft" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"chain":"ethereum","maker":"string","contract":"string","tokenId":"string","standard":"erc721","priceWei":"string","days":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/rarible/draft', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"chain":"ethereum","maker":"string","contract":"string","tokenId":"string","standard":"erc721","priceWei":"string","days":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/web3/rarible/draft",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"chain": "ethereum", "maker": "string", "contract": "string", "tokenId": "string", "standard": "erc721", "priceWei": "string", "days": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/web3/rarible/draft", strings.NewReader(`{"chain":"ethereum","maker":"string","contract":"string","tokenId":"string","standard":"erc721","priceWei":"string","days":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/rarible/draft');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"chain":"ethereum","maker":"string","contract":"string","tokenId":"string","standard":"erc721","priceWei":"string","days":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/web3/rarible/draft')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"chain":"ethereum","maker":"string","contract":"string","tokenId":"string","standard":"erc721","priceWei":"string","days":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/web3/rarible/draft"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"chain\":\"ethereum\",\"maker\":\"string\",\"contract\":\"string\",\"tokenId\":\"string\",\"standard\":\"erc721\",\"priceWei\":\"string\",\"days\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createweb3raribledraft](https://crossly.net/docs/ref-createweb3raribledraft). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
