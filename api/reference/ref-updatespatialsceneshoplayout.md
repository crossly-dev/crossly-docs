<!-- Synced from https://crossly.net/docs/ref-updatespatialsceneshoplayout.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Save your shop room's sections and displays (validated server-side; the response is the stored layout).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatespatialsceneshoplayout](https://crossly.net/docs/ref-updatespatialsceneshoplayout)**, the always-current version.

## Save your shop room's sections and displays (validated server-side; the response is the stored layout).

**`PUT https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout`** — Save your shop room's sections and displays (validated server-side; the response is the stored layout).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `layout` |  | yes |  |

```json
{
  "layout": {}
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.v` | number | yes |  |
| `data.shell` | object | yes |  |
| `data.shell.size` | string | yes | One of: `auto` \| `standard` \| `large` \| `compact` \| `flagship`. |
| `data.shell.ceiling` | number | yes |  |
| `data.sections` | UpdateSpatialSceneShopLayoutResponseDataSections[] | yes |  |
| `data.sections.id` | string | yes | Stable id, `[a-z0-9-]{1,16}`. Pins and signs key on it. |
| `data.sections.profile` | string | yes | The display apparatus: a space profile slug (`sneakers`, `cards_graded`, `*` …). |
| `data.sections.position` | number[] | no | Where the seller stood it. Absent = laid out automatically. |
| `data.sections.rotationY` | number | no |  |
| `data.sections.sign` | string | no | A sign over it, ≤ 40 chars. Absent = the profile's label. |
| `data.sections.hidden` | boolean | no | Shown to visitors? A hidden section keeps its stock off the floor. |
| `data.sections.units` | number | no | How many units (cases, bays, pages) it stands with, at least; absent = as many as its stock needs. Set from the showroom organizer so an empty display has slots to fill (shared showroom/). |
| `data.sections.holder` | string | no | The holder model it stands as (showroom/fixtures.ts FIXTURE_HOLDERS); absent = its type's free holder. |

```json
{
  "data": {
    "v": 0,
    "shell": {
      "size": "auto",
      "ceiling": 0
    },
    "sections": [
      {
        "id": "string",
        "profile": "string",
        "position": [
          0
        ],
        "rotationY": 0,
        "sign": "string",
        "hidden": true,
        "units": 0,
        "holder": "string"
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
curl -X PUT "https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"layout":{}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"layout":{}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"layout": {}},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout", strings.NewReader(`{"layout":{}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"layout":{}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"layout":{}}'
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"layout\":{}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatespatialsceneshoplayout](https://crossly.net/docs/ref-updatespatialsceneshoplayout). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
