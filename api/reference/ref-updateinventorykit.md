<!-- Synced from https://crossly.net/docs/ref-updateinventorykit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set an inventory kit's contents.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateinventorykit](https://crossly.net/docs/ref-updateinventorykit)**, the always-current version.

## Set an inventory kit's contents.

**`PUT https://crossly.net/api/v1/inventory/{id}/kit`** — Set an inventory kit's contents.

Send `components`: `[{ componentItemId, qty }]`, the full contents (qty = units of that item one kit uses). The item becomes a kit; an empty list makes it a plain item again. Returns the kit (`kit`, as GET /v1/inventory/:id/kit) and, when its count changed and was pushed to its marketplaces, `cascade`. 400 `inventory_kit_self` (a kit cannot contain itself), `inventory_kit_duplicate`, `inventory_kit_qty`, `inventory_kit_too_many`, `inventory_kit_nested` (a kit inside a kit, or this item is already in a kit), `inventory_kit_component_not_found`. A kit's stock cannot be adjusted directly: `inventory_kit_stock_derived`.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `components` | UpdateInventoryKitRequestComponents[] | yes | The full contents; an empty list turns the item back into a plain item. |
| `components.componentItemId` | string | yes |  |
| `components.qty` | number | yes |  |
| `syncMarketplaces` | boolean | no | Push the kit's new count to the marketplaces it is listed on. Default true. |

```json
{
  "components": [
    {
      "componentItemId": "string",
      "qty": 0
    }
  ],
  "syncMarketplaces": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.kit` | object | yes |  |
| `data.kit.inventoryItemId` | string | yes |  |
| `data.kit.isKit` | boolean | yes |  |
| `data.kit.available` | number | yes | Complete kits the components can make now: what every channel the kit is listed on advertises. |
| `data.kit.components` | object[] | yes |  |
| `data.cascade` | object | no |  |
| `data.cascade.syncedPlatforms` | string[] | no |  |
| `data.cascade.relistPlatforms` | string[] | no |  |
| `data.cascade.restockPromptsCreated` | number | no |  |
| `data.cascade.restockPromptIds` | string[] | no |  |
| `data.cascade.reactivateJobs` | number | no |  |
| `data.cascade.bulkJobId` | string | no |  |
| `data.cascade.failed` | boolean | no |  |
| `data.cascade.error` | string | no |  |

```json
{
  "data": {
    "kit": {
      "inventoryItemId": "string",
      "isKit": true,
      "available": 0,
      "components": [
        {}
      ]
    },
    "cascade": {
      "syncedPlatforms": [
        "string"
      ],
      "relistPlatforms": [
        "string"
      ],
      "restockPromptsCreated": 0,
      "restockPromptIds": [
        "string"
      ],
      "reactivateJobs": 0,
      "bulkJobId": "string",
      "failed": true,
      "error": "string"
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
curl -X PUT "https://crossly.net/api/v1/inventory/{id}/kit" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"components":[{"componentItemId":"string","qty":0}],"syncMarketplaces":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/{id}/kit', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"components":[{"componentItemId":"string","qty":0}],"syncMarketplaces":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/inventory/{id}/kit",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"components": [{"componentItemId": "string", "qty": 0}], "syncMarketplaces": True},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/inventory/{id}/kit", strings.NewReader(`{"components":[{"componentItemId":"string","qty":0}],"syncMarketplaces":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/{id}/kit');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"components":[{"componentItemId":"string","qty":0}],"syncMarketplaces":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/inventory/{id}/kit')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"components":[{"componentItemId":"string","qty":0}],"syncMarketplaces":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/{id}/kit"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"components\":[{\"componentItemId\":\"string\",\"qty\":0}],\"syncMarketplaces\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateinventorykit](https://crossly.net/docs/ref-updateinventorykit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
