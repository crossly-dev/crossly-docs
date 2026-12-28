<!-- Synced from https://crossly.net/docs/ref-createspatialsceneshopplace.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Place an inventory item in a section and display of your shop room.

> Read this page on crossly.net: **[crossly.net/docs/ref-createspatialsceneshopplace](https://crossly.net/docs/ref-createspatialsceneshopplace)**, the always-current version.

## Place an inventory item in a section and display of your shop room.

**`POST https://crossly.net/api/v1/spatial/scenes/{id}/shop/place`** — Place an inventory item in a section and display of your shop room.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sectionId` | string | yes |  |
| `containerKey` | string | yes |  |
| `containerIndex` | number | yes |  |
| `slotIndex` | number | yes |  |
| `inventoryItemId` | string | yes |  |
| `inventoryUnitId` | string | no |  |

```json
{
  "sectionId": "string",
  "containerKey": "string",
  "containerIndex": 0,
  "slotIndex": 0,
  "inventoryItemId": "string",
  "inventoryUnitId": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.sceneId` | string | yes |  |
| `data.inventoryItemId` | string | yes |  |
| `data.inventoryUnitId` | string | no |  |
| `data.slotIndex` | number | yes |  |
| `data.containerIndex` | number | yes |  |
| `data.pinned` | boolean | yes | False = placed by the automatic layout, not by a person. |
| `data.listingId` | string | no |  |
| `data.fixtureId` | string | yes |  |
| `data.unit` | number | yes |  |
| `data.slot` | number | yes |  |
| `data.itemId` | string | yes |  |
| `data.unitId` | string | no |  |

```json
{
  "data": {
    "sceneId": "string",
    "inventoryItemId": "string",
    "inventoryUnitId": "string",
    "slotIndex": 0,
    "containerIndex": 0,
    "pinned": true,
    "listingId": "string",
    "fixtureId": "string",
    "unit": 0,
    "slot": 0,
    "itemId": "string",
    "unitId": "string"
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
curl -X POST "https://crossly.net/api/v1/spatial/scenes/{id}/shop/place" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"sectionId":"string","containerKey":"string","containerIndex":0,"slotIndex":0,"inventoryItemId":"string","inventoryUnitId":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/scenes/{id}/shop/place', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"sectionId":"string","containerKey":"string","containerIndex":0,"slotIndex":0,"inventoryItemId":"string","inventoryUnitId":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/spatial/scenes/{id}/shop/place",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"sectionId": "string", "containerKey": "string", "containerIndex": 0, "slotIndex": 0, "inventoryItemId": "string", "inventoryUnitId": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/spatial/scenes/{id}/shop/place", strings.NewReader(`{"sectionId":"string","containerKey":"string","containerIndex":0,"slotIndex":0,"inventoryItemId":"string","inventoryUnitId":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/scenes/{id}/shop/place');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"sectionId":"string","containerKey":"string","containerIndex":0,"slotIndex":0,"inventoryItemId":"string","inventoryUnitId":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/spatial/scenes/{id}/shop/place')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"sectionId":"string","containerKey":"string","containerIndex":0,"slotIndex":0,"inventoryItemId":"string","inventoryUnitId":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/scenes/{id}/shop/place"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"sectionId\":\"string\",\"containerKey\":\"string\",\"containerIndex\":0,\"slotIndex\":0,\"inventoryItemId\":\"string\",\"inventoryUnitId\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createspatialsceneshopplace](https://crossly.net/docs/ref-createspatialsceneshopplace). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
