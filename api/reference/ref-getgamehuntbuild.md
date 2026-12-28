<!-- Synced from https://crossly.net/docs/ref-getgamehuntbuild.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One of your scavenger hunts as the in-world builder sees it: place, rules (days, time limit, hints, winners, ordered), rewards, the build document (coins and clue signs with positions), what still blocks publishing, and buildLink -- the Worlds app link that opens the builder. Read-only: coins are placed in the World.

> Read this page on crossly.net: **[crossly.net/docs/ref-getgamehuntbuild](https://crossly.net/docs/ref-getgamehuntbuild)**, the always-current version.

## One of your scavenger hunts as the in-world builder sees it: place, rules (days, time limit, hints, winners, ordered), rewards, the build document (coins and clue signs with positions), what still blocks publishing, and buildLink -- the Worlds app link that opens the builder. Read-only: coins are placed in the World.

**`GET https://crossly.net/api/v1/games/hunts/{id}/build`** — One of your scavenger hunts as the in-world builder sees it: place, rules (days, time limit, hints, winners, ordered), rewards, the build document (coins and clue signs with positions), what still blocks publishing, and buildLink -- the Worlds app link that opens the builder. Read-only: coins are placed in the World.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.huntId` | string | yes |  |
| `data.title` | string | yes |  |
| `data.status` | string | yes | One of: `draft` \| `live` \| `ended`. |
| `data.place` | object | yes |  |
| `data.place.kind` | string | yes |  |
| `data.place.name` | string | yes |  |
| `data.place.slug` | string | no |  |
| `data.place.sceneId` | string | yes |  |
| `data.rules` | object | yes |  |
| `data.rules.days` | number | yes |  |
| `data.rules.timeLimitMinutes` | number | no |  |
| `data.rules.hints` | boolean | yes |  |
| `data.rules.winners` | number | yes |  |
| `data.rules.ordered` | boolean | yes |  |
| `data.rewards` | GetGameHuntBuildResponseDataRewardsItem[] | yes |  |
| `data.rewards.kind` | string | yes |  |
| `data.rewards.discountCodeId` | string | no |  |
| `data.rewards.centsEach` | number | no |  |
| `data.rewards.cosmeticId` | string | no |  |
| `data.rewards.pointsEach` | number | no |  |
| `data.doc` | object | yes |  |
| `data.doc.target` | string | yes |  |
| `data.doc.version` | string | yes | Optimistic concurrency: the version the builder loaded (game_hunts.build_version). |
| `data.doc.objects` | GetGameHuntBuildResponseDataDocObjects[] | yes |  |
| `data.problems` | GetGameHuntBuildResponseDataProblemsItem[] | yes | What stops publishing right now (empty when it can go live). |
| `data.problems.objectId` |  | no |  |
| `data.problems.message` | string | yes |  |
| `data.buildLink` | string | yes |  |

```json
{
  "data": {
    "huntId": "string",
    "title": "string",
    "status": "draft",
    "place": {
      "kind": "string",
      "name": "string",
      "slug": "string",
      "sceneId": "string"
    },
    "rules": {
      "days": 0,
      "timeLimitMinutes": 0,
      "hints": true,
      "winners": 0,
      "ordered": true
    },
    "rewards": [
      {
        "kind": "string",
        "discountCodeId": "string",
        "centsEach": 0,
        "cosmeticId": "string",
        "pointsEach": 0
      }
    ],
    "doc": {
      "target": "string",
      "version": "string",
      "objects": [
        {
          "id": "string",
          "kind": "coin",
          "position": [
            0
          ],
          "rotationY": 0,
          "props": {}
        }
      ]
    },
    "problems": [
      {
        "objectId": {},
        "message": "string"
      }
    ],
    "buildLink": "string"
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
curl -X GET "https://crossly.net/api/v1/games/hunts/{id}/build" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/games/hunts/{id}/build', {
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
    "https://crossly.net/api/v1/games/hunts/{id}/build",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/games/hunts/{id}/build", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/games/hunts/{id}/build');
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

uri = URI('https://crossly.net/api/v1/games/hunts/{id}/build')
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
    .uri(URI.create("https://crossly.net/api/v1/games/hunts/{id}/build"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getgamehuntbuild](https://crossly.net/docs/ref-getgamehuntbuild). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
