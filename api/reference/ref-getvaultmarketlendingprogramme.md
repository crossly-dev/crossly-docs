<!-- Synced from https://crossly.net/docs/ref-getvaultmarketlendingprogramme.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your lender programme report: lendable units, units out, utilisation, fee revenue (accrued / paid), term loans and return-in-kind loans in force, and each loan's rate against the key's rate today.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketlendingprogramme](https://crossly.net/docs/ref-getvaultmarketlendingprogramme)**, the always-current version.

## Your lender programme report: lendable units, units out, utilisation, fee revenue (accrued / paid), term loans and return-in-kind loans in force, and each loan's rate against the key's rate today.

**`GET https://crossly.net/api/v1/vault-markets/lending/programme`** — Your lender programme report: lendable units, units out, utilisation, fee revenue (accrued / paid), term loans and return-in-kind loans in force, and each loan's rate against the key's rate today.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `lendableUnits` | number | yes |  |
| `unitsOut` | number | yes |  |
| `utilisationBps` | number | yes |  |
| `loansAllTime` | number | yes |  |
| `revenue` | object | yes |  |
| `revenue.accruedCents` | number | yes |  |
| `revenue.paidCents` | number | yes |  |
| `revenue.unpaidCents` | number | yes |  |
| `revenue.note` | string | yes |  |
| `latePenalty` | object | yes |  |
| `latePenalty.accruedCents` | number | yes |  |
| `latePenalty.paidCents` | number | yes |  |
| `latePenalty.unpaidCents` | number | yes |  |
| `latePenalty.note` | string | yes |  |
| `terms` | object | yes |  |
| `terms.open` | number | yes |  |
| `terms.term30` | number | yes |  |
| `terms.term90` | number | yes |  |
| `terms.returnInKind` | number | yes |  |
| `rateVsCurve` | GetVaultMarketLendingProgrammeResponseRateVsCurve[] | yes |  |
| `rateVsCurve.loanId` | string | yes |  |
| `rateVsCurve.bookKey` | string | yes |  |
| `rateVsCurve.aprBps` | number | yes |  |
| `rateVsCurve.curveAprBps` | number | yes |  |
| `rateVsCurve.diffBps` | number | yes |  |
| `curveFloorBps` | number | yes |  |

```json
{
  "lendableUnits": 0,
  "unitsOut": 0,
  "utilisationBps": 0,
  "loansAllTime": 0,
  "revenue": {
    "accruedCents": 0,
    "paidCents": 0,
    "unpaidCents": 0,
    "note": "string"
  },
  "latePenalty": {
    "accruedCents": 0,
    "paidCents": 0,
    "unpaidCents": 0,
    "note": "string"
  },
  "terms": {
    "open": 0,
    "term30": 0,
    "term90": 0,
    "returnInKind": 0
  },
  "rateVsCurve": [
    {
      "loanId": "string",
      "bookKey": "string",
      "aprBps": 0,
      "curveAprBps": 0,
      "diffBps": 0
    }
  ],
  "curveFloorBps": 0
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
curl -X GET "https://crossly.net/api/v1/vault-markets/lending/programme" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/lending/programme', {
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
    "https://crossly.net/api/v1/vault-markets/lending/programme",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/lending/programme", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/lending/programme');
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

uri = URI('https://crossly.net/api/v1/vault-markets/lending/programme')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/lending/programme"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketlendingprogramme](https://crossly.net/docs/ref-getvaultmarketlendingprogramme). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
