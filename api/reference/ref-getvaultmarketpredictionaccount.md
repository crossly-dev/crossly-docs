<!-- Synced from https://crossly.net/docs/ref-getvaultmarketpredictionaccount.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your prediction-market account: the live venue, your account there and the terms you accepted, whether you may trade real money (region, age, self-exclusion) and why not, your self-set limits, and the practice account line.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketpredictionaccount](https://crossly.net/docs/ref-getvaultmarketpredictionaccount)**, the always-current version.

## Your prediction-market account: the live venue, your account there and the terms you accepted, whether you may trade real money (region, age, self-exclusion) and why not, your self-set limits, and the practice account line.

**`GET https://crossly.net/api/v1/vault-markets/predictions/account`** — Your prediction-market account: the live venue, your account there and the terms you accepted, whether you may trade real money (region, age, self-exclusion) and why not, your self-set limits, and the practice account line.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `venue` | object | yes |  |
| `venue.mode` | string | yes | One of: `self` \| `partner` \| `paper`. |
| `venue.live` | boolean | yes |  |
| `venue.venueName` | string | yes |  |
| `venue.bookRunBy` | string | yes |  |
| `venue.moneyAt` | string | yes |  |
| `venue.missing` | object | yes |  |
| `venue.missing.self` | string[] | yes |  |
| `venue.missing.partner` | string[] | yes |  |
| `venue.missing.live` | string[] | yes |  |
| `venue.termsVersion` | string | no |  |
| `venue.practice` | boolean | yes |  |
| `account` | object | no |  |
| `account.venue` | string | yes | One of: `self` \| `partner`. |
| `account.status` | string | yes |  |
| `account.opened` | boolean | yes |  |
| `account.region` | string | no |  |
| `account.termsVersion` | string | no |  |
| `account.termsAcceptedAt` | string | no |  |
| `termsVersion` | string | no |  |
| `termsAccepted` | boolean | yes |  |
| `eligibility` | object | no |  |
| `eligibility.ok` | boolean | yes |  |
| `eligibility.reason` | string | no |  |
| `eligibility.code` | string | yes | One of: `ok` \| `age` \| `region` \| `excluded` \| `age_unknown`. |
| `limits` | object | yes |  |
| `limits.dailyLossLimitCents` | number | no | Cents a day the user may lose (realised + fees + cost of contracts bought); null = none set. |
| `limits.excludedUntil` | string | no | Excluded until (ISO); 'forever' = permanent until a raise after the delay. |
| `limits.pending` | object | no | A raise waiting out its 24 hours. |
| `limits.pending.dailyLossLimitCents` | number | no |  |
| `limits.pending.excludedUntil` | string | no |  |
| `limits.pending.effectiveAt` | string | yes |  |
| `limits.hold` | object | no |  |
| `limits.hold.until` | string | yes |  |
| `limits.hold.reason` | string | no |  |
| `practice` | object | yes |  |
| `practice.open` | boolean | yes |  |
| `practice.label` | string | yes |  |

```json
{
  "venue": {
    "mode": "self",
    "live": true,
    "venueName": "string",
    "bookRunBy": "string",
    "moneyAt": "string",
    "missing": {
      "self": [
        "string"
      ],
      "partner": [
        "string"
      ],
      "live": [
        "string"
      ]
    },
    "termsVersion": "string",
    "practice": true
  },
  "account": {
    "venue": "self",
    "status": "string",
    "opened": true,
    "region": "string",
    "termsVersion": "string",
    "termsAcceptedAt": "string"
  },
  "termsVersion": "string",
  "termsAccepted": true,
  "eligibility": {
    "ok": true,
    "reason": "string",
    "code": "ok"
  },
  "limits": {
    "dailyLossLimitCents": 0,
    "excludedUntil": "string",
    "pending": {
      "dailyLossLimitCents": 0,
      "excludedUntil": "string",
      "effectiveAt": "string"
    },
    "hold": {
      "until": "string",
      "reason": "string"
    }
  },
  "practice": {
    "open": true,
    "label": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/predictions/account" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/predictions/account', {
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
    "https://crossly.net/api/v1/vault-markets/predictions/account",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/predictions/account", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/predictions/account');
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

uri = URI('https://crossly.net/api/v1/vault-markets/predictions/account')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/predictions/account"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketpredictionaccount](https://crossly.net/docs/ref-getvaultmarketpredictionaccount). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
