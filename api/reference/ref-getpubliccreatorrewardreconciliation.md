<!-- Synced from https://crossly.net/docs/ref-getpubliccreatorrewardreconciliation.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Public monthly reconciliation of Creator Rewards (no auth): per month the pool funded from Crossly's take, carried in, distributed, paid (from the ledger), carried over, the formula version and weights, eligible experiences and every check; plus the formula in force and scheduled changes (90-day notice).

> Read this page on crossly.net: **[crossly.net/docs/ref-getpubliccreatorrewardreconciliation](https://crossly.net/docs/ref-getpubliccreatorrewardreconciliation)**, the always-current version.

## Public monthly reconciliation of Creator Rewards (no auth): per month the pool funded from Crossly's take, carried in, distributed, paid (from the ledger), carried over, the formula version and weights, eligible experiences and every check; plus the formula in force and scheduled changes (90-day notice).

**`GET https://crossly.net/api/v1/public/creator-rewards/reconciliation`** — Public monthly reconciliation of Creator Rewards (no auth): per month the pool funded from Crossly's take, carried in, distributed, paid (from the ledger), carried over, the formula version and weights, eligible experiences and every check; plus the formula in force and scheduled changes (90-day notice).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `limit` | query | integer | no | Months to return, newest first (default 24). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.generatedAt` | string | yes |  |
| `data.inForce` | object | yes |  |
| `data.inForce.termsVersion` | number | yes |  |
| `data.inForce.poolShareBps` | number | yes |  |
| `data.inForce.formula` | object | yes |  |
| `data.noticeDays` | number | yes |  |
| `data.scheduled` | GetCreatorRewardFormulaResponseDataScheduled[] | yes |  |
| `data.scheduled.version` | number | yes |  |
| `data.scheduled.poolShareBps` | number | yes |  |
| `data.scheduled.formula` | object | yes |  |
| `data.scheduled.announcedAt` | string | yes |  |
| `data.scheduled.effectiveAt` | string | yes |  |
| `data.scheduled.summary` | string | yes |  |
| `data.totals` | object | yes |  |
| `data.totals.months` | number | yes |  |
| `data.totals.fundedCents` | number | yes |  |
| `data.totals.paidCents` | number | yes |  |
| `data.totals.carriedOverCents` | number | yes |  |
| `data.totals.allReconciled` | boolean | yes |  |
| `data.months` | GetPublicCreatorRewardReconciliationResponseDataMonths[] | yes |  |
| `data.months.month` | string | yes |  |
| `data.months.termsVersion` | number | yes |  |
| `data.months.formula` | object | yes |  |
| `data.months.poolShareBps` | number | yes |  |
| `data.months.crosslyTakeCents` | number | yes |  |
| `data.months.fundedCents` | number | yes |  |
| `data.months.carriedInCents` | number | yes |  |
| `data.months.poolCents` | number | yes |  |
| `data.months.distributedCents` | number | yes |  |
| `data.months.paidCents` | number | yes |  |
| `data.months.carriedOverCents` | number | yes |  |
| `data.months.eligibleExperiences` | number | yes |  |
| `data.months.countedMinutes` | number | yes |  |
| `data.months.weightedMinutes` | number | yes |  |
| `data.months.calculatedAt` | string | yes |  |
| `data.months.reconciled` | boolean | yes |  |
| `data.months.checks` | object[] | yes |  |

```json
{
  "data": {
    "generatedAt": "string",
    "inForce": {
      "termsVersion": 0,
      "poolShareBps": 0,
      "formula": {
        "retentionBonusBps": 0,
        "newPlayerBonusBps": 0,
        "weight": "string",
        "retained": "string",
        "newPlayer": "string",
        "eligibility": "string"
      }
    },
    "noticeDays": 0,
    "scheduled": [
      {
        "version": 0,
        "poolShareBps": 0,
        "formula": {
          "retentionBonusBps": 0,
          "newPlayerBonusBps": 0
        },
        "announcedAt": "string",
        "effectiveAt": "string",
        "summary": "string"
      }
    ],
    "totals": {
      "months": 0,
      "fundedCents": 0,
      "paidCents": 0,
      "carriedOverCents": 0,
      "allReconciled": true
    },
    "months": [
      {
        "month": "string",
        "termsVersion": 0,
        "formula": {
          "version": 0,
          "retentionBonusBps": 0,
          "newPlayerBonusBps": 0
        },
        "poolShareBps": 0,
        "crosslyTakeCents": 0,
        "fundedCents": 0,
        "carriedInCents": 0,
        "poolCents": 0,
        "distributedCents": 0,
        "paidCents": 0,
        "carriedOverCents": 0,
        "eligibleExperiences": 0,
        "countedMinutes": 0,
        "weightedMinutes": 0,
        "calculatedAt": "string",
        "reconciled": true,
        "checks": [
          {}
        ]
      }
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
curl -X GET "https://crossly.net/api/v1/public/creator-rewards/reconciliation"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/public/creator-rewards/reconciliation', {
  method: 'GET',
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "GET",
    "https://crossly.net/api/v1/public/creator-rewards/reconciliation",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/public/creator-rewards/reconciliation", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/public/creator-rewards/reconciliation');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'GET');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/public/creator-rewards/reconciliation')
req = Net::HTTP::Get.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/public/creator-rewards/reconciliation"))
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getpubliccreatorrewardreconciliation](https://crossly.net/docs/ref-getpubliccreatorrewardreconciliation). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
