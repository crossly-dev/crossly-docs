<!-- Synced from https://crossly.net/docs/ref-getvaultmarketportfolio.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your vault holdings at the market price, with cost and P&L, and units you have out on loan.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketportfolio](https://crossly.net/docs/ref-getvaultmarketportfolio)**, the always-current version.

## Your vault holdings at the market price, with cost and P&L, and units you have out on loan.

**`GET https://crossly.net/api/v1/vault-markets/portfolio`** — Your vault holdings at the market price, with cost and P&L, and units you have out on loan.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `holdings` | GetVaultMarketPortfolioResponseHoldings[] | yes |  |
| `holdings.bookKey` | string | no |  |
| `holdings.markCents` | number | no |  |
| `holdings.markQuality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `holdings.markConfidenceBps` | number | no |  |
| `holdings.pnlCents` | number | no |  |
| `holdings.onLien` | boolean | yes |  |
| `holdings.situation` | string | yes |  |
| `holdings.tradable` | boolean | yes |  |
| `holdings.id` | string | yes |  |
| `holdings.status` | string | yes |  |
| `holdings.variantId` | string | no |  |
| `holdings.condition` | string | yes |  |
| `holdings.gradeKey` | string | no |  |
| `holdings.lendEnabled` | boolean | yes |  |
| `holdings.minAprBps` | number | no |  |
| `holdings.lien` | string | no |  |
| `holdings.loanId` | string | no |  |
| `holdings.storageCents` | number | yes |  |
| `holdings.declaredValueCents` | number | no |  |
| `holdings.insuredValueCents` | number | no |  |
| `holdings.skuId` | string | yes |  |
| `holdings.skuName` | string | no |  |
| `holdings.imageUrl` | string | no |  |
| `holdings.variantLabel` | string | no |  |
| `holdings.costCents` | number | no |  |
| `shares` | object | yes |  |
| `shares.lines` |  | yes |  |
| `shares.impliedValueCents` | number | yes |  |
| `shares.costCents` | number | yes |  |
| `shares.note` | string | yes |  |
| `onLoan` | GetVaultMarketPortfolioResponseOnLoan[] | yes |  |
| `onLoan.feesAccruedCents` | number | yes |  |
| `onLoan.markCents` | number | no |  |
| `onLoan.markQuality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `onLoan.id` | string | yes |  |
| `onLoan.bookKey` | string | yes |  |
| `onLoan.status` | string | yes |  |
| `onLoan.aprBps` | number | yes |  |
| `onLoan.feesPaidCents` | number | yes |  |
| `onLoan.recallDueAt` | string | no |  |
| `totals` | object | yes |  |
| `totals.valueCents` | number | yes |  |
| `totals.costCents` | number | yes |  |
| `totals.pnlCents` | number | yes |  |
| `totals.units` | number | yes |  |
| `totals.unitsOnLoan` | number | yes |  |
| `totals.marks` | object | yes |  |
| `totals.marks.reliableCents` | number | yes |  |
| `totals.marks.indicativeCents` | number | yes |  |
| `totals.marks.unmarkedUnits` | number | yes |  |

```json
{
  "holdings": [
    {
      "bookKey": "string",
      "markCents": 0,
      "markQuality": "none",
      "markConfidenceBps": 0,
      "pnlCents": 0,
      "onLien": true,
      "situation": "string",
      "tradable": true,
      "id": "string",
      "status": "string",
      "variantId": "string",
      "condition": "string",
      "gradeKey": "string",
      "lendEnabled": true,
      "minAprBps": 0,
      "lien": "string",
      "loanId": "string",
      "storageCents": 0,
      "declaredValueCents": 0,
      "insuredValueCents": 0,
      "skuId": "string",
      "skuName": "string",
      "imageUrl": "string",
      "variantLabel": "string",
      "costCents": 0
    }
  ],
  "shares": {
    "lines": {},
    "impliedValueCents": 0,
    "costCents": 0,
    "note": "string"
  },
  "onLoan": [
    {
      "feesAccruedCents": 0,
      "markCents": 0,
      "markQuality": "none",
      "id": "string",
      "bookKey": "string",
      "status": "string",
      "aprBps": 0,
      "feesPaidCents": 0,
      "recallDueAt": "2024-01-01T00:00:00Z"
    }
  ],
  "totals": {
    "valueCents": 0,
    "costCents": 0,
    "pnlCents": 0,
    "units": 0,
    "unitsOnLoan": 0,
    "marks": {
      "reliableCents": 0,
      "indicativeCents": 0,
      "unmarkedUnits": 0
    }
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
curl -X GET "https://crossly.net/api/v1/vault-markets/portfolio" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/portfolio', {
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
    "https://crossly.net/api/v1/vault-markets/portfolio",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/portfolio", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/portfolio');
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

uri = URI('https://crossly.net/api/v1/vault-markets/portfolio')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/portfolio"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketportfolio](https://crossly.net/docs/ref-getvaultmarketportfolio). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
