<!-- Synced from https://crossly.net/shop/docs/ref-getbuyersellerclub.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A seller’s loyalty club: its tiers (spend threshold, discount, perks) and your standing. null when the seller has none.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyersellerclub](https://crossly.net/shop/docs/ref-getbuyersellerclub)**, the always-current version.

## A seller’s loyalty club: its tiers (spend threshold, discount, perks) and your standing. null when the seller has none.

**`GET https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/club`** — A seller’s loyalty club: its tiers (spend threshold, discount, perks) and your standing. null when the seller has none.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `sellerUserId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.sellerUserId` | string | yes |  |
| `data.name` | string | yes |  |
| `data.description` | string | no |  |
| `data.tiers` | CreateBuyerSellerClubJoinResponseDataTiers[] | yes |  |
| `data.tiers.name` | string | yes |  |
| `data.tiers.minSpendCents` | number | yes |  |
| `data.tiers.discountBps` | number | yes |  |
| `data.tiers.perks` | string | no |  |
| `data.member` | object | no |  |
| `data.member.spendCents` | number | yes |  |
| `data.member.tier` | string | no |  |
| `data.member.discountBps` | number | yes |  |
| `data.member.next` | object | no |  |
| `data.member.joinedAt` | string | yes |  |

```json
{
  "data": {
    "sellerUserId": "string",
    "name": "string",
    "description": "string",
    "tiers": [
      {
        "name": "string",
        "minSpendCents": 0,
        "discountBps": 0,
        "perks": "string"
      }
    ],
    "member": {
      "spendCents": 0,
      "tier": "string",
      "discountBps": 0,
      "next": {
        "name": "string",
        "minSpendCents": 0
      },
      "joinedAt": "string"
    }
  }
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/club" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/club', {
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
    "https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/club",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/club", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/club');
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

uri = URI('https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/club')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/club"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyersellerclub](https://crossly.net/shop/docs/ref-getbuyersellerclub). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
