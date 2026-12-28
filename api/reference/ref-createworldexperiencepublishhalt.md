<!-- Synced from https://crossly.net/docs/ref-createworldexperiencepublishhalt.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Stop a rollout: new joins go back to the current version.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperiencepublishhalt](https://crossly.net/docs/ref-createworldexperiencepublishhalt)**, the always-current version.

## Stop a rollout: new joins go back to the current version.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/publishes/{requestId}/halt`** — Stop a rollout: new joins go back to the current version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `requestId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `reason` | string | no |  |

```json
{
  "reason": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/worlds/experiences/{experienceId}/places/{placeId}/publishes`.

```json
{
  "data": {
    "id": "string",
    "experienceId": "string",
    "placeId": "string",
    "versionId": "string",
    "versionNumber": 0,
    "state": "draft",
    "details": {
      "name": "string",
      "description": "string",
      "genre": "string",
      "tags": [
        "string"
      ],
      "maxPlayers": 0,
      "devices": [
        "string"
      ],
      "iconUrl": "string",
      "notes": "string"
    },
    "ratingAnswers": {
      "version": 0,
      "violence": "none",
      "blood": "none",
      "fear": "none",
      "crudeHumour": "none",
      "language": "none",
      "romance": "none",
      "nudity": true,
      "substances": "none",
      "simulatedGambling": true,
      "realMoneyGambling": true,
      "userInteraction": true,
      "purchases": true,
      "randomItems": true
    },
    "rating": "string",
    "ratingReasons": [
      "string"
    ],
    "ratingDescriptors": [
      "string"
    ],
    "ratingNotices": [
      "string"
    ],
    "ratingRefused": [
      "string"
    ],
    "access": "unlisted",
    "moneyAcknowledged": true,
    "sells": true,
    "checks": {
      "blocking": 0,
      "warnings": 0,
      "problems": [
        {}
      ],
      "scriptsChanged": true,
      "scan": {
        "verdict": "string",
        "findings": 0,
        "flagged": [
          {}
        ]
      }
    },
    "lane": "auto",
    "slaHours": 0,
    "dueAt": "string",
    "reviewNote": "string",
    "submittedAt": "string",
    "decidedAt": "string",
    "rolloutPercent": 0,
    "rolloutStartedAt": "string",
    "haltedReason": "string",
    "liveAt": "string",
    "createdAt": "string",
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/publishes/{requestId}/halt" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"reason":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/publishes/{requestId}/halt', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"reason":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/publishes/{requestId}/halt",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"reason": "string"},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/publishes/{requestId}/halt", strings.NewReader(`{"reason":"string"}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/publishes/{requestId}/halt');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"reason":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/publishes/{requestId}/halt')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"reason":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/publishes/{requestId}/halt"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"reason\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperiencepublishhalt](https://crossly.net/docs/ref-createworldexperiencepublishhalt). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
