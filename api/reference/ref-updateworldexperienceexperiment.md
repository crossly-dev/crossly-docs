<!-- Synced from https://crossly.net/docs/ref-updateworldexperienceexperiment.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit a draft (a running experiment may only rename or reword).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworldexperienceexperiment](https://crossly.net/docs/ref-updateworldexperienceexperiment)**, the always-current version.

## Edit a draft (a running experiment may only rename or reword).

**`PATCH https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}`** — Edit a draft (a running experiment may only rename or reword).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `experimentId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `primaryMetric` | string | no |  |
| `variants` | CreateWorldExperienceExperimentRequestVariants[] | no |  |
| `variants.name` | string | yes |  |
| `variants.weight` | number | yes |  |
| `variants.values` | object | no |  |
| `minDays` | number | no |  |
| `hypothesis` | string | no |  |
| `targeting` | object | no |  |
| `guardrails` | CreateWorldExperienceExperimentRequestGuardrails[] | no |  |
| `guardrails.metric` | string | yes |  |
| `guardrails.tolerance` | number | no |  |
| `holdoutPct` | number | no |  |

```json
{
  "name": "string",
  "primaryMetric": "string",
  "variants": [
    {
      "name": "string",
      "weight": 0,
      "values": {}
    }
  ],
  "minDays": 0,
  "hypothesis": "string",
  "targeting": {},
  "guardrails": [
    {
      "metric": "string",
      "tolerance": 0
    }
  ],
  "holdoutPct": 0
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/worlds/experiences/{experienceId}/experiments`.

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
curl -X PATCH "https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","primaryMetric":"string","variants":[{"name":"string","weight":0,"values":{}}],"minDays":0,"hypothesis":"string","targeting":{},"guardrails":[{"metric":"string","tolerance":0}],"holdoutPct":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","primaryMetric":"string","variants":[{"name":"string","weight":0,"values":{}}],"minDays":0,"hypothesis":"string","targeting":{},"guardrails":[{"metric":"string","tolerance":0}],"holdoutPct":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "primaryMetric": "string", "variants": [{"name": "string", "weight": 0, "values": {}}], "minDays": 0, "hypothesis": "string", "targeting": {}, "guardrails": [{"metric": "string", "tolerance": 0}], "holdoutPct": 0},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}", strings.NewReader(`{"name":"string","primaryMetric":"string","variants":[{"name":"string","weight":0,"values":{}}],"minDays":0,"hypothesis":"string","targeting":{},"guardrails":[{"metric":"string","tolerance":0}],"holdoutPct":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","primaryMetric":"string","variants":[{"name":"string","weight":0,"values":{}}],"minDays":0,"hypothesis":"string","targeting":{},"guardrails":[{"metric":"string","tolerance":0}],"holdoutPct":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","primaryMetric":"string","variants":[{"name":"string","weight":0,"values":{}}],"minDays":0,"hypothesis":"string","targeting":{},"guardrails":[{"metric":"string","tolerance":0}],"holdoutPct":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"primaryMetric\":\"string\",\"variants\":[{\"name\":\"string\",\"weight\":0,\"values\":{}}],\"minDays\":0,\"hypothesis\":\"string\",\"targeting\":{},\"guardrails\":[{\"metric\":\"string\",\"tolerance\":0}],\"holdoutPct\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworldexperienceexperiment](https://crossly.net/docs/ref-updateworldexperienceexperiment). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
