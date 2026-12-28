<!-- Synced from https://crossly.net/docs/ref-listautomationsharingschedules.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Sharing schedules: per marketplace, what is shared or bumped, in which order and pace, in which active window, how many rounds a day, with on/off, the last and the next run.

> Read this page on crossly.net: **[crossly.net/docs/ref-listautomationsharingschedules](https://crossly.net/docs/ref-listautomationsharingschedules)**, the always-current version.

## Sharing schedules: per marketplace, what is shared or bumped, in which order and pace, in which active window, how many rounds a day, with on/off, the last and the next run.

**`GET https://crossly.net/api/v1/automation/sharing-schedules`** — Sharing schedules: per marketplace, what is shared or bumped, in which order and pace, in which active window, how many rounds a day, with on/off, the last and the next run.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListAutomationSharingSchedulesItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.platform` | string | yes |  |
| `data.platformName` | string | yes |  |
| `data.config` | object | yes |  |
| `data.config.action` | string | yes | One of: `share` \| `bump`. |
| `data.config.source` | string | yes | One of: `party` \| `closet`. |
| `data.config.partyIds` | string[] | yes | Poshmark party (event) ids; only with source 'party'. |
| `data.config.order` | string | yes | One of: `top_down` \| `bottom_up` \| `random` \| `price_low_high` \| `price_high_low`. |
| `data.config.pace` | string | yes | One of: `gentle` \| `steady` \| `brisk` \| `fast`. |
| `data.config.perRunCap` | number | yes | At most this many listings per round. |
| `data.config.dailyCap` | number | no | At most this many per day across the rounds; null = rounds × perRunCap. |
| `data.config.window` | object | yes |  |
| `data.config.days` | number[] | yes | Weekdays it runs on, 0 = Sunday. |
| `data.config.roundsPerDay` | number | yes |  |
| `data.config.timezone` | string | yes | IANA zone the window is in. |
| `data.config.filters` | object | yes |  |
| `data.config.followBack` | boolean | yes |  |
| `data.config.returnShare` | boolean | yes |  |
| `data.summary` | string | yes |  |
| `data.roundTimes` | string[] | yes | The round times the workflow fires at. |
| `data.perRound` | number | yes | Listings per round after the daily cap. |
| `data.enabled` | boolean | yes | The workflow's `active` flag (pausing in Workflows is the same switch). |
| `data.pausedReason` | string | no | Set when Crossly paused it (an account it needs disconnected). |
| `data.workflowId` | string | yes |  |
| `data.lastRunAt` | string | no |  |
| `data.lastRunStatus` | string | no |  |
| `data.nextRunAt` | string | no |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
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
      "name": "string",
      "platform": "string",
      "platformName": "string",
      "config": {
        "action": "share",
        "source": "party",
        "partyIds": [
          "string"
        ],
        "order": "top_down",
        "pace": "gentle",
        "perRunCap": 0,
        "dailyCap": 0,
        "window": {
          "start": "string",
          "end": "string"
        },
        "days": [
          0
        ],
        "roundsPerDay": 0,
        "timezone": "string",
        "filters": {
          "priceMinCents": 0,
          "priceMaxCents": 0,
          "minAgeDays": 0,
          "maxAgeDays": 0,
          "category": "string"
        },
        "followBack": true,
        "returnShare": true
      },
      "summary": "string",
      "roundTimes": [
        "string"
      ],
      "perRound": 0,
      "enabled": true,
      "pausedReason": "string",
      "workflowId": "string",
      "lastRunAt": "string",
      "lastRunStatus": "string",
      "nextRunAt": "string",
      "createdAt": "string",
      "updatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/automation/sharing-schedules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/automation/sharing-schedules', {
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
    "https://crossly.net/api/v1/automation/sharing-schedules",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/automation/sharing-schedules", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/automation/sharing-schedules');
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

uri = URI('https://crossly.net/api/v1/automation/sharing-schedules')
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
    .uri(URI.create("https://crossly.net/api/v1/automation/sharing-schedules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listautomationsharingschedules](https://crossly.net/docs/ref-listautomationsharingschedules). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
