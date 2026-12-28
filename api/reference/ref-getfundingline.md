<!-- Synced from https://crossly.net/docs/ref-getfundingline.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your line: limit, available, outstanding (principal + interest), APR, interest accrued since the last posting, the payoff figure, next due date, anything overdue, the per-draw schedule and your auto-repay share.

> Read this page on crossly.net: **[crossly.net/docs/ref-getfundingline](https://crossly.net/docs/ref-getfundingline)**, the always-current version.

## Your line: limit, available, outstanding (principal + interest), APR, interest accrued since the last posting, the payoff figure, next due date, anything overdue, the per-draw schedule and your auto-repay share.

**`GET https://crossly.net/api/v1/funding/line`** — Your line: limit, available, outstanding (principal + interest), APR, interest accrued since the last posting, the payoff figure, next due date, anything overdue, the per-draw schedule and your auto-repay share.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.merchantId` | string | yes |  |
| `data.line` | object | no |  |
| `data.line.id` | string | yes |  |
| `data.line.status` | string | yes |  |
| `data.line.frozenReason` | string | no |  |
| `data.line.limitCents` | number | yes |  |
| `data.line.earnedLimitCents` | number | yes |  |
| `data.line.stakeBonusCents` | number | yes |  |
| `data.line.availableCents` | number | yes |  |
| `data.line.rateBps` | number | yes |  |
| `data.line.termDays` | number | yes |  |
| `data.line.limitComputedAt` | string | no |  |
| `data.line.createdAt` | string | yes |  |
| `data.outstandingCents` | number | yes |  |
| `data.principalOutstandingCents` | number | yes |  |
| `data.interestOutstandingCents` | number | yes |  |
| `data.accruedInterestCents` | number | yes | Interest accrued since the last posting, not yet on the ledger. |
| `data.payoffCents` | number | yes | Outstanding + accrued: what paying off today costs. |
| `data.utilizationBps` | number | yes |  |
| `data.nextDue` | object | no |  |
| `data.nextDue.dueAt` | string | yes |  |
| `data.nextDue.cents` | number | yes |  |
| `data.overdue` | object | no |  |
| `data.overdue.oldestDueAt` | string | yes |  |
| `data.overdue.cents` | number | yes |  |
| `data.overdue.daysOverdue` | number | yes |  |
| `data.schedule` | GetFundingLineResponseDataSchedule[] | yes |  |
| `data.schedule.movementId` | string | yes |  |
| `data.schedule.kind` | string | yes | One of: `interest` \| `draw`. |
| `data.schedule.amountCents` | number | yes |  |
| `data.schedule.remainingCents` | number | yes |  |
| `data.schedule.createdAt` | string | yes |  |
| `data.schedule.dueAt` | string | yes |  |
| `data.schedule.memo` | string | no |  |
| `data.autorepayPct` | number | yes |  |
| `data.lateRules` | object | yes | The late/grace rules (constants.ts FUNDING_LATE_RULES), shown on Repayments. |
| `data.lateRules.graceDays` | number | yes |  |
| `data.lateRules.reminderDays` | number[] | yes |  |
| `data.lateRules.freezesNewDraws` | boolean | yes |  |
| `data.lateRules.liftsWhenCaughtUp` | boolean | yes |  |
| `data.lateRules.collectionsAfterDays` | number | yes |  |
| `data.lateRules.lateFee` | boolean | yes |  |
| `data.lateRules.penaltyRate` | boolean | yes |  |
| `data.lateRules.accelerated` | boolean | yes |  |

```json
{
  "data": {
    "merchantId": "string",
    "line": {
      "id": "string",
      "status": "string",
      "frozenReason": "string",
      "limitCents": 0,
      "earnedLimitCents": 0,
      "stakeBonusCents": 0,
      "availableCents": 0,
      "rateBps": 0,
      "termDays": 0,
      "limitComputedAt": "string",
      "createdAt": "string"
    },
    "outstandingCents": 0,
    "principalOutstandingCents": 0,
    "interestOutstandingCents": 0,
    "accruedInterestCents": 0,
    "payoffCents": 0,
    "utilizationBps": 0,
    "nextDue": {
      "dueAt": "string",
      "cents": 0
    },
    "overdue": {
      "oldestDueAt": "string",
      "cents": 0,
      "daysOverdue": 0
    },
    "schedule": [
      {
        "movementId": "string",
        "kind": "interest",
        "amountCents": 0,
        "remainingCents": 0,
        "createdAt": "string",
        "dueAt": "string",
        "memo": "string"
      }
    ],
    "autorepayPct": 0,
    "lateRules": {
      "graceDays": 0,
      "reminderDays": [
        0
      ],
      "freezesNewDraws": true,
      "liftsWhenCaughtUp": true,
      "collectionsAfterDays": 0,
      "lateFee": true,
      "penaltyRate": true,
      "accelerated": true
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
curl -X GET "https://crossly.net/api/v1/funding/line" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/funding/line', {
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
    "https://crossly.net/api/v1/funding/line",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/funding/line", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/funding/line');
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

uri = URI('https://crossly.net/api/v1/funding/line')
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
    .uri(URI.create("https://crossly.net/api/v1/funding/line"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getfundingline](https://crossly.net/docs/ref-getfundingline). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
