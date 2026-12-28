<!-- Synced from https://crossly.net/docs/ref-getworldexperienceanalytic.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# An analytics report: overview, engagement, retention, monetization, funnels, economy, performance, custom or costs (fleet CPU-minutes, egress, estimated cost). ?from=&to= (YYYY-MM-DD), retention ?segment=, funnels ?funnel=, economy ?currency=.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperienceanalytic](https://crossly.net/docs/ref-getworldexperienceanalytic)**, the always-current version.

## An analytics report: overview, engagement, retention, monetization, funnels, economy, performance, custom or costs (fleet CPU-minutes, egress, estimated cost). ?from=&to= (YYYY-MM-DD), retention ?segment=, funnels ?funnel=, economy ?currency=.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/analytics/{report}`** — An analytics report: overview, engagement, retention, monetization, funnels, economy, performance, custom or costs (fleet CPU-minutes, egress, estimated cost). ?from=&to= (YYYY-MM-DD), retention ?segment=, funnels ?funnel=, economy ?currency=.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `report` | path | string | yes |  |
| `from` | query | string | no |  |
| `to` | query | string | no |  |
| `segment` | query | string | no |  |
| `funnel` | query | string | no |  |
| `currency` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.range` | object | yes |  |
| `data.range.from` | string | yes |  |
| `data.range.to` | string | yes |  |
| `data.live` | object | no |  |
| `data.live.ccu` | number | yes |  |
| `data.live.servers` | number | yes |  |
| `data.totals` |  | no |  |
| `data.retention` | object | no |  |
| `data.retention.d1` | number | no |  |
| `data.retention.d7` | number | no |  |
| `data.retention.d28` | number | no |  |
| `data.series` |  | no |  |
| `data.payout` | object | no |  |
| `data.payout.lifetimeCreatorShareCents` | number | yes |  |
| `data.payout.lifetimeNetCents` | number | yes |  |
| `data.payout.pendingCents` | number | yes |  |
| `data.payout.availableCents` | number | yes |  |
| `data.payout.paidCents` | number | yes |  |
| `data.payout.commerceAffiliateCents` | number | yes |  |
| `data.payout.currency` | string | yes |  |
| `data.sampled` | boolean | no |  |
| `data.sampledOutEvents` | number | no |  |
| `data.alerts` | GetWorldExperienceAnalyticResponseDataOneOfAlerts[] | no |  |
| `data.alerts.id` | string | yes |  |
| `data.alerts.kind` | string | yes |  |
| `data.alerts.severity` | string | yes |  |
| `data.alerts.message` | string | yes |  |
| `data.alerts.firedAt` | string | yes |  |
| `data.rawRange` | object | no |  |
| `data.rawRange.from` | string | yes |  |
| `data.rawRange.to` | string | yes |  |
| `data.sessionLength` | GetWorldExperienceAnalyticResponseDataOneOf1SessionLength[] | no |  |
| `data.sessionLength.bucket` | string | yes |  |
| `data.sessionLength.sessions` | number | yes |  |
| `data.byPlatform` | GetWorldExperienceAnalyticResponseDataOneOf1ByPlatformItem[] | no |  |
| `data.byPlatform.key` | string | yes |  |
| `data.byPlatform.sessions` |  | yes |  |
| `data.byPlatform.players` |  | yes |  |
| `data.bySource` | GetWorldExperienceAnalyticResponseDataOneOf1BySourceItem[] | no |  |
| `data.bySource.key` | string | yes |  |
| `data.bySource.sessions` |  | yes |  |
| `data.bySource.players` |  | yes |  |
| `data.byRegion` | GetWorldExperienceAnalyticResponseDataOneOf1ByRegionItem[] | no |  |
| `data.byRegion.key` | string | yes |  |
| `data.byRegion.sessions` |  | yes |  |
| `data.byRegion.players` |  | yes |  |
| `data.segment` | string | no |  |
| `data.segments` | string[] | no |  |
| `data.curve` | GetWorldExperienceAnalyticResponseDataOneOf2Curve[] | no |  |
| `data.curve.day` | number | yes |  |
| `data.curve.rate` | number | no | Retained share (0..1), or null when the cohorts that reached this day hold fewer than MIN_COHORT players. |
| `data.curve.cohort` | number | yes | Players in the cohorts that reached this day. |
| `data.curve.retained` | number | yes |  |
| `data.grid` | GetWorldExperienceAnalyticResponseDataOneOf2Grid[] | no |  |
| `data.grid.cohortDay` | string | yes |  |
| `data.grid.size` | number | no |  |
| `data.grid.rates` | number[] | yes |  |
| `data.subscriptions` | object | no |  |
| `data.products` | GetWorldExperienceAnalyticResponseDataOneOf3Products[] | no |  |
| `data.products.productId` | string | yes |  |
| `data.products.name` | string | yes |  |
| `data.products.kind` | string | yes |  |
| `data.products.sales` | number | yes |  |
| `data.products.grossCents` | number | yes |  |
| `data.products.taxCents` | number | yes |  |
| `data.products.refundedCents` | number | yes |  |
| `data.products.chargebackCents` | number | yes |  |
| `data.products.netCents` | number | yes |  |
| `data.products.creatorShareCents` | number | yes |  |
| `data.lifetime` | object | no |  |
| `data.lifetime.sales` | number | yes |  |
| `data.lifetime.taxCents` | number | yes |  |
| `data.lifetime.netCents` | number | yes |  |
| `data.lifetime.refundedCents` | number | yes |  |
| `data.lifetime.grossCents` | number | yes |  |
| `data.lifetime.chargebackCents` | number | yes |  |
| `data.lifetime.creatorShareCents` | number | yes |  |
| `data.ledger` | object | no | The payout estimate: exactly the creator ledger the payout runs from. |
| `data.ledger.pendingCents` | number | yes |  |
| `data.ledger.availableCents` | number | yes |  |
| `data.ledger.paidCents` | number | yes |  |
| `data.ledger.commerceAffiliateCents` | number | yes |  |
| `data.currency` | string | no |  |
| `data.funnels` | GetWorldExperienceAnalyticResponseDataOneOf4Funnels[] | no |  |
| `data.funnels.name` | string | yes |  |
| `data.funnels.steps` | object[] | yes |  |
| `data.funnels.byVersion` | object[] | yes |  |
| `data.currencies` | GetWorldExperienceAnalyticResponseDataOneOf5Currencies[] | no |  |
| `data.currencies.currency` | string | yes |  |
| `data.currencies.series` | object[] | yes |  |
| `data.currencies.totals` | object | yes |  |
| `data.currencies.topSources` | object[] | yes |  |
| `data.currencies.topSinks` | object[] | yes |  |
| `data.currencies.inflation` | object | no |  |
| `data.topErrors` | GetWorldExperienceAnalyticResponseDataOneOf6TopErrors[] | no |  |
| `data.topErrors.key` | string | yes |  |
| `data.topErrors.source` | string | no |  |
| `data.topErrors.message` | string | no |  |
| `data.topErrors.count` | number | yes |  |
| `data.clientFps` | GetWorldExperienceAnalyticResponseDataOneOf6ClientFps[] | no |  |
| `data.clientFps.device` | string | yes |  |
| `data.clientFps.platform` | string | yes |  |
| `data.clientFps.reports` | number | yes |  |
| `data.clientFps.loadMs` | number | no |  |
| `data.clientFps.buckets` | object[] | yes |  |
| `data.limit` | number | no |  |
| `data.events` | GetWorldExperienceAnalyticResponseDataOneOf7Events[] | no |  |
| `data.events.name` | string | yes |  |
| `data.events.firstSeenAt` | string | yes |  |
| `data.events.lastSeenAt` | string | yes |  |
| `data.events.events` | number | yes |  |
| `data.events.valueSum` | number | yes |  |
| `data.events.valueAvg` | number | no |  |
| `data.events.series` | object[] | yes |  |
| `data.prices` | object | no |  |
| `data.prices.cpuHourUsd` | number | yes |  |
| `data.prices.egressGbUsd` | number | yes |  |
| `data.prices.serverHourUsd` | number | yes |  |
| `data.regions` | GetWorldExperienceAnalyticResponseDataOneOf8Regions[] | no |  |
| `data.regions.cpuMinutes` | number | yes |  |
| `data.regions.egressGb` | number | yes |  |
| `data.regions.serverHours` | number | yes |  |
| `data.regions.playerHours` | number | yes |  |
| `data.regions.cost` | object | yes |  |
| `data.regions.region` | string | yes |  |

```json
{
  "data": {
    "range": {
      "from": "string",
      "to": "string"
    },
    "live": {
      "ccu": 0,
      "servers": 0
    },
    "totals": {},
    "retention": {
      "d1": 0,
      "d7": 0,
      "d28": 0
    },
    "series": {},
    "payout": {
      "lifetimeCreatorShareCents": 0,
      "lifetimeNetCents": 0,
      "pendingCents": 0,
      "availableCents": 0,
      "paidCents": 0,
      "commerceAffiliateCents": 0,
      "currency": "string"
    },
    "sampled": true,
    "sampledOutEvents": 0,
    "alerts": [
      {
        "id": "string",
        "kind": "string",
        "severity": "string",
        "message": "string",
        "firedAt": "string"
      }
    ],
    "rawRange": {
      "from": "string",
      "to": "string"
    },
    "sessionLength": [
      {
        "bucket": "string",
        "sessions": 0
      }
    ],
    "byPlatform": [
      {
        "key": "string",
        "sessions": {},
        "players": {}
      }
    ],
    "bySource": [
      {
        "key": "string",
        "sessions": {},
        "players": {}
      }
    ],
    "byRegion": [
      {
        "key": "string",
        "sessions": {},
        "players": {}
      }
    ],
    "segment": "string",
    "segments": [
      "string"
    ],
    "curve": [
      {
        "day": 0,
        "rate": 0,
        "cohort": 0,
        "retained": 0
      }
    ],
    "grid": [
      {
        "cohortDay": "string",
        "size": 0,
        "rates": [
          0
        ]
      }
    ],
    "subscriptions": {},
    "products": [
      {
        "productId": "string",
        "name": "string",
        "kind": "string",
        "sales": 0,
        "grossCents": 0,
        "taxCents": 0,
        "refundedCents": 0,
        "chargebackCents": 0,
        "netCents": 0,
        "creatorShareCents": 0
      }
    ],
    "lifetime": {
      "sales": 0,
      "taxCents": 0,
      "netCents": 0,
      "refundedCents": 0,
      "grossCents": 0,
      "chargebackCents": 0,
      "creatorShareCents": 0
    },
    "ledger": {
      "pendingCents": 0,
      "availableCents": 0,
      "paidCents": 0,
      "commerceAffiliateCents": 0
    },
    "currency": "string",
    "funnels": [
      {
        "name": "string",
        "steps": [
          {}
        ],
        "byVersion": [
          {}
        ]
      }
    ],
    "currencies": [
      {
        "currency": "string",
        "series": [
          {}
        ],
        "totals": {
          "sources": 0,
          "sinks": 0
        },
        "topSources": [
          {}
        ],
        "topSinks": [
          {}
        ],
        "inflation": {
          "kind": "crash_spike",
          "severity": "warning",
          "message": "string",
          "data": {}
        }
      }
    ],
    "topErrors": [
      {
        "key": "string",
        "source": "string",
        "message": "string",
        "count": 0
      }
    ],
    "clientFps": [
      {
        "device": "string",
        "platform": "string",
        "reports": 0,
        "loadMs": 0,
        "buckets": [
          {}
        ]
      }
    ],
    "limit": 0,
    "events": [
      {
        "name": "string",
        "firstSeenAt": "string",
        "lastSeenAt": "string",
        "events": 0,
        "valueSum": 0,
        "valueAvg": 0,
        "series": [
          {}
        ]
      }
    ],
    "prices": {
      "cpuHourUsd": 0,
      "egressGbUsd": 0,
      "serverHourUsd": 0
    },
    "regions": [
      {
        "cpuMinutes": 0,
        "egressGb": 0,
        "serverHours": 0,
        "playerHours": 0,
        "cost": {
          "cpuUsd": 0,
          "egressUsd": 0,
          "serversUsd": 0,
          "totalUsd": 0
        },
        "region": "string"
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/analytics/{report}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/analytics/{report}', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/analytics/{report}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/analytics/{report}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/analytics/{report}');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/analytics/{report}')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/analytics/{report}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperienceanalytic](https://crossly.net/docs/ref-getworldexperienceanalytic). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
