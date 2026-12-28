<!-- Synced from https://crossly.net/docs/ref-getworldexperienceexperiment.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Results per variant: n, mean, lift, fixed and always-valid 95% intervals, the verdict and a sample-size estimate.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperienceexperiment](https://crossly.net/docs/ref-getworldexperienceexperiment)**, the always-current version.

## Results per variant: n, mean, lift, fixed and always-valid 95% intervals, the verdict and a sample-size estimate.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}`** — Results per variant: n, mean, lift, fixed and always-valid 95% intervals, the verdict and a sample-size estimate.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `experimentId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.experiment` | object | yes |  |
| `data.experiment.id` | string | yes |  |
| `data.experiment.key` | string | yes |  |
| `data.experiment.name` | string | yes |  |
| `data.experiment.hypothesis` | string | yes |  |
| `data.experiment.status` | string | yes | One of: `draft` \| `running` \| `stopped` \| `shipped`. |
| `data.experiment.variants` | ListWorldExperienceExperimentsItemVariants[] | yes |  |
| `data.experiment.holdoutPct` | number | yes |  |
| `data.experiment.targeting` | object | yes |  |
| `data.experiment.primaryMetric` | string | yes |  |
| `data.experiment.guardrails` | ListWorldExperienceExperimentsItemGuardrails[] | yes |  |
| `data.experiment.minDays` | number | yes |  |
| `data.experiment.startedAt` | string | no |  |
| `data.experiment.stoppedAt` | string | no |  |
| `data.experiment.stopReason` | string | no |  |
| `data.experiment.winner` | string | no |  |
| `data.experiment.verdict` | object | no |  |
| `data.computedAt` | string | yes |  |
| `data.metrics` | GetWorldExperienceExperimentResponseDataMetrics[] | yes |  |
| `data.metrics.metric` | string | yes |  |
| `data.metrics.binary` | boolean | yes |  |
| `data.metrics.variants` | object[] | yes |  |
| `data.sampleSize` | object | yes |  |
| `data.sampleSize.mde` | number | yes |  |
| `data.sampleSize.perVariant` | number | no |  |

```json
{
  "data": {
    "experiment": {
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
    },
    "computedAt": "string",
    "metrics": [
      {
        "metric": "string",
        "binary": true,
        "variants": [
          {}
        ]
      }
    ],
    "sampleSize": {
      "mde": 0,
      "perVariant": 0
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/experiments/{experimentId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperienceexperiment](https://crossly.net/docs/ref-getworldexperienceexperiment). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
