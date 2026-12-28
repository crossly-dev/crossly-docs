<!-- Synced from https://crossly.net/docs/ref-getweb3collection.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A collection: metadata and Crossly stats (floor, listed, volume, best collection offer).

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3collection](https://crossly.net/docs/ref-getweb3collection)**, the always-current version.

## A collection: metadata and Crossly stats (floor, listed, volume, best collection offer).

**`GET https://crossly.net/api/v1/web3/collections/{chain}/{contract}`** — A collection: metadata and Crossly stats (floor, listed, volume, best collection offer).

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
| `chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `contract` | string | yes |  |
| `collection` | object | no |  |
| `collection.symbol` | string | no |  |
| `collection.description` | string | no |  |
| `collection.name` | string | no |  |
| `collection.slug` | string | no |  |
| `collection.category` | string | no |  |
| `collection.imageUrl` | string | no |  |
| `collection.verified` | boolean | yes |  |
| `collection.hiddenAt` | string | no |  |
| `collection.refreshedAt` | string | yes |  |
| `collection.externalUrl` | string | no |  |
| `collection.discord` | string | no |  |
| `collection.chain` | string | yes |  |
| `collection.contract` | string | yes |  |
| `collection.tokenType` | string | no |  |
| `collection.totalSupply` | string | no |  |
| `collection.featuredRank` | number | no |  |
| `collection.firstSeenAt` | string | yes |  |
| `collection.bannerUrl` | string | no |  |
| `collection.twitter` | string | no |  |
| `collection.deployedBlock` | number | no |  |
| `collection.collectors` | number | yes |  |
| `collection.indexedAt` | string | no |  |
| `collection.indexedCount` | number | no |  |
| `collection.imageSource` | string | no |  |
| `collection.bannerSource` | string | no |  |
| `collection.imageThumbUrl` | string | no |  |
| `collection.bannerThumbUrl` | string | no |  |
| `collection.rehostCheckedAt` | string | no |  |
| `collection.hiddenReason` | string | no |  |
| `collection.hiddenCategory` | string | no |  |
| `stats` | object | yes |  |
| `stats.floorWei` | string | no |  |
| `stats.listed` | number | yes |  |
| `stats.volumeWei` | string | yes |  |
| `stats.sales` | number | yes |  |
| `stats.bestCollectionOfferWei` | string | no |  |

```json
{
  "chain": "ethereum",
  "contract": "string",
  "collection": {
    "symbol": "string",
    "description": "string",
    "name": "string",
    "slug": "string",
    "category": "string",
    "imageUrl": "string",
    "verified": true,
    "hiddenAt": "2024-01-01T00:00:00Z",
    "refreshedAt": "2024-01-01T00:00:00Z",
    "externalUrl": "string",
    "discord": "string",
    "chain": "string",
    "contract": "string",
    "tokenType": "string",
    "totalSupply": "string",
    "featuredRank": 0,
    "firstSeenAt": "2024-01-01T00:00:00Z",
    "bannerUrl": "string",
    "twitter": "string",
    "deployedBlock": 0,
    "collectors": 0,
    "indexedAt": "2024-01-01T00:00:00Z",
    "indexedCount": 0,
    "imageSource": "string",
    "bannerSource": "string",
    "imageThumbUrl": "string",
    "bannerThumbUrl": "string",
    "rehostCheckedAt": "2024-01-01T00:00:00Z",
    "hiddenReason": "string",
    "hiddenCategory": "string"
  },
  "stats": {
    "floorWei": "string",
    "listed": 0,
    "volumeWei": "string",
    "sales": 0,
    "bestCollectionOfferWei": "string"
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
curl -X GET "https://crossly.net/api/v1/web3/collections/{chain}/{contract}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/collections/{chain}/{contract}', {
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
    "https://crossly.net/api/v1/web3/collections/{chain}/{contract}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/collections/{chain}/{contract}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/collections/{chain}/{contract}');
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

uri = URI('https://crossly.net/api/v1/web3/collections/{chain}/{contract}')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/collections/{chain}/{contract}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3collection](https://crossly.net/docs/ref-getweb3collection). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
