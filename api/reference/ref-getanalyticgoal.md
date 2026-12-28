<!-- Synced from https://crossly.net/docs/ref-getanalyticgoal.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your store's goals: a target for net profit, net sales, units sold, listings or sell-through per week, month, quarter or year.

> Read this page on crossly.net: **[crossly.net/docs/ref-getanalyticgoal](https://crossly.net/docs/ref-getanalyticgoal)**, the always-current version.

## Your store's goals: a target for net profit, net sales, units sold, listings or sell-through per week, month, quarter or year.

**`GET https://crossly.net/api/v1/analytics/goals`** — Your store's goals: a target for net profit, net sales, units sold, listings or sell-through per week, month, quarter or year.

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
| `data.rows` | CreateAnalyticGoalResponseData[] | yes |  |
| `data.rows.id` | string | yes |  |
| `data.rows.storefrontId` | string | no | The store the goal belongs to; null before the seller has a store (it becomes the default store's). |
| `data.rows.metric` | string | yes | One of: `profit` \| `revenue` \| `units_sold` \| `listings_created` \| `sell_through`. |
| `data.rows.period` | string | yes | One of: `week` \| `month` \| `quarter` \| `year`. |
| `data.rows.targetValue` | number | yes | In the metric's unit: cents, a count, or a fraction 0-1 for sell_through. |
| `data.rows.startsOn` | string | yes | The goal counts from this date; it repeats every period after. |
| `data.rows.tz` | string | yes | The IANA zone the periods are cut in (the seller's zone when the goal was set). |
| `data.rows.active` | boolean | yes |  |
| `data.rows.createdBy` | string | no |  |
| `data.rows.createdAt` | string | yes |  |
| `data.rows.updatedAt` | string | yes |  |

```json
{
  "data": {
    "rows": [
      {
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
curl -X GET "https://crossly.net/api/v1/analytics/goals" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/analytics/goals', {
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
    "https://crossly.net/api/v1/analytics/goals",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/analytics/goals", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/analytics/goals');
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

uri = URI('https://crossly.net/api/v1/analytics/goals')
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
    .uri(URI.create("https://crossly.net/api/v1/analytics/goals"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getanalyticgoal](https://crossly.net/docs/ref-getanalyticgoal). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
