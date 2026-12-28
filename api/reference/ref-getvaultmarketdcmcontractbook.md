<!-- Synced from https://crossly.net/docs/ref-getvaultmarketdcmcontractbook.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The partner exchange live order book for a contract (cached 5 seconds), with mark, index, last, open interest, 24 h volume, spread in bps and the basis of its mark over the Crossly index in bps. Prices are index points.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketdcmcontractbook](https://crossly.net/docs/ref-getvaultmarketdcmcontractbook)**, the always-current version.

## The partner exchange live order book for a contract (cached 5 seconds), with mark, index, last, open interest, 24 h volume, spread in bps and the basis of its mark over the Crossly index in bps. Prices are index points.

**`GET https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}/book`** — The partner exchange live order book for a contract (cached 5 seconds), with mark, index, last, open interest, 24 h volume, spread in bps and the basis of its mark over the Crossly index in bps. Prices are index points.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `symbol` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `spreadBps` | number | no |  |
| `basisBps` | number | no |  |
| `crosslyIndex` | object | no |  |
| `crosslyIndex.slug` | string | yes |  |
| `crosslyIndex.name` | string | yes |  |
| `crosslyIndex.value` | number | yes |  |
| `crosslyIndex.day` | string | yes |  |
| `readOnly` | string | yes |  |
| `fetchedAt` | string | yes |  |
| `bids` | GetVaultMarketDcmContractBookResponseBids[] | yes |  |
| `bids.price` | number | yes |  |
| `bids.size` | number | yes |  |
| `asks` | GetVaultMarketDcmContractBookResponseBids[] | yes |  |
| `asks.price` | number | yes |  |
| `asks.size` | number | yes |  |
| `markPrice` | number | no |  |
| `indexPrice` | number | no |  |
| `lastPrice` | number | no |  |
| `openInterest` | number | no |  |
| `volume24h` | number | no |  |
| `asOf` | string | no |  |
| `dcm` | string | yes |  |
| `symbol` | string | yes |  |
| `kind` | string | yes | One of: `option` \| `perp` \| `future`. |

```json
{
  "spreadBps": 0,
  "basisBps": 0,
  "crosslyIndex": {
    "slug": "string",
    "name": "string",
    "value": 0,
    "day": "string"
  },
  "readOnly": "string",
  "fetchedAt": "string",
  "bids": [
    {
      "price": 0,
      "size": 0
    }
  ],
  "asks": [
    {
      "price": 0,
      "size": 0
    }
  ],
  "markPrice": 0,
  "indexPrice": 0,
  "lastPrice": 0,
  "openInterest": 0,
  "volume24h": 0,
  "asOf": "string",
  "dcm": "string",
  "symbol": "string",
  "kind": "option"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}/book" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}/book', {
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
    "https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}/book",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}/book", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}/book');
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

uri = URI('https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}/book')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}/book"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketdcmcontractbook](https://crossly.net/docs/ref-getvaultmarketdcmcontractbook). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
