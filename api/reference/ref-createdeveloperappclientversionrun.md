<!-- Synced from https://crossly.net/docs/ref-createdeveloperappclientversionrun.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Start a new conformance run for a release whose run failed, expired or was aborted.

> Read this page on crossly.net: **[crossly.net/docs/ref-createdeveloperappclientversionrun](https://crossly.net/docs/ref-createdeveloperappclientversionrun)**, the always-current version.

## Start a new conformance run for a release whose run failed, expired or was aborted.

**`POST https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run`** — Start a new conformance run for a release whose run failed, expired or was aborted.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `appId` | path | string | yes |  |
| `versionId` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/developer/apps/{appId}/client-versions`.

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
curl -X POST "https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run', {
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
    "https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run')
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/client-versions/{versionId}/run"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createdeveloperappclientversionrun](https://crossly.net/docs/ref-createdeveloperappclientversionrun). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
