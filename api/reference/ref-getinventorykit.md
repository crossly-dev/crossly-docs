<!-- Synced from https://crossly.net/docs/ref-getinventorykit.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get an inventory kit's contents.

> Read this page on crossly.net: **[crossly.net/docs/ref-getinventorykit](https://crossly.net/docs/ref-getinventorykit)**, the always-current version.

## Get an inventory kit's contents.

**`GET https://crossly.net/api/v1/inventory/{id}/kit`** — Get an inventory kit's contents.

A kit is an inventory item made of other items (a card lot, a gift set, a multi-pack). `isKit` says whether this item is one; `components` lists each item with its `qty` per kit, its `available` stock, the `kitsPossible` it alone allows and whether it is the `limiting` one. `available` is the number of complete kits the components make: what every marketplace the kit is listed on advertises. A plain item returns `isKit: false` and no components. 404 when the item is not yours.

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
| `data.inventoryItemId` | string | yes |  |
| `data.isKit` | boolean | yes |  |
| `data.available` | number | yes | Complete kits the components can make now: what every channel the kit is listed on advertises. |
| `data.components` | GetInventoryKitResponseDataComponents[] | yes |  |
| `data.components.componentItemId` | string | yes |  |
| `data.components.qty` | number | yes |  |
| `data.components.title` | string | yes |  |
| `data.components.sku` | string | no |  |
| `data.components.image` | string | no |  |
| `data.components.available` | number | yes | The component's available units now. |
| `data.components.kitsPossible` | number | yes | Complete kits this component alone could make (floor(available / qty)). |
| `data.components.limiting` | boolean | yes | True for the component that limits the kit. |

```json
{
  "data": {
    "inventoryItemId": "string",
    "isKit": true,
    "available": 0,
    "components": [
      {
        "componentItemId": "string",
        "qty": 0,
        "title": "string",
        "sku": "string",
        "image": "string",
        "available": 0,
        "kitsPossible": 0,
        "limiting": true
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
curl -X GET "https://crossly.net/api/v1/inventory/{id}/kit" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/inventory/{id}/kit', {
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
    "https://crossly.net/api/v1/inventory/{id}/kit",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/inventory/{id}/kit", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/inventory/{id}/kit');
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

uri = URI('https://crossly.net/api/v1/inventory/{id}/kit')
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
    .uri(URI.create("https://crossly.net/api/v1/inventory/{id}/kit"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getinventorykit](https://crossly.net/docs/ref-getinventorykit). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
