<!-- Synced from https://crossly.net/docs/ref-createweb3auction.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Start an English auction on a token in your linked wallet: `reserve` is the opening bid in the chain's native coin, `hours` its length (1–720). Bids must rise 5%; a late bid extends the end by 10 minutes.

> Read this page on crossly.net: **[crossly.net/docs/ref-createweb3auction](https://crossly.net/docs/ref-createweb3auction)**, the always-current version.

## Start an English auction on a token in your linked wallet: `reserve` is the opening bid in the chain's native coin, `hours` its length (1–720). Bids must rise 5%; a late bid extends the end by 10 minutes.

**`POST https://crossly.net/api/v1/web3/auctions`** — Start an English auction on a token in your linked wallet: `reserve` is the opening bid in the chain's native coin, `hours` its length (1–720). Bids must rise 5%; a late bid extends the end by 10 minutes.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `contract` | string | yes |  |
| `tokenId` | string | yes |  |
| `reserve` | string | yes |  |
| `hours` |  | yes |  |

```json
{
  "chain": "ethereum",
  "contract": "string",
  "tokenId": "string",
  "reserve": "string",
  "hours": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `auction` | object | yes |  |
| `auction.id` | string | yes |  |
| `auction.chain` | string | yes |  |
| `auction.contract` | string | yes |  |
| `auction.tokenId` | string | yes |  |
| `auction.seller` | string | yes |  |
| `auction.name` | string | no |  |
| `auction.imageUrl` | string | no |  |
| `auction.reserveWei` | string | yes |  |
| `auction.startsAt` | string | yes |  |
| `auction.endsAt` | string | yes |  |
| `auction.status` | string | yes | One of: `live` \| `cancelled` \| `ended` \| `settled`. |
| `auction.topBid` | object | no |  |
| `auction.topBid.orderHash` | string | yes |  |
| `auction.topBid.priceWei` | string | yes |  |
| `auction.topBid.bidder` | string | yes |  |
| `auction.bids` | number | yes |  |
| `auction.minNextBidWei` | string | yes | The least the next bid can be. |

```json
{
  "auction": {
    "id": "string",
    "chain": "string",
    "contract": "string",
    "tokenId": "string",
    "seller": "string",
    "name": "string",
    "imageUrl": "string",
    "reserveWei": "string",
    "startsAt": "string",
    "endsAt": "string",
    "status": "live",
    "topBid": {
      "orderHash": "string",
      "priceWei": "string",
      "bidder": "string"
    },
    "bids": 0,
    "minNextBidWei": "string"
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
curl -X POST "https://crossly.net/api/v1/web3/auctions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"chain":"ethereum","contract":"string","tokenId":"string","reserve":"string","hours":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/auctions', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"chain":"ethereum","contract":"string","tokenId":"string","reserve":"string","hours":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/web3/auctions",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"chain": "ethereum", "contract": "string", "tokenId": "string", "reserve": "string", "hours": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/web3/auctions", strings.NewReader(`{"chain":"ethereum","contract":"string","tokenId":"string","reserve":"string","hours":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/auctions');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"chain":"ethereum","contract":"string","tokenId":"string","reserve":"string","hours":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/web3/auctions')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"chain":"ethereum","contract":"string","tokenId":"string","reserve":"string","hours":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/web3/auctions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"chain\":\"ethereum\",\"contract\":\"string\",\"tokenId\":\"string\",\"reserve\":\"string\",\"hours\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createweb3auction](https://crossly.net/docs/ref-createweb3auction). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
