<!-- Synced from https://crossly.net/docs/ref-getweb3collectionitem.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A collection's NFTs: filter by traits (repeat trait=Type:Value; OR within a type, AND across), search by name or token id, sort by id, rarity or Crossly price. Whole-collection once indexed.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3collectionitem](https://crossly.net/docs/ref-getweb3collectionitem)**, the always-current version.

## A collection's NFTs: filter by traits (repeat trait=Type:Value; OR within a type, AND across), search by name or token id, sort by id, rarity or Crossly price. Whole-collection once indexed.

**`GET https://crossly.net/api/v1/web3/collections/{chain}/{contract}/items`** — A collection's NFTs: filter by traits (repeat trait=Type:Value; OR within a type, AND across), search by name or token id, sort by id, rarity or Crossly price. Whole-collection once indexed.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `chain` | path | string | yes |  |
| `contract` | path | string | yes |  |
| `offset` | query | number | no |  |
| `limit` | query | number | no |  |
| `q` | query | string | no |  |
| `sort` | query | string | no |  |
| `trait` | query | string | no |  |
| `listed` | query | boolean | no |  |
| `pageKey` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `items` | GetWeb3CollectionItemResponseItems[] | yes |  |
| `items.tokenId` | string | yes |  |
| `items.name` | string | no |  |
| `items.imageUrl` | string | no |  |
| `items.thumbUrl` | string | no |  |
| `items.traits` | object[] | yes |  |
| `items.listing` | object | no |  |
| `items.listing.orderHash` | string | yes |  |
| `items.listing.priceWei` | string | yes |  |
| `items.rarityRank` | number | no |  |
| `total` | number | no | Matching tokens in the whole collection; null when served from a provider page. |
| `nextOffset` | number | no |  |
| `indexed` | object | yes |  |
| `indexed.status` | string | yes | One of: `running` \| `none` \| `done`. |
| `indexed.count` | number | yes |  |
| `pageKey` | string | no | Provider paging, only while the collection is not indexed yet. |

```json
{
  "items": [
    {
      "tokenId": "string",
      "name": "string",
      "imageUrl": "string",
      "thumbUrl": "string",
      "traits": [
        {}
      ],
      "listing": {
        "orderHash": "string",
        "priceWei": "string"
      },
      "rarityRank": 0
    }
  ],
  "total": 0,
  "nextOffset": 0,
  "indexed": {
    "status": "running",
    "count": 0
  },
  "pageKey": "string"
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
curl -X GET "https://crossly.net/api/v1/web3/collections/{chain}/{contract}/items" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/collections/{chain}/{contract}/items', {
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
    "https://crossly.net/api/v1/web3/collections/{chain}/{contract}/items",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/collections/{chain}/{contract}/items", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/collections/{chain}/{contract}/items');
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

uri = URI('https://crossly.net/api/v1/web3/collections/{chain}/{contract}/items')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/collections/{chain}/{contract}/items"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3collectionitem](https://crossly.net/docs/ref-getweb3collectionitem). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
