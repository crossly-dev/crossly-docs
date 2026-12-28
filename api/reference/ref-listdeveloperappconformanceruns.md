<!-- Synced from https://crossly.net/docs/ref-listdeveloperappconformanceruns.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your app's conformance runs, newest first.

> Read this page on crossly.net: **[crossly.net/docs/ref-listdeveloperappconformanceruns](https://crossly.net/docs/ref-listdeveloperappconformanceruns)**, the always-current version.

## Your app's conformance runs, newest first.

**`GET https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs`** — Your app's conformance runs, newest first.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListDeveloperAppConformanceRunsItem[] | yes | The rows. |
| `data.phase` | string | yes | One of: `report` \| `expired` \| `failed` \| `waiting` \| `policy` \| `chat` \| `movement` \| `rejoin` \| `passed` \| `aborted`. |
| `data.instruction` | string | yes |  |
| `data.mode` | string | yes | One of: `live` \| `scripted`. |
| `data.serverId` | string | yes |  |
| `data.connections` | number | yes |  |
| `data.expiresAt` | string | yes |  |
| `data.checks` | ListDeveloperAppConformanceRunsItemChecks[] | yes |  |
| `data.checks.at` | string | no |  |
| `data.checks.status` | string | yes | One of: `pending` \| `pass` \| `fail`. |
| `data.checks.detail` | string | yes | One sentence a developer can act on. |
| `data.checks.id` | string | yes | One of: `handshake` \| `snapshot_acks` \| `input_rate` \| `input_sequence` \| `ping_rate` \| `stats_rate` \| `frame_limits` \| `chat_via_platform` \| `chat_rate_limit` \| `reporting_ui` \| `join_backoff` \| `policy_fetch` \| `policy_respected`. |
| `data.counters` | object | yes |  |
| `data.counters.lastStatsAt` | string | no |  |
| `data.counters.frames` | number | yes |  |
| `data.counters.inputs` | number | yes |  |
| `data.counters.maxInputsPerSecond` | number | yes |  |
| `data.counters.lastInputSeq` | number | yes |  |
| `data.counters.snapshotsSent` | number | yes |  |
| `data.counters.snapshotsAcked` | number | yes |  |
| `data.counters.pings` | number | yes |  |
| `data.counters.maxPingsPerSecond` | number | yes |  |
| `data.counters.stats` | number | yes |  |
| `data.counters.chats` | number | yes |  |
| `data.id` | string | yes |  |
| `data.certificationId` | string | yes |  |
| `data.appId` | string | yes |  |
| `data.experienceId` | string | yes |  |
| `data.placeId` | string | yes |  |
| `data.clientVersion` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.finishedAt` | string | no |  |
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
      "phase": "report",
      "instruction": "string",
      "mode": "live",
      "serverId": "string",
      "connections": 0,
      "expiresAt": "string",
      "checks": [
        {
          "at": "string",
          "status": "pending",
          "detail": "string",
          "id": "handshake"
        }
      ],
      "counters": {
        "lastStatsAt": "string",
        "frames": 0,
        "inputs": 0,
        "maxInputsPerSecond": 0,
        "lastInputSeq": 0,
        "snapshotsSent": 0,
        "snapshotsAcked": 0,
        "pings": 0,
        "maxPingsPerSecond": 0,
        "stats": 0,
        "chats": 0
      },
      "id": "string",
      "certificationId": "string",
      "appId": "string",
      "experienceId": "string",
      "placeId": "string",
      "clientVersion": "string",
      "createdAt": "string",
      "finishedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs', {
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
    "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs')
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/conformance-runs"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listdeveloperappconformanceruns](https://crossly.net/docs/ref-listdeveloperappconformanceruns). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
