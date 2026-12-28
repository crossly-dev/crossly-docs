<!-- Synced from https://crossly.net/docs/ref-getweb3phygital.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A token's phygital: the physical item it can be redeemed for, and whether it has been.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3phygital](https://crossly.net/docs/ref-getweb3phygital)**, the always-current version.

## A token's phygital: the physical item it can be redeemed for, and whether it has been.

**`GET https://crossly.net/api/v1/web3/phygitals/{chain}/{contract}/{tokenId}`** — A token's phygital: the physical item it can be redeemed for, and whether it has been.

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
| `phygital` | object | no |  |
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
curl -X GET "https://crossly.net/api/v1/web3/phygitals/{chain}/{contract}/{tokenId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/phygitals/{chain}/{contract}/{tokenId}', {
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
    "https://crossly.net/api/v1/web3/phygitals/{chain}/{contract}/{tokenId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/phygitals/{chain}/{contract}/{tokenId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/phygitals/{chain}/{contract}/{tokenId}');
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

uri = URI('https://crossly.net/api/v1/web3/phygitals/{chain}/{contract}/{tokenId}')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/phygitals/{chain}/{contract}/{tokenId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3phygital](https://crossly.net/docs/ref-getweb3phygital). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
