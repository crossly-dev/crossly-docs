<!-- Synced from https://crossly.net/docs/ref-getvaultmarketportfoliohistory.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your Vault Markets value by day at the marks (vault units, units on loan, positions) and today's return against yesterday's close.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketportfoliohistory](https://crossly.net/docs/ref-getvaultmarketportfoliohistory)**, the always-current version.

## Your Vault Markets value by day at the marks (vault units, units on loan, positions) and today's return against yesterday's close.

**`GET https://crossly.net/api/v1/vault-markets/portfolio/history`** — Your Vault Markets value by day at the marks (vault units, units on loan, positions) and today's return against yesterday's close.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `series` | GetVaultMarketPortfolioHistoryResponseSeries[] | yes |  |
| `series.day` | string | yes |  |
| `series.totalCents` | number | yes |  |
| `series.vaultCents` | number | yes |  |
| `series.onLoanCents` | number | yes |  |
| `series.positionsCents` | number | yes |  |
| `series.units` | number | yes |  |
| `now` | object | yes |  |
| `now.at` | string | yes |  |
| `now.marks` | object | yes |  |
| `now.marks.reliableCents` | number | yes |  |
| `now.marks.indicativeCents` | number | yes |  |
| `now.marks.unmarkedUnits` | number | yes |  |
| `now.vaultCents` | number | yes |  |
| `now.onLoanCents` | number | yes |  |
| `now.positionsCents` | number | yes |  |
| `now.totalCents` | number | yes |  |
| `now.units` | number | yes |  |
| `now.unitsOnLoan` | number | yes |  |
| `today` | object | yes |  |
| `today.since` |  | yes |  |
| `today.previousCents` |  | yes |  |
| `today.changeCents` |  | yes |  |
| `today.changeBps` |  | no |  |

```json
{
  "series": [
    {
      "day": "string",
      "totalCents": 0,
      "vaultCents": 0,
      "onLoanCents": 0,
      "positionsCents": 0,
      "units": 0
    }
  ],
  "now": {
    "at": "string",
    "marks": {
      "reliableCents": 0,
      "indicativeCents": 0,
      "unmarkedUnits": 0
    },
    "vaultCents": 0,
    "onLoanCents": 0,
    "positionsCents": 0,
    "totalCents": 0,
    "units": 0,
    "unitsOnLoan": 0
  },
  "today": {
    "since": {},
    "previousCents": {},
    "changeCents": {},
    "changeBps": {}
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
curl -X GET "https://crossly.net/api/v1/vault-markets/portfolio/history" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/portfolio/history', {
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
    "https://crossly.net/api/v1/vault-markets/portfolio/history",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/portfolio/history", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/portfolio/history');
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

uri = URI('https://crossly.net/api/v1/vault-markets/portfolio/history')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/portfolio/history"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketportfoliohistory](https://crossly.net/docs/ref-getvaultmarketportfoliohistory). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
