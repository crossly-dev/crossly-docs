<!-- Synced from https://crossly.net/docs/ref-getvaultmarketcreatordashboard.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# For creators: whether you joined the programme, each of your codes with traders attributed and still earning (counts only), shares accrued, paid and voided (cents) and the latest shares.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketcreatordashboard](https://crossly.net/docs/ref-getvaultmarketcreatordashboard)**, the always-current version.

## For creators: whether you joined the programme, each of your codes with traders attributed and still earning (counts only), shares accrued, paid and voided (cents) and the latest shares.

**`GET https://crossly.net/api/v1/vault-markets/creators/dashboard`** — For creators: whether you joined the programme, each of your codes with traders attributed and still earning (counts only), shares accrued, paid and voided (cents) and the latest shares.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `joined` | boolean | yes |  |
| `joinedAt` | string | yes |  |
| `acceptedVersion` | string | yes |  |
| `programme` | object | yes |  |
| `programme.shareBps` | number | yes |  |
| `programme.perTradeCapCents` | number | yes |  |
| `programme.lifetimeCapCents` | number | yes |  |
| `programme.attributionDays` | number | yes |  |
| `programme.floorBps` | number | yes |  |
| `programme.termsVersion` | string | yes |  |
| `programme.newTradersOnly` | boolean | yes |  |
| `programme.paidAs` | string | yes |  |
| `programme.terms` | string | yes |  |
| `programme.shareLabel` | string | yes |  |
| `programme.note` | string | yes |  |
| `codes` | GetVaultMarketCreatorDashboardResponseCodes[] | yes |  |
| `codes.id` | string | yes |  |
| `codes.code` | string | yes |  |
| `codes.label` | string | no |  |
| `codes.active` | boolean | yes |  |
| `codes.vaultEligible` | boolean | yes |  |
| `codes.tradersAttributed` | number | yes |  |
| `codes.tradersEarning` | number | yes |  |
| `codes.shareLink` | string | yes |  |
| `earnings` | object | yes |  |
| `earnings.accruedCents` | number | yes |  |
| `earnings.paidCents` | number | yes |  |
| `earnings.voidCents` | number | yes |  |
| `earnings.fills` | number | yes |  |
| `recent` | GetVaultMarketCreatorDashboardResponseRecent[] | yes |  |
| `recent.cents` | number | yes |  |
| `recent.status` | string | yes |  |
| `recent.at` | string | yes |  |
| `recent.paidAt` | string | no |  |

```json
{
  "joined": true,
  "joinedAt": "string",
  "acceptedVersion": "string",
  "programme": {
    "shareBps": 0,
    "perTradeCapCents": 0,
    "lifetimeCapCents": 0,
    "attributionDays": 0,
    "floorBps": 0,
    "termsVersion": "string",
    "newTradersOnly": true,
    "paidAs": "string",
    "terms": "string",
    "shareLabel": "string",
    "note": "string"
  },
  "codes": [
    {
      "id": "string",
      "code": "string",
      "label": "string",
      "active": true,
      "vaultEligible": true,
      "tradersAttributed": 0,
      "tradersEarning": 0,
      "shareLink": "string"
    }
  ],
  "earnings": {
    "accruedCents": 0,
    "paidCents": 0,
    "voidCents": 0,
    "fills": 0
  },
  "recent": [
    {
      "cents": 0,
      "status": "string",
      "at": "string",
      "paidAt": "string"
    }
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
curl -X GET "https://crossly.net/api/v1/vault-markets/creators/dashboard" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/creators/dashboard', {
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
    "https://crossly.net/api/v1/vault-markets/creators/dashboard",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/creators/dashboard", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/creators/dashboard');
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

uri = URI('https://crossly.net/api/v1/vault-markets/creators/dashboard')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/creators/dashboard"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketcreatordashboard](https://crossly.net/docs/ref-getvaultmarketcreatordashboard). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
