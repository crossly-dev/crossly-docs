<!-- Synced from https://crossly.net/docs/ref-getworldexperienceplacestudioproblem.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The publish checks on the place as the live session holds it: script lint, budgets per device, settings, shop listings, Toolbox licences. publishable = no errors.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperienceplacestudioproblem](https://crossly.net/docs/ref-getworldexperienceplacestudioproblem)**, the always-current version.

## The publish checks on the place as the live session holds it: script lint, budgets per device, settings, shop listings, Toolbox licences. publishable = no errors.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/problems`** — The publish checks on the place as the live session holds it: script lint, budgets per device, settings, shop listings, Toolbox licences. publishable = no errors.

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
| `data.seq` | number | yes |  |
| `data.blocking` | number | yes |  |
| `data.warnings` | number | yes |  |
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
| `data.sells` | boolean | yes |  |
| `data.publishable` | boolean | yes |  |

```json
{
  "data": {
    "seq": 0,
    "blocking": 0,
    "warnings": 0,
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
    },
    "sells": true,
    "publishable": true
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/problems" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/problems', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/problems",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/problems", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/problems');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/problems')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/problems"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperienceplacestudioproblem](https://crossly.net/docs/ref-getworldexperienceplacestudioproblem). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
