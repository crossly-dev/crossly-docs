<!-- Synced from https://crossly.net/docs/ref-createworldexperienceplace.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Add a place (at most 10 per experience in P1).

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperienceplace](https://crossly.net/docs/ref-createworldexperienceplace)**, the always-current version.

## Add a place (at most 10 per experience in P1).

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/places`** — Add a place (at most 10 per experience in P1).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | no |  |
| `maxPlayers` | number | no |  |
| `fillTargetPct` | number | no |  |
| `socialSlots` | number | no |  |
| `emptyShutdownS` | number | no |  |

```json
{
  "name": "string",
  "maxPlayers": 0,
  "fillTargetPct": 0,
  "socialSlots": 0,
  "emptyShutdownS": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.experienceId` | string | yes |  |
| `data.name` | string | yes |  |
| `data.isStart` | boolean | yes |  |
| `data.maxPlayers` | number | yes |  |
| `data.fillTargetPct` | number | yes |  |
| `data.socialSlots` | number | yes |  |
| `data.emptyShutdownS` | number | yes |  |
| `data.currentVersionId` | string | no |  |
| `data.rolloutVersionId` | string | no | Staged rollout: this share of new joins lands on rolloutVersionId. |
| `data.rolloutPercent` | number | yes |  |
| `data.createdAt` | string | yes |  |

```json
{
  "data": {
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","maxPlayers":0,"fillTargetPct":0,"socialSlots":0,"emptyShutdownS":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","maxPlayers":0,"fillTargetPct":0,"socialSlots":0,"emptyShutdownS":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "maxPlayers": 0, "fillTargetPct": 0, "socialSlots": 0, "emptyShutdownS": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places", strings.NewReader(`{"name":"string","maxPlayers":0,"fillTargetPct":0,"socialSlots":0,"emptyShutdownS":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/places');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","maxPlayers":0,"fillTargetPct":0,"socialSlots":0,"emptyShutdownS":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","maxPlayers":0,"fillTargetPct":0,"socialSlots":0,"emptyShutdownS":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/places"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"maxPlayers\":0,\"fillTargetPct\":0,\"socialSlots\":0,\"emptyShutdownS\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperienceplace](https://crossly.net/docs/ref-createworldexperienceplace). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
