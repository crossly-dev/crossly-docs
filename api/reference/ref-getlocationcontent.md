<!-- Synced from https://crossly.net/docs/ref-getlocationcontent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get what is stored in one inventory location.

> Read this page on crossly.net: **[crossly.net/docs/ref-getlocationcontent](https://crossly.net/docs/ref-getlocationcontent)**, the always-current version.

## Get what is stored in one inventory location.

**`GET https://crossly.net/api/v1/locations/{id}/contents`** — Get what is stored in one inventory location.

The location, its `path` of codes from the root, its live `children`, the `items` whose location it is (with `quantity` and how many of their identified units sit elsewhere), the identified `units` placed there whose item lives elsewhere, and `fill` (used of capacity, null without a capacity). 404 for a location that is not yours.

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
| `data.location` | object | yes |  |
| `data.location.id` | string | yes |  |
| `data.location.storeId` | string | no |  |
| `data.location.parentId` | string | no |  |
| `data.location.kind` | string | yes | One of: `bin` \| `warehouse` \| `zone` \| `shelf`. |
| `data.location.code` | string | yes |  |
| `data.location.name` | string | no |  |
| `data.location.capacity` | number | no | Units it holds at most; null = no limit set. |
| `data.location.sortOrder` | number | yes |  |
| `data.location.archivedAt` | string | no |  |
| `data.location.itemCount` | number | yes | Items whose location this is. |
| `data.location.unitCount` | number | yes | Identified units placed here. |
| `data.location.used` | number | yes | Units here: the items' possession, plus placed units of items that live elsewhere. |
| `data.location.createdAt` | string | yes |  |
| `data.location.updatedAt` | string | yes |  |
| `data.path` | string[] | yes |  |
| `data.children` | ListLocationsItem[] | yes |  |
| `data.children.id` | string | yes |  |
| `data.children.storeId` | string | no |  |
| `data.children.parentId` | string | no |  |
| `data.children.kind` | string | yes | One of: `bin` \| `warehouse` \| `zone` \| `shelf`. |
| `data.children.code` | string | yes |  |
| `data.children.name` | string | no |  |
| `data.children.capacity` | number | no | Units it holds at most; null = no limit set. |
| `data.children.sortOrder` | number | yes |  |
| `data.children.archivedAt` | string | no |  |
| `data.children.itemCount` | number | yes | Items whose location this is. |
| `data.children.unitCount` | number | yes | Identified units placed here. |
| `data.children.used` | number | yes | Units here: the items' possession, plus placed units of items that live elsewhere. |
| `data.children.createdAt` | string | yes |  |
| `data.children.updatedAt` | string | yes |  |
| `data.items` | GetLocationContentResponseDataItems[] | yes |  |
| `data.items.id` | string | yes |  |
| `data.items.title` | string | no |  |
| `data.items.sku` | string | no |  |
| `data.items.imageUrl` | string | no |  |
| `data.items.quantity` | number | yes | Units possessed (inventory_items.quantity). |
| `data.items.quantityAvailable` | number | yes |  |
| `data.items.unitsElsewhere` | number | yes | Identified units of this item placed somewhere else. |
| `data.units` | GetLocationContentResponseDataUnits[] | yes |  |
| `data.units.id` | string | yes |  |
| `data.units.inventoryItemId` | string | yes |  |
| `data.units.title` | string | no |  |
| `data.units.sku` | string | no |  |
| `data.units.status` | string | yes |  |
| `data.fill` | object | no |  |
| `data.fill.used` | number | yes |  |
| `data.fill.capacity` | number | yes |  |
| `data.fill.ratio` | number | yes | used / capacity, 0..∞ (over 1 when overfilled). |
| `data.fill.percent` | number | yes | For a bar: 0..100. |
| `data.fill.state` | string | yes | One of: `ok` \| `full` \| `over` \| `near`. |
| `data.fill.free` | number | yes |  |

```json
{
  "data": {
    "location": {
      "id": "string",
      "storeId": "string",
      "parentId": "string",
      "kind": "bin",
      "code": "string",
      "name": "string",
      "capacity": 0,
      "sortOrder": 0,
      "archivedAt": "string",
      "itemCount": 0,
      "unitCount": 0,
      "used": 0,
      "createdAt": "string",
      "updatedAt": "string"
    },
    "path": [
      "string"
    ],
    "children": [
      {
        "id": "string",
        "storeId": "string",
        "parentId": "string",
        "kind": "bin",
        "code": "string",
        "name": "string",
        "capacity": 0,
        "sortOrder": 0,
        "archivedAt": "string",
        "itemCount": 0,
        "unitCount": 0,
        "used": 0,
        "createdAt": "string",
        "updatedAt": "string"
      }
    ],
    "items": [
      {
        "id": "string",
        "title": "string",
        "sku": "string",
        "imageUrl": "string",
        "quantity": 0,
        "quantityAvailable": 0,
        "unitsElsewhere": 0
      }
    ],
    "units": [
      {
        "id": "string",
        "inventoryItemId": "string",
        "title": "string",
        "sku": "string",
        "status": "string"
      }
    ],
    "fill": {
      "used": 0,
      "capacity": 0,
      "ratio": 0,
      "percent": 0,
      "state": "ok",
      "free": 0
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
curl -X GET "https://crossly.net/api/v1/locations/{id}/contents" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/locations/{id}/contents', {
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
    "https://crossly.net/api/v1/locations/{id}/contents",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/locations/{id}/contents", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/locations/{id}/contents');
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

uri = URI('https://crossly.net/api/v1/locations/{id}/contents')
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
    .uri(URI.create("https://crossly.net/api/v1/locations/{id}/contents"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getlocationcontent](https://crossly.net/docs/ref-getlocationcontent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
