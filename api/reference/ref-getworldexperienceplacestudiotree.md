<!-- Synced from https://crossly.net/docs/ref-getworldexperienceplacestudiotree.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The live instance tree (what every open Studio shows) by dotted path, depth levels down (default 3, max 12).

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperienceplacestudiotree](https://crossly.net/docs/ref-getworldexperienceplacestudiotree)**, the always-current version.

## The live instance tree (what every open Studio shows) by dotted path, depth levels down (default 3, max 12).

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/tree`** — The live instance tree (what every open Studio shows) by dotted path, depth levels down (default 3, max 12).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |
| `placeId` | path | string | yes |  |
| `nodePath` | query | string | no |  |
| `depth` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.root` | string | no |  |
| `data.depth` | number | yes |  |
| `data.nodes` | GetWorldExperiencePlaceStudioTreeResponseDataNodes[] | yes |  |
| `data.nodes.path` | string | yes |  |
| `data.nodes.id` | string | yes |  |
| `data.nodes.class` | string | yes |  |
| `data.nodes.name` | string | yes |  |
| `data.nodes.hiddenChildren` | number | yes | Children not listed because of `depth` (0 when every child is listed). |
| `data.nodes.children` | object[] | no |  |
| `data.nodes.sourceChars` | number | no | Scripts: the source length, so an agent knows what to read. |
| `data.nodes.tags` | string[] | no |  |
| `data.truncated` | boolean | yes | Stopped at MAX_TREE_NODES: ask again with a narrower path or smaller depth. |
| `data.total` | number | yes |  |
| `data.seq` | number | yes |  |
| `data.role` | string | yes | One of: `editor` \| `owner` \| `admin` \| `scripter` \| `builder` \| `tester` \| `analyst`. |

```json
{
  "data": {
    "root": "string",
    "depth": 0,
    "nodes": [
      {
        "path": "string",
        "id": "string",
        "class": "string",
        "name": "string",
        "hiddenChildren": 0,
        "children": [
          {}
        ],
        "sourceChars": 0,
        "tags": [
          "string"
        ]
      }
    ],
    "truncated": true,
    "total": 0,
    "seq": 0,
    "role": "editor"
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/tree" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/tree', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/tree",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/tree", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/tree');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/tree')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/places/{placeId}/studio/tree"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperienceplacestudiotree](https://crossly.net/docs/ref-getworldexperienceplacestudiotree). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
