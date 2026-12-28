<!-- Synced from https://crossly.net/docs/ref-getvaultmarketfeequote.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your fee for an order at a price: as maker (the order rests) and as taker (it fills at once), with the programme that sets your rate and any Crossly One trim. A buyer's fee is added to the price; a seller's comes out of the proceeds.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketfeequote](https://crossly.net/docs/ref-getvaultmarketfeequote)**, the always-current version.

## Your fee for an order at a price: as maker (the order rests) and as taker (it fills at once), with the programme that sets your rate and any Crossly One trim. A buyer's fee is added to the price; a seller's comes out of the proceeds.

**`GET https://crossly.net/api/v1/vault-markets/fees/quote`** — Your fee for an order at a price: as maker (the order rests) and as taker (it fills at once), with the programme that sets your rate and any Crossly One trim. A buyer's fee is added to the price; a seller's comes out of the proceeds.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bookKey` | string | yes |  |
| `side` | string | yes | One of: `buy` \| `sell`. |
| `priceCents` | number | yes |  |
| `quantity` | number | yes |  |
| `maker` | object | yes |  |
| `maker.role` | string | yes | One of: `maker` \| `taker`. |
| `maker.program` | string | yes | One of: `retail` \| `volume` \| `lp` \| `dmm`. |
| `maker.rateBps` | number | yes |  |
| `maker.trimCents` | number | yes | Crossly One trim, per unit, already taken off. |
| `maker.perUnitCents` | number | yes |  |
| `maker.totalCents` | number | yes |  |
| `taker` | object | yes |  |
| `taker.role` | string | yes | One of: `maker` \| `taker`. |
| `taker.program` | string | yes | One of: `retail` \| `volume` \| `lp` \| `dmm`. |
| `taker.rateBps` | number | yes |  |
| `taker.trimCents` | number | yes | Crossly One trim, per unit, already taken off. |
| `taker.perUnitCents` | number | yes |  |
| `taker.totalCents` | number | yes |  |
| `floorBps` | number | yes |  |
| `paidOnTop` | boolean | yes | True for a buyer: the fee is added to the price. A seller's comes out of the proceeds. |
| `programs` | object | yes |  |
| `programs.lp` | boolean | yes |  |
| `programs.dmm` | boolean | yes |  |
| `programs.volumeTier` | boolean | yes |  |
| `programs.memberTier` | string | no | One of: `pro` \| `classic`. |

```json
{
  "bookKey": "string",
  "side": "buy",
  "priceCents": 0,
  "quantity": 0,
  "maker": {
    "role": "maker",
    "program": "retail",
    "rateBps": 0,
    "trimCents": 0,
    "perUnitCents": 0,
    "totalCents": 0
  },
  "taker": {
    "role": "maker",
    "program": "retail",
    "rateBps": 0,
    "trimCents": 0,
    "perUnitCents": 0,
    "totalCents": 0
  },
  "floorBps": 0,
  "paidOnTop": true,
  "programs": {
    "lp": true,
    "dmm": true,
    "volumeTier": true,
    "memberTier": "pro"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/fees/quote" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/fees/quote', {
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
    "https://crossly.net/api/v1/vault-markets/fees/quote",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/fees/quote", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/fees/quote');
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

uri = URI('https://crossly.net/api/v1/vault-markets/fees/quote')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/fees/quote"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketfeequote](https://crossly.net/docs/ref-getvaultmarketfeequote). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
