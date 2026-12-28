<!-- Synced from https://crossly.net/docs/ref-getvaultmarketsharebasket.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One theme basket (id or slug): its series, target and live weights, prices, and your own holdings against the weights.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketsharebasket](https://crossly.net/docs/ref-getvaultmarketsharebasket)**, the always-current version.

## One theme basket (id or slug): its series, target and live weights, prices, and your own holdings against the weights.

**`GET https://crossly.net/api/v1/vault-markets/shares/baskets/{id}`** — One theme basket (id or slug): its series, target and live weights, prices, and your own holdings against the weights.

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
| `members` | GetVaultMarketShareBasketResponseMembers[] | yes |  |
| `members.seriesId` | string | yes |  |
| `members.code` | string | no |  |
| `members.title` | string | no |  |
| `members.imageUrl` | string | no |  |
| `members.status` | string | no |  |
| `members.weightBps` | number | yes |  |
| `members.liveWeightBps` | number | yes |  |
| `members.priceCents` | number | no |  |
| `members.myShares` | number | yes |  |
| `mine` | object | no |  |
| `mine.valueCents` | number | yes |  |
| `mine.members` | GetVaultMarketShareBasketResponseMineMembers[] | yes |  |
| `mine.members.seriesId` | string | yes |  |
| `mine.members.shares` | number | yes |  |
| `mine.members.weightNowBps` | number | yes |  |
| `mine.members.targetBps` | number | yes |  |
| `note` | string | yes |  |
| `id` | string | yes |  |
| `slug` | string | yes |  |
| `name` | string | yes |  |
| `theme` | string | no |  |
| `description` | string | no |  |
| `imageUrl` | string | no |  |
| `status` | string | yes | One of: `draft` \| `live` \| `retired`. |
| `rebalanceEvery` | string | yes | One of: `monthly` \| `quarterly`. |
| `toleranceBps` | number | yes |  |
| `liveMembers` | number | yes |  |
| `followers` | number | yes |  |
| `myPlanId` | string | yes |  |
| `lastRebalancedAt` | string | no |  |
| `nextRebalanceAt` | string | no |  |

```json
{
  "members": [
    {
      "seriesId": "string",
      "code": "string",
      "title": "string",
      "imageUrl": "string",
      "status": "string",
      "weightBps": 0,
      "liveWeightBps": 0,
      "priceCents": 0,
      "myShares": 0
    }
  ],
  "mine": {
    "valueCents": 0,
    "members": [
      {
        "seriesId": "string",
        "shares": 0,
        "weightNowBps": 0,
        "targetBps": 0
      }
    ]
  },
  "note": "string",
  "id": "string",
  "slug": "string",
  "name": "string",
  "theme": "string",
  "description": "string",
  "imageUrl": "string",
  "status": "draft",
  "rebalanceEvery": "monthly",
  "toleranceBps": 0,
  "liveMembers": 0,
  "followers": 0,
  "myPlanId": "string",
  "lastRebalancedAt": "string",
  "nextRebalanceAt": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/shares/baskets/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/shares/baskets/{id}', {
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
    "https://crossly.net/api/v1/vault-markets/shares/baskets/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/shares/baskets/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/shares/baskets/{id}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/shares/baskets/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/shares/baskets/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketsharebasket](https://crossly.net/docs/ref-getvaultmarketsharebasket). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
