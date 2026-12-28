<!-- Synced from https://crossly.net/docs/ref-createcreatorexperiencekey.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Issue an experience API key for a back-end or CI: name, creator scopes (worlds:*, items:write — only ones your token holds), an IP allowlist (CIDRs; 0.0.0.0/0 + ::/0 for anywhere), optional experienceIds and expiresInDays. The token is in the response ONCE.

> Read this page on crossly.net: **[crossly.net/docs/ref-createcreatorexperiencekey](https://crossly.net/docs/ref-createcreatorexperiencekey)**, the always-current version.

## Issue an experience API key for a back-end or CI: name, creator scopes (worlds:*, items:write — only ones your token holds), an IP allowlist (CIDRs; 0.0.0.0/0 + ::/0 for anywhere), optional experienceIds and expiresInDays. The token is in the response ONCE.

**`POST https://crossly.net/api/v1/creator/experience-keys`** — Issue an experience API key for a back-end or CI: name, creator scopes (worlds:*, items:write — only ones your token holds), an IP allowlist (CIDRs; 0.0.0.0/0 + ::/0 for anywhere), optional experienceIds and expiresInDays. The token is in the response ONCE.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `scopes` | string[] | yes |  |
| `ipAllowlist` | string[] | yes |  |
| `experienceIds` | string[] | no |  |
| `environment` | string | no | One of: `live` \| `test`. |
| `expiresInDays` | number | no |  |

```json
{
  "name": "string",
  "scopes": [
    "string"
  ],
  "ipAllowlist": [
    "string"
  ],
  "experienceIds": [
    "string"
  ],
  "environment": "live",
  "expiresInDays": 0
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
    "token": "string"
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
    "token": "string"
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
curl -X POST "https://crossly.net/api/v1/creator/experience-keys" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","scopes":["string"],"ipAllowlist":["string"],"experienceIds":["string"],"environment":"live","expiresInDays":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/creator/experience-keys', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","scopes":["string"],"ipAllowlist":["string"],"experienceIds":["string"],"environment":"live","expiresInDays":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/creator/experience-keys",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "scopes": ["string"], "ipAllowlist": ["string"], "experienceIds": ["string"], "environment": "live", "expiresInDays": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/creator/experience-keys", strings.NewReader(`{"name":"string","scopes":["string"],"ipAllowlist":["string"],"experienceIds":["string"],"environment":"live","expiresInDays":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/creator/experience-keys');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","scopes":["string"],"ipAllowlist":["string"],"experienceIds":["string"],"environment":"live","expiresInDays":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/creator/experience-keys')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","scopes":["string"],"ipAllowlist":["string"],"experienceIds":["string"],"environment":"live","expiresInDays":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/creator/experience-keys"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"scopes\":[\"string\"],\"ipAllowlist\":[\"string\"],\"experienceIds\":[\"string\"],\"environment\":\"live\",\"expiresInDays\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcreatorexperiencekey](https://crossly.net/docs/ref-createcreatorexperiencekey). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
