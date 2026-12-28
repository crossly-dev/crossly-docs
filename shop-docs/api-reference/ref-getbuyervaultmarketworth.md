<!-- Synced from https://crossly.net/shop/docs/ref-getbuyervaultmarketworth.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What your vault is worth now: value at the market prices (marks come only from trades) split into reliable and indicative marks, cost and P&L, today’s change, and an estimate of what the units free to sell would fetch from the bids resting on the book now. Read only.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyervaultmarketworth](https://crossly.net/shop/docs/ref-getbuyervaultmarketworth)**, the always-current version.

## What your vault is worth now: value at the market prices (marks come only from trades) split into reliable and indicative marks, cost and P&L, today’s change, and an estimate of what the units free to sell would fetch from the bids resting on the book now. Read only.

**`GET https://crossly.net/api/v1/buyer/vault-markets/worth`** — What your vault is worth now: value at the market prices (marks come only from trades) split into reliable and indicative marks, cost and P&L, today’s change, and an estimate of what the units free to sell would fetch from the bids resting on the book now. Read only.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `asOf` | string | yes |  |
| `valueCents` | number | yes |  |
| `vaultCents` | number | yes |  |
| `onLoanCents` | number | yes |  |
| `positionsCents` | number | yes |  |
| `units` | number | yes |  |
| `unitsOnLoan` | number | yes |  |
| `marks` | object | yes |  |
| `marks.reliableCents` | number | yes |  |
| `marks.indicativeCents` | number | yes |  |
| `marks.unmarkedUnits` | number | yes |  |
| `costCents` | number | yes |  |
| `pnlCents` | number | yes |  |
| `today` | object | yes |  |
| `today.since` |  | yes |  |
| `today.previousCents` |  | yes |  |
| `today.changeCents` |  | yes |  |
| `today.changeBps` |  | no |  |
| `sellNow` | object | yes |  |
| `sellNow.note` | string | yes |  |
| `sellNow.proceedsCents` | number | yes |  |
| `sellNow.units` | number | yes | Units the walk could place into today's bids. |
| `sellNow.unplacedUnits` | number | yes | Units free to sell that today's bids could not absorb (above the floor). |
| `sellNow.keys` | number | yes | Keys with at least one unit placed. |
| `sellNow.blocked` | GetBuyerVaultMarketWorthResponseSellNowBlocked[] | yes | Keys the holder holds that cannot be exited now, with the reason the Instant Exit gives. |
| `sellNow.blocked.bookKey` | string | yes |  |
| `sellNow.blocked.reason` | string | yes |  |
| `note` | string | yes |  |

```json
{
  "asOf": "string",
  "valueCents": 0,
  "vaultCents": 0,
  "onLoanCents": 0,
  "positionsCents": 0,
  "units": 0,
  "unitsOnLoan": 0,
  "marks": {
    "reliableCents": 0,
    "indicativeCents": 0,
    "unmarkedUnits": 0
  },
  "costCents": 0,
  "pnlCents": 0,
  "today": {
    "since": {},
    "previousCents": {},
    "changeCents": {},
    "changeBps": {}
  },
  "sellNow": {
    "note": "string",
    "proceedsCents": 0,
    "units": 0,
    "unplacedUnits": 0,
    "keys": 0,
    "blocked": [
      {
        "bookKey": "string",
        "reason": "string"
      }
    ]
  },
  "note": "string"
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/vault-markets/worth" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/vault-markets/worth', {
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
    "https://crossly.net/api/v1/buyer/vault-markets/worth",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/vault-markets/worth", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/vault-markets/worth');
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

uri = URI('https://crossly.net/api/v1/buyer/vault-markets/worth')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/vault-markets/worth"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyervaultmarketworth](https://crossly.net/shop/docs/ref-getbuyervaultmarketworth). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
