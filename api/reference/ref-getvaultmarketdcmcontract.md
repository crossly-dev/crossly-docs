<!-- Synced from https://crossly.net/docs/ref-getvaultmarketdcmcontract.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One partner contract: its spec, its funding prints (newest first; the partner computes and settles funding), annualised funding over the last 21 prints, and the Crossly index level it settles on.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketdcmcontract](https://crossly.net/docs/ref-getvaultmarketdcmcontract)**, the always-current version.

## One partner contract: its spec, its funding prints (newest first; the partner computes and settles funding), annualised funding over the last 21 prints, and the Crossly index level it settles on.

**`GET https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}`** — One partner contract: its spec, its funding prints (newest first; the partner computes and settles funding), annualised funding over the last 21 prints, and the Crossly index level it settles on.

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
| `dcm` | string | yes |  |
| `contract` | object | yes |  |
| `contract.symbol` | string | yes |  |
| `contract.name` | string | no |  |
| `contract.kind` | string | yes | One of: `option` \| `perp` \| `future`. |
| `contract.indexSlug` | string | no |  |
| `contract.multiplier` | number | no |  |
| `contract.tick` | number | no |  |
| `contract.expiry` | string | no |  |
| `contract.strike` | number | no |  |
| `contract.optionType` | string | no | One of: `put` \| `call`. |
| `contract.underlying` | string | no |  |
| `contract.status` | string | yes |  |
| `contract.fetchedAt` | string | yes |  |
| `index` | object | no |  |
| `index.slug` | string | yes |  |
| `index.name` | string | yes |  |
| `index.value` | number | yes |  |
| `index.day` | string | yes |  |
| `readOnly` | string | yes |  |
| `funding` | object | yes |  |
| `funding.prints` | GetVaultMarketDcmContractResponseFundingPrints[] | yes |  |
| `funding.prints.periodStart` | string | yes |  |
| `funding.prints.rateBps` | number | yes |  |
| `funding.prints.premiumBps` | number | no |  |
| `funding.prints.indexLevel` | number | no |  |
| `funding.prints.printedAt` | string | no |  |
| `funding.annualisedBps` | number | no |  |
| `funding.periodsPerDay` | number | yes |  |
| `funding.settledBy` | string | yes |  |

```json
{
  "dcm": "string",
  "contract": {
    "symbol": "string",
    "name": "string",
    "kind": "option",
    "indexSlug": "string",
    "multiplier": 0,
    "tick": 0,
    "expiry": "string",
    "strike": 0,
    "optionType": "put",
    "underlying": "string",
    "status": "string",
    "fetchedAt": "string"
  },
  "index": {
    "slug": "string",
    "name": "string",
    "value": 0,
    "day": "string"
  },
  "readOnly": "string",
  "funding": {
    "prints": [
      {
        "periodStart": "string",
        "rateBps": 0,
        "premiumBps": 0,
        "indexLevel": 0,
        "printedAt": "string"
      }
    ],
    "annualisedBps": 0,
    "periodsPerDay": 0,
    "settledBy": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}', {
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
    "https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/dcm/contracts/{symbol}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketdcmcontract](https://crossly.net/docs/ref-getvaultmarketdcmcontract). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
