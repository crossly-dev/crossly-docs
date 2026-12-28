<!-- Synced from https://crossly.net/docs/ref-getvaultmarketstatementfile.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A monthly statement as a csv, pdf or json file.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketstatementfile](https://crossly.net/docs/ref-getvaultmarketstatementfile)**, the always-current version.

## A monthly statement as a csv, pdf or json file.

**`GET https://crossly.net/api/v1/vault-markets/statements/{month}/file/{format}`** — A monthly statement as a csv, pdf or json file.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `month` | path | string | yes |  |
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
  "frozen": true,
  "hash": {},
  "generatedAt": "string",
  "account": {
    "accountId": "string",
    "kind": "individual",
    "label": "string",
    "subaccountId": "string",
    "entityId": "string"
  },
  "month": "string",
  "from": "string",
  "to": "string",
  "holdingsAsOf": "string",
  "provisional": true,
  "summary": {
    "units": 0,
    "markValueCents": 0,
    "unmarkedUnits": 0,
    "bought": {
      "count": 0,
      "cents": 0
    },
    "sold": {
      "count": 0,
      "cents": 0
    }
  },
  "holdings": [
    {
      "vaultItemId": "string",
      "receiptNo": "string",
      "bookKey": "string",
      "title": "string",
      "markCents": 0,
      "markQuality": "none",
      "markDay": "string",
      "pledged": true,
      "insuredValueCents": 0,
      "storageAccruedCents": 0
    }
  ],
  "loansOut": [
    {}
  ],
  "positions": [
    {}
  ],
  "pledges": [
    {}
  ],
  "activity": [
    {
      "tradeId": "string",
      "at": "string",
      "bookKey": "string",
      "title": "string",
      "side": "buy",
      "priceCents": 0,
      "feeCents": 0,
      "netCents": 0,
      "liquidity": "string",
      "orderId": "string",
      "vaultItemId": "string",
      "receiptNo": "string",
      "status": "string",
      "venue": "string"
    }
  ],
  "fees": {
    "saleFeesCents": 0,
    "positionFeesPaidCents": 0,
    "lendingFeesEarnedCents": 0,
    "storageAccruedOnHeldCents": 0,
    "notes": [
      "string"
    ]
  },
  "cash": {},
  "notes": [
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
curl -X GET "https://crossly.net/api/v1/vault-markets/statements/{month}/file/{format}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/statements/{month}/file/{format}', {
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
    "https://crossly.net/api/v1/vault-markets/statements/{month}/file/{format}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/statements/{month}/file/{format}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/statements/{month}/file/{format}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/statements/{month}/file/{format}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/statements/{month}/file/{format}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketstatementfile](https://crossly.net/docs/ref-getvaultmarketstatementfile). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
