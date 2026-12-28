<!-- Synced from https://crossly.net/docs/ref-updatedeveloperappcertification.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create or edit the application: client name, platform, version, build and source URLs, description and evidence (report menu, chat, Policy UI). Changing the client clears the passing run.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatedeveloperappcertification](https://crossly.net/docs/ref-updatedeveloperappcertification)**, the always-current version.

## Create or edit the application: client name, platform, version, build and source URLs, description and evidence (report menu, chat, Policy UI). Changing the client clears the passing run.

**`PUT https://crossly.net/api/v1/developer/apps/{appId}/certification`** — Create or edit the application: client name, platform, version, build and source URLs, description and evidence (report menu, chat, Policy UI). Changing the client clears the passing run.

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
| `data.id` | string | yes |  |
| `data.appId` | string | yes |  |
| `data.status` | string | yes | One of: `draft` \| `approved` \| `rejected` \| `submitted` \| `revoked`. |
| `data.clientName` | string | yes |  |
| `data.platform` | string | yes | One of: `other` \| `web` \| `windows` \| `ios` \| `android` \| `macos` \| `linux` \| `godot` \| `xr` \| `console` \| `bot`. |
| `data.clientVersion` | string | yes |  |
| `data.buildUrl` | string | no |  |
| `data.sourceUrl` | string | no |  |
| `data.description` | string | yes |  |
| `data.evidence` | DeveloperAppCertificationResponseDataEvidence[] | yes |  |
| `data.evidence.kind` | string | yes | One of: `other` \| `video` \| `policy` \| `report_menu` \| `chat`. |
| `data.evidence.url` | string | yes |  |
| `data.evidence.note` | string | yes |  |
| `data.passedRunId` | string | no |  |
| `data.certifiedVersion` | string | no |  |
| `data.readyToSubmit` | boolean | yes | The latest passing run is for the version being applied for. |
| `data.blockers` | string[] | yes |  |
| `data.lastRun` | object | no |  |
| `data.lastRun.id` | string | yes |  |
| `data.lastRun.phase` | string | yes |  |
| `data.lastRun.finishedAt` | string | no |  |
| `data.submittedAt` | string | no |  |
| `data.reviewedAt` | string | no |  |
| `data.reviewNotes` | string | no |  |
| `data.approvedAt` | string | no |  |
| `data.revokedAt` | string | no |  |
| `data.revokeReason` | string | no |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "appId": "string",
    "status": "draft",
    "clientName": "string",
    "platform": "other",
    "clientVersion": "string",
    "buildUrl": "string",
    "sourceUrl": "string",
    "description": "string",
    "evidence": [
      {
        "kind": "other",
        "url": "string",
        "note": "string"
      }
    ],
    "passedRunId": "string",
    "certifiedVersion": "string",
    "readyToSubmit": true,
    "blockers": [
      "string"
    ],
    "lastRun": {
      "id": "string",
      "phase": "string",
      "finishedAt": "string"
    },
    "submittedAt": "string",
    "reviewedAt": "string",
    "reviewNotes": "string",
    "approvedAt": "string",
    "revokedAt": "string",
    "revokeReason": "string",
    "updatedAt": "string"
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
curl -X PUT "https://crossly.net/api/v1/developer/apps/{appId}/certification" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/developer/apps/{appId}/certification', {
  method: 'PUT',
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
    "PUT",
    "https://crossly.net/api/v1/developer/apps/{appId}/certification",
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/developer/apps/{appId}/certification", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/developer/apps/{appId}/certification');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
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

uri = URI('https://crossly.net/api/v1/developer/apps/{appId}/certification')
req = Net::HTTP::Put.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/developer/apps/{appId}/certification"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PUT", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatedeveloperappcertification](https://crossly.net/docs/ref-updatedeveloperappcertification). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
