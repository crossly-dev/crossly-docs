<!-- Synced from https://crossly.net/docs/ref-createworldexperience.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Create an experience with a start place (no version yet). Counts against the plan's experience limit.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperience](https://crossly.net/docs/ref-createworldexperience)**, the always-current version.

## Create an experience with a start place (no version yet). Counts against the plan's experience limit.

**`POST https://crossly.net/api/v1/worlds/experiences`** — Create an experience with a start place (no version yet). Counts against the plan's experience limit.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `description` | string | no |  |
| `genre` | string | no |  |
| `rating` | string | no | One of: `everyone` \| `teen` \| `mature`. |
| `iconUrl` | string | no |  |
| `tags` | string[] | no | Carnival Studio › Details (services/worlds/write.ts cleanLists validates the values). |
| `devices` | string[] | no |  |
| `languages` | string[] | no |  |
| `socialLinks` | KindUrl[] | no |  |
| `socialLinks.kind` | string | yes |  |
| `socialLinks.url` | string | yes |  |
| `template` | string | no |  |

```json
{
  "name": "string",
  "description": "string",
  "genre": "string",
  "rating": "everyone",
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
  "template": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.slug` | string | yes |  |
| `data.name` | string | yes |  |
| `data.description` | string | yes |  |
| `data.genre` | string | yes |  |
| `data.rating` | string | yes |  |
| `data.ratingDescriptors` | string[] | yes | Content descriptors + interactive elements from the rating questionnaire (0860). |
| `data.visibility` | string | yes |  |
| `data.status` | string | yes |  |
| `data.iconUrl` | string | no |  |
| `data.tags` | string[] | yes |  |
| `data.devices` | string[] | yes |  |
| `data.languages` | string[] | yes | 1170: Details (shared/carnival). |
| `data.socialLinks` | KindUrl[] | yes |  |
| `data.socialLinks.kind` | string | yes |  |
| `data.socialLinks.url` | string | yes |  |
| `data.chatSettings` | object | yes |  |
| `data.chatSettings.textChat` | boolean | no |  |
| `data.chatSettings.filter` | string | no | One of: `standard` \| `strict`. |
| `data.template` | string | no |  |
| `data.reviewed` | boolean | yes | A person has approved a publish of it (needed before it may be opened to the public). |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.places` | ListWorldExperiencePlacesItem[] | yes |  |
| `data.places.id` | string | yes |  |
| `data.places.experienceId` | string | yes |  |
| `data.places.name` | string | yes |  |
| `data.places.isStart` | boolean | yes |  |
| `data.places.maxPlayers` | number | yes |  |
| `data.places.fillTargetPct` | number | yes |  |
| `data.places.socialSlots` | number | yes |  |
| `data.places.emptyShutdownS` | number | yes |  |
| `data.places.currentVersionId` | string | no |  |
| `data.places.rolloutVersionId` | string | no | Staged rollout: this share of new joins lands on rolloutVersionId. |
| `data.places.rolloutPercent` | number | yes |  |
| `data.places.createdAt` | string | yes |  |

```json
{
  "data": {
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","description":"string","genre":"string","rating":"everyone","iconUrl":"string","tags":["string"],"devices":["string"],"languages":["string"],"socialLinks":[{"kind":"string","url":"string"}],"template":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","description":"string","genre":"string","rating":"everyone","iconUrl":"string","tags":["string"],"devices":["string"],"languages":["string"],"socialLinks":[{"kind":"string","url":"string"}],"template":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "description": "string", "genre": "string", "rating": "everyone", "iconUrl": "string", "tags": ["string"], "devices": ["string"], "languages": ["string"], "socialLinks": [{"kind": "string", "url": "string"}], "template": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences", strings.NewReader(`{"name":"string","description":"string","genre":"string","rating":"everyone","iconUrl":"string","tags":["string"],"devices":["string"],"languages":["string"],"socialLinks":[{"kind":"string","url":"string"}],"template":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","description":"string","genre":"string","rating":"everyone","iconUrl":"string","tags":["string"],"devices":["string"],"languages":["string"],"socialLinks":[{"kind":"string","url":"string"}],"template":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","description":"string","genre":"string","rating":"everyone","iconUrl":"string","tags":["string"],"devices":["string"],"languages":["string"],"socialLinks":[{"kind":"string","url":"string"}],"template":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"description\":\"string\",\"genre\":\"string\",\"rating\":\"everyone\",\"iconUrl\":\"string\",\"tags\":[\"string\"],\"devices\":[\"string\"],\"languages\":[\"string\"],\"socialLinks\":[{\"kind\":\"string\",\"url\":\"string\"}],\"template\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperience](https://crossly.net/docs/ref-createworldexperience). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
