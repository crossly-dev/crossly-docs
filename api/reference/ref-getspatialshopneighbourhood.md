<!-- Synced from https://crossly.net/docs/ref-getspatialshopneighbourhood.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Where your shop stands, and the district theme your stock fits.

> Read this page on crossly.net: **[crossly.net/docs/ref-getspatialshopneighbourhood](https://crossly.net/docs/ref-getspatialshopneighbourhood)**, the always-current version.

## Where your shop stands, and the district theme your stock fits.

**`GET https://crossly.net/api/v1/spatial/shop/neighbourhood`** — Where your shop stands, and the district theme your stock fits.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.shop` |  | yes |  |
| `data.home` |  | no |  |
| `data.suggested` | string | no | One of: `sneaker-row` \| `card-district` \| `vintage-alley` \| `vinyl-lane`. |
| `data.options` | ListNeighbourhoodsItem[] | yes |  |
| `data.options.slug` | string | yes | One of: `sneaker-row` \| `card-district` \| `vintage-alley` \| `vinyl-lane`. |
| `data.options.name` | string | yes |  |
| `data.options.tagline` | string | yes |  |
| `data.options.who` | string | yes |  |
| `data.options.anchor` | object | yes |  |
| `data.options.accent` | string | yes |  |
| `data.options.open` | boolean | yes | Open by the shared rule: NEIGHBOURHOOD_MIN_SHOPS businesses, or a street event on now. |
| `data.options.status` | string | yes | "Open - 7 shops" / "Opening soon - 2 of 6 shops". |
| `data.options.shops` | number | yes |  |
| `data.options.stallsToday` | number | yes |  |
| `data.options.openStalls` | number | yes |  |
| `data.options.minShops` | number | yes |  |
| `data.options.nextEvent` | object | no |  |
| `data.options.url` | string | yes | Where it is on the web (`/c/<slug>`); the app opens crossly.net + this. |

```json
{
  "data": {
    "shop": {},
    "home": {},
    "suggested": "sneaker-row",
    "options": [
      {
        "slug": "sneaker-row",
        "name": "string",
        "tagline": "string",
        "who": "string",
        "anchor": {
          "kind": "string",
          "label": "string"
        },
        "accent": "string",
        "open": true,
        "status": "string",
        "shops": 0,
        "stallsToday": 0,
        "openStalls": 0,
        "minShops": 0,
        "nextEvent": {
          "id": "string",
          "kind": "night_market",
          "live": true,
          "title": "string",
          "endsAt": "string",
          "startsAt": "string"
        },
        "url": "string"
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
curl -X GET "https://crossly.net/api/v1/spatial/shop/neighbourhood" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/shop/neighbourhood', {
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
    "https://crossly.net/api/v1/spatial/shop/neighbourhood",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/spatial/shop/neighbourhood", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/shop/neighbourhood');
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

uri = URI('https://crossly.net/api/v1/spatial/shop/neighbourhood')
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/shop/neighbourhood"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getspatialshopneighbourhood](https://crossly.net/docs/ref-getspatialshopneighbourhood). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
