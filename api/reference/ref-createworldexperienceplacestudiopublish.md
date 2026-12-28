<!-- Synced from https://crossly.net/docs/ref-createworldexperienceplacestudiopublish.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Prepare a publish from the live session: checks, details, rating answers, access. Never submits and never acknowledges the money review — the person does (or submit_worlds_publish).

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperienceplacestudiopublish](https://crossly.net/docs/ref-createworldexperienceplacestudiopublish)**, the always-current version.

## Prepare a publish from the live session: checks, details, rating answers, access. Never submits and never acknowledges the money review — the person does (or submit_worlds_publish).

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/publish`** — Prepare a publish from the live session: checks, details, rating answers, access. Never submits and never acknowledges the money review — the person does (or submit_worlds_publish).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `placeId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `notes` | string | no |  |
| `details` | object | no |  |
| `details.name` | string | no |  |
| `details.description` | string | no |  |
| `details.genre` | string | no |  |
| `details.tags` | string[] | no |  |
| `details.maxPlayers` | number | no |  |
| `details.devices` | string[] | no |  |
| `ratingAnswers` | object | no |  |
| `access` | string | no | One of: `unlisted` \| `private` \| `public` \| `friends`. |

```json
{
  "notes": "string",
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
    ]
  },
  "ratingAnswers": {},
  "access": "unlisted"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.publish` | object | yes |  |
| `data.publish.id` | string | yes |  |
| `data.publish.experienceId` | string | yes |  |
| `data.publish.placeId` | string | yes |  |
| `data.publish.versionId` | string | yes |  |
| `data.publish.versionNumber` | number | no |  |
| `data.publish.state` | string | yes | One of: `draft` \| `live` \| `cancelled` \| `approved` \| `rejected` \| `in_review` \| `superseded` \| `halted` \| `rolling_out`. |
| `data.publish.details` | object | yes |  |
| `data.publish.ratingAnswers` | object | no |  |
| `data.publish.rating` | string | no |  |
| `data.publish.ratingReasons` | string[] | yes |  |
| `data.publish.ratingDescriptors` | string[] | yes | Content descriptors (IARC style) the rating shows with on every surface. |
| `data.publish.ratingNotices` | string[] | yes | Interactive elements (users interact, purchases, random items). |
| `data.publish.ratingRefused` | string[] | yes | Answers that can never be published (sexual content, nudity, gore, real-money gambling). |
| `data.publish.access` | string | no | One of: `unlisted` \| `private` \| `public` \| `friends`. |
| `data.publish.moneyAcknowledged` | boolean | yes |  |
| `data.publish.sells` | boolean | yes |  |
| `data.publish.checks` | object | yes |  |
| `data.publish.lane` | string | no | One of: `auto` \| `human`. |
| `data.publish.slaHours` | number | no |  |
| `data.publish.dueAt` | string | no |  |
| `data.publish.reviewNote` | string | no |  |
| `data.publish.submittedAt` | string | no |  |
| `data.publish.decidedAt` | string | no |  |
| `data.publish.rolloutPercent` | number | yes |  |
| `data.publish.rolloutStartedAt` | string | no |  |
| `data.publish.haltedReason` | string | no |  |
| `data.publish.liveAt` | string | no |  |
| `data.publish.createdAt` | string | yes |  |
| `data.publish.updatedAt` | string | yes |  |
| `data.next` | string | yes |  |
| `data.studioUrl` | string | yes |  |

```json
{
  "data": {
    "publish": {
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
    },
    "next": "string",
    "studioUrl": "string"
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/publish" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"notes":"string","details":{"name":"string","description":"string","genre":"string","tags":["string"],"maxPlayers":0,"devices":["string"]},"ratingAnswers":{},"access":"unlisted"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/publish', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"notes":"string","details":{"name":"string","description":"string","genre":"string","tags":["string"],"maxPlayers":0,"devices":["string"]},"ratingAnswers":{},"access":"unlisted"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/publish",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"notes": "string", "details": {"name": "string", "description": "string", "genre": "string", "tags": ["string"], "maxPlayers": 0, "devices": ["string"]}, "ratingAnswers": {}, "access": "unlisted"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/publish", strings.NewReader(`{"notes":"string","details":{"name":"string","description":"string","genre":"string","tags":["string"],"maxPlayers":0,"devices":["string"]},"ratingAnswers":{},"access":"unlisted"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/publish');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"notes":"string","details":{"name":"string","description":"string","genre":"string","tags":["string"],"maxPlayers":0,"devices":["string"]},"ratingAnswers":{},"access":"unlisted"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/publish')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"notes":"string","details":{"name":"string","description":"string","genre":"string","tags":["string"],"maxPlayers":0,"devices":["string"]},"ratingAnswers":{},"access":"unlisted"}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/publish"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"notes\":\"string\",\"details\":{\"name\":\"string\",\"description\":\"string\",\"genre\":\"string\",\"tags\":[\"string\"],\"maxPlayers\":0,\"devices\":[\"string\"]},\"ratingAnswers\":{},\"access\":\"unlisted\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperienceplacestudiopublish](https://crossly.net/docs/ref-createworldexperienceplacestudiopublish). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
