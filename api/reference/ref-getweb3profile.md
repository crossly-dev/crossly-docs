<!-- Synced from https://crossly.net/docs/ref-getweb3profile.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A wallet's public profile: NFTs held, open Crossly listings, and activity.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3profile](https://crossly.net/docs/ref-getweb3profile)**, the always-current version.

## A wallet's public profile: NFTs held, open Crossly listings, and activity.

**`GET https://crossly.net/api/v1/web3/profiles/{address}`** — A wallet's public profile: NFTs held, open Crossly listings, and activity.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `address` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `address` | string | yes |  |
| `family` | string | yes | One of: `solana` \| `evm`. |
| `onCrossly` | boolean | yes | Linked to a Crossly account (never says which). |
| `nfts` | GetWeb3ProfileResponseNfts[] | yes |  |
| `nfts.chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `nfts.contract` | string | yes |  |
| `nfts.tokenId` | string | yes |  |
| `nfts.name` | string | no |  |
| `nfts.imageUrl` | string | no |  |
| `nfts.collectionName` | string | no |  |
| `listings` | GetWeb3ProfileResponseListings[] | yes |  |
| `listings.orderHash` | string | yes |  |
| `listings.chain` | string | yes |  |
| `listings.kind` | string | yes | One of: `listing` \| `bundle` \| `offer` \| `private_listing` \| `collection_offer` \| `trait_offer`. |
| `listings.contract` | string | yes |  |
| `listings.tokenId` | string | no |  |
| `listings.priceWei` | string | yes |  |
| `listings.currency` | string | yes |  |
| `listings.itemName` | string | no |  |
| `listings.itemImage` | string | no |  |
| `listings.collectionName` | string | no |  |
| `listings.endTime` | string | yes |  |
| `activity` | ListWeb3ActivityItem[] | yes |  |
| `activity.chain` | string | yes |  |
| `activity.contract` | string | yes |  |
| `activity.tokenId` | string | no |  |
| `activity.event` | string | yes | One of: `sale` \| `listing` \| `offer` \| `cancel`. |
| `activity.marketplace` | string | yes |  |
| `activity.fromAddress` | string | no |  |
| `activity.toAddress` | string | no |  |
| `activity.priceWei` | string | no |  |
| `activity.currency` | string | no |  |
| `activity.txHash` | string | no |  |
| `activity.occurredAt` | string | yes |  |

```json
{
  "address": "string",
  "family": "solana",
  "onCrossly": true,
  "nfts": [
    {
      "chain": "ethereum",
      "contract": "string",
      "tokenId": "string",
      "name": "string",
      "imageUrl": "string",
      "collectionName": "string"
    }
  ],
  "listings": [
    {
      "orderHash": "string",
      "chain": "string",
      "kind": "listing",
      "contract": "string",
      "tokenId": "string",
      "priceWei": "string",
      "currency": "string",
      "itemName": "string",
      "itemImage": "string",
      "collectionName": "string",
      "endTime": "2024-01-01T00:00:00Z"
    }
  ],
  "activity": [
    {
      "chain": "string",
      "contract": "string",
      "tokenId": "string",
      "event": "sale",
      "marketplace": "string",
      "fromAddress": "string",
      "toAddress": "string",
      "priceWei": "string",
      "currency": "string",
      "txHash": "string",
      "occurredAt": "2024-01-01T00:00:00Z"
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
curl -X GET "https://crossly.net/api/v1/web3/profiles/{address}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/profiles/{address}', {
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
    "https://crossly.net/api/v1/web3/profiles/{address}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/profiles/{address}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/profiles/{address}');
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

uri = URI('https://crossly.net/api/v1/web3/profiles/{address}')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/profiles/{address}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3profile](https://crossly.net/docs/ref-getweb3profile). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
