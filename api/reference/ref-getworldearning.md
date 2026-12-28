<!-- Synced from https://crossly.net/docs/ref-getworldearning.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Crossly Carnival earnings: pending, available, held, paid; next payout; what cashing out still needs.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldearning](https://crossly.net/docs/ref-getworldearning)**, the always-current version.

## Your Crossly Carnival earnings: pending, available, held, paid; next payout; what cashing out still needs.

**`GET https://crossly.net/api/v1/worlds/earnings`** — Your Crossly Carnival earnings: pending, available, held, paid; next payout; what cashing out still needs.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.currency` | string | yes |  |
| `data.balances` | object | yes |  |
| `data.balances.pendingCents` | number | yes | Not yet matured (inside the chargeback window). |
| `data.balances.availableCents` | number | yes | Matured and unpaid: what the next payout would send (if ≥ the minimum). |
| `data.balances.heldCents` | number | yes | Matured but held (fraud review / policy hold). |
| `data.balances.paidCents` | number | yes |  |
| `data.balances.lifetimeCents` | number | yes | Everything ever credited net of reversals. |
| `data.payoutMinimumCents` | number | yes |  |
| `data.nextPayoutDate` | string | yes |  |
| `data.nextPayoutCents` | number | yes |  |
| `data.carriesForward` | boolean | yes |  |
| `data.eligibility` | object | yes |  |
| `data.eligibility.eligible` | boolean | yes |  |
| `data.eligibility.adult` | boolean | yes |  |
| `data.eligibility.identityVerified` | boolean | yes |  |
| `data.eligibility.payoutAccountReady` | boolean | yes |  |
| `data.eligibility.countrySupported` | boolean | yes |  |
| `data.eligibility.destinationKind` | string | no | Where the next payout goes: the creator account, the person's own Connect account, or nowhere yet. One of: `creator` \| `own_connect_fallback`. |
| `data.eligibility.missing` | string[] | yes | What is still needed, in words, in the order to do it. |
| `data.termsVersion` | number | yes |  |
| `data.creatorSharePct` | number | yes |  |
| `data.maturityDays` | number | yes |  |

```json
{
  "data": {
    "currency": "string",
    "balances": {
      "pendingCents": 0,
      "availableCents": 0,
      "heldCents": 0,
      "paidCents": 0,
      "lifetimeCents": 0
    },
    "payoutMinimumCents": 0,
    "nextPayoutDate": "string",
    "nextPayoutCents": 0,
    "carriesForward": true,
    "eligibility": {
      "eligible": true,
      "adult": true,
      "identityVerified": true,
      "payoutAccountReady": true,
      "countrySupported": true,
      "destinationKind": "creator",
      "missing": [
        "string"
      ]
    },
    "termsVersion": 0,
    "creatorSharePct": 0,
    "maturityDays": 0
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
curl -X GET "https://crossly.net/api/v1/worlds/earnings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/earnings', {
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
    "https://crossly.net/api/v1/worlds/earnings",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/earnings", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/earnings');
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

uri = URI('https://crossly.net/api/v1/worlds/earnings')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/earnings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldearning](https://crossly.net/docs/ref-getworldearning). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
