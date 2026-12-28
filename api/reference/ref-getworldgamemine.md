<!-- Synced from https://crossly.net/docs/ref-getworldgamemine.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A game's summary: status, timeline, the sub-pages you may open, health and next steps.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldgamemine](https://crossly.net/docs/ref-getworldgamemine)**, the always-current version.

## A game's summary: status, timeline, the sub-pages you may open, health and next steps.

**`GET https://crossly.net/api/v1/worlds/games/mine/{gameId}`** — A game's summary: status, timeline, the sub-pages you may open, health and next steps.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `gameId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.engine` | string | yes | One of: `world` \| `classic`. |
| `data.name` | string | yes |  |
| `data.status` | string | yes | One of: `draft` \| `archived` \| `unlisted` \| `private` \| `public` \| `in_review` \| `changes_requested` \| `friends` \| `deleted`. |
| `data.role` | string | yes | One of: `editor` \| `owner` \| `admin` \| `scripter` \| `builder` \| `tester` \| `analyst`. |
| `data.permissions` | string[] | yes |  |
| `data.tabs` | GetWorldGameMineResponseDataTabsItem[] | yes |  |
| `data.timeline` | GetWorldGameMineResponseDataTimeline[] | yes |  |
| `data.timeline.key` | string | yes | One of: `draft` \| `live` \| `archived` \| `review`. |
| `data.timeline.label` | string | yes |  |
| `data.timeline.state` | string | yes | One of: `skipped` \| `upcoming` \| `current` \| `failed` \| `done`. |
| `data.thumbnailUrl` | string | no |  |
| `data.playersNow` | number | no |  |
| `data.liveServers` | number | yes |  |
| `data.openReports` | number | yes |  |
| `data.moderation` | object | yes |  |
| `data.moderation.state` | string | yes |  |
| `data.moderation.reason` | string | no |  |
| `data.moderation.at` | string | no |  |
| `data.latestPublish` | object | no |  |
| `data.latestPublish.id` | string | yes |  |
| `data.latestPublish.state` | string | yes |  |
| `data.latestPublish.versionNumber` | number | no |  |
| `data.latestPublish.rolloutPercent` | number | yes |  |
| `data.latestPublish.reviewNote` | string | no |  |
| `data.latestPublish.at` | string | yes |  |
| `data.startPlaceId` | string | no |  |
| `data.experience` | object | no | 3D worlds: the experience (Details reads it); Classic: null. |
| `data.experience.id` | string | yes |  |
| `data.experience.slug` | string | yes |  |
| `data.experience.name` | string | yes |  |
| `data.experience.description` | string | yes |  |
| `data.experience.genre` | string | yes |  |
| `data.experience.rating` | string | yes |  |
| `data.experience.ratingDescriptors` | string[] | yes | Content descriptors + interactive elements from the rating questionnaire (0860). |
| `data.experience.visibility` | string | yes |  |
| `data.experience.status` | string | yes |  |
| `data.experience.iconUrl` | string | no |  |
| `data.experience.tags` | string[] | yes |  |
| `data.experience.devices` | string[] | yes |  |
| `data.experience.languages` | string[] | yes | 1170: Details (shared/carnival). |
| `data.experience.socialLinks` | KindUrl[] | yes |  |
| `data.experience.chatSettings` | object | yes |  |
| `data.experience.template` | string | no |  |
| `data.experience.reviewed` | boolean | yes | A person has approved a publish of it (needed before it may be opened to the public). |
| `data.experience.createdAt` | string | yes |  |
| `data.experience.updatedAt` | string | yes |  |
| `data.experience.places` | ListWorldExperiencePlacesItem[] | yes |  |
| `data.classic` | object | no | Classic: the package with its versions and 30-day stats; 3D: null. |
| `data.nextSteps` | GetWorldGameMineResponseDataNextSteps[] | yes |  |
| `data.nextSteps.id` | string | yes | One of: `thumbnail` \| `publish` \| `access` \| `questionnaire` \| `fix_review`. |
| `data.nextSteps.label` | string | yes |  |
| `data.nextSteps.tab` | string | yes | One of: `settings` \| `overview` \| `details` \| `badges` \| `rewards` \| `access` \| `places` \| `localization` \| `versions` \| `assets` \| `safety` \| `collaborators` \| `monetize` \| `live-ops` \| `servers`. |
| `data.nextSteps.done` | boolean | yes |  |
| `data.deletedAt` | string | no |  |
| `data.restorableUntil` | string | no |  |

```json
{
  "data": {
    "id": "string",
    "engine": "world",
    "name": "string",
    "status": "draft",
    "role": "editor",
    "permissions": [
      "string"
    ],
    "tabs": [
      "settings"
    ],
    "timeline": [
      {
        "key": "draft",
        "label": "string",
        "state": "skipped"
      }
    ],
    "thumbnailUrl": "string",
    "playersNow": 0,
    "liveServers": 0,
    "openReports": 0,
    "moderation": {
      "state": "string",
      "reason": "string",
      "at": "string"
    },
    "latestPublish": {
      "id": "string",
      "state": "string",
      "versionNumber": 0,
      "rolloutPercent": 0,
      "reviewNote": "string",
      "at": "string"
    },
    "startPlaceId": "string",
    "experience": {
      "id": "string",
      "slug": "string",
      "name": "string",
      "description": "string",
      "genre": "string",
      "rating": "string",
      "ratingDescriptors": [
        "string"
      ],
      "visibility": "string",
      "status": "string",
      "iconUrl": "string",
      "tags": [
        "string"
      ],
      "devices": [
        "string"
      ],
      "languages": [
        "string"
      ],
      "socialLinks": [
        {
          "kind": "string",
          "url": "string"
        }
      ],
      "chatSettings": {
        "textChat": true,
        "filter": "standard"
      },
      "template": "string",
      "reviewed": true,
      "createdAt": "string",
      "updatedAt": "string",
      "places": [
        {
          "id": "string",
          "experienceId": "string",
          "name": "string",
          "isStart": true,
          "maxPlayers": 0,
          "fillTargetPct": 0,
          "socialSlots": 0,
          "emptyShutdownS": 0,
          "currentVersionId": "string",
          "rolloutVersionId": "string",
          "rolloutPercent": 0,
          "createdAt": "string"
        }
      ]
    },
    "classic": {},
    "nextSteps": [
      {
        "id": "thumbnail",
        "label": "string",
        "tab": "settings",
        "done": true
      }
    ],
    "deletedAt": "string",
    "restorableUntil": "string"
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
curl -X GET "https://crossly.net/api/v1/worlds/games/mine/{gameId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/games/mine/{gameId}', {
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
    "https://crossly.net/api/v1/worlds/games/mine/{gameId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/games/mine/{gameId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/games/mine/{gameId}');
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

uri = URI('https://crossly.net/api/v1/worlds/games/mine/{gameId}')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/games/mine/{gameId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldgamemine](https://crossly.net/docs/ref-getworldgamemine). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
