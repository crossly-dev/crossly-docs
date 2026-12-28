<!-- Synced from https://crossly.net/docs/ref-listautomationactivityevents.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The activity tracker: every share, relist, bump, offer and follow your automations made.

> Read this page on crossly.net: **[crossly.net/docs/ref-listautomationactivityevents](https://crossly.net/docs/ref-listautomationactivityevents)**, the always-current version.

## The activity tracker: every share, relist, bump, offer and follow your automations made.

**`GET https://crossly.net/api/v1/automation/activity/events`** — The activity tracker: every share, relist, bump, offer and follow your automations made.

Newest first. Each row: `at`, `platform`, `action`, `status` (done | failed | skipped), the `listingId` and `listingTitle` (or the follow `target`), `reason` + `reasonLabel` when skipped (excluded by filter, daily cap reached, likers got an offer recently…), `error` when failed, and the workflow and run.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `range` | query | string | no | The window: last 24 hours, 7 days or 30 days. |
| `view` | query | string | no | Only one family of actions. |
| `action` | query | string | no |  |
| `platform` | query | string | no | A marketplace id, e.g. poshmark. |
| `status` | query | string | no |  |
| `workflowId` | query | string | no |  |
| `page` | query | integer | no |  |
| `limit` | query | integer | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListAutomationActivityEventsItem[] | yes | The rows. |
| `data.id` | string | yes |  |
| `data.at` | string | yes | ISO time the step ran. |
| `data.platform` | string | no |  |
| `data.action` | string | yes | One of: `relist` \| `bump` \| `offer_sent` \| `self_share` \| `community_share` \| `party_share` \| `follow` \| `unfollow`. |
| `data.status` | string | yes | One of: `skipped` \| `failed` \| `done`. |
| `data.count` | number | yes |  |
| `data.listingId` | string | no |  |
| `data.listingTitle` | string | no |  |
| `data.target` | string | no | Who was followed / unfollowed (a marketplace username). |
| `data.reason` | string | no |  |
| `data.reasonLabel` | string | no |  |
| `data.error` | string | no |  |
| `data.workflowId` | string | no |  |
| `data.workflowName` | string | no |  |
| `data.runId` | string | no |  |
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
      "at": "string",
      "platform": "string",
      "action": "relist",
      "status": "skipped",
      "count": 0,
      "listingId": "string",
      "listingTitle": "string",
      "target": "string",
      "reason": "string",
      "reasonLabel": "string",
      "error": "string",
      "workflowId": "string",
      "workflowName": "string",
      "runId": "string"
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
curl -X GET "https://crossly.net/api/v1/automation/activity/events" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/automation/activity/events', {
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
    "https://crossly.net/api/v1/automation/activity/events",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/automation/activity/events", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/automation/activity/events');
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

uri = URI('https://crossly.net/api/v1/automation/activity/events')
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
    .uri(URI.create("https://crossly.net/api/v1/automation/activity/events"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listautomationactivityevents](https://crossly.net/docs/ref-listautomationactivityevents). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
