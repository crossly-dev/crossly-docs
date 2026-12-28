<!-- Synced from https://crossly.net/docs/ref-updateworldexperience.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Edit name, description, genre, rating or icon.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateworldexperience](https://crossly.net/docs/ref-updateworldexperience)**, the always-current version.

## Edit name, description, genre, rating or icon.

**`PATCH https://crossly.net/api/v1/worlds/experiences/{experienceId}`** — Edit name, description, genre, rating or icon.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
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
  ]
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
curl -X PATCH "https://crossly.net/api/v1/worlds/experiences/{experienceId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","description":"string","genre":"string","rating":"everyone","iconUrl":"string","tags":["string"],"devices":["string"],"languages":["string"],"socialLinks":[{"kind":"string","url":"string"}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","description":"string","genre":"string","rating":"everyone","iconUrl":"string","tags":["string"],"devices":["string"],"languages":["string"],"socialLinks":[{"kind":"string","url":"string"}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "description": "string", "genre": "string", "rating": "everyone", "iconUrl": "string", "tags": ["string"], "devices": ["string"], "languages": ["string"], "socialLinks": [{"kind": "string", "url": "string"}]},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/worlds/experiences/{experienceId}", strings.NewReader(`{"name":"string","description":"string","genre":"string","rating":"everyone","iconUrl":"string","tags":["string"],"devices":["string"],"languages":["string"],"socialLinks":[{"kind":"string","url":"string"}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","description":"string","genre":"string","rating":"everyone","iconUrl":"string","tags":["string"],"devices":["string"],"languages":["string"],"socialLinks":[{"kind":"string","url":"string"}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","description":"string","genre":"string","rating":"everyone","iconUrl":"string","tags":["string"],"devices":["string"],"languages":["string"],"socialLinks":[{"kind":"string","url":"string"}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"name\":\"string\",\"description\":\"string\",\"genre\":\"string\",\"rating\":\"everyone\",\"iconUrl\":\"string\",\"tags\":[\"string\"],\"devices\":[\"string\"],\"languages\":[\"string\"],\"socialLinks\":[{\"kind\":\"string\",\"url\":\"string\"}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateworldexperience](https://crossly.net/docs/ref-updateworldexperience). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
