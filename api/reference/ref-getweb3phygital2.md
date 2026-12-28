<!-- Synced from https://crossly.net/docs/ref-getweb3phygital2.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Phygitals you linked (with each redemption and its shipping address) and ones you redeemed.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3phygital2](https://crossly.net/docs/ref-getweb3phygital2)**, the always-current version.

## Phygitals you linked (with each redemption and its shipping address) and ones you redeemed.

**`GET https://crossly.net/api/v1/web3/phygitals`** — Phygitals you linked (with each redemption and its shipping address) and ones you redeemed.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `linked` | GetWeb3Phygital2ResponseLinked[] | yes |  |
| `linked.id` | string | yes |  |
| `linked.chain` | string | yes |  |
| `linked.contract` | string | yes |  |
| `linked.tokenId` | string | yes |  |
| `linked.title` | string | yes |  |
| `linked.description` | string | no |  |
| `linked.status` | string | yes | One of: `active` \| `cancelled` \| `redeemed`. |
| `linked.createdAt` | string | yes |  |
| `linked.item` | object | no |  |
| `linked.item.id` | string | yes |  |
| `linked.item.title` | string | no |  |
| `linked.item.imageUrl` | string | no |  |
| `linked.redemption` | object | no |  |
| `linked.redemption.id` | string | yes |  |
| `linked.redemption.status` | string | yes |  |
| `linked.redemption.carrier` | string | no |  |
| `linked.redemption.trackingNumber` | string | no |  |
| `linked.redemption.createdAt` | string | yes |  |
| `linked.redemption.shippedAt` | string | no |  |
| `linked.shipTo` | object | no |  |
| `linked.shipTo.name` | string | yes |  |
| `linked.shipTo.line1` | string | yes |  |
| `linked.shipTo.line2` | string | no |  |
| `linked.shipTo.city` | string | yes |  |
| `linked.shipTo.region` | string | no |  |
| `linked.shipTo.postalCode` | string | yes |  |
| `linked.shipTo.country` | string | yes |  |
| `linked.shipTo.phone` | string | no |  |
| `redeemed` | CreateWeb3PhygitalResponsePhygital[] | yes |  |
| `redeemed.id` | string | yes |  |
| `redeemed.chain` | string | yes |  |
| `redeemed.contract` | string | yes |  |
| `redeemed.tokenId` | string | yes |  |
| `redeemed.title` | string | yes |  |
| `redeemed.description` | string | no |  |
| `redeemed.status` | string | yes | One of: `active` \| `cancelled` \| `redeemed`. |
| `redeemed.createdAt` | string | yes |  |
| `redeemed.item` | object | no |  |
| `redeemed.item.id` | string | yes |  |
| `redeemed.item.title` | string | no |  |
| `redeemed.item.imageUrl` | string | no |  |
| `redeemed.redemption` | object | no |  |
| `redeemed.redemption.id` | string | yes |  |
| `redeemed.redemption.status` | string | yes |  |
| `redeemed.redemption.carrier` | string | no |  |
| `redeemed.redemption.trackingNumber` | string | no |  |
| `redeemed.redemption.createdAt` | string | yes |  |
| `redeemed.redemption.shippedAt` | string | no |  |

```json
{
  "linked": [
    {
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
      },
      "shipTo": {
        "name": "string",
        "line1": "string",
        "line2": "string",
        "city": "string",
        "region": "string",
        "postalCode": "string",
        "country": "string",
        "phone": "string"
      }
    }
  ],
  "redeemed": [
    {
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
curl -X GET "https://crossly.net/api/v1/web3/phygitals" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/phygitals', {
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
    "https://crossly.net/api/v1/web3/phygitals",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/phygitals", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/phygitals');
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

uri = URI('https://crossly.net/api/v1/web3/phygitals')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/phygitals"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3phygital2](https://crossly.net/docs/ref-getweb3phygital2). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
