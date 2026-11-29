<!-- Synced from https://crossly.net/docs/ref-getshowroomcatalog.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Everything a showroom can be made of: fixture displays (kind, slots per unit), room sizes, themes, surfaces, shopfronts, facades, sign styles and fonts, window moods.

> Read this page on crossly.net: **[crossly.net/docs/ref-getshowroomcatalog](https://crossly.net/docs/ref-getshowroomcatalog)**, the always-current version.

## Everything a showroom can be made of: fixture displays (kind, slots per unit), room sizes, themes, surfaces, shopfronts, facades, sign styles and fonts, window moods.

**`GET https://crossly.net/api/v1/showroom/catalog`** — Everything a showroom can be made of: fixture displays (kind, slots per unit), room sizes, themes, surfaces, shopfronts, facades, sign styles and fonts, window moods.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.fixtures` | GetShowroomCatalogResponseDataFixtures[] | yes |  |
| `data.fixtures.display` | string | yes |  |
| `data.fixtures.label` | string | yes |  |
| `data.fixtures.tagline` | string | yes |  |
| `data.fixtures.type` | string | yes |  |
| `data.fixtures.slotsPerUnit` | number | yes |  |
| `data.fixtures.unitLabel` | string | yes |  |
| `data.fixtures.containerKey` | string | no |  |
| `data.fixtures.maxUnits` | number | yes |  |
| `data.sizes` | GetShowroomCatalogResponseDataSizes[] | yes |  |
| `data.sizes.value` | string | yes |  |
| `data.sizes.width` | number | no |  |
| `data.sizes.depth` | number | no |  |
| `data.themes` | string[] | yes |  |
| `data.surfaces` | string[] | yes |  |
| `data.shopfronts` | string[] | yes |  |
| `data.facades` | string[] | yes |  |
| `data.signStyles` | string[] | yes |  |
| `data.signFonts` | string[] | yes |  |
| `data.windowMoods` | string[] | yes |  |

```json
{
  "data": {
    "fixtures": [
      {
        "display": "string",
        "label": "string",
        "tagline": "string",
        "type": "table",
        "slotsPerUnit": 0,
        "unitLabel": "string",
        "containerKey": "string",
        "maxUnits": 0
      }
    ],
    "sizes": [
      {
        "value": "string",
        "width": 0,
        "depth": 0
      }
    ],
    "themes": [
      "string"
    ],
    "surfaces": [
      "string"
    ],
    "shopfronts": [
      "string"
    ],
    "facades": [
      "string"
    ],
    "signStyles": [
      "string"
    ],
    "signFonts": [
      "string"
    ],
    "windowMoods": [
      "string"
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
curl -X GET "https://crossly.net/api/v1/showroom/catalog" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/showroom/catalog', {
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
    "https://crossly.net/api/v1/showroom/catalog",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/showroom/catalog", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/showroom/catalog');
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

uri = URI('https://crossly.net/api/v1/showroom/catalog')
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
    .uri(URI.create("https://crossly.net/api/v1/showroom/catalog"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getshowroomcatalog](https://crossly.net/docs/ref-getshowroomcatalog). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
