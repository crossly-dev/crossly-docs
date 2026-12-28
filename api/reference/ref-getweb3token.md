<!-- Synced from https://crossly.net/docs/ref-getweb3token.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One NFT: metadata, traits, owner, open listings and offers, activity.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3token](https://crossly.net/docs/ref-getweb3token)**, the always-current version.

## One NFT: metadata, traits, owner, open listings and offers, activity.

**`GET https://crossly.net/api/v1/web3/tokens/{chain}/{contract}/{tokenId}`** — One NFT: metadata, traits, owner, open listings and offers, activity.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `chain` | path | string | yes |  |
| `contract` | path | string | yes |  |
| `tokenId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `contract` | string | yes |  |
| `tokenId` | string | yes |  |
| `name` | string | no |  |
| `imageUrl` | string | no |  |
| `thumbUrl` | string | no |  |
| `animationUrl` | string | no |  |
| `standard` | string | no | One of: `erc721` \| `erc1155` \| `metaplex` \| `metaplex_programmable` \| `metaplex_core` \| `compressed`. |
| `traits` | GetWeb3TokenResponseTraits[] | yes |  |
| `traits.trait_type` | string | yes |  |
| `traits.value` | string | yes |  |
| `rarityRank` | number | no | 1 is the rarest; null until the collection is indexed (services/web3/token-index.ts). |
| `totalSupply` | number | no |  |
| `collection` | object | yes |  |
| `collection.name` | string | no |  |
| `collection.imageUrl` | string | no |  |
| `collection.description` | string | no |  |
| `collection.slug` | string | no |  |
| `owner` | string | no |  |
| `listings` | ListWeb3ListingsItem[] | yes |  |
| `listings.orderHash` | string | yes |  |
| `listings.marketplace` | string | yes | crossly (Seaport on EVM, the Crossly Auction House on Solana), or tensor / magic_eden for a Solana listing. |
| `listings.chain` | string | yes |  |
| `listings.kind` | string | yes |  |
| `listings.maker` | string | yes |  |
| `listings.contract` | string | yes |  |
| `listings.tokenId` | string | no |  |
| `listings.quantity` | number | yes |  |
| `listings.currency` | string | yes |  |
| `listings.priceWei` | string | yes |  |
| `listings.startPriceWei` | string | yes |  |
| `listings.endPriceWei` | string | no |  |
| `listings.startTime` | string | yes |  |
| `listings.endTime` | string | yes |  |
| `listings.itemName` | string | no |  |
| `listings.itemImage` | string | no |  |
| `listings.collectionName` | string | no |  |
| `listings.createdAt` | string | yes |  |
| `listings.trait` | object | no | Trait offers: which trait. |
| `listings.trait.traitType` | string | yes |  |
| `listings.trait.value` | string | yes |  |
| `offers` | ListWeb3ListingsItem[] | yes |  |
| `offers.orderHash` | string | yes |  |
| `offers.marketplace` | string | yes | crossly (Seaport on EVM, the Crossly Auction House on Solana), or tensor / magic_eden for a Solana listing. |
| `offers.chain` | string | yes |  |
| `offers.kind` | string | yes |  |
| `offers.maker` | string | yes |  |
| `offers.contract` | string | yes |  |
| `offers.tokenId` | string | no |  |
| `offers.quantity` | number | yes |  |
| `offers.currency` | string | yes |  |
| `offers.priceWei` | string | yes |  |
| `offers.startPriceWei` | string | yes |  |
| `offers.endPriceWei` | string | no |  |
| `offers.startTime` | string | yes |  |
| `offers.endTime` | string | yes |  |
| `offers.itemName` | string | no |  |
| `offers.itemImage` | string | no |  |
| `offers.collectionName` | string | no |  |
| `offers.createdAt` | string | yes |  |
| `offers.trait` | object | no | Trait offers: which trait. |
| `offers.trait.traitType` | string | yes |  |
| `offers.trait.value` | string | yes |  |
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
| `favorites` | number | yes |  |
| `elsewhere` | GetWeb3TokenResponseElsewhere[] | yes | The same token listed by its owner on other marketplaces (links out; not buyable here). |
| `elsewhere.marketplace` | string | yes |  |
| `elsewhere.priceWei` | string | yes |  |
| `elsewhere.externalUrl` | string | no |  |
| `elsewhere.maker` | string | yes |  |

```json
{
  "chain": "ethereum",
  "contract": "string",
  "tokenId": "string",
  "name": "string",
  "imageUrl": "string",
  "thumbUrl": "string",
  "animationUrl": "string",
  "standard": "erc721",
  "traits": [
    {
      "trait_type": "string",
      "value": "string"
    }
  ],
  "rarityRank": 0,
  "totalSupply": 0,
  "collection": {
    "name": "string",
    "imageUrl": "string",
    "description": "string",
    "slug": "string"
  },
  "owner": "string",
  "listings": [
    {
      "orderHash": "string",
      "marketplace": "string",
      "chain": "string",
      "kind": "string",
      "maker": "string",
      "contract": "string",
      "tokenId": "string",
      "quantity": 0,
      "currency": "string",
      "priceWei": "string",
      "startPriceWei": "string",
      "endPriceWei": "string",
      "startTime": "2024-01-01T00:00:00Z",
      "endTime": "2024-01-01T00:00:00Z",
      "itemName": "string",
      "itemImage": "string",
      "collectionName": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "trait": {
        "traitType": "string",
        "value": "string"
      }
    }
  ],
  "offers": [
    {
      "orderHash": "string",
      "marketplace": "string",
      "chain": "string",
      "kind": "string",
      "maker": "string",
      "contract": "string",
      "tokenId": "string",
      "quantity": 0,
      "currency": "string",
      "priceWei": "string",
      "startPriceWei": "string",
      "endPriceWei": "string",
      "startTime": "2024-01-01T00:00:00Z",
      "endTime": "2024-01-01T00:00:00Z",
      "itemName": "string",
      "itemImage": "string",
      "collectionName": "string",
      "createdAt": "2024-01-01T00:00:00Z",
      "trait": {
        "traitType": "string",
        "value": "string"
      }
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
  ],
  "favorites": 0,
  "elsewhere": [
    {
      "marketplace": "string",
      "priceWei": "string",
      "externalUrl": "string",
      "maker": "string"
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
curl -X GET "https://crossly.net/api/v1/web3/tokens/{chain}/{contract}/{tokenId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/tokens/{chain}/{contract}/{tokenId}', {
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
    "https://crossly.net/api/v1/web3/tokens/{chain}/{contract}/{tokenId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/tokens/{chain}/{contract}/{tokenId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/tokens/{chain}/{contract}/{tokenId}');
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

uri = URI('https://crossly.net/api/v1/web3/tokens/{chain}/{contract}/{tokenId}')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/tokens/{chain}/{contract}/{tokenId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3token](https://crossly.net/docs/ref-getweb3token). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
