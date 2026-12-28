<!-- Synced from https://crossly.net/docs/ref-getvaultmarketp2pdashboard.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Peer-to-peer vault loans at a glance: what you owe as a borrower and are owed as a lender (principal + interest to the second), daily interest, called loans, your open offers, the gates and the rules (auction hours, rate ceiling, size bounds, call grace).

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketp2pdashboard](https://crossly.net/docs/ref-getvaultmarketp2pdashboard)**, the always-current version.

## Peer-to-peer vault loans at a glance: what you owe as a borrower and are owed as a lender (principal + interest to the second), daily interest, called loans, your open offers, the gates and the rules (auction hours, rate ceiling, size bounds, call grace).

**`GET https://crossly.net/api/v1/vault-markets/p2p/dashboard`** — Peer-to-peer vault loans at a glance: what you owe as a borrower and are owed as a lender (principal + interest to the second), daily interest, called loans, your open offers, the gates and the rules (auction hours, rate ceiling, size bounds, call grace).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `gates` | object | yes |  |
| `gates.custody` | object | yes |  |
| `gates.custody.open` | boolean | yes |  |
| `gates.custody.missing` | string[] | yes |  |
| `gates.lending` | object | yes |  |
| `gates.lending.open` | boolean | yes |  |
| `gates.lending.missing` | string[] | yes |  |
| `termsVersion` | string | no |  |
| `rules` | object | yes |  |
| `rules.refinanceAuctionHours` | number | yes |  |
| `rules.maxAprBps` | number | yes |  |
| `rules.minPrincipalCents` | number | yes |  |
| `rules.maxPrincipalCents` | number | yes |  |
| `rules.callGraceHours` | number | yes |  |
| `rules.minPartialRepayCents` | number | yes |  |
| `rules.refiAuctionMinHours` | number | yes |  |
| `rules.refiAuctionMaxHours` | number | yes |  |
| `rules.refiAuctionDefaultHours` | number | yes |  |
| `borrowing` | object | yes |  |
| `borrowing.loans` | number | yes |  |
| `borrowing.owedCents` | number | yes |  |
| `borrowing.dailyInterestCents` | number | yes |  |
| `borrowing.called` | number | yes |  |
| `borrowing.searching` | number | yes |  |
| `lending` | object | yes |  |
| `lending.loans` | number | yes |  |
| `lending.owedToYouCents` | number | yes |  |
| `lending.dailyInterestCents` | number | yes |  |
| `lending.called` | number | yes |  |
| `offers` | object | yes |  |
| `offers.open` | number | yes |  |
| `offers.loansLeft` | number | yes |  |
| `offers.cashOfferedCents` | number | yes |  |

```json
{
  "gates": {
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
    }
  },
  "termsVersion": "string",
  "rules": {
    "refinanceAuctionHours": 0,
    "maxAprBps": 0,
    "minPrincipalCents": 0,
    "maxPrincipalCents": 0,
    "callGraceHours": 0,
    "minPartialRepayCents": 0,
    "refiAuctionMinHours": 0,
    "refiAuctionMaxHours": 0,
    "refiAuctionDefaultHours": 0
  },
  "borrowing": {
    "loans": 0,
    "owedCents": 0,
    "dailyInterestCents": 0,
    "called": 0,
    "searching": 0
  },
  "lending": {
    "loans": 0,
    "owedToYouCents": 0,
    "dailyInterestCents": 0,
    "called": 0
  },
  "offers": {
    "open": 0,
    "loansLeft": 0,
    "cashOfferedCents": 0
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
curl -X GET "https://crossly.net/api/v1/vault-markets/p2p/dashboard" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/p2p/dashboard', {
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
    "https://crossly.net/api/v1/vault-markets/p2p/dashboard",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/p2p/dashboard", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/p2p/dashboard');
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

uri = URI('https://crossly.net/api/v1/vault-markets/p2p/dashboard')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/p2p/dashboard"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketp2pdashboard](https://crossly.net/docs/ref-getvaultmarketp2pdashboard). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
