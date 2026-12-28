<!-- Synced from https://crossly.net/docs/ref-createdeveloperappclientversion.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Register a new release of your certified client and start its conformance run. A pass on the same major version carries the certification automatically; a new major version goes to Crossly review; a failure keeps your previous certified version.

> Read this page on crossly.net: **[crossly.net/docs/ref-createdeveloperappclientversion](https://crossly.net/docs/ref-createdeveloperappclientversion)**, the always-current version.

## Register a new release of your certified client and start its conformance run. A pass on the same major version carries the certification automatically; a new major version goes to Crossly review; a failure keeps your previous certified version.

**`POST https://crossly.net/api/v1/developer/apps/{appId}/client-versions`** — Register a new release of your certified client and start its conformance run. A pass on the same major version carries the certification automatically; a new major version goes to Crossly review; a failure keeps your previous certified version.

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
| `data` | object | yes |  |
| `data.version` | object | yes |  |
| `data.version.id` | string | yes |  |
| `data.version.appId` | string | yes |  |
| `data.version.clientVersion` | string | yes |  |
| `data.version.previousVersion` | string | no |  |
| `data.version.buildUrl` | string | no |  |
| `data.version.releaseNotes` | string | yes |  |
| `data.version.status` | string | yes | One of: `running` \| `failed` \| `approved` \| `rejected` \| `superseded` \| `awaiting_run` \| `carried` \| `ops_review`. |
| `data.version.rule` | string | no |  |
| `data.version.ruleText` | string | no |  |
| `data.version.runId` | string | no |  |
| `data.version.checks` | object | no |  |
| `data.version.decidedAt` | string | no |  |
| `data.version.decisionNotes` | string | no |  |
| `data.version.createdAt` | string | yes |  |
| `data.version.updatedAt` | string | yes |  |
| `data.run` | object | yes |  |
| `data.run.phase` | string | yes | One of: `report` \| `expired` \| `failed` \| `waiting` \| `policy` \| `chat` \| `movement` \| `rejoin` \| `passed` \| `aborted`. |
| `data.run.instruction` | string | yes |  |
| `data.run.mode` | string | yes | One of: `live` \| `scripted`. |
| `data.run.serverId` | string | yes |  |
| `data.run.connections` | number | yes |  |
| `data.run.expiresAt` | string | yes |  |
| `data.run.checks` | ListDeveloperAppConformanceRunsItemChecks[] | yes |  |
| `data.run.counters` | object | yes |  |
| `data.run.id` | string | yes |  |
| `data.run.certificationId` | string | yes |  |
| `data.run.appId` | string | yes |  |
| `data.run.experienceId` | string | yes |  |
| `data.run.placeId` | string | yes |  |
| `data.run.clientVersion` | string | yes |  |
| `data.run.createdAt` | string | yes |  |
| `data.run.finishedAt` | string | no |  |

```json
{
  "data": {
    "version": {
      "id": "string",
      "appId": "string",
      "clientVersion": "string",
      "previousVersion": "string",
      "buildUrl": "string",
      "releaseNotes": "string",
      "status": "running",
      "rule": "string",
      "ruleText": "string",
      "runId": "string",
      "checks": {},
      "decidedAt": "string",
      "decisionNotes": "string",
      "createdAt": "string",
      "updatedAt": "string"
    },
    "run": {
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
curl -X POST "https://crossly.net/api/v1/developer/apps/{appId}/client-versions" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/client-versions', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/developer/apps/{appId}/client-versions",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/developer/apps/{appId}/client-versions", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/client-versions');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/client-versions')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/client-versions"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createdeveloperappclientversion](https://crossly.net/docs/ref-createdeveloperappclientversion). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
