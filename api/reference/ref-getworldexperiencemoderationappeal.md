<!-- Synced from https://crossly.net/docs/ref-getworldexperiencemoderationappeal.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What you can appeal on your game and every appeal of it: data.targets (Crossly's actions, a moderation hold, rejected versions, blocked assets; each with appealableUntil and its latest appeal) and data.appeals (newest first: kind, status open | upheld | overturned, reason, evidence, the reviewer's note).

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperiencemoderationappeal](https://crossly.net/docs/ref-getworldexperiencemoderationappeal)**, the always-current version.

## What you can appeal on your game and every appeal of it: data.targets (Crossly's actions, a moderation hold, rejected versions, blocked assets; each with appealableUntil and its latest appeal) and data.appeals (newest first: kind, status open | upheld | overturned, reason, evidence, the reviewer's note).

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/appeals`** — What you can appeal on your game and every appeal of it: data.targets (Crossly's actions, a moderation hold, rejected versions, blocked assets; each with appealableUntil and its latest appeal) and data.appeals (newest first: kind, status open | upheld | overturned, reason, evidence, the reviewer's note).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.targets` | GetWorldExperienceModerationAppealResponseDataTargets[] | yes |  |
| `data.targets.kind` | string | yes | One of: `version` \| `action` \| `game` \| `asset`. |
| `data.targets.targetId` | string | yes | action: the action id · game: the game id · version: the publish request id · asset: the sha256. |
| `data.targets.title` | string | yes |  |
| `data.targets.detail` | string | yes |  |
| `data.targets.decidedAt` | string | yes |  |
| `data.targets.appealableUntil` | string | yes |  |
| `data.targets.appeal` | object | no | The latest appeal of this target, if any; a new one is allowed only when none is open. |
| `data.appeals` | ListWorldAppealsItem[] | yes |  |
| `data.appeals.id` | string | yes |  |
| `data.appeals.kind` | string | yes | One of: `version` \| `action` \| `game` \| `asset`. |
| `data.appeals.actionId` | string | no |  |
| `data.appeals.experienceId` | string | no |  |
| `data.appeals.targetRef` | string | no |  |
| `data.appeals.status` | string | yes |  |
| `data.appeals.statement` | string | yes |  |
| `data.appeals.evidence` | string[] | yes |  |
| `data.appeals.decisionNote` | string | no |  |
| `data.appeals.createdAt` | string | yes |  |
| `data.appeals.decidedAt` | string | no |  |

```json
{
  "data": {
    "targets": [
      {
        "kind": "version",
        "targetId": "string",
        "title": "string",
        "detail": "string",
        "decidedAt": "string",
        "appealableUntil": "string",
        "appeal": {
          "id": "string",
          "kind": "version",
          "actionId": "string",
          "experienceId": "string",
          "targetRef": "string",
          "status": "string",
          "statement": "string",
          "evidence": [
            "string"
          ],
          "decisionNote": "string",
          "createdAt": "string",
          "decidedAt": "string"
        }
      }
    ],
    "appeals": [
      {
        "id": "string",
        "kind": "version",
        "actionId": "string",
        "experienceId": "string",
        "targetRef": "string",
        "status": "string",
        "statement": "string",
        "evidence": [
          "string"
        ],
        "decisionNote": "string",
        "createdAt": "string",
        "decidedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/appeals" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/appeals', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/appeals",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/appeals", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/appeals');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/appeals')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/moderation/appeals"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperiencemoderationappeal](https://crossly.net/docs/ref-getworldexperiencemoderationappeal). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
