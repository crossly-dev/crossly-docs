<!-- Synced from https://crossly.net/docs/ref-getworldexperienceteam.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The team: owner, collaborators with roles (owner, admin, editor, scripter, builder, tester, analyst), your role and permissions, the plan cap.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperienceteam](https://crossly.net/docs/ref-getworldexperienceteam)**, the always-current version.

## The team: owner, collaborators with roles (owner, admin, editor, scripter, builder, tester, analyst), your role and permissions, the plan cap.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/team`** — The team: owner, collaborators with roles (owner, admin, editor, scripter, builder, tester, analyst), your role and permissions, the plan cap.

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
| `data.you` | object | yes |  |
| `data.you.role` | string | yes | One of: `editor` \| `owner` \| `admin` \| `scripter` \| `builder` \| `tester` \| `analyst`. |
| `data.you.permissions` | GetWorldExperienceTeamResponseDataYouPermissionsItem[] | yes |  |
| `data.owner` | object | yes |  |
| `data.owner.userId` | string | yes |  |
| `data.owner.handle` | string | no |  |
| `data.owner.displayName` | string | no |  |
| `data.owner.avatarUrl` | string | no |  |
| `data.owner.role` | string | yes | One of: `editor` \| `owner` \| `admin` \| `scripter` \| `builder` \| `tester` \| `analyst`. |
| `data.owner.status` | string | yes | One of: `active` \| `invited`. |
| `data.owner.invitedAt` | string | no |  |
| `data.owner.acceptedAt` | string | no |  |
| `data.collaborators` | CreateWorldExperienceCollaboratorResponseData[] | yes |  |
| `data.collaborators.userId` | string | yes |  |
| `data.collaborators.handle` | string | no |  |
| `data.collaborators.displayName` | string | no |  |
| `data.collaborators.avatarUrl` | string | no |  |
| `data.collaborators.role` | string | yes | One of: `editor` \| `owner` \| `admin` \| `scripter` \| `builder` \| `tester` \| `analyst`. |
| `data.collaborators.status` | string | yes | One of: `active` \| `invited`. |
| `data.collaborators.invitedAt` | string | no |  |
| `data.collaborators.acceptedAt` | string | no |  |
| `data.limit` | object | yes | The owner's plan cap (null = unlimited); invites count. |
| `data.limit.max` | number | no |  |
| `data.limit.used` | number | yes |  |

```json
{
  "data": {
    "you": {
      "role": "editor",
      "permissions": [
        "settings"
      ]
    },
    "owner": {
      "userId": "string",
      "handle": "string",
      "displayName": "string",
      "avatarUrl": "string",
      "role": "editor",
      "status": "active",
      "invitedAt": "string",
      "acceptedAt": "string"
    },
    "collaborators": [
      {
        "userId": "string",
        "handle": "string",
        "displayName": "string",
        "avatarUrl": "string",
        "role": "editor",
        "status": "active",
        "invitedAt": "string",
        "acceptedAt": "string"
      }
    ],
    "limit": {
      "max": 0,
      "used": 0
    }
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/team" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/team', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/team",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/team", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/team');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/team')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/team"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperienceteam](https://crossly.net/docs/ref-getworldexperienceteam). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
