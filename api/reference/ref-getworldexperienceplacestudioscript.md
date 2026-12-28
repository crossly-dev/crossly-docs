<!-- Synced from https://crossly.net/docs/ref-getworldexperienceplacestudioscript.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A script's current source, your draft of it (if any, with whether someone committed since) and the lint of each.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperienceplacestudioscript](https://crossly.net/docs/ref-getworldexperienceplacestudioscript)**, the always-current version.

## A script's current source, your draft of it (if any, with whether someone committed since) and the lint of each.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/script`** — A script's current source, your draft of it (if any, with whether someone committed since) and the lint of each.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `placeId` | path | string | yes |  |
| `nodePath` | query | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.seq` | number | yes |  |
| `data.path` | string | yes |  |
| `data.nodeId` | string | yes |  |
| `data.class` | string | yes |  |
| `data.context` | string | yes | One of: `server` \| `client` \| `module`. |
| `data.source` | string | yes |  |
| `data.lint` | CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint[] | yes |  |
| `data.lint.rule` | string | yes |  |
| `data.lint.severity` | string | yes | One of: `error` \| `warning`. |
| `data.lint.message` | string | yes |  |
| `data.lint.fix` | string | no | What to do instead, in words. |
| `data.lint.from` | number | yes |  |
| `data.lint.to` | number | yes |  |
| `data.lint.line` | number | yes |  |
| `data.lint.column` | number | yes |  |
| `data.draft` | object | no |  |
| `data.draft.source` | string | yes |  |
| `data.draft.baseSource` | string | yes |  |
| `data.draft.stale` | boolean | yes |  |
| `data.draft.updatedAt` | string | yes |  |
| `data.draft.lint` | CreateWorldExperiencePlaceStudioScriptCommitResponseDataLint[] | yes |  |

```json
{
  "data": {
    "seq": 0,
    "path": "string",
    "nodeId": "string",
    "class": "string",
    "context": "server",
    "source": "string",
    "lint": [
      {
        "rule": "string",
        "severity": "error",
        "message": "string",
        "fix": "string",
        "from": 0,
        "to": 0,
        "line": 0,
        "column": 0
      }
    ],
    "draft": {
      "source": "string",
      "baseSource": "string",
      "stale": true,
      "updatedAt": "string",
      "lint": [
        {
          "rule": "string",
          "severity": "error",
          "message": "string",
          "fix": "string",
          "from": 0,
          "to": 0,
          "line": 0,
          "column": 0
        }
      ]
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/script?nodePath=<nodePath>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/script?nodePath=<nodePath>', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/script?nodePath=<nodePath>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/script?nodePath=<nodePath>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/script?nodePath=<nodePath>');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/script?nodePath=<nodePath>')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/script?nodePath=<nodePath>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperienceplacestudioscript](https://crossly.net/docs/ref-getworldexperienceplacestudioscript). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
