<!-- Synced from https://crossly.net/docs/ref-getweb3crosslistquote.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Each marketplace's terms for listing a token: Crossly fee, OpenSea required fees and zone, Tensor availability.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3crosslistquote](https://crossly.net/docs/ref-getweb3crosslistquote)**, the always-current version.

## Each marketplace's terms for listing a token: Crossly fee, OpenSea required fees and zone, Tensor availability.

**`GET https://crossly.net/api/v1/web3/crosslist/quote`** — Each marketplace's terms for listing a token: Crossly fee, OpenSea required fees and zone, Tensor availability.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `chain` | query | string | yes |  |
| `contract` | query | string | yes |  |
| `tokenId` | query | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `crossly` | object | yes | EVM: the Seaport book (needs the fee recipient). Solana: Crossly's Auction House (needs the house); `pnft` = it can settle programmable NFTs. |
| `crossly.available` | boolean | yes |  |
| `crossly.feeRecipient` | string | no |  |
| `crossly.feeBps` | number | yes |  |
| `crossly.pnft` | boolean | no |  |
| `opensea` | object | yes |  |
| `opensea.available` | boolean | yes |  |
| `opensea.reason` | string | no |  |
| `opensea.fees` | GetWeb3CrosslistQuoteResponseOpenseaFees[] | yes |  |
| `opensea.fees.recipient` | string | yes |  |
| `opensea.fees.basisPoints` | number | yes |  |
| `opensea.fees.required` | boolean | yes |  |
| `opensea.zone` | string | no |  |
| `opensea.conduitKey` | string | yes |  |
| `tensor` | object | yes |  |
| `tensor.available` | boolean | yes |  |
| `tensor.reason` | string | no |  |
| `magicEden` | object | yes |  |
| `magicEden.available` | boolean | yes |  |
| `magicEden.reason` | string | no |  |
| `rarible` | object | yes | Rarible takes its own signed order (POST /api/shop/web3/rarible/draft, then /listings). |
| `rarible.available` | boolean | yes |  |
| `rarible.reason` | string | no |  |
| `rarible.protocolFeeBps` | number | no |  |

```json
{
  "chain": "ethereum",
  "crossly": {
    "available": true,
    "feeRecipient": "string",
    "feeBps": 0,
    "pnft": true
  },
  "opensea": {
    "available": true,
    "reason": "string",
    "fees": [
      {
        "recipient": "string",
        "basisPoints": 0,
        "required": true
      }
    ],
    "zone": "string",
    "conduitKey": "string"
  },
  "tensor": {
    "available": true,
    "reason": "string"
  },
  "magicEden": {
    "available": true,
    "reason": "string"
  },
  "rarible": {
    "available": true,
    "reason": "string",
    "protocolFeeBps": 0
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
curl -X GET "https://crossly.net/api/v1/web3/crosslist/quote?chain=ethereum&contract=<contract>&tokenId=<tokenId>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/crosslist/quote?chain=ethereum&contract=<contract>&tokenId=<tokenId>', {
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
    "https://crossly.net/api/v1/web3/crosslist/quote?chain=ethereum&contract=<contract>&tokenId=<tokenId>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/crosslist/quote?chain=ethereum&contract=<contract>&tokenId=<tokenId>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/crosslist/quote?chain=ethereum&contract=<contract>&tokenId=<tokenId>');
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

uri = URI('https://crossly.net/api/v1/web3/crosslist/quote?chain=ethereum&contract=<contract>&tokenId=<tokenId>')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/crosslist/quote?chain=ethereum&contract=<contract>&tokenId=<tokenId>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3crosslistquote](https://crossly.net/docs/ref-getweb3crosslistquote). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
