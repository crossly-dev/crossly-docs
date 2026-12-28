<!-- Synced from https://crossly.net/docs/ref-createworldexperienceplacetest.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Cloud playtest: a private test version from the saved draft, joined on a fleet server (owner only, never live). 202 while it boots.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperienceplacetest](https://crossly.net/docs/ref-createworldexperienceplacetest)**, the always-current version.

## Cloud playtest: a private test version from the saved draft, joined on a fleet server (owner only, never live). 202 while it boots.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/test`** — Cloud playtest: a private test version from the saved draft, joined on a fleet server (owner only, never live). 202 while it boots.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `placeId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.version` | object | yes |  |
| `data.version.id` | string | yes |  |
| `data.version.placeId` | string | yes |  |
| `data.version.number` | number | yes |  |
| `data.version.bundleSha256` | string | yes |  |
| `data.version.bundleBytes` | number | yes |  |
| `data.version.notes` | string | yes |  |
| `data.version.current` | boolean | yes |  |
| `data.version.kind` | string | yes | 'release' \| 'test' (cloud playtest, never current). |
| `data.version.clientScripts` | string | yes | 'none' \| 'optional' \| 'required': whether a client must run LocalScripts to play it (03 §3.2). |
| `data.version.createdAt` | string | yes |  |
| `data.join` | object | yes |  |
| `data.join.status` | string | yes |  |
| `data.join.serverId` | string | yes |  |
| `data.join.experienceId` | string | yes |  |
| `data.join.placeId` | string | yes |  |
| `data.join.region` | string | yes |  |
| `data.join.url` | string | no |  |
| `data.join.ticket` | string | no |  |
| `data.join.ticketExpiresAt` | string | no |  |
| `data.join.protocolVersion` | number | no |  |
| `data.join.subprotocol` | string | no |  |
| `data.join.reason` | string | yes |  |
| `data.join.retryAfterMs` | number | no |  |

```json
{
  "data": {
    "version": {
      "id": "string",
      "placeId": "string",
      "number": 0,
      "bundleSha256": "string",
      "bundleBytes": 0,
      "notes": "string",
      "current": true,
      "kind": "string",
      "clientScripts": "string",
      "createdAt": "string"
    },
    "join": {
      "status": "string",
      "serverId": "string",
      "experienceId": "string",
      "placeId": "string",
      "region": "string",
      "url": "string",
      "ticket": "string",
      "ticketExpiresAt": "string",
      "protocolVersion": 0,
      "subprotocol": "string",
      "reason": "string",
      "retryAfterMs": 0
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/test" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/test', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/test",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/test", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/test');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/test')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/test"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperienceplacetest](https://crossly.net/docs/ref-createworldexperienceplacetest). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
