<!-- Synced from https://crossly.net/shop/docs/ref-getbuyervaultmarketindex.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One index with its published daily closes (oldest first, `days` default 365) and its level now.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyervaultmarketindex](https://crossly.net/shop/docs/ref-getbuyervaultmarketindex)**, the always-current version.

## One index with its published daily closes (oldest first, `days` default 365) and its level now.

**`GET https://crossly.net/api/v1/buyer/vault-markets/indexes/{slug}`** — One index with its published daily closes (oldest first, `days` default 365) and its level now.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `history` | GetBuyerVaultMarketIndexResponseHistory[] | yes |  |
| `history.day` | string | yes |  |
| `history.value` | number | yes |  |
| `history.constituents` | number | yes |  |
| `history.status` | string | yes |  |
| `now` | object | yes |  |
| `now.day` | string | yes |  |
| `now.value` | number | no |  |
| `slug` | string | yes |  |
| `name` | string | yes |  |
| `description` | string | no |  |
| `kind` | string | yes | One of: `custom` \| `brand` \| `category` \| `segment` \| `curated` \| `composite`. |
| `weighting` | string | yes | One of: `mark` \| `equal` \| `vault_cap` \| `turnover`. |
| `label` | string | yes |  |
| `baseValue` | number | yes |  |
| `isPublic` | boolean | yes |  |
| `mine` | boolean | yes |  |
| `keys` | number | yes |  |
| `keysPriced` | number | yes |  |
| `value` | number | no |  |
| `changeBps` | number | no |  |
| `notice` | string | no |  |
| `lastClose` | object | no |  |
| `lastClose.day` | string | yes |  |
| `lastClose.value` | number | yes |  |
| `lastClose.status` | string | yes |  |
| `methodVersion` | string | yes |  |
| `inceptionDay` | string | no |  |
| `rebalancedAt` | string | no |  |
| `halted` | boolean | yes |  |
| `retiredAt` | string | no |  |

```json
{
  "history": [
    {
      "day": "string",
      "value": 0,
      "constituents": 0,
      "status": "string"
    }
  ],
  "now": {
    "day": "string",
    "value": 0
  },
  "slug": "string",
  "name": "string",
  "description": "string",
  "kind": "custom",
  "weighting": "mark",
  "label": "string",
  "baseValue": 0,
  "isPublic": true,
  "mine": true,
  "keys": 0,
  "keysPriced": 0,
  "value": 0,
  "changeBps": 0,
  "notice": "string",
  "lastClose": {
    "day": "string",
    "value": 0,
    "status": "string"
  },
  "methodVersion": "string",
  "inceptionDay": "string",
  "rebalancedAt": "string",
  "halted": true,
  "retiredAt": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/vault-markets/indexes/{slug}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/vault-markets/indexes/{slug}', {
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
    "https://crossly.net/api/v1/buyer/vault-markets/indexes/{slug}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/vault-markets/indexes/{slug}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/vault-markets/indexes/{slug}');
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

uri = URI('https://crossly.net/api/v1/buyer/vault-markets/indexes/{slug}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/vault-markets/indexes/{slug}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyervaultmarketindex](https://crossly.net/shop/docs/ref-getbuyervaultmarketindex). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
