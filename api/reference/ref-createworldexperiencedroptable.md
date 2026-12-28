<!-- Synced from https://crossly.net/docs/ref-createworldexperiencedroptable.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Declare a drop table for a paid random item: cosmetic or in-experience outcomes only. Crossly pre-simulates and hashes it.

> Read this page on crossly.net: **[crossly.net/docs/ref-createworldexperiencedroptable](https://crossly.net/docs/ref-createworldexperiencedroptable)**, the always-current version.

## Declare a drop table for a paid random item: cosmetic or in-experience outcomes only. Crossly pre-simulates and hashes it.

**`POST https://crossly.net/api/v1/worlds/experiences/{experienceId}/drop-tables`** — Declare a drop table for a paid random item: cosmetic or in-experience outcomes only. Crossly pre-simulates and hashes it.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `name` | string | yes |  |
| `entries` | object[] | yes |  |

```json
{
  "name": "string",
  "entries": [
    {}
  ]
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
| `data.tableHash` | string | yes |  |
| `data.reviewState` | string | yes |  |
| `data.reviewNote` | string | no |  |
| `data.odds` | ListWorldExperienceDropTablesItemOdds[] | yes |  |
| `data.odds.id` | string | yes |  |
| `data.odds.name` | string | yes |  |
| `data.odds.kind` | string | yes |  |
| `data.odds.rarity` | string | no |  |
| `data.odds.weight` | number | yes |  |
| `data.odds.probability` | number | yes |  |
| `data.odds.percent` | string | yes |  |
| `data.simulation` | object | yes |  |
| `data.simulation.draws` | number | yes |  |
| `data.simulation.seed` | number | yes |  |
| `data.simulation.maxZ` | number | yes |  |
| `data.simulation.passed` | boolean | yes |  |
| `data.simulation.counts` | object | yes |  |
| `data.createdAt` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "experienceId": "string",
    "name": "string",
    "tableHash": "string",
    "reviewState": "string",
    "reviewNote": "string",
    "odds": [
      {
        "id": "string",
        "name": "string",
        "kind": "string",
        "rarity": "string",
        "weight": 0,
        "probability": 0,
        "percent": "string"
      }
    ],
    "simulation": {
      "draws": 0,
      "seed": 0,
      "maxZ": 0,
      "passed": true,
      "counts": {}
    },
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
curl -X POST "https://crossly.net/api/v1/worlds/experiences/{experienceId}/drop-tables" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"name":"string","entries":[{}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/drop-tables', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"name":"string","entries":[{}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/drop-tables",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"name": "string", "entries": [{}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/drop-tables", strings.NewReader(`{"name":"string","entries":[{}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/drop-tables');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"name":"string","entries":[{}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/drop-tables')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"name":"string","entries":[{}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/drop-tables"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"name\":\"string\",\"entries\":[{}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createworldexperiencedroptable](https://crossly.net/docs/ref-createworldexperiencedroptable). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
