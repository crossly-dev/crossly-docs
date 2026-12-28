<!-- Synced from https://crossly.net/docs/ref-getworldeconomy.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The published payout formula: splits, thresholds, scheduled changes (90-day notice) and guarantees.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldeconomy](https://crossly.net/docs/ref-getworldeconomy)**, the always-current version.

## The published payout formula: splits, thresholds, scheduled changes (90-day notice) and guarantees.

**`GET https://crossly.net/api/v1/worlds/economy`** — The published payout formula: splits, thresholds, scheduled changes (90-day notice) and guarantees.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.version` | number | yes |  |
| `data.effectiveAt` | string | yes |  |
| `data.terms` | object | yes |  |
| `data.terms.creatorCashShareBps` | number | yes |  |
| `data.terms.toolboxShareBps` | number | yes |  |
| `data.terms.cosmRoyaltyBps` | number | yes |  |
| `data.terms.affiliateFeeShareBps` | number | yes |  |
| `data.terms.attributionDays` | number | yes |  |
| `data.terms.payoutMinimumCents` | number | yes |  |
| `data.terms.maturityDays` | number | yes |  |
| `data.terms.renewalGraceDays` | number | yes |  |
| `data.terms.receiptRefundDays` | number | yes |  |
| `data.terms.consumableSelfRefundMinutes` | number | yes |  |
| `data.terms.rewardsPoolShareBps` | number | yes | Creator Rewards (0891): the pool's share of Crossly's net Worlds take, in bps. |
| `data.terms.rewardsFormulaVersion` | number | yes | Creator Rewards formula version (0930): 1 = counted minutes, 2 = retention + new-player weights. |
| `data.terms.rewardsRetentionBonusBps` | number | yes | v2: extra weight on a retained player's minutes, in bps (5000 = ×1.5). |
| `data.terms.rewardsNewPlayerBonusBps` | number | yes | v2: extra weight on a new player's minutes, in bps. |
| `data.terms.adSurfaceShareBps` | number | yes | In-experience ads (0910): the game creator's share of Crossly's ad REVENUE (the 80% revenue side of on-platform CBX ad spend) on clicks served in the game, paid only on the part of a charge settled from earned CBX. |
| `data.scheduled` | GetWorldEconomyResponseDataScheduled[] | yes |  |
| `data.scheduled.version` | number | yes |  |
| `data.scheduled.terms` | object | yes |  |
| `data.scheduled.summary` | string | yes |  |
| `data.scheduled.announcedAt` | string | yes |  |
| `data.scheduled.effectiveAt` | string | yes |  |
| `data.history` | GetWorldEconomyResponseDataHistory[] | yes |  |
| `data.history.version` | number | yes |  |
| `data.history.summary` | string | yes |  |
| `data.history.announcedAt` | string | yes |  |
| `data.history.effectiveAt` | string | yes |  |
| `data.formula` | object | yes |  |
| `data.formula.net` | string | yes |  |
| `data.formula.creatorShare` | string | yes |  |
| `data.formula.toolbox` | string | yes |  |
| `data.formula.cosm` | string | yes |  |
| `data.formula.affiliate` | string | yes |  |
| `data.formula.maturity` | string | yes |  |
| `data.formula.payout` | string | yes |  |
| `data.formula.eligibility` | string | yes |  |
| `data.formula.creatorRewards` | string | yes |  |
| `data.formula.inGameAds` | string | yes |  |
| `data.formula.chargebacks` | string | yes |  |
| `data.guarantees` | string[] | yes |  |

```json
{
  "data": {
    "version": 0,
    "effectiveAt": "string",
    "terms": {
      "creatorCashShareBps": 0,
      "toolboxShareBps": 0,
      "cosmRoyaltyBps": 0,
      "affiliateFeeShareBps": 0,
      "attributionDays": 0,
      "payoutMinimumCents": 0,
      "maturityDays": 0,
      "renewalGraceDays": 0,
      "receiptRefundDays": 0,
      "consumableSelfRefundMinutes": 0,
      "rewardsPoolShareBps": 0,
      "rewardsFormulaVersion": 0,
      "rewardsRetentionBonusBps": 0,
      "rewardsNewPlayerBonusBps": 0,
      "adSurfaceShareBps": 0
    },
    "scheduled": [
      {
        "version": 0,
        "terms": {
          "creatorCashShareBps": 0,
          "toolboxShareBps": 0,
          "cosmRoyaltyBps": 0,
          "affiliateFeeShareBps": 0,
          "attributionDays": 0,
          "payoutMinimumCents": 0,
          "maturityDays": 0,
          "renewalGraceDays": 0,
          "receiptRefundDays": 0,
          "consumableSelfRefundMinutes": 0,
          "rewardsPoolShareBps": 0,
          "rewardsFormulaVersion": 0,
          "rewardsRetentionBonusBps": 0,
          "rewardsNewPlayerBonusBps": 0,
          "adSurfaceShareBps": 0
        },
        "summary": "string",
        "announcedAt": "string",
        "effectiveAt": "string"
      }
    ],
    "history": [
      {
        "version": 0,
        "summary": "string",
        "announcedAt": "string",
        "effectiveAt": "string"
      }
    ],
    "formula": {
      "net": "string",
      "creatorShare": "string",
      "toolbox": "string",
      "cosm": "string",
      "affiliate": "string",
      "maturity": "string",
      "payout": "string",
      "eligibility": "string",
      "creatorRewards": "string",
      "inGameAds": "string",
      "chargebacks": "string"
    },
    "guarantees": [
      "string"
    ]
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
curl -X GET "https://crossly.net/api/v1/worlds/economy" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/economy', {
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
    "https://crossly.net/api/v1/worlds/economy",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/economy", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/economy');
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

uri = URI('https://crossly.net/api/v1/worlds/economy')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/economy"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldeconomy](https://crossly.net/docs/ref-getworldeconomy). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
