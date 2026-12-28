<!-- Synced from https://crossly.net/docs/ref-createweb3rariblelisting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Submit a signed Rarible V2 listing: the signature is verified, then the order is posted to Rarible and recorded.

> Read this page on crossly.net: **[crossly.net/docs/ref-createweb3rariblelisting](https://crossly.net/docs/ref-createweb3rariblelisting)**, the always-current version.

## Submit a signed Rarible V2 listing: the signature is verified, then the order is posted to Rarible and recorded.

**`POST https://crossly.net/api/v1/web3/rarible/listings`** — Submit a signed Rarible V2 listing: the signature is verified, then the order is posted to Rarible and recorded.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `tokenId` | string | yes |  |
| `standard` | string | yes | One of: `erc721` \| `erc1155`. |
| `chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum`. |
| `contract` | string | yes |  |
| `maker` | string | yes |  |
| `priceWei` | string | yes |  |
| `salt` | string | yes |  |
| `start` |  | yes |  |
| `end` |  | yes |  |
| `signature` | string | yes |  |

```json
{
  "tokenId": "string",
  "standard": "erc721",
  "chain": "ethereum",
  "contract": "string",
  "maker": "string",
  "priceWei": "string",
  "salt": "string",
  "start": {},
  "end": {},
  "signature": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/web3/solana/{marketplace}/listings`.

```json
{
  "orderHash": "string"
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
curl -X POST "https://crossly.net/api/v1/web3/rarible/listings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"tokenId":"string","standard":"erc721","chain":"ethereum","contract":"string","maker":"string","priceWei":"string","salt":"string","start":{},"end":{},"signature":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/rarible/listings', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"tokenId":"string","standard":"erc721","chain":"ethereum","contract":"string","maker":"string","priceWei":"string","salt":"string","start":{},"end":{},"signature":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/web3/rarible/listings",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"tokenId": "string", "standard": "erc721", "chain": "ethereum", "contract": "string", "maker": "string", "priceWei": "string", "salt": "string", "start": {}, "end": {}, "signature": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/web3/rarible/listings", strings.NewReader(`{"tokenId":"string","standard":"erc721","chain":"ethereum","contract":"string","maker":"string","priceWei":"string","salt":"string","start":{},"end":{},"signature":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/rarible/listings');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"tokenId":"string","standard":"erc721","chain":"ethereum","contract":"string","maker":"string","priceWei":"string","salt":"string","start":{},"end":{},"signature":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/web3/rarible/listings')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"tokenId":"string","standard":"erc721","chain":"ethereum","contract":"string","maker":"string","priceWei":"string","salt":"string","start":{},"end":{},"signature":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/web3/rarible/listings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"tokenId\":\"string\",\"standard\":\"erc721\",\"chain\":\"ethereum\",\"contract\":\"string\",\"maker\":\"string\",\"priceWei\":\"string\",\"salt\":\"string\",\"start\":{},\"end\":{},\"signature\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createweb3rariblelisting](https://crossly.net/docs/ref-createweb3rariblelisting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
