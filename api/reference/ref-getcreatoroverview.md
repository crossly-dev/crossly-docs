<!-- Synced from https://crossly.net/docs/ref-getcreatoroverview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Creator Studio overview: earnings this month and last by rail, live creations, review queue, publish lock and next steps.

> Read this page on crossly.net: **[crossly.net/docs/ref-getcreatoroverview](https://crossly.net/docs/ref-getcreatoroverview)**, the always-current version.

## Creator Studio overview: earnings this month and last by rail, live creations, review queue, publish lock and next steps.

**`GET https://crossly.net/api/v1/creator/overview`** — Creator Studio overview: earnings this month and last by rail, live creations, review queue, publish lock and next steps.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `earnings` | object | yes |  |
| `earnings.thisMonth` | GetCreatorEarningReconcileResponseRails[] | yes |  |
| `earnings.thisMonth.rail` | string | yes | One of: `cash` \| `cosm` \| `cbx`. |
| `earnings.thisMonth.unit` | string | yes | One of: `cbx_base_units` \| `usd_cents` \| `cosm_base_units`. |
| `earnings.thisMonth.available` | string | yes |  |
| `earnings.thisMonth.paid` | string | yes |  |
| `earnings.thisMonth.reversed` | string | yes |  |
| `earnings.thisMonth.net` | string | yes |  |
| `earnings.thisMonth.count` | number | yes |  |
| `earnings.lastMonth` | GetCreatorEarningReconcileResponseRails[] | yes |  |
| `earnings.lastMonth.rail` | string | yes | One of: `cash` \| `cosm` \| `cbx`. |
| `earnings.lastMonth.unit` | string | yes | One of: `cbx_base_units` \| `usd_cents` \| `cosm_base_units`. |
| `earnings.lastMonth.available` | string | yes |  |
| `earnings.lastMonth.paid` | string | yes |  |
| `earnings.lastMonth.reversed` | string | yes |  |
| `earnings.lastMonth.net` | string | yes |  |
| `earnings.lastMonth.count` | number | yes |  |
| `earnings.allTime` | GetCreatorEarningReconcileResponseRails[] | yes |  |
| `earnings.allTime.rail` | string | yes | One of: `cash` \| `cosm` \| `cbx`. |
| `earnings.allTime.unit` | string | yes | One of: `cbx_base_units` \| `usd_cents` \| `cosm_base_units`. |
| `earnings.allTime.available` | string | yes |  |
| `earnings.allTime.paid` | string | yes |  |
| `earnings.allTime.reversed` | string | yes |  |
| `earnings.allTime.net` | string | yes |  |
| `earnings.allTime.count` | number | yes |  |
| `live` | object | yes |  |
| `live.total` | number | yes |  |
| `live.byKind` | object | yes |  |
| `items` | object | yes |  |
| `items.total` | number | yes |  |
| `reviews` | object | yes |  |
| `reviews.inReview` | number | yes |  |
| `reviews.changesRequested` | number | yes |  |
| `reviews.rejected` | number | yes |  |
| `reviews.oldestWaitingSince` | string | no |  |
| `lock` | object | yes |  |
| `lock.level` | string | yes | One of: `warning` \| `none` \| `lock_7d` \| `lock_30d` \| `removed`. |
| `lock.activeStrikes` | number | yes |  |
| `lock.lockedUntil` | string | no | When authoring unlocks again (null: not locked, or locked until strikes expire). |
| `lock.locked` | boolean | yes |  |
| `checklist` | GetCreatorOverviewResponseChecklist[] | yes |  |
| `checklist.key` | string | yes |  |
| `checklist.label` | string | yes |  |
| `checklist.done` | boolean | yes |  |
| `checklist.href` | string | yes |  |

```json
{
  "earnings": {
    "thisMonth": [
      {
        "rail": "cash",
        "unit": "cbx_base_units",
        "available": "string",
        "paid": "string",
        "reversed": "string",
        "net": "string",
        "count": 0
      }
    ],
    "lastMonth": [
      {
        "rail": "cash",
        "unit": "cbx_base_units",
        "available": "string",
        "paid": "string",
        "reversed": "string",
        "net": "string",
        "count": 0
      }
    ],
    "allTime": [
      {
        "rail": "cash",
        "unit": "cbx_base_units",
        "available": "string",
        "paid": "string",
        "reversed": "string",
        "net": "string",
        "count": 0
      }
    ]
  },
  "live": {
    "total": 0,
    "byKind": {}
  },
  "items": {
    "total": 0
  },
  "reviews": {
    "inReview": 0,
    "changesRequested": 0,
    "rejected": 0,
    "oldestWaitingSince": "string"
  },
  "lock": {
    "level": "warning",
    "activeStrikes": 0,
    "lockedUntil": "string",
    "locked": true
  },
  "checklist": [
    {
      "key": "string",
      "label": "string",
      "done": true,
      "href": "string"
    }
  ]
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
curl -X GET "https://crossly.net/api/v1/creator/overview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/overview', {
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
    "https://crossly.net/api/v1/creator/overview",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/creator/overview", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/overview');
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

uri = URI('https://crossly.net/api/v1/creator/overview')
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
    .uri(URI.create("https://crossly.net/api/v1/creator/overview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getcreatoroverview](https://crossly.net/docs/ref-getcreatoroverview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
