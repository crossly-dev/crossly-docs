<!-- Synced from https://crossly.net/docs/ref-getworldgamepackage.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One of your game packages with every version, its review state and decision note.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldgamepackage](https://crossly.net/docs/ref-getworldgamepackage)**, the always-current version.

## One of your game packages with every version, its review state and decision note.

**`GET https://crossly.net/api/v1/world/games/packages/{id}`** — One of your game packages with every version, its review state and decision note.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.stats` | object | no |  |
| `data.stats.days` | number | yes |  |
| `data.stats.players` | number | yes |  |
| `data.stats.rounds` | number | yes |  |
| `data.stats.placed` | number | yes |  |
| `data.stats.rewards` | GetWorldGamePackageResponseDataStatsRewards[] | yes |  |
| `data.stats.sales` | GetWorldGamePackageResponseDataStatsSales[] | yes |  |
| `data.stats.contests` | number | yes |  |
| `data.stats.returning` | number | yes |  |
| `data.stats.retention` | number | no |  |
| `data.stats.reports` | object | yes |  |
| `data.stats.stars` | object | yes | 1172 ratings: average stars (null before the first) and how many. |
| `data.id` | string | yes |  |
| `data.slug` | string | yes |  |
| `data.name` | string | yes |  |
| `data.designId` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.unpublishedAt` | string | no |  |
| `data.versions` | GetWorldGamePackageResponseDataVersions[] | yes |  |
| `data.versions.id` | string | yes |  |
| `data.versions.semver` | string | yes |  |
| `data.versions.state` | string | yes |  |
| `data.versions.note` | string | no |  |
| `data.versions.submittedAt` | string | yes |  |
| `data.versions.report` | object | yes |  |

```json
{
  "data": {
    "stats": {
      "days": 0,
      "players": 0,
      "rounds": 0,
      "placed": 0,
      "rewards": [
        {
          "rewardId": "string",
          "granted": 0
        }
      ],
      "sales": [
        {
          "itemId": "string",
          "sold": 0
        }
      ],
      "contests": 0,
      "returning": 0,
      "retention": 0,
      "reports": {
        "open": 0,
        "total": 0
      },
      "stars": {
        "average": 0,
        "count": 0
      }
    },
    "id": "string",
    "slug": "string",
    "name": "string",
    "designId": "string",
    "createdAt": "2024-01-01T00:00:00Z",
    "updatedAt": "2024-01-01T00:00:00Z",
    "unpublishedAt": "2024-01-01T00:00:00Z",
    "versions": [
      {
        "id": "string",
        "semver": "string",
        "state": "string",
        "note": "string",
        "submittedAt": "2024-01-01T00:00:00Z",
        "report": {}
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/world/games/packages/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/world/games/packages/{id}', {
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
    "https://crossly.net/api/v1/world/games/packages/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/world/games/packages/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/world/games/packages/{id}');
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

uri = URI('https://crossly.net/api/v1/world/games/packages/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/world/games/packages/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldgamepackage](https://crossly.net/docs/ref-getworldgamepackage). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
