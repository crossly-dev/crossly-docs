<!-- Synced from https://crossly.net/docs/ref-createanalyticexperiment.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Start a listing experiment. split: 2-4 live platform listings observed over the same window; sequential: one platform listing, before vs after changeAt (optionally applying a new price).

> Read this page on crossly.net: **[crossly.net/docs/ref-createanalyticexperiment](https://crossly.net/docs/ref-createanalyticexperiment)**, the always-current version.

## Start a listing experiment. split: 2-4 live platform listings observed over the same window; sequential: one platform listing, before vs after changeAt (optionally applying a new price).

**`POST https://crossly.net/api/v1/analytics/experiments`** — Start a listing experiment. split: 2-4 live platform listings observed over the same window; sequential: one platform listing, before vs after changeAt (optionally applying a new price).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `hypothesis` | string | no |  |
| `kind` | string | yes | One of: `split` \| `sequential`. |
| `field` | string | yes | One of: `title` \| `price` \| `photos` \| `description` \| `shipping` \| `category` \| `marketplace` \| `other`. |
| `primaryMetric` | string | yes | One of: `favorite_rate` \| `view_to_offer_rate` \| `views_per_day` \| `favorites_per_day` \| `offers_per_day` \| `sale`. |
| `plannedDays` | integer | no |  |
| `arms` | CreateAnalyticExperimentRequestArms[] | yes |  |
| `arms.label` | string | no | One of: `A` \| `B` \| `C` \| `D`. |
| `arms.platformListingId` | string | yes |  |
| `changeAt` | string | no |  |
| `applyPrice` | object | no |  |
| `applyPrice.newPriceCents` | integer | yes |  |

```json
{
  "name": "string",
  "hypothesis": "string",
  "kind": "split",
  "field": "title",
  "primaryMetric": "favorite_rate",
  "plannedDays": 0,
  "arms": [
    {
      "label": "A",
      "platformListingId": "string"
    }
  ],
  "changeAt": "2024-01-01T00:00:00Z",
  "applyPrice": {
    "newPriceCents": 0
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.hypothesis` | string | no |  |
| `data.notes` | string | no |  |
| `data.plannedEndAt` | string | no |  |
| `data.stoppedAt` | string | no |  |
| `data.conclusion` | string | no |  |
| `data.winnerArmId` | string | no |  |
| `data.caveat` | string | no | One of: `before_after` \| `cross_marketplace`. |
| `data.arms` | AnalyticExperimentResponseDataArms[] | yes |  |
| `data.arms.id` | string | yes |  |
| `data.arms.label` | string | yes |  |
| `data.arms.listingId` | string | no |  |
| `data.arms.platformListingId` | string | no |  |
| `data.arms.platform` | string | no |  |
| `data.arms.title` | string | yes |  |
| `data.arms.imageUrl` | string | no |  |
| `data.arms.snapshot` | object | yes |  |
| `data.arms.window` | object | yes |  |
| `data.arms.exposureDays` | number | yes |  |
| `data.arms.views` | number | no |  |
| `data.arms.favorites` | number | no |  |
| `data.arms.offers` | number | yes |  |
| `data.arms.sold` | boolean | yes |  |
| `data.arms.daysToSale` | number | no |  |
| `data.arms.rates` | object | yes |  |
| `data.primary` | AnalyticExperimentResponseDataPrimary[] | yes |  |
| `data.primary.metric` | string | yes |  |
| `data.primary.a` | object | yes |  |
| `data.primary.b` | object | yes |  |
| `data.primary.lift` | number | no |  |
| `data.primary.ci95` | number[] | no |  |
| `data.primary.pValue` | number | no |  |
| `data.primary.verdict` | string | yes | One of: `insufficient` \| `b_better` \| `a_better` \| `no_difference` \| `leading_b` \| `leading_a`. |
| `data.primary.reason` | string | no |  |
| `data.primary.observational` | boolean | yes |  |
| `data.guardrails` | AnalyticExperimentResponseDataPrimary[] | yes |  |
| `data.guardrails.metric` | string | yes |  |
| `data.guardrails.a` | object | yes |  |
| `data.guardrails.b` | object | yes |  |
| `data.guardrails.lift` | number | no |  |
| `data.guardrails.ci95` | number[] | no |  |
| `data.guardrails.pValue` | number | no |  |
| `data.guardrails.verdict` | string | yes | One of: `insufficient` \| `b_better` \| `a_better` \| `no_difference` \| `leading_b` \| `leading_a`. |
| `data.guardrails.reason` | string | no |  |
| `data.guardrails.observational` | boolean | yes |  |
| `data.daily` | AnalyticExperimentResponseDataDaily[] | yes |  |
| `data.daily.date` | string | yes |  |
| `data.daily.armId` | string | yes |  |
| `data.daily.views` | number | no |  |
| `data.daily.favorites` | number | no |  |
| `data.daily.offers` | number | yes |  |
| `data.recommendation` | object | yes |  |
| `data.recommendation.action` | string | yes | One of: `keep_running` \| `declare_winner` \| `stop_no_difference` \| `extend`. |
| `data.recommendation.text` | string | yes |  |
| `data.status` | string | yes | One of: `draft` \| `running` \| `concluded` \| `stopped`. |
| `data.id` | string | yes |  |
| `data.kind` | string | yes | One of: `split` \| `sequential`. |
| `data.name` | string | yes |  |
| `data.verdict` | string | yes | One of: `insufficient` \| `b_better` \| `a_better` \| `no_difference` \| `leading_b` \| `leading_a`. |
| `data.field` | string | yes | One of: `marketplace` \| `description` \| `category` \| `shipping` \| `title` \| `price` \| `photos` \| `other`. |
| `data.primaryMetric` | string | yes | One of: `sale` \| `favorite_rate` \| `view_to_offer_rate` \| `views_per_day` \| `favorites_per_day` \| `offers_per_day`. |
| `data.startedAt` | string | no |  |
| `data.daysRunning` | number | yes |  |
| `data.winnerLabel` | string | no |  |

```json
{
  "data": {
    "hypothesis": "string",
    "notes": "string",
    "plannedEndAt": "string",
    "stoppedAt": "string",
    "conclusion": "string",
    "winnerArmId": "string",
    "caveat": "before_after",
    "arms": [
      {
        "id": "string",
        "label": "string",
        "listingId": "string",
        "platformListingId": "string",
        "platform": "string",
        "title": "string",
        "imageUrl": "string",
        "snapshot": {},
        "window": {},
        "exposureDays": 0,
        "views": 0,
        "favorites": 0,
        "offers": 0,
        "sold": true,
        "daysToSale": 0,
        "rates": {}
      }
    ],
    "primary": [
      {
        "metric": "string",
        "a": {},
        "b": {},
        "lift": 0,
        "ci95": [
          0
        ],
        "pValue": 0,
        "verdict": "insufficient",
        "reason": "string",
        "observational": true
      }
    ],
    "guardrails": [
      {
        "metric": "string",
        "a": {},
        "b": {},
        "lift": 0,
        "ci95": [
          0
        ],
        "pValue": 0,
        "verdict": "insufficient",
        "reason": "string",
        "observational": true
      }
    ],
    "daily": [
      {
        "date": "string",
        "armId": "string",
        "views": 0,
        "favorites": 0,
        "offers": 0
      }
    ],
    "recommendation": {
      "action": "keep_running",
      "text": "string"
    },
    "status": "draft",
    "id": "string",
    "kind": "split",
    "name": "string",
    "verdict": "insufficient",
    "field": "marketplace",
    "primaryMetric": "sale",
    "startedAt": "string",
    "daysRunning": 0,
    "winnerLabel": "string"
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
curl -X POST "https://crossly.net/api/v1/analytics/experiments" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","hypothesis":"string","kind":"split","field":"title","primaryMetric":"favorite_rate","plannedDays":0,"arms":[{"label":"A","platformListingId":"string"}],"changeAt":"2024-01-01T00:00:00Z","applyPrice":{"newPriceCents":0}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/experiments', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","hypothesis":"string","kind":"split","field":"title","primaryMetric":"favorite_rate","plannedDays":0,"arms":[{"label":"A","platformListingId":"string"}],"changeAt":"2024-01-01T00:00:00Z","applyPrice":{"newPriceCents":0}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/analytics/experiments",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "hypothesis": "string", "kind": "split", "field": "title", "primaryMetric": "favorite_rate", "plannedDays": 0, "arms": [{"label": "A", "platformListingId": "string"}], "changeAt": "2024-01-01T00:00:00Z", "applyPrice": {"newPriceCents": 0}},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/analytics/experiments", strings.NewReader(`{"name":"string","hypothesis":"string","kind":"split","field":"title","primaryMetric":"favorite_rate","plannedDays":0,"arms":[{"label":"A","platformListingId":"string"}],"changeAt":"2024-01-01T00:00:00Z","applyPrice":{"newPriceCents":0}}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/experiments');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","hypothesis":"string","kind":"split","field":"title","primaryMetric":"favorite_rate","plannedDays":0,"arms":[{"label":"A","platformListingId":"string"}],"changeAt":"2024-01-01T00:00:00Z","applyPrice":{"newPriceCents":0}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/analytics/experiments')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","hypothesis":"string","kind":"split","field":"title","primaryMetric":"favorite_rate","plannedDays":0,"arms":[{"label":"A","platformListingId":"string"}],"changeAt":"2024-01-01T00:00:00Z","applyPrice":{"newPriceCents":0}}'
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/experiments"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"hypothesis\":\"string\",\"kind\":\"split\",\"field\":\"title\",\"primaryMetric\":\"favorite_rate\",\"plannedDays\":0,\"arms\":[{\"label\":\"A\",\"platformListingId\":\"string\"}],\"changeAt\":\"2024-01-01T00:00:00Z\",\"applyPrice\":{\"newPriceCents\":0}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createanalyticexperiment](https://crossly.net/docs/ref-createanalyticexperiment). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
