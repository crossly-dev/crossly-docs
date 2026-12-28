<!-- Synced from https://crossly.net/shop/docs/ref-getbuyervaultmarketinstantexit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Instant Exit quote for one vault unit you hold, and whether it can be sold now.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyervaultmarketinstantexit](https://crossly.net/shop/docs/ref-getbuyervaultmarketinstantexit)**, the always-current version.

## The Instant Exit quote for one vault unit you hold, and whether it can be sold now.

**`GET https://crossly.net/api/v1/buyer/vault-markets/instant-exit/{id}`** — The Instant Exit quote for one vault unit you hold, and whether it can be sold now.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `available` | boolean | yes |  |
| `reason` | string | no |  |
| `bookKey` | string | yes |  |
| `markCents` | number | no |  |
| `bestBidCents` | number | no |  |
| `unitsAtBest` | number | yes | Units bid at the best price (how many can go at once). |
| `shareOfMarkBps` | number | no |  |
| `dealerBid` | boolean | yes | A verified dealer's standing bid is at the best price. |
| `committedDealers` | number | yes | Dealers keeping an Instant Exit band on this key right now. |
| `levels` | GetBuyerVaultMarketInstantExitResponseLevels[] | yes |  |
| `levels.priceCents` | number | yes |  |
| `levels.units` | number | yes |  |
| `levels.dealer` | boolean | yes |  |
| `floorBps` | number | yes | The lowest share of the mark this key's Instant Exit sells at (its tier's band). |
| `vaultItemId` | string | yes |  |

```json
{
  "available": true,
  "reason": "string",
  "bookKey": "string",
  "markCents": 0,
  "bestBidCents": 0,
  "unitsAtBest": 0,
  "shareOfMarkBps": 0,
  "dealerBid": true,
  "committedDealers": 0,
  "levels": [
    {
      "priceCents": 0,
      "units": 0,
      "dealer": true
    }
  ],
  "floorBps": 0,
  "vaultItemId": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/vault-markets/instant-exit/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/vault-markets/instant-exit/{id}', {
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
    "https://crossly.net/api/v1/buyer/vault-markets/instant-exit/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/vault-markets/instant-exit/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/vault-markets/instant-exit/{id}');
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

uri = URI('https://crossly.net/api/v1/buyer/vault-markets/instant-exit/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/vault-markets/instant-exit/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyervaultmarketinstantexit](https://crossly.net/shop/docs/ref-getbuyervaultmarketinstantexit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
