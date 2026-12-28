<!-- Synced from https://crossly.net/docs/ref-listvaultmarketsharedrops.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The Vault Shares drops calendar: announced and open offerings, soonest first, each with its phase (announced, early_access, requests, open), the countdown, the allocation (fcfs, pro_rata or lottery with a per-person cap), your Crossly One early-access time (it moves when you may ask, never the price) and whether you asked to be told.

> Read this page on crossly.net: **[crossly.net/docs/ref-listvaultmarketsharedrops](https://crossly.net/docs/ref-listvaultmarketsharedrops)**, the always-current version.

## The Vault Shares drops calendar: announced and open offerings, soonest first, each with its phase (announced, early_access, requests, open), the countdown, the allocation (fcfs, pro_rata or lottery with a per-person cap), your Crossly One early-access time (it moves when you may ask, never the price) and whether you asked to be told.

**`GET https://crossly.net/api/v1/vault-markets/shares/drops`** — The Vault Shares drops calendar: announced and open offerings, soonest first, each with its phase (announced, early_access, requests, open), the countdown, the allocation (fcfs, pro_rata or lottery with a per-person cap), your Crossly One early-access time (it moves when you may ask, never the price) and whether you asked to be told.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListVaultMarketShareDropsItem[] | yes | The rows. |
| `data.series` | object | yes |  |
| `data.series.id` | string | yes |  |
| `data.series.code` | string | yes |  |
| `data.series.status` | string | yes | One of: `trading` \| `failed` \| `proposed` \| `qualifying` \| `offering` \| `closing` \| `lockup` \| `exit_pending` \| `wound_up`. |
| `data.series.statusText` | string | yes |  |
| `data.series.venue` | string | yes |  |
| `data.series.practice` | boolean | yes |  |
| `data.series.bookKey` | string | yes |  |
| `data.series.vaultItemId` | string | no |  |
| `data.series.title` | string | no |  |
| `data.series.label` | string | no |  |
| `data.series.imageUrl` | string | no |  |
| `data.series.issuer` | string | no |  |
| `data.series.offeringRef` | string | no |  |
| `data.series.totalShares` | number | yes |  |
| `data.series.priceCents` | number | yes |  |
| `data.series.retainedShares` | number | yes |  |
| `data.series.offeredShares` | number | yes |  |
| `data.series.minRaiseShares` | number | yes |  |
| `data.series.soldShares` | number | yes |  |
| `data.series.reserveCents` | number | yes |  |
| `data.series.markAtOfferingCents` | number | yes |  |
| `data.series.markQuality` | string | no |  |
| `data.series.tier` | string | no |  |
| `data.series.valuationStatementId` | string | no |  |
| `data.series.valuationHash` | string | no |  |
| `data.series.offeringOpensAt` | string | no |  |
| `data.series.offeringDeadline` | string | no |  |
| `data.series.closedAt` | string | no |  |
| `data.series.lockupEndsAt` | string | no |  |
| `data.series.tradingSince` | string | no |  |
| `data.series.lastPriceCents` | number | no |  |
| `data.series.lastTradeAt` | string | no |  |
| `data.series.impliedItemValueCents` | number | no |  |
| `data.series.quality` | string | yes |  |
| `data.series.usableForRisk` | boolean | yes |  |
| `data.series.impliedLabel` | string | yes |  |
| `data.series.halted` | boolean | yes |  |
| `data.series.storageAccruedCents` | number | yes |  |
| `data.series.insuranceAccruedCents` | number | yes |  |
| `data.series.exitKind` | string | no |  |
| `data.series.exitCents` | number | no |  |
| `data.series.woundUpAt` | string | no |  |
| `data.series.failedReason` | string | no |  |
| `data.series.mine` | object | no |  |
| `data.series.rights` | object | yes |  |
| `data.series.href` | string | yes |  |
| `data.series.dropAt` | string | no |  |
| `data.series.allocationMode` | string | yes | One of: `fcfs` \| `pro_rata` \| `lottery`. |
| `data.series.perPersonCapShares` | number | no |  |
| `data.series.allocationWindowEndsAt` | string | no |  |
| `data.series.allocatedAt` | string | no |  |
| `data.series.tradingMode` | string | yes | One of: `continuous` \| `windows`. |
| `data.series.holderCount` | number | no |  |
| `data.series.isOriginator` | boolean | yes |  |
| `data.series.canPostUpdates` | boolean | yes |  |
| `data.drop` | object | yes |  |
| `data.drop.dropAt` | string | no |  |
| `data.drop.earlyOpensAt` | string | no |  |
| `data.drop.myEarlyOpensAt` | string | no |  |
| `data.drop.earlyAccessMinutes` | number | yes |  |
| `data.drop.allocationMode` | string | yes | One of: `fcfs` \| `pro_rata` \| `lottery`. |
| `data.drop.allocationText` | string | yes |  |
| `data.drop.perPersonCapShares` | number | no |  |
| `data.drop.windowEndsAt` | string | no |  |
| `data.drop.allocatedAt` | string | no |  |
| `data.drop.lotterySeed` | string | no |  |
| `data.drop.phase` | string | yes | One of: `open` \| `closed` \| `requests` \| `early_access` \| `announced`. |
| `data.drop.countdownTo` | string | no |  |
| `data.drop.countdownLabel` | string | no |  |
| `data.drop.watchers` | number | yes |  |
| `data.drop.requestedShares` | number | no |  |
| `data.drop.oversubscribedBps` | number | no |  |
| `data.drop.notifyMe` | boolean | yes |  |
| `data.drop.onWaitlist` | boolean | yes |  |
| `data.drop.priceNote` | string | yes |  |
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
      "series": {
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
      },
      "drop": {
        "dropAt": "string",
        "earlyOpensAt": "string",
        "myEarlyOpensAt": "string",
        "earlyAccessMinutes": 0,
        "allocationMode": "fcfs",
        "allocationText": "string",
        "perPersonCapShares": 0,
        "windowEndsAt": "string",
        "allocatedAt": "string",
        "lotterySeed": "string",
        "phase": "open",
        "countdownTo": "string",
        "countdownLabel": "string",
        "watchers": 0,
        "requestedShares": 0,
        "oversubscribedBps": 0,
        "notifyMe": true,
        "onWaitlist": true,
        "priceNote": "string"
      }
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
curl -X GET "https://crossly.net/api/v1/vault-markets/shares/drops" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/shares/drops', {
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
    "https://crossly.net/api/v1/vault-markets/shares/drops",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/shares/drops", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/shares/drops');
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

uri = URI('https://crossly.net/api/v1/vault-markets/shares/drops')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/shares/drops"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listvaultmarketsharedrops](https://crossly.net/docs/ref-listvaultmarketsharedrops). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
