<!-- Synced from https://crossly.net/docs/ref-createworldexperienceactivityrevert.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Revert an instance change: its undo is applied as a new edit by you; anything changed since by others is left alone.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperienceactivityrevert](https://crossly.net/docs/ref-createworldexperienceactivityrevert)**, the always-current version.

## Revert an instance change: its undo is applied as a new edit by you; anything changed since by others is left alone.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/activity/{activityId}/revert`** — Revert an instance change: its undo is applied as a new edit by you; anything changed since by others is left alone.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `activityId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.activity` | object | yes |  |
| `data.activity.id` | string | yes |  |
| `data.activity.placeId` | string | no |  |
| `data.activity.actor` | object | no |  |
| `data.activity.via` | string | yes | One of: `api` \| `system` \| `mcp` \| `studio` \| `assistant` \| `package` \| `cli`. |
| `data.activity.action` | string | yes |  |
| `data.activity.summary` | string | yes |  |
| `data.activity.targets` | string[] | yes |  |
| `data.activity.seqFrom` | number | no |  |
| `data.activity.seqTo` | number | no |  |
| `data.activity.revertible` | boolean | yes |  |
| `data.activity.revertedAt` | string | no |  |
| `data.activity.revertedBy` | string | no |  |
| `data.activity.createdAt` | string | yes |  |
| `data.applied` | number | yes |  |
| `data.rejected` | CreateWorldExperienceActivityRevertResponseDataRejected[] | yes |  |
| `data.rejected.index` | number | yes |  |
| `data.rejected.reason` | string | yes |  |
| `data.rejected.message` | string | yes |  |

```json
{
  "data": {
    "activity": {
      "id": "string",
      "placeId": "string",
      "actor": {
        "displayName": "string",
        "userId": "string",
        "handle": "string"
      },
      "via": "api",
      "action": "string",
      "summary": "string",
      "targets": [
        "string"
      ],
      "seqFrom": 0,
      "seqTo": 0,
      "revertible": true,
      "revertedAt": "string",
      "revertedBy": "string",
      "createdAt": "string"
    },
    "applied": 0,
    "rejected": [
      {
        "index": 0,
        "reason": "string",
        "message": "string"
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/activity/{activityId}/revert" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/activity/{activityId}/revert', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/activity/{activityId}/revert",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/activity/{activityId}/revert", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/activity/{activityId}/revert');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/activity/{activityId}/revert')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/activity/{activityId}/revert"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperienceactivityrevert](https://crossly.net/docs/ref-createworldexperienceactivityrevert). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
