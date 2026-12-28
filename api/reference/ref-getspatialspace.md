<!-- Synced from https://crossly.net/docs/ref-getspatialspace.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The room catalogue: every space profile (what it holds, how it is sorted, its containers) and the warehouse units.

> Read this page on crossly.net: **[crossly.net/docs/ref-getspatialspace](https://crossly.net/docs/ref-getspatialspace)**, the always-current version.

## The room catalogue: every space profile (what it holds, how it is sorted, its containers) and the warehouse units.

**`GET https://crossly.net/api/v1/spatial/spaces`** — The room catalogue: every space profile (what it holds, how it is sorted, its containers) and the warehouse units.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.spaces` | GetSpatialSpaceResponseDataSpaces[] | yes |  |
| `data.spaces.categorySlug` | string | yes |  |
| `data.spaces.label` | string | yes |  |
| `data.spaces.tagline` | string | yes |  |
| `data.spaces.presentation` | string | yes | One of: `flat` \| `slabbed` \| `boxed` \| `cased` \| `spined` \| `hanging` \| `standing`. |
| `data.spaces.itemModel` | string | no | One of: `item-card` \| `item-card-slab` \| `item-comic` \| `item-comic-slab` \| `item-vinyl` \| `item-vinyl-disc` \| `item-funko-box` \| `item-lego-box` \| `item-minifig` \| `item-game-case` \| `item-book` \| `item-framed-print` \| `item-sneaker` \| `item-sneaker-court` \| `item-sneaker-high` \| `item-sneaker-canvas` \| `item-slide` \| `item-clog` \| `item-boot` \| `item-boot-chelsea` \| `item-boot-cowboy` \| `item-boot-shearling` \| `item-heel` \| `item-loafer` \| `item-oxford` \| `item-flat` \| `item-sandal` \| `item-cleat` \| `item-handbag` \| `item-bag-tote` \| `item-bag-crossbody` \| `item-bag-backpack` \| `item-bag-clutch` \| `item-watch` \| `item-watch-bracelet` \| `item-watch-tank` \| `item-watch-smart` \| `item-phone` \| `item-laptop` \| `item-console` \| `item-controller` \| `item-headphones` \| `item-camera` \| `item-tablet` \| `item-handheld` \| `item-mouse` \| `item-keyboard` \| `item-speaker` \| `item-earbuds` \| `item-tech-box`. |
| `data.spaces.containers` | object[] | yes |  |
| `data.spaces.itemSize` | object | yes | Fallback physical size of one item. Used when the catalog does not publish real dimensions for this product. See the module docblock: where the catalog knows, the catalog wins. |
| `data.spaces.facets` | GetSpatialSpaceResponseDataSpacesFacetsItem[] | yes |  |
| `data.spaces.gradedVariant` | string | no |  |
| `data.warehouseUnits` | GetSpatialSpaceResponseDataWarehouseUnits[] | yes |  |
| `data.warehouseUnits.key` | string | yes |  |
| `data.warehouseUnits.label` | string | yes |  |
| `data.warehouseUnits.model` | string | yes |  |
| `data.warehouseUnits.size` | object | yes | Fallback physical size of one item. Used when the catalog does not publish real dimensions for this product. See the module docblock: where the catalog knows, the catalog wins. |
| `data.warehouseUnits.segmentKind` | string | no | What this unit contributes to a location code. A rack contributes its number, a shelf its level. A zone contributes a letter. `null` means the unit is scenery and adds nothing — a workbench or a door is part of the room without being part of an address. One of: `bin` \| `zone` \| `level` \| `aisle` \| `bay`. |
| `data.warehouseUnits.capacity` | number | yes | How many children of the next level down it accepts. |

```json
{
  "data": {
    "spaces": [
      {
        "categorySlug": "string",
        "label": "string",
        "tagline": "string",
        "presentation": "flat",
        "itemModel": "item-card",
        "containers": [
          {}
        ],
        "itemSize": {
          "x": 0,
          "y": 0,
          "z": 0
        },
        "facets": [
          "condition"
        ],
        "gradedVariant": "string"
      }
    ],
    "warehouseUnits": [
      {
        "key": "string",
        "label": "string",
        "model": "string",
        "size": {
          "x": 0,
          "y": 0,
          "z": 0
        },
        "segmentKind": "bin",
        "capacity": 0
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
curl -X GET "https://crossly.net/api/v1/spatial/spaces" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/spaces', {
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
    "https://crossly.net/api/v1/spatial/spaces",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/spatial/spaces", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/spaces');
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

uri = URI('https://crossly.net/api/v1/spatial/spaces')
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/spaces"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getspatialspace](https://crossly.net/docs/ref-getspatialspace). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
