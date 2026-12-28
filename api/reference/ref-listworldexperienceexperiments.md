<!-- Synced from https://crossly.net/docs/ref-listworldexperienceexperiments.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A/B experiments, newest first, with their live verdict.

> Read this page on crossly.net: **[crossly.net/docs/ref-listworldexperienceexperiments](https://crossly.net/docs/ref-listworldexperienceexperiments)**, the always-current version.

## A/B experiments, newest first, with their live verdict.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments`** — A/B experiments, newest first, with their live verdict.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWorldExperienceExperimentsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.key` | string | yes |  |
| `data.name` | string | yes |  |
| `data.hypothesis` | string | yes |  |
| `data.status` | string | yes | One of: `draft` \| `running` \| `stopped` \| `shipped`. |
| `data.variants` | ListWorldExperienceExperimentsItemVariants[] | yes |  |
| `data.variants.name` | string | yes |  |
| `data.variants.weight` | number | yes | Traffic share in percent; variants (plus holdout) sum to 100. |
| `data.variants.values` | object | yes |  |
| `data.holdoutPct` | number | yes |  |
| `data.targeting` | object | yes |  |
| `data.targeting.versionIds` | string[] | no | Place version ids the rule applies to (per-version targeting: canary a value with a rollout). |
| `data.targeting.regions` | string[] | no | ISO country codes (the player's join region). |
| `data.targeting.platforms` | ListWorldExperienceExperimentsItemTargetingPlatformsItem[] | no |  |
| `data.targeting.audience` | string | no | One of: `new` \| `returning`. |
| `data.targeting.percent` | number | no | Share of players (stable per player, 0–100). |
| `data.primaryMetric` | string | yes |  |
| `data.guardrails` | ListWorldExperienceExperimentsItemGuardrails[] | yes |  |
| `data.guardrails.metric` | string | yes |  |
| `data.guardrails.tolerance` | number | yes |  |
| `data.minDays` | number | yes |  |
| `data.startedAt` | string | no |  |
| `data.stoppedAt` | string | no |  |
| `data.stopReason` | string | no |  |
| `data.winner` | string | no |  |
| `data.verdict` | object | no |  |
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
      "key": "string",
      "name": "string",
      "hypothesis": "string",
      "status": "draft",
      "variants": [
        {
          "name": "string",
          "weight": 0,
          "values": {}
        }
      ],
      "holdoutPct": 0,
      "targeting": {
        "versionIds": [
          "string"
        ],
        "regions": [
          "string"
        ],
        "platforms": [
          "app"
        ],
        "audience": "new",
        "percent": 0
      },
      "primaryMetric": "string",
      "guardrails": [
        {
          "metric": "string",
          "tolerance": 0
        }
      ],
      "minDays": 0,
      "startedAt": "string",
      "stoppedAt": "string",
      "stopReason": "string",
      "winner": "string",
      "verdict": {}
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listworldexperienceexperiments](https://crossly.net/docs/ref-listworldexperienceexperiments). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
