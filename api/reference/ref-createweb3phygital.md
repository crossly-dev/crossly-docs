<!-- Synced from https://crossly.net/docs/ref-createweb3phygital.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Make an NFT you hold redeemable for one of your physical inventory items.

> Read this page on crossly.net: **[crossly.net/docs/ref-createweb3phygital](https://crossly.net/docs/ref-createweb3phygital)**, the always-current version.

## Make an NFT you hold redeemable for one of your physical inventory items.

**`POST https://crossly.net/api/v1/web3/phygitals`** — Make an NFT you hold redeemable for one of your physical inventory items.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `contract` | string | yes |  |
| `tokenId` | string | yes |  |
| `inventoryItemId` | string | yes |  |
| `title` | string | yes |  |
| `description` | string | no |  |

```json
{
  "chain": "ethereum",
  "contract": "string",
  "tokenId": "string",
  "inventoryItemId": "string",
  "title": "string",
  "description": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `phygital` | object | yes |  |
| `phygital.id` | string | yes |  |
| `phygital.chain` | string | yes |  |
| `phygital.contract` | string | yes |  |
| `phygital.tokenId` | string | yes |  |
| `phygital.title` | string | yes |  |
| `phygital.description` | string | no |  |
| `phygital.status` | string | yes | One of: `active` \| `cancelled` \| `redeemed`. |
| `phygital.createdAt` | string | yes |  |
| `phygital.item` | object | no |  |
| `phygital.item.id` | string | yes |  |
| `phygital.item.title` | string | no |  |
| `phygital.item.imageUrl` | string | no |  |
| `phygital.redemption` | object | no |  |
| `phygital.redemption.id` | string | yes |  |
| `phygital.redemption.status` | string | yes |  |
| `phygital.redemption.carrier` | string | no |  |
| `phygital.redemption.trackingNumber` | string | no |  |
| `phygital.redemption.createdAt` | string | yes |  |
| `phygital.redemption.shippedAt` | string | no |  |

```json
{
  "phygital": {
    "id": "string",
    "chain": "string",
    "contract": "string",
    "tokenId": "string",
    "title": "string",
    "description": "string",
    "status": "active",
    "createdAt": "string",
    "item": {
      "id": "string",
      "title": "string",
      "imageUrl": "string"
    },
    "redemption": {
      "id": "string",
      "status": "string",
      "carrier": "string",
      "trackingNumber": "string",
      "createdAt": "string",
      "shippedAt": "string"
    }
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
curl -X POST "https://crossly.net/api/v1/web3/phygitals" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"chain":"ethereum","contract":"string","tokenId":"string","inventoryItemId":"string","title":"string","description":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/phygitals', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"chain":"ethereum","contract":"string","tokenId":"string","inventoryItemId":"string","title":"string","description":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/web3/phygitals",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"chain": "ethereum", "contract": "string", "tokenId": "string", "inventoryItemId": "string", "title": "string", "description": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/web3/phygitals", strings.NewReader(`{"chain":"ethereum","contract":"string","tokenId":"string","inventoryItemId":"string","title":"string","description":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/phygitals');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"chain":"ethereum","contract":"string","tokenId":"string","inventoryItemId":"string","title":"string","description":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/web3/phygitals')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"chain":"ethereum","contract":"string","tokenId":"string","inventoryItemId":"string","title":"string","description":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/web3/phygitals"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"chain\":\"ethereum\",\"contract\":\"string\",\"tokenId\":\"string\",\"inventoryItemId\":\"string\",\"title\":\"string\",\"description\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createweb3phygital](https://crossly.net/docs/ref-createweb3phygital). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
