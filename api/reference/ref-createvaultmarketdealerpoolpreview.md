<!-- Synced from https://crossly.net/docs/ref-createvaultmarketdealerpoolpreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The bids and asks a set of curve settings would show, and why each side stops where it does. Places nothing.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketdealerpoolpreview](https://crossly.net/docs/ref-createvaultmarketdealerpoolpreview)**, the always-current version.

## The bids and asks a set of curve settings would show, and why each side stops where it does. Places nothing.

**`POST https://crossly.net/api/v1/vault-markets/dealer/pools/preview`** — The bids and asks a set of curve settings would show, and why each side stops where it does. Places nothing.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `buyerFeeBps` | number | yes |  |
| `valueCents` | number | yes |  |
| `bids` | ListVaultMarketDealerPoolsItemLadderBids[] | yes |  |
| `bids.side` | string | yes | One of: `ask` \| `bid`. |
| `bids.level` | number | yes | 0 = nearest the spot. |
| `bids.priceCents` | number | yes |  |
| `bids.spotAfterCents` | number | yes | Spot once this level fills. |
| `asks` | ListVaultMarketDealerPoolsItemLadderBids[] | yes |  |
| `asks.side` | string | yes | One of: `ask` \| `bid`. |
| `asks.level` | number | yes | 0 = nearest the spot. |
| `asks.priceCents` | number | yes |  |
| `asks.spotAfterCents` | number | yes | Spot once this level fills. |
| `bidLimit` | string | no | Why a side has fewer levels than the depth (null = full). One of: `floor` \| `ceiling` \| `no_units` \| `no_cash` \| `curve_end`. |
| `askLimit` | string | no | One of: `floor` \| `ceiling` \| `no_units` \| `no_cash` \| `curve_end`. |

```json
{
  "buyerFeeBps": 0,
  "valueCents": 0,
  "bids": [
    {
      "side": "ask",
      "level": 0,
      "priceCents": 0,
      "spotAfterCents": 0
    }
  ],
  "asks": [
    {
      "side": "ask",
      "level": 0,
      "priceCents": 0,
      "spotAfterCents": 0
    }
  ],
  "bidLimit": "floor",
  "askLimit": "floor"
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
curl -X POST "https://crossly.net/api/v1/vault-markets/dealer/pools/preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/dealer/pools/preview', {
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
    "https://crossly.net/api/v1/vault-markets/dealer/pools/preview",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/dealer/pools/preview", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/dealer/pools/preview');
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

uri = URI('https://crossly.net/api/v1/vault-markets/dealer/pools/preview')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/dealer/pools/preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketdealerpoolpreview](https://crossly.net/docs/ref-createvaultmarketdealerpoolpreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
