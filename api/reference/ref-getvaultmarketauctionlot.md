<!-- Synced from https://crossly.net/docs/ref-getvaultmarketauctionlot.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One lot: the price showing, the next minimum bid, whether a reserve exists and is met, the end (extended by late bids), the bid history and your standing.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketauctionlot](https://crossly.net/docs/ref-getvaultmarketauctionlot)**, the always-current version.

## One lot: the price showing, the next minimum bid, whether a reserve exists and is met, the end (extended by late bids), the bid history and your standing.

**`GET https://crossly.net/api/v1/vault-markets/auctions/lots/{id}`** — One lot: the price showing, the next minimum bid, whether a reserve exists and is met, the end (extended by late bids), the bid history and your standing.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `lotNumber` | number | yes |  |
| `status` | string | yes |  |
| `outcome` | string | no |  |
| `event` | object | no |  |
| `event.id` | string | yes |  |
| `event.kind` | string | yes | One of: `weekly` \| `premier`. |
| `event.title` | string | yes |  |
| `event.startsAt` | string | yes |  |
| `event.endsAt` | string | yes |  |
| `vaultItemId` | string | yes |  |
| `title` | string | no |  |
| `imageUrl` | string | no |  |
| `bookKey` | string | yes |  |
| `markCents` | number | no |  |
| `startCents` | number | yes |  |
| `hasReserve` | boolean | yes |  |
| `reserveMet` | boolean | yes |  |
| `priceCents` | number | no |  |
| `bidCount` | number | yes |  |
| `bidders` | number | yes |  |
| `minNextBidCents` | number | yes |  |
| `endsAt` | string | yes |  |
| `featuredStreamId` | string | no |  |
| `history` | GetMarketMetalSpotHistoryResponseDataPoints[] | yes |  |
| `history.at` | string | yes |  |
| `history.priceCents` | number | yes |  |
| `me` | object | no |  |
| `me.isOwner` | boolean | yes |  |
| `me.leading` | boolean | yes |  |
| `me.maxCents` | number | no |  |
| `me.won` | boolean | yes |  |

```json
{
  "id": "string",
  "lotNumber": 0,
  "status": "string",
  "outcome": "string",
  "event": {
    "id": "string",
    "kind": "weekly",
    "title": "string",
    "startsAt": "string",
    "endsAt": "string"
  },
  "vaultItemId": "string",
  "title": "string",
  "imageUrl": "string",
  "bookKey": "string",
  "markCents": 0,
  "startCents": 0,
  "hasReserve": true,
  "reserveMet": true,
  "priceCents": 0,
  "bidCount": 0,
  "bidders": 0,
  "minNextBidCents": 0,
  "endsAt": "string",
  "featuredStreamId": "string",
  "history": [
    {
      "at": "string",
      "priceCents": 0
    }
  ],
  "me": {
    "isOwner": true,
    "leading": true,
    "maxCents": 0,
    "won": true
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
curl -X GET "https://crossly.net/api/v1/vault-markets/auctions/lots/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/auctions/lots/{id}', {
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
    "https://crossly.net/api/v1/vault-markets/auctions/lots/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/auctions/lots/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/auctions/lots/{id}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/auctions/lots/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/auctions/lots/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketauctionlot](https://crossly.net/docs/ref-getvaultmarketauctionlot). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
