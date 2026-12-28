<!-- Synced from https://crossly.net/docs/ref-listvaultmarketshareseries.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Vault Shares series: open offerings first, then trading, then the rest. `status` and `bookKey` narrow it. Each with its terms, progress, last share price and implied item value (display only, never a mark), and your holding.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketshareseries](https://crossly.net/docs/ref-listvaultmarketshareseries)**, the always-current version.

## Vault Shares series: open offerings first, then trading, then the rest. `status` and `bookKey` narrow it. Each with its terms, progress, last share price and implied item value (display only, never a mark), and your holding.

**`GET https://crossly.net/api/v1/vault-markets/shares/series`** — Vault Shares series: open offerings first, then trading, then the rest. `status` and `bookKey` narrow it. Each with its terms, progress, last share price and implied item value (display only, never a mark), and your holding.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketShareSeriesItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.code` | string | yes |  |
| `data.status` | string | yes | One of: `trading` \| `failed` \| `proposed` \| `qualifying` \| `offering` \| `closing` \| `lockup` \| `exit_pending` \| `wound_up`. |
| `data.statusText` | string | yes |  |
| `data.venue` | string | yes |  |
| `data.practice` | boolean | yes |  |
| `data.bookKey` | string | yes |  |
| `data.vaultItemId` | string | no |  |
| `data.title` | string | no |  |
| `data.label` | string | no |  |
| `data.imageUrl` | string | no |  |
| `data.issuer` | string | no |  |
| `data.offeringRef` | string | no |  |
| `data.totalShares` | number | yes |  |
| `data.priceCents` | number | yes |  |
| `data.retainedShares` | number | yes |  |
| `data.offeredShares` | number | yes |  |
| `data.minRaiseShares` | number | yes |  |
| `data.soldShares` | number | yes |  |
| `data.reserveCents` | number | yes |  |
| `data.markAtOfferingCents` | number | yes |  |
| `data.markQuality` | string | no |  |
| `data.tier` | string | no |  |
| `data.valuationStatementId` | string | no |  |
| `data.valuationHash` | string | no |  |
| `data.offeringOpensAt` | string | no |  |
| `data.offeringDeadline` | string | no |  |
| `data.closedAt` | string | no |  |
| `data.lockupEndsAt` | string | no |  |
| `data.tradingSince` | string | no |  |
| `data.lastPriceCents` | number | no |  |
| `data.lastTradeAt` | string | no |  |
| `data.impliedItemValueCents` | number | no |  |
| `data.quality` | string | yes |  |
| `data.usableForRisk` | boolean | yes |  |
| `data.impliedLabel` | string | yes |  |
| `data.halted` | boolean | yes |  |
| `data.storageAccruedCents` | number | yes |  |
| `data.insuranceAccruedCents` | number | yes |  |
| `data.exitKind` | string | no |  |
| `data.exitCents` | number | no |  |
| `data.woundUpAt` | string | no |  |
| `data.failedReason` | string | no |  |
| `data.mine` | object | no |  |
| `data.mine.shares` | number | yes |  |
| `data.mine.bps` | number | yes |  |
| `data.mine.pctText` | string | yes |  |
| `data.rights` | object | yes |  |
| `data.rights.collateral` | boolean | yes |  |
| `data.rights.lendable` | boolean | yes |  |
| `data.rights.shortable` | boolean | yes |  |
| `data.href` | string | yes |  |
| `data.dropAt` | string | no |  |
| `data.allocationMode` | string | yes | One of: `fcfs` \| `pro_rata` \| `lottery`. |
| `data.perPersonCapShares` | number | no |  |
| `data.allocationWindowEndsAt` | string | no |  |
| `data.allocatedAt` | string | no |  |
| `data.tradingMode` | string | yes | One of: `continuous` \| `windows`. |
| `data.holderCount` | number | no |  |
| `data.isOriginator` | boolean | yes |  |
| `data.canPostUpdates` | boolean | yes |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "id": "string",
      "code": "string",
      "status": "trading",
      "statusText": "string",
      "venue": "string",
      "practice": true,
      "bookKey": "string",
      "vaultItemId": "string",
      "title": "string",
      "label": "string",
      "imageUrl": "string",
      "issuer": "string",
      "offeringRef": "string",
      "totalShares": 0,
      "priceCents": 0,
      "retainedShares": 0,
      "offeredShares": 0,
      "minRaiseShares": 0,
      "soldShares": 0,
      "reserveCents": 0,
      "markAtOfferingCents": 0,
      "markQuality": "string",
      "tier": "string",
      "valuationStatementId": "string",
      "valuationHash": "string",
      "offeringOpensAt": "string",
      "offeringDeadline": "string",
      "closedAt": "string",
      "lockupEndsAt": "string",
      "tradingSince": "string",
      "lastPriceCents": 0,
      "lastTradeAt": "string",
      "impliedItemValueCents": 0,
      "quality": "string",
      "usableForRisk": true,
      "impliedLabel": "string",
      "halted": true,
      "storageAccruedCents": 0,
      "insuranceAccruedCents": 0,
      "exitKind": "string",
      "exitCents": 0,
      "woundUpAt": "string",
      "failedReason": "string",
      "mine": {
        "shares": 0,
        "bps": 0,
        "pctText": "string"
      },
      "rights": {
        "collateral": true,
        "lendable": true,
        "shortable": true
      },
      "href": "string",
      "dropAt": "string",
      "allocationMode": "fcfs",
      "perPersonCapShares": 0,
      "allocationWindowEndsAt": "string",
      "allocatedAt": "string",
      "tradingMode": "continuous",
      "holderCount": 0,
      "isOriginator": true,
      "canPostUpdates": true
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/vault-markets/shares/series" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/shares/series', {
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
    "https://crossly.net/api/v1/vault-markets/shares/series",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/shares/series", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/shares/series');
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

uri = URI('https://crossly.net/api/v1/vault-markets/shares/series')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/shares/series"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketshareseries](https://crossly.net/docs/ref-listvaultmarketshareseries). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
