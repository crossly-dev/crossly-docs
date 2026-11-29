<!-- Synced from https://crossly.net/docs/ref-updatespatialsceneshoplayout.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Save your shop room's sections and displays (validated server-side; the response is the stored layout).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatespatialsceneshoplayout](https://crossly.net/docs/ref-updatespatialsceneshoplayout)**, the always-current version.

## Save your shop room's sections and displays (validated server-side; the response is the stored layout).

**`PUT https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout`** — Save your shop room's sections and displays (validated server-side; the response is the stored layout).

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
| `data.v` | number | yes |  |
| `data.shell` | object | yes |  |
| `data.shell.size` | string | yes |  |
| `data.shell.ceiling` | number | yes |  |
| `data.sections` | UpdateSpatialSceneShopLayoutResponseDataSections[] | yes |  |
| `data.sections.id` | string | yes | Stable id, `[a-z0-9-]{1,16}`. Pins and signs key on it. |
| `data.sections.profile` | string | yes | The display apparatus: a space profile slug (`sneakers`, `cards_graded`, `*` …). |
| `data.sections.position` | number[] | no | Where the seller stood it. Absent = laid out automatically. |
| `data.sections.rotationY` | number | no |  |
| `data.sections.sign` | string | no | A sign over it, ≤ 40 chars. Absent = the profile's label. |
| `data.sections.hidden` | boolean | no | Shown to visitors? A hidden section keeps its stock off the floor. |
| `data.sections.units` | number | no | How many units (cases, bays, pages) it stands with, at least; absent = as many as its stock needs. Set from the showroom organizer so an empty display has slots to fill (shared showroom/). |

```json
{
  "data": {
    "v": 0,
    "shell": {
      "size": "standard",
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
        "units": 0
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X PUT "https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout', {
  method: 'PUT',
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
    "PUT",
    "https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout",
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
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

uri = URI('https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout')
req = Net::HTTP::Put.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/scenes/{id}/shop/layout"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PUT", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatespatialsceneshoplayout](https://crossly.net/docs/ref-updatespatialsceneshoplayout). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
