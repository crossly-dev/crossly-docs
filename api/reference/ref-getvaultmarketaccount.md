<!-- Synced from https://crossly.net/docs/ref-getvaultmarketaccount.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Which Vault Markets registrations are live (and the env each waits on), your custodian account, limits and balances.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketaccount](https://crossly.net/docs/ref-getvaultmarketaccount)**, the always-current version.

## Which Vault Markets registrations are live (and the env each waits on), your custodian account, limits and balances.

**`GET https://crossly.net/api/v1/vault-markets/account`** — Which Vault Markets registrations are live (and the env each waits on), your custodian account, limits and balances.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `gates` | object | yes |  |
| `gates.shares` | object | yes |  |
| `gates.shares.open` | boolean | yes |  |
| `gates.shares.missing` | string[] | yes |  |
| `gates.custody` | object | yes |  |
| `gates.custody.open` | boolean | yes |  |
| `gates.custody.missing` | string[] | yes |  |
| `gates.lending` | object | yes |  |
| `gates.lending.open` | boolean | yes |  |
| `gates.lending.missing` | string[] | yes |  |
| `gates.leverage` | object | yes |  |
| `gates.leverage.open` | boolean | yes |  |
| `gates.leverage.missing` | string[] | yes |  |
| `gates.staking` | object | yes |  |
| `gates.staking.open` | boolean | yes |  |
| `gates.staking.missing` | string[] | yes |  |
| `gates.shares_partner` | object | yes |  |
| `gates.shares_partner.open` | boolean | yes |  |
| `gates.shares_partner.missing` | string[] | yes |  |
| `gates.shares_self` | object | yes |  |
| `gates.shares_self.open` | boolean | yes |  |
| `gates.shares_self.missing` | string[] | yes |  |
| `gates.options_routing` | object | yes |  |
| `gates.options_routing.open` | boolean | yes |  |
| `gates.options_routing.missing` | string[] | yes |  |
| `gates.options_venue` | object | yes |  |
| `gates.options_venue.open` | boolean | yes |  |
| `gates.options_venue.missing` | string[] | yes |  |
| `gates.prediction_partner` | object | yes |  |
| `gates.prediction_partner.open` | boolean | yes |  |
| `gates.prediction_partner.missing` | string[] | yes |  |
| `gates.prediction_self` | object | yes |  |
| `gates.prediction_self.open` | boolean | yes |  |
| `gates.prediction_self.missing` | string[] | yes |  |
| `termsVersion` | string | no |  |
| `identity` | object | yes |  |
| `identity.verified` | boolean | yes |  |
| `identity.status` | string | no |  |
| `identity.retry` | boolean | yes |  |
| `idThresholdCents` | number | yes |  |
| `account` | object | no |  |
| `account.maxOpenPositions` | number | yes |  |
| `account.maxShortUnitsPerKey` | number | yes |  |
| `account.status` | string | yes |  |
| `account.termsVersion` | string | no |  |
| `account.termsAcceptedAt` | string | no |  |
| `balances` | object | no |  |
| `balances.status` | string | yes |  |
| `balances.usdCents` | number | yes |  |
| `balances.cbxBaseUnits` | string | yes |  |
| `balances.cbxValueCents` | number | yes |  |
| `balances.freeCents` | number | no |  |
| `balances.lockedCents` | number | no |  |

```json
{
  "gates": {
    "shares": {
      "open": true,
      "missing": [
        "string"
      ]
    },
    "custody": {
      "open": true,
      "missing": [
        "string"
      ]
    },
    "lending": {
      "open": true,
      "missing": [
        "string"
      ]
    },
    "leverage": {
      "open": true,
      "missing": [
        "string"
      ]
    },
    "staking": {
      "open": true,
      "missing": [
        "string"
      ]
    },
    "shares_partner": {
      "open": true,
      "missing": [
        "string"
      ]
    },
    "shares_self": {
      "open": true,
      "missing": [
        "string"
      ]
    },
    "options_routing": {
      "open": true,
      "missing": [
        "string"
      ]
    },
    "options_venue": {
      "open": true,
      "missing": [
        "string"
      ]
    },
    "prediction_partner": {
      "open": true,
      "missing": [
        "string"
      ]
    },
    "prediction_self": {
      "open": true,
      "missing": [
        "string"
      ]
    }
  },
  "termsVersion": "string",
  "identity": {
    "verified": true,
    "status": "string",
    "retry": true
  },
  "idThresholdCents": 0,
  "account": {
    "maxOpenPositions": 0,
    "maxShortUnitsPerKey": 0,
    "status": "string",
    "termsVersion": "string",
    "termsAcceptedAt": "2024-01-01T00:00:00Z"
  },
  "balances": {
    "status": "string",
    "usdCents": 0,
    "cbxBaseUnits": "string",
    "cbxValueCents": 0,
    "freeCents": 0,
    "lockedCents": 0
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
curl -X GET "https://crossly.net/api/v1/vault-markets/account" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/account', {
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
    "https://crossly.net/api/v1/vault-markets/account",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/account", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/account');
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

uri = URI('https://crossly.net/api/v1/vault-markets/account')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/account"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketaccount](https://crossly.net/docs/ref-getvaultmarketaccount). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
