<!-- Synced from https://crossly.net/docs/ref-getanalyticgoalprogress.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Each active goal this period: actual to date, where you should be by now (straight line and by your usual day-of-week pattern), the projection and ahead / on_pace / behind / achieved.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticgoalprogress](https://crossly.net/docs/ref-getanalyticgoalprogress)**, the always-current version.

## Each active goal this period: actual to date, where you should be by now (straight line and by your usual day-of-week pattern), the projection and ahead / on_pace / behind / achieved.

**`GET https://crossly.net/api/v1/analytics/goals/progress`** — Each active goal this period: actual to date, where you should be by now (straight line and by your usual day-of-week pattern), the projection and ahead / on_pace / behind / achieved.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `scope` | query | string | no | 'store' (default): the store X-Storefront-Id names, else your default store. 'all': every store's goals, each naming its store in storefrontId (the account owner or an admin teammate only). |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.rows` | GetAnalyticGoalProgressResponseDataRows[] | yes |  |
| `data.rows.goal` | object | yes |  |
| `data.rows.window` | object | yes | The current period, [from, to] inclusive local dates (from is the goal's start when it began mid-period). |
| `data.rows.actual` | number | yes |  |
| `data.rows.expectedLinear` | number | yes | Where the seller should be by now on a straight line through the period. |
| `data.rows.expectedWeighted` | number | yes | Where they should be by now on their own day-of-week pattern (last 90 days); the linear figure without history. |
| `data.rows.projected` | number | yes | `actual` carried to the end of the period at the weighted pace. |
| `data.rows.progress` | number | yes | actual ÷ target, 0 or more (over 1 when exceeded). |
| `data.rows.status` | string | yes | One of: `ahead` \| `on_pace` \| `behind` \| `achieved` \| `upcoming`. |
| `data.rows.weighted` | boolean | yes | True when the day-of-week weights came from the seller's history (enough sales days); false = linear. |
| `data.asOf` | string | yes |  |

```json
{
  "data": {
    "rows": [
      {
        "goal": {
          "id": "string",
          "storefrontId": "string",
          "metric": "profit",
          "period": "week",
          "targetValue": 0,
          "startsOn": "string",
          "tz": "string",
          "active": true,
          "createdBy": "string",
          "createdAt": "string",
          "updatedAt": "string"
        },
        "window": {
          "from": "string",
          "to": "string",
          "daysTotal": 0,
          "daysElapsed": 0
        },
        "actual": 0,
        "expectedLinear": 0,
        "expectedWeighted": 0,
        "projected": 0,
        "progress": 0,
        "status": "ahead",
        "weighted": true
      }
    ],
    "asOf": "string"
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
curl -X GET "https://crossly.net/api/v1/analytics/goals/progress" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/goals/progress', {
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
    "https://crossly.net/api/v1/analytics/goals/progress",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/goals/progress", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/goals/progress');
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

uri = URI('https://crossly.net/api/v1/analytics/goals/progress')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/goals/progress"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticgoalprogress](https://crossly.net/docs/ref-getanalyticgoalprogress). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
