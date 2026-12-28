<!-- Synced from https://crossly.net/docs/ref-getvaultmarketindexmethodology.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The index method in machine-readable form: version (semver), inputs, weightings and caps, the family and its screens, the engines and their publication gate, revisions and the settlement series, the calendar, governance and limitations.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketindexmethodology](https://crossly.net/docs/ref-getvaultmarketindexmethodology)**, the always-current version.

## The index method in machine-readable form: version (semver), inputs, weightings and caps, the family and its screens, the engines and their publication gate, revisions and the settlement series, the calendar, governance and limitations.

**`GET https://crossly.net/api/v1/vault-markets/index-methodology`** — The index method in machine-readable form: version (semver), inputs, weightings and caps, the family and its screens, the engines and their publication gate, revisions and the settlement series, the calendar, governance and limitations.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `version` | string | yes |  |
| `documentUrl` | string | yes |  |
| `administrator` | string | yes |  |
| `inputs` | string | yes |  |
| `weightings` | object | yes |  |
| `weightings.equal` | string | yes |  |
| `weightings.vault_cap` | string | yes |  |
| `weightings.turnover` | string | yes |  |
| `weightings.mark` | string | yes |  |
| `family` | object | yes |  |
| `family.composite` | string | yes |  |
| `family.sectors` | string | yes |  |
| `family.segments` | string | yes |  |
| `family.blueChip50` | string | yes |  |
| `family.custom` | string | yes |  |
| `keyScreen` | object | yes |  |
| `keyScreen.minTrades90d` | number | yes |  |
| `keyScreen.minBuyers90d` | number | yes |  |
| `keyScreen.minSellers90d` | number | yes |  |
| `engines` | object | yes |  |
| `engines.dailyChain` | string | yes |  |
| `engines.tpd` | string | yes |  |
| `engines.repeatSales` | string | yes |  |
| `engines.publicationGate` | object | yes |  |
| `engines.publicationGate.trades` | number | yes |  |
| `engines.publicationGate.keys` | number | yes |  |
| `engines.publicationGate.counterparties` | number | yes |  |
| `engines.belowGate` | string | yes |  |
| `dailyMinPriced` | object | yes |  |
| `dailyMinPriced.custom` | number | yes |  |
| `dailyMinPriced.brand` | number | yes |  |
| `dailyMinPriced.category` | number | yes |  |
| `dailyMinPriced.segment` | number | yes |  |
| `dailyMinPriced.curated` | number | yes |  |
| `dailyMinPriced.composite` | number | yes |  |
| `revisions` | object | yes |  |
| `revisions.provisionalWeeks` | number | yes |  |
| `revisions.restateOverBps` | number | yes |  |
| `revisions.settlementSeries` | string | yes |  |
| `calendar` | string | yes |  |
| `governance` | object | yes |  |
| `governance.committeeQuorum` | number | yes |  |
| `governance.tools` | string[] | yes |  |
| `governance.consultationDays` | number | yes |  |
| `governance.conflicts` | string | yes |  |
| `governance.complaints` | string | yes |  |
| `limitations` | string | yes |  |

```json
{
  "version": "string",
  "documentUrl": "string",
  "administrator": "string",
  "inputs": "string",
  "weightings": {
    "equal": "string",
    "vault_cap": "string",
    "turnover": "string",
    "mark": "string"
  },
  "family": {
    "composite": "string",
    "sectors": "string",
    "segments": "string",
    "blueChip50": "string",
    "custom": "string"
  },
  "keyScreen": {
    "minTrades90d": 0,
    "minBuyers90d": 0,
    "minSellers90d": 0
  },
  "engines": {
    "dailyChain": "string",
    "tpd": "string",
    "repeatSales": "string",
    "publicationGate": {
      "trades": 0,
      "keys": 0,
      "counterparties": 0
    },
    "belowGate": "string"
  },
  "dailyMinPriced": {
    "custom": 0,
    "brand": 0,
    "category": 0,
    "segment": 0,
    "curated": 0,
    "composite": 0
  },
  "revisions": {
    "provisionalWeeks": 0,
    "restateOverBps": 0,
    "settlementSeries": "string"
  },
  "calendar": "string",
  "governance": {
    "committeeQuorum": 0,
    "tools": [
      "string"
    ],
    "consultationDays": 0,
    "conflicts": "string",
    "complaints": "string"
  },
  "limitations": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/index-methodology" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/index-methodology', {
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
    "https://crossly.net/api/v1/vault-markets/index-methodology",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/index-methodology", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/index-methodology');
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

uri = URI('https://crossly.net/api/v1/vault-markets/index-methodology')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/index-methodology"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketindexmethodology](https://crossly.net/docs/ref-getvaultmarketindexmethodology). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
