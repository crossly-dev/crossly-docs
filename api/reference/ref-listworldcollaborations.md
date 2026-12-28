<!-- Synced from https://crossly.net/docs/ref-listworldcollaborations.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Experiences you are invited to or work on, with your role.

> Read this page on crossly.net: **[crossly.net/docs/ref-listworldcollaborations](https://crossly.net/docs/ref-listworldcollaborations)**, the always-current version.

## Experiences you are invited to or work on, with your role.

**`GET https://crossly.net/api/v1/worlds/collaborations`** — Experiences you are invited to or work on, with your role.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListWorldCollaborationsItem[] | yes | The rows. |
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
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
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
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/worlds/collaborations" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/collaborations', {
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
    "https://crossly.net/api/v1/worlds/collaborations",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/collaborations", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/collaborations');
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

uri = URI('https://crossly.net/api/v1/worlds/collaborations')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/collaborations"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listworldcollaborations](https://crossly.net/docs/ref-listworldcollaborations). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
