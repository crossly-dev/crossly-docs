<!-- Synced from https://crossly.net/docs/ref-getvaultmarketnavfile.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The NAV as a csv, pdf or json file.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketnavfile](https://crossly.net/docs/ref-getvaultmarketnavfile)**, the always-current version.

## The NAV as a csv, pdf or json file.

**`GET https://crossly.net/api/v1/vault-markets/nav/file/{format}`** — The NAV as a csv, pdf or json file.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `format` | path | string | yes |  |

### Responses

**200** — The file in the requested `format`: a CSV file, a PDF document or the JSON document.

`text/csv`

```json
"string"
```

`application/pdf`

```
"string"
```

`application/json`

```json
{
  "account": {
    "accountId": "string",
    "kind": "individual",
    "label": "string",
    "subaccountId": "string",
    "entityId": "string"
  },
  "asOf": "string",
  "currency": "string",
  "totals": {
    "administratorNav": {
      "cents": 0,
      "keysPriced": 0,
      "keys": 0,
      "label": "string"
    },
    "level2Cents": 0,
    "level3Cents": 0,
    "markNavCents": 0,
    "bidNavCents": 0,
    "liquidationNavCents": 0,
    "onLoanAtMarkCents": 0,
    "unmarkedUnits": 0,
    "units": 0
  },
  "holdings": [
    {
      "bookKey": "string",
      "title": "string",
      "category": "string",
      "grader": "string",
      "units": 0,
      "sellableUnits": 0,
      "pledgedUnits": 0,
      "lentUnits": 0,
      "insuredValueCents": 0,
      "mark": {
        "cents": 0,
        "quality": "none",
        "source": "string",
        "trades": 0,
        "day": "string",
        "confidenceBps": 0
      },
      "asc820": {
        "reason": "string"
      },
      "markValueCents": 0,
      "bid": {
        "bestCents": 0,
        "depthUnits": 0,
        "proceedsCents": 0,
        "unitsFilled": 0
      },
      "liquidation": {
        "advUnits": 0,
        "proceedsCents": 0,
        "unitsSold": 0,
        "unitsUnsold": 0,
        "paceCapUnits": 0
      },
      "administratorMark": {
        "label": "string",
        "cents": 0,
        "day": "string",
        "administrator": "string"
      }
    }
  ],
  "options": {
    "positions": [
      {
        "symbol": "string",
        "underlying": "string",
        "venue": "self",
        "qtyMilli": 0,
        "markCents": 0,
        "valueCents": 0,
        "unrealizedCents": 0
      }
    ],
    "valueCents": 0,
    "asc820Level": 0,
    "label": "string"
  },
  "policy": [
    "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/nav/file/{format}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/nav/file/{format}', {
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
    "https://crossly.net/api/v1/vault-markets/nav/file/{format}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/nav/file/{format}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/nav/file/{format}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/nav/file/{format}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/nav/file/{format}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketnavfile](https://crossly.net/docs/ref-getvaultmarketnavfile). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
