<!-- Synced from https://crossly.net/docs/ref-createweb3order.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Place a signed Seaport 1.6 order (listing, offer or collection offer) in the Crossly book.

> Read this page on crossly.net: **[crossly.net/docs/ref-createweb3order](https://crossly.net/docs/ref-createweb3order)**, the always-current version.

## Place a signed Seaport 1.6 order (listing, offer or collection offer) in the Crossly book.

**`POST https://crossly.net/api/v1/web3/orders`** — Place a signed Seaport 1.6 order (listing, offer or collection offer) in the Crossly book.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `signature` | string | yes |  |
| `components` | object | yes |  |
| `components.offerer` | string | yes |  |
| `components.zone` | string | yes |  |
| `components.offer` | CreateWeb3OrderRequestComponentsOffer[] | yes |  |
| `components.offer.itemType` |  | yes |  |
| `components.offer.token` | string | yes |  |
| `components.offer.identifierOrCriteria` | string | yes |  |
| `components.offer.startAmount` | string | yes |  |
| `components.offer.endAmount` | string | yes |  |
| `components.consideration` | CreateWeb3OrderRequestComponentsConsideration[] | yes |  |
| `components.consideration.itemType` |  | yes |  |
| `components.consideration.token` | string | yes |  |
| `components.consideration.identifierOrCriteria` | string | yes |  |
| `components.consideration.startAmount` | string | yes |  |
| `components.consideration.endAmount` | string | yes |  |
| `components.consideration.recipient` | string | yes |  |
| `components.orderType` |  | yes |  |
| `components.startTime` | string | yes |  |
| `components.endTime` | string | yes |  |
| `components.zoneHash` | string | yes |  |
| `components.salt` | string | yes |  |
| `components.conduitKey` | string | yes |  |
| `components.counter` | string | yes |  |
| `criteria` | object | no |  |
| `criteria.traitType` | string | yes |  |
| `criteria.value` | string | yes |  |
| `criteria.tokenIds` | string[] | yes |  |
| `reservedFor` | string | no | A private listing: the one wallet that may buy it. |

```json
{
  "chain": "ethereum",
  "signature": "string",
  "components": {
    "offerer": "string",
    "zone": "string",
    "offer": [
      {
        "itemType": {},
        "token": "string",
        "identifierOrCriteria": "string",
        "startAmount": "string",
        "endAmount": "string"
      }
    ],
    "consideration": [
      {
        "itemType": {},
        "token": "string",
        "identifierOrCriteria": "string",
        "startAmount": "string",
        "endAmount": "string",
        "recipient": "string"
      }
    ],
    "orderType": {},
    "startTime": "string",
    "endTime": "string",
    "zoneHash": "string",
    "salt": "string",
    "conduitKey": "string",
    "counter": "string"
  },
  "criteria": {
    "traitType": "string",
    "value": "string",
    "tokenIds": [
      "string"
    ]
  },
  "reservedFor": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `order` | object | yes |  |
| `order.marketplace` | string | yes |  |
| `order.status` | string | yes | One of: `expired` \| `open` \| `cancelled` \| `filled` \| `invalid`. |
| `order.id` | string | yes |  |
| `order.kind` | string | yes | One of: `listing` \| `bundle` \| `offer` \| `private_listing` \| `collection_offer` \| `trait_offer`. |
| `order.createdAt` | string | yes |  |
| `order.updatedAt` | string | yes |  |
| `order.userId` | string | no |  |
| `order.currency` | string | yes |  |
| `order.storefrontId` | string | no |  |
| `order.quantity` | number | yes |  |
| `order.inventoryItemId` | string | no |  |
| `order.bundle` | CreateWeb3OrderResponseOrderBundle[] | no |  |
| `order.bundle.contract` | string | yes |  |
| `order.bundle.tokenId` | string | yes |  |
| `order.bundle.standard` | string | yes | One of: `erc721` \| `erc1155`. |
| `order.bundle.quantity` | number | yes |  |
| `order.lastCheckedAt` | string | no |  |
| `order.tokenId` | string | no |  |
| `order.externalUrl` | string | no |  |
| `order.chain` | string | yes |  |
| `order.contract` | string | yes |  |
| `order.orderHash` | string | yes |  |
| `order.walletId` | string | no |  |
| `order.maker` | string | yes |  |
| `order.priceWei` | string | yes |  |
| `order.endPriceWei` | string | no |  |
| `order.startTime` | string | yes |  |
| `order.endTime` | string | yes |  |
| `order.signature` | string | yes |  |
| `order.statusReason` | string | no |  |
| `order.itemName` | string | no |  |
| `order.itemImage` | string | no |  |
| `order.collectionName` | string | no |  |
| `order.taker` | string | no |  |
| `order.filledTx` | string | no |  |
| `order.filledAt` | string | no |  |
| `order.criteria` | object | no |  |
| `order.criteria.traitType` | string | yes |  |
| `order.criteria.value` | string | yes |  |
| `order.criteria.tokenIds` | string[] | yes |  |
| `order.reservedFor` | string | no |  |

```json
{
  "order": {
    "marketplace": "string",
    "status": "expired",
    "id": "string",
    "kind": "listing",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z",
    "userId": "string",
    "currency": "string",
    "storefrontId": "string",
    "quantity": 0,
    "inventoryItemId": "string",
    "bundle": [
      {
        "contract": "string",
        "tokenId": "string",
        "standard": "erc721",
        "quantity": 0
      }
    ],
    "lastCheckedAt": "2024-01-01T00:00:00Z",
    "tokenId": "string",
    "externalUrl": "string",
    "chain": "string",
    "contract": "string",
    "orderHash": "string",
    "walletId": "string",
    "maker": "string",
    "priceWei": "string",
    "endPriceWei": "string",
    "startTime": "2024-01-01T00:00:00Z",
    "endTime": "2024-01-01T00:00:00Z",
    "signature": "string",
    "statusReason": "string",
    "itemName": "string",
    "itemImage": "string",
    "collectionName": "string",
    "taker": "string",
    "filledTx": "string",
    "filledAt": "2024-01-01T00:00:00Z",
    "criteria": {
      "traitType": "string",
      "value": "string",
      "tokenIds": [
        "string"
      ]
    },
    "reservedFor": "string"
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
curl -X POST "https://crossly.net/api/v1/web3/orders" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"chain":"ethereum","signature":"string","components":{"offerer":"string","zone":"string","offer":[{"itemType":{},"token":"string","identifierOrCriteria":"string","startAmount":"string","endAmount":"string"}],"consideration":[{"itemType":{},"token":"string","identifierOrCriteria":"string","startAmount":"string","endAmount":"string","recipient":"string"}],"orderType":{},"startTime":"string","endTime":"string","zoneHash":"string","salt":"string","conduitKey":"string","counter":"string"},"criteria":{"traitType":"string","value":"string","tokenIds":["string"]},"reservedFor":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/orders', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"chain":"ethereum","signature":"string","components":{"offerer":"string","zone":"string","offer":[{"itemType":{},"token":"string","identifierOrCriteria":"string","startAmount":"string","endAmount":"string"}],"consideration":[{"itemType":{},"token":"string","identifierOrCriteria":"string","startAmount":"string","endAmount":"string","recipient":"string"}],"orderType":{},"startTime":"string","endTime":"string","zoneHash":"string","salt":"string","conduitKey":"string","counter":"string"},"criteria":{"traitType":"string","value":"string","tokenIds":["string"]},"reservedFor":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/web3/orders",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"chain": "ethereum", "signature": "string", "components": {"offerer": "string", "zone": "string", "offer": [{"itemType": {}, "token": "string", "identifierOrCriteria": "string", "startAmount": "string", "endAmount": "string"}], "consideration": [{"itemType": {}, "token": "string", "identifierOrCriteria": "string", "startAmount": "string", "endAmount": "string", "recipient": "string"}], "orderType": {}, "startTime": "string", "endTime": "string", "zoneHash": "string", "salt": "string", "conduitKey": "string", "counter": "string"}, "criteria": {"traitType": "string", "value": "string", "tokenIds": ["string"]}, "reservedFor": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/web3/orders", strings.NewReader(`{"chain":"ethereum","signature":"string","components":{"offerer":"string","zone":"string","offer":[{"itemType":{},"token":"string","identifierOrCriteria":"string","startAmount":"string","endAmount":"string"}],"consideration":[{"itemType":{},"token":"string","identifierOrCriteria":"string","startAmount":"string","endAmount":"string","recipient":"string"}],"orderType":{},"startTime":"string","endTime":"string","zoneHash":"string","salt":"string","conduitKey":"string","counter":"string"},"criteria":{"traitType":"string","value":"string","tokenIds":["string"]},"reservedFor":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/orders');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"chain":"ethereum","signature":"string","components":{"offerer":"string","zone":"string","offer":[{"itemType":{},"token":"string","identifierOrCriteria":"string","startAmount":"string","endAmount":"string"}],"consideration":[{"itemType":{},"token":"string","identifierOrCriteria":"string","startAmount":"string","endAmount":"string","recipient":"string"}],"orderType":{},"startTime":"string","endTime":"string","zoneHash":"string","salt":"string","conduitKey":"string","counter":"string"},"criteria":{"traitType":"string","value":"string","tokenIds":["string"]},"reservedFor":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/web3/orders')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"chain":"ethereum","signature":"string","components":{"offerer":"string","zone":"string","offer":[{"itemType":{},"token":"string","identifierOrCriteria":"string","startAmount":"string","endAmount":"string"}],"consideration":[{"itemType":{},"token":"string","identifierOrCriteria":"string","startAmount":"string","endAmount":"string","recipient":"string"}],"orderType":{},"startTime":"string","endTime":"string","zoneHash":"string","salt":"string","conduitKey":"string","counter":"string"},"criteria":{"traitType":"string","value":"string","tokenIds":["string"]},"reservedFor":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/web3/orders"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"chain\":\"ethereum\",\"signature\":\"string\",\"components\":{\"offerer\":\"string\",\"zone\":\"string\",\"offer\":[{\"itemType\":{},\"token\":\"string\",\"identifierOrCriteria\":\"string\",\"startAmount\":\"string\",\"endAmount\":\"string\"}],\"consideration\":[{\"itemType\":{},\"token\":\"string\",\"identifierOrCriteria\":\"string\",\"startAmount\":\"string\",\"endAmount\":\"string\",\"recipient\":\"string\"}],\"orderType\":{},\"startTime\":\"string\",\"endTime\":\"string\",\"zoneHash\":\"string\",\"salt\":\"string\",\"conduitKey\":\"string\",\"counter\":\"string\"},\"criteria\":{\"traitType\":\"string\",\"value\":\"string\",\"tokenIds\":[\"string\"]},\"reservedFor\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createweb3order](https://crossly.net/docs/ref-createweb3order). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
