<!-- Synced from https://crossly.net/docs/ref-getanalyticexperiment.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your listing A/B experiments, newest first, with status, days running and the current verdict.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticexperiment](https://crossly.net/docs/ref-getanalyticexperiment)**, the always-current version.

## Your listing A/B experiments, newest first, with status, days running and the current verdict.

**`GET https://crossly.net/api/v1/analytics/experiments`** — Your listing A/B experiments, newest first, with status, days running and the current verdict.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `status` | query | string | no | Default all. |
| `page` | query | integer | no | 1-indexed page. Default 1. |
| `size` | query | integer | no | Rows per page. Default 20. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.rows` | GetAnalyticExperimentResponseDataRows[] | yes |  |
| `data.rows.plannedEndAt` | string | no |  |
| `data.rows.armThumbs` | object[] | yes |  |
| `data.rows.id` | string | yes |  |
| `data.rows.name` | string | yes |  |
| `data.rows.kind` | string | yes | One of: `split` \| `sequential`. |
| `data.rows.field` | string | yes | One of: `marketplace` \| `description` \| `category` \| `shipping` \| `title` \| `price` \| `photos` \| `other`. |
| `data.rows.primaryMetric` | string | yes | One of: `sale` \| `favorite_rate` \| `view_to_offer_rate` \| `views_per_day` \| `favorites_per_day` \| `offers_per_day`. |
| `data.rows.status` | string | yes | One of: `draft` \| `running` \| `concluded` \| `stopped`. |
| `data.rows.startedAt` | string | no |  |
| `data.rows.daysRunning` | number | yes |  |
| `data.rows.arms` | number | yes |  |
| `data.rows.verdict` | string | yes | One of: `insufficient` \| `b_better` \| `a_better` \| `no_difference` \| `leading_b` \| `leading_a`. |
| `data.rows.winnerLabel` | string | no |  |
| `data.page` | object | yes |  |
| `data.page.page` | number | yes |  |
| `data.page.size` | number | yes |  |
| `data.page.total` | number | yes |  |

```json
{
  "data": {
    "rows": [
      {
        "plannedEndAt": "string",
        "armThumbs": [
          {}
        ],
        "id": "string",
        "name": "string",
        "kind": "split",
        "field": "marketplace",
        "primaryMetric": "sale",
        "status": "draft",
        "startedAt": "string",
        "daysRunning": 0,
        "arms": 0,
        "verdict": "insufficient",
        "winnerLabel": "string"
      }
    ],
    "page": {
      "page": 0,
      "size": 0,
      "total": 0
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
curl -X GET "https://crossly.net/api/v1/analytics/experiments" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/experiments', {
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
    "https://crossly.net/api/v1/analytics/experiments",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/experiments", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/experiments');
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

uri = URI('https://crossly.net/api/v1/analytics/experiments')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/experiments"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticexperiment](https://crossly.net/docs/ref-getanalyticexperiment). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
