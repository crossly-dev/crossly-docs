<!-- Synced from https://crossly.net/docs/ref-createvaultmarketindex.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Make an index of your own: 1 to 50 book keys, weighted by mark or equally. Up to 10 per account.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketindex](https://crossly.net/docs/ref-createvaultmarketindex)**, the always-current version.

## Make an index of your own: 1 to 50 book keys, weighted by mark or equally. Up to 10 per account.

**`POST https://crossly.net/api/v1/vault-markets/indexes`** — Make an index of your own: 1 to 50 book keys, weighted by mark or equally. Up to 10 per account.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `history` | GetVaultMarketIndexResponseHistory[] | yes |  |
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
curl -X POST "https://crossly.net/api/v1/vault-markets/indexes" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/indexes', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/vault-markets/indexes",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/indexes", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/indexes');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/vault-markets/indexes')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/indexes"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketindex](https://crossly.net/docs/ref-createvaultmarketindex). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
