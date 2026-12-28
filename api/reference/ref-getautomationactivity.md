<!-- Synced from https://crossly.net/docs/ref-getautomationactivity.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What your sharing and engagement bots did, what runs next, and today's cap usage.

> Read this page on crossly.net: **[crossly.net/docs/ref-getautomationactivity](https://crossly.net/docs/ref-getautomationactivity)**, the always-current version.

## What your sharing and engagement bots did, what runs next, and today's cap usage.

**`GET https://crossly.net/api/v1/automation/activity`** — What your sharing and engagement bots did, what runs next, and today's cap usage.

`summary`: per marketplace, how many closet / community / party shares, relists, bumps, offers sent, follows and unfollows went out in the range (`counts`), with `failed` and `skipped`. `next`: the next scheduled fires of the workflows that take those actions. `caps`: today's counters against the daily limits (`used` / `cap`). `summary.partial` is true when the range held more steps than one read covers.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `range` | query | string | no | The window: last 24 hours, 7 days or 30 days. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.summary` | object | yes |  |
| `data.summary.range` | string | yes | One of: `24h` \| `7d` \| `30d`. |
| `data.summary.since` | string | yes |  |
| `data.summary.until` | string | yes |  |
| `data.summary.done` | number | yes |  |
| `data.summary.failed` | number | yes |  |
| `data.summary.skipped` | number | yes |  |
| `data.summary.counts` | object | yes |  |
| `data.summary.platforms` | GetAutomationActivityResponseDataSummaryPlatforms[] | yes |  |
| `data.summary.partial` | boolean | yes | True when the range held more steps than one read covers (the counts are the most recent ones). |
| `data.next` | object | yes |  |
| `data.next.items` | GetAutomationActivityResponseDataNextItems[] | yes |  |
| `data.caps` | object | yes | Today's counters against the store's daily limits (Automation › Settings). |
| `data.caps.day` | string | yes |  |
| `data.caps.timezone` | string | yes |  |
| `data.caps.items` | GetAutomationActivityResponseDataCapsItems[] | yes |  |

```json
{
  "data": {
    "summary": {
      "range": "24h",
      "since": "string",
      "until": "string",
      "done": 0,
      "failed": 0,
      "skipped": 0,
      "counts": {
        "relist": 0,
        "bump": 0,
        "offer_sent": 0,
        "self_share": 0,
        "community_share": 0,
        "party_share": 0,
        "follow": 0,
        "unfollow": 0
      },
      "platforms": [
        {
          "platform": "string",
          "done": 0,
          "failed": 0,
          "skipped": 0,
          "counts": {},
          "lastAt": "string",
          "workflowIds": [
            "string"
          ]
        }
      ],
      "partial": true
    },
    "next": {
      "items": [
        {
          "workflowId": "string",
          "workflowName": "string",
          "nodeId": "string",
          "source": "string",
          "actions": [
            "relist"
          ],
          "fires": [
            "string"
          ],
          "lastFiredAt": "string"
        }
      ]
    },
    "caps": {
      "day": "string",
      "timezone": "string",
      "items": [
        {
          "platform": "string",
          "action": "offers",
          "used": 0,
          "cap": 0,
          "recommended": 0,
          "custom": true
        }
      ]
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
curl -X GET "https://crossly.net/api/v1/automation/activity" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/automation/activity', {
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
    "https://crossly.net/api/v1/automation/activity",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/automation/activity", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/automation/activity');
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

uri = URI('https://crossly.net/api/v1/automation/activity')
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
    .uri(URI.create("https://crossly.net/api/v1/automation/activity"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getautomationactivity](https://crossly.net/docs/ref-getautomationactivity). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
