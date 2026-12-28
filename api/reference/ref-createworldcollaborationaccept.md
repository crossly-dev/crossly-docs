<!-- Synced from https://crossly.net/docs/ref-createworldcollaborationaccept.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Accept an invitation.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldcollaborationaccept](https://crossly.net/docs/ref-createworldcollaborationaccept)**, the always-current version.

## Accept an invitation.

**`POST https://crossly.net/api/v1/worlds/collaborations/{experienceId}/accept`** — Accept an invitation.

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
| `data.experience` | object | yes |  |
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
| `data.role` | string | yes | One of: `editor` \| `admin` \| `scripter` \| `builder` \| `tester` \| `analyst`. |
| `data.status` | string | yes | One of: `active` \| `invited`. |
| `data.invitedBy` | object | no |  |
| `data.invitedBy.displayName` | string | no |  |
| `data.invitedBy.userId` | string | yes |  |
| `data.invitedBy.handle` | string | no |  |
| `data.invitedAt` | string | yes |  |

```json
{
  "data": {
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
      "updatedAt": "string"
    },
    "role": "editor",
    "status": "active",
    "invitedBy": {
      "displayName": "string",
      "userId": "string",
      "handle": "string"
    },
    "invitedAt": "string"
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
curl -X POST "https://crossly.net/api/v1/worlds/collaborations/{experienceId}/accept" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/collaborations/{experienceId}/accept', {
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
    "https://crossly.net/api/v1/worlds/collaborations/{experienceId}/accept",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/collaborations/{experienceId}/accept", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/collaborations/{experienceId}/accept');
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

uri = URI('https://crossly.net/api/v1/worlds/collaborations/{experienceId}/accept')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/collaborations/{experienceId}/accept"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldcollaborationaccept](https://crossly.net/docs/ref-createworldcollaborationaccept). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
