<!-- Synced from https://crossly.net/docs/ref-createteamrole.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Save a custom team role: a name and the store permissions it holds.

> Read this page on crossly.net: **[crossly.net/docs/ref-createteamrole](https://crossly.net/docs/ref-createteamrole)**, the always-current version.

## Save a custom team role: a name and the store permissions it holds.

**`POST https://crossly.net/api/v1/team/roles`** — Save a custom team role: a name and the store permissions it holds.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `permissions` | string[] | yes |  |
| `description` | string | no |  |

```json
{
  "name": "string",
  "permissions": [
    "string"
  ],
  "description": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.propagated` | number | yes | Followers the edit rewrote, and any it could not (Atlas refused): those keep their old permissions. |
| `data.failed` | CreateTeamRoleResponseDataFailed[] | yes |  |
| `data.failed.memberId` | string | yes |  |
| `data.failed.storefrontId` | string | no |  |
| `data.failed.message` | string | yes |  |
| `data.following` | CreateTeamRoleResponseDataFollowing[] | yes | The grants following it that the caller may see (every one for the owner). |
| `data.following.memberId` | string | yes | The team member row id (the member page's id). |
| `data.following.memberUserId` | string | yes |  |
| `data.following.name` | string | yes |  |
| `data.following.storefrontId` | string | no |  |
| `data.following.key` | string | yes |  |
| `data.following.storeName` | string | yes |  |
| `data.following.overrides` | string[] | yes | What this grant holds on top of the role. |
| `data.canEdit` | boolean | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.description` | string | no |  |
| `data.permissions` | string[] | yes |  |
| `data.followers` | number | yes | Live store grants following it. |
| `data.summary` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |

```json
{
  "data": {
    "propagated": 0,
    "failed": [
      {
        "memberId": "string",
        "storefrontId": "string",
        "message": "string"
      }
    ],
    "following": [
      {
        "memberId": "string",
        "memberUserId": "string",
        "name": "string",
        "storefrontId": "string",
        "key": "string",
        "storeName": "string",
        "overrides": [
          "string"
        ]
      }
    ],
    "canEdit": true,
    "id": "string",
    "name": "string",
    "description": "string",
    "permissions": [
      "string"
    ],
    "followers": 0,
    "summary": "string",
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
curl -X POST "https://crossly.net/api/v1/team/roles" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","permissions":["string"],"description":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/team/roles', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","permissions":["string"],"description":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/team/roles",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "permissions": ["string"], "description": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/team/roles", strings.NewReader(`{"name":"string","permissions":["string"],"description":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/team/roles');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","permissions":["string"],"description":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/team/roles')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","permissions":["string"],"description":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/team/roles"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"permissions\":[\"string\"],\"description\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createteamrole](https://crossly.net/docs/ref-createteamrole). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
