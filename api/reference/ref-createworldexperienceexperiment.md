<!-- Synced from https://crossly.net/docs/ref-createworldexperienceexperiment.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create a draft experiment: 2–5 variants of config values with traffic weights (+ holdout = 100), targeting, a primary metric and guardrails, minimum 7 days.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperienceexperiment](https://crossly.net/docs/ref-createworldexperienceexperiment)**, the always-current version.

## Create a draft experiment: 2–5 variants of config values with traffic weights (+ holdout = 100), targeting, a primary metric and guardrails, minimum 7 days.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments`** — Create a draft experiment: 2–5 variants of config values with traffic weights (+ holdout = 100), targeting, a primary metric and guardrails, minimum 7 days.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `key` | string | yes |  |
| `variants` | CreateWorldExperienceExperimentRequestVariants[] | yes |  |
| `variants.name` | string | yes |  |
| `variants.weight` | number | yes |  |
| `variants.values` | object | no |  |
| `name` | string | no |  |
| `hypothesis` | string | no |  |
| `holdoutPct` | number | no |  |
| `targeting` | object | no |  |
| `primaryMetric` | string | no |  |
| `guardrails` | CreateWorldExperienceExperimentRequestGuardrails[] | no |  |
| `guardrails.metric` | string | yes |  |
| `guardrails.tolerance` | number | no |  |
| `minDays` | number | no |  |

```json
{
  "key": "string",
  "variants": [
    {
      "name": "string",
      "weight": 0,
      "values": {}
    }
  ],
  "name": "string",
  "hypothesis": "string",
  "holdoutPct": 0,
  "targeting": {},
  "primaryMetric": "string",
  "guardrails": [
    {
      "metric": "string",
      "tolerance": 0
    }
  ],
  "minDays": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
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

```json
{
  "data": {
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"key":"string","variants":[{"name":"string","weight":0,"values":{}}],"name":"string","hypothesis":"string","holdoutPct":0,"targeting":{},"primaryMetric":"string","guardrails":[{"metric":"string","tolerance":0}],"minDays":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"key":"string","variants":[{"name":"string","weight":0,"values":{}}],"name":"string","hypothesis":"string","holdoutPct":0,"targeting":{},"primaryMetric":"string","guardrails":[{"metric":"string","tolerance":0}],"minDays":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"key": "string", "variants": [{"name": "string", "weight": 0, "values": {}}], "name": "string", "hypothesis": "string", "holdoutPct": 0, "targeting": {}, "primaryMetric": "string", "guardrails": [{"metric": "string", "tolerance": 0}], "minDays": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments", strings.NewReader(`{"key":"string","variants":[{"name":"string","weight":0,"values":{}}],"name":"string","hypothesis":"string","holdoutPct":0,"targeting":{},"primaryMetric":"string","guardrails":[{"metric":"string","tolerance":0}],"minDays":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"key":"string","variants":[{"name":"string","weight":0,"values":{}}],"name":"string","hypothesis":"string","holdoutPct":0,"targeting":{},"primaryMetric":"string","guardrails":[{"metric":"string","tolerance":0}],"minDays":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"key":"string","variants":[{"name":"string","weight":0,"values":{}}],"name":"string","hypothesis":"string","holdoutPct":0,"targeting":{},"primaryMetric":"string","guardrails":[{"metric":"string","tolerance":0}],"minDays":0}'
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
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"key\":\"string\",\"variants\":[{\"name\":\"string\",\"weight\":0,\"values\":{}}],\"name\":\"string\",\"hypothesis\":\"string\",\"holdoutPct\":0,\"targeting\":{},\"primaryMetric\":\"string\",\"guardrails\":[{\"metric\":\"string\",\"tolerance\":0}],\"minDays\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperienceexperiment](https://crossly.net/docs/ref-createworldexperienceexperiment). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
