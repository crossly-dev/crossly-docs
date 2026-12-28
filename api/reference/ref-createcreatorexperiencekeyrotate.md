<!-- Synced from https://crossly.net/docs/ref-createcreatorexperiencekeyrotate.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Rotate a key: a replacement with the same settings (its token shown ONCE); the old key keeps working for overlapHours (default 24, 0 = revoke now, max 168).

> Read this page on crossly.net: **[crossly.net/docs/ref-createcreatorexperiencekeyrotate](https://crossly.net/docs/ref-createcreatorexperiencekeyrotate)**, the always-current version.

## Rotate a key: a replacement with the same settings (its token shown ONCE); the old key keeps working for overlapHours (default 24, 0 = revoke now, max 168).

**`POST https://crossly.net/api/v1/creator/experience-keys/{id}/rotate`** — Rotate a key: a replacement with the same settings (its token shown ONCE); the old key keeps working for overlapHours (default 24, 0 = revoke now, max 168).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `overlapHours` | number | no |  |

```json
{
  "overlapHours": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.key` | object | yes |  |
| `data.key.id` | string | yes |  |
| `data.key.name` | string | yes |  |
| `data.key.prefix` | string | yes |  |
| `data.key.environment` | string | yes |  |
| `data.key.scopes` | string[] | yes |  |
| `data.key.experienceIds` | string[] | yes |  |
| `data.key.ipAllowlist` | string[] | yes |  |
| `data.key.expiresAt` | string | no |  |
| `data.key.lastUsedAt` | string | no |  |
| `data.key.lastUsedIp` | string | no |  |
| `data.key.rotatedFromId` | string | no |  |
| `data.key.createdAt` | string | yes |  |
| `data.token` | string | yes |  |
| `data.previous` | object | yes |  |
| `data.previous.id` | string | yes |  |
| `data.previous.name` | string | yes |  |
| `data.previous.prefix` | string | yes |  |
| `data.previous.environment` | string | yes |  |
| `data.previous.scopes` | string[] | yes |  |
| `data.previous.experienceIds` | string[] | yes |  |
| `data.previous.ipAllowlist` | string[] | yes |  |
| `data.previous.expiresAt` | string | no |  |
| `data.previous.lastUsedAt` | string | no |  |
| `data.previous.lastUsedIp` | string | no |  |
| `data.previous.rotatedFromId` | string | no |  |
| `data.previous.createdAt` | string | yes |  |

```json
{
  "data": {
    "key": {
      "id": "string",
      "name": "string",
      "prefix": "string",
      "environment": "string",
      "scopes": [
        "string"
      ],
      "experienceIds": [
        "string"
      ],
      "ipAllowlist": [
        "string"
      ],
      "expiresAt": "string",
      "lastUsedAt": "string",
      "lastUsedIp": "string",
      "rotatedFromId": "string",
      "createdAt": "string"
    },
    "token": "string",
    "previous": {
      "id": "string",
      "name": "string",
      "prefix": "string",
      "environment": "string",
      "scopes": [
        "string"
      ],
      "experienceIds": [
        "string"
      ],
      "ipAllowlist": [
        "string"
      ],
      "expiresAt": "string",
      "lastUsedAt": "string",
      "lastUsedIp": "string",
      "rotatedFromId": "string",
      "createdAt": "string"
    }
  }
}
```

**201** — Default Response

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.key` | object | no |  |
| `data.key.id` | string | no |  |
| `data.key.name` | string | no |  |
| `data.key.prefix` | string | no |  |
| `data.key.environment` | string | no |  |
| `data.key.scopes` | string[] | no |  |
| `data.key.experienceIds` | string[] | no |  |
| `data.key.ipAllowlist` | string[] | no |  |
| `data.key.expiresAt` | string | no |  |
| `data.key.lastUsedAt` | string | no |  |
| `data.key.lastUsedIp` | string | no |  |
| `data.key.rotatedFromId` | string | no |  |
| `data.key.createdAt` | string | no |  |
| `data.token` | string | no |  |
| `data.previous` | object | no |  |
| `data.previous.id` | string | no |  |
| `data.previous.name` | string | no |  |
| `data.previous.prefix` | string | no |  |
| `data.previous.environment` | string | no |  |
| `data.previous.scopes` | string[] | no |  |
| `data.previous.experienceIds` | string[] | no |  |
| `data.previous.ipAllowlist` | string[] | no |  |
| `data.previous.expiresAt` | string | no |  |
| `data.previous.lastUsedAt` | string | no |  |
| `data.previous.lastUsedIp` | string | no |  |
| `data.previous.rotatedFromId` | string | no |  |
| `data.previous.createdAt` | string | no |  |

```json
{
  "data": {
    "key": {
      "id": "string",
      "name": "string",
      "prefix": "string",
      "environment": "string",
      "scopes": [
        "string"
      ],
      "experienceIds": [
        "string"
      ],
      "ipAllowlist": [
        "string"
      ],
      "expiresAt": "string",
      "lastUsedAt": "string",
      "lastUsedIp": "string",
      "rotatedFromId": "string",
      "createdAt": "string"
    },
    "token": "string",
    "previous": {
      "id": "string",
      "name": "string",
      "prefix": "string",
      "environment": "string",
      "scopes": [
        "string"
      ],
      "experienceIds": [
        "string"
      ],
      "ipAllowlist": [
        "string"
      ],
      "expiresAt": "string",
      "lastUsedAt": "string",
      "lastUsedIp": "string",
      "rotatedFromId": "string",
      "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/creator/experience-keys/{id}/rotate" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"overlapHours":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/experience-keys/{id}/rotate', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"overlapHours":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/creator/experience-keys/{id}/rotate",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"overlapHours": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/creator/experience-keys/{id}/rotate", strings.NewReader(`{"overlapHours":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/experience-keys/{id}/rotate');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"overlapHours":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/creator/experience-keys/{id}/rotate')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"overlapHours":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/creator/experience-keys/{id}/rotate"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"overlapHours\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcreatorexperiencekeyrotate](https://crossly.net/docs/ref-createcreatorexperiencekeyrotate). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
