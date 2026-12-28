<!-- Synced from https://crossly.net/docs/ref-createworldexperienceplacecheck.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Run the publish checks (script lint, budgets, shop-object listings) on a project. Writes nothing.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperienceplacecheck](https://crossly.net/docs/ref-createworldexperienceplacecheck)**, the always-current version.

## Run the publish checks (script lint, budgets, shop-object listings) on a project. Writes nothing.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/checks`** — Run the publish checks (script lint, budgets, shop-object listings) on a project. Writes nothing.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `placeId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `project` |  | yes |  |

```json
{
  "project": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.scriptsFingerprint` | string | yes |  |
| `data.sells` | boolean | yes | Shop objects present (the money review step applies). |
| `data.listingIds` | string[] | yes | The shop slugs bound to this seller's live listings (discovery/placements.ts records them per version). |
| `data.problems` | CreateWorldExperiencePlaceCheckResponseDataProblems[] | yes |  |
| `data.problems.id` | string | yes |  |
| `data.problems.severity` | string | yes | One of: `error` \| `warning`. |
| `data.problems.source` | string | yes | One of: `settings` \| `budget` \| `place` \| `script` \| `commerce` \| `ui`. |
| `data.problems.message` | string | yes |  |
| `data.problems.fix` | string | no |  |
| `data.problems.path` | string | no | Dotted instance path the problem is about ("ServerScripts.Main"). |
| `data.problems.rule` | string | no |  |
| `data.problems.line` | number | no |  |
| `data.problems.column` | number | no |  |
| `data.blocking` | number | yes |  |
| `data.warnings` | number | yes |  |
| `data.budgets` | object | no |  |
| `data.budgets.instances` | number | yes |  |
| `data.budgets.parts` | number | yes |  |
| `data.budgets.meshParts` | number | yes |  |
| `data.budgets.tris` | number | yes |  |
| `data.budgets.draws` | number | yes |  |
| `data.budgets.lights` | number | yes |  |
| `data.budgets.scripts` | number | yes |  |
| `data.budgets.sounds` | number | yes |  |
| `data.budgets.guiObjects` | number | yes |  |
| `data.budgets.terrainChunks` | number | no | TerrainChunks (their triangles and region draws are in tris/draws). |

```json
{
  "data": {
    "scriptsFingerprint": "string",
    "sells": true,
    "listingIds": [
      "string"
    ],
    "problems": [
      {
        "id": "string",
        "severity": "error",
        "source": "settings",
        "message": "string",
        "fix": "string",
        "path": "string",
        "rule": "string",
        "line": 0,
        "column": 0
      }
    ],
    "blocking": 0,
    "warnings": 0,
    "budgets": {
      "instances": 0,
      "parts": 0,
      "meshParts": 0,
      "tris": 0,
      "draws": 0,
      "lights": 0,
      "scripts": 0,
      "sounds": 0,
      "guiObjects": 0,
      "terrainChunks": 0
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/checks" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"project":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/checks', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"project":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/checks",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"project": {}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/checks", strings.NewReader(`{"project":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/checks');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"project":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/checks')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"project":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/checks"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"project\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperienceplacecheck](https://crossly.net/docs/ref-createworldexperienceplacecheck). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
