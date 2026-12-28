<!-- Synced from https://crossly.net/docs/ref-createvariationgroupgeneratematrix.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Turn one listing into a variation group over up to three axes (Size × Color): each other cell is a listing you already have (listingId) or a new copy of this one with its own price, quantity and SKU.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvariationgroupgeneratematrix](https://crossly.net/docs/ref-createvariationgroupgeneratematrix)**, the always-current version.

## Turn one listing into a variation group over up to three axes (Size × Color): each other cell is a listing you already have (listingId) or a new copy of this one with its own price, quantity and SKU.

**`POST https://crossly.net/api/v1/variation-groups/generate-matrix`** — Turn one listing into a variation group over up to three axes (Size × Color): each other cell is a listing you already have (listingId) or a new copy of this one with its own price, quantity and SKU.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `sourceListingId` | string | yes |  |
| `axes` | CreateVariationGroupGenerateMatrixRequestAxes[] | yes |  |
| `axes.name` | string | yes |  |
| `axes.values` | string[] | yes |  |
| `sourceOptions` | object | yes |  |
| `cells` | CreateVariationGroupGenerateMatrixRequestCells[] | yes |  |
| `cells.options` | object | yes |  |
| `cells.listingId` | string | no |  |
| `cells.price` | number | no |  |
| `cells.quantity` | number | no |  |
| `cells.sku` | string | no |  |

```json
{
  "sourceListingId": "string",
  "axes": [
    {
      "name": "string",
      "values": [
        "string"
      ]
    }
  ],
  "sourceOptions": {},
  "cells": [
    {
      "options": {},
      "listingId": "string",
      "price": 0,
      "quantity": 0,
      "sku": "string"
    }
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.optionListingIds` | string[] | yes |  |
| `data.createdListingIds` | string[] | yes |  |
| `data.members` | CreateVariationGroupResponseDataMembers[] | yes |  |
| `data.members.listingId` | string | yes |  |
| `data.members.axisValue` | string | no |  |
| `data.members.options` | object | no | The member's value on every axis of a multi-axis group; null on a single-axis member. |
| `data.members.sortKey` | number | yes |  |
| `data.members.title` | string | no |  |
| `data.members.price` | string | no |  |
| `data.members.images` | string[] | no |  |
| `data.members.status` | string | yes |  |
| `data.members.sku` | string | no |  |
| `data.members.quantityAvailable` | number | yes |  |
| `data.rollup` | object | yes |  |
| `data.rollup.memberCount` | number | yes |  |
| `data.rollup.fromPriceCents` | number | no |  |
| `data.rollup.status` | string | yes |  |
| `data.rollup.availableUnits` | number | yes |  |
| `data.rollup.needsAttention` | number | yes |  |

```json
{
  "data": {
    "id": "string",
    "optionListingIds": [
      "string"
    ],
    "createdListingIds": [
      "string"
    ],
    "members": [
      {
        "listingId": "string",
        "axisValue": "string",
        "options": {},
        "sortKey": 0,
        "title": "string",
        "price": "string",
        "images": [
          "string"
        ],
        "status": "string",
        "sku": "string",
        "quantityAvailable": 0
      }
    ],
    "rollup": {
      "memberCount": 0,
      "fromPriceCents": 0,
      "status": "string",
      "availableUnits": 0,
      "needsAttention": 0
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
curl -X POST "https://crossly.net/api/v1/variation-groups/generate-matrix" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"sourceListingId":"string","axes":[{"name":"string","values":["string"]}],"sourceOptions":{},"cells":[{"options":{},"listingId":"string","price":0,"quantity":0,"sku":"string"}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/variation-groups/generate-matrix', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"sourceListingId":"string","axes":[{"name":"string","values":["string"]}],"sourceOptions":{},"cells":[{"options":{},"listingId":"string","price":0,"quantity":0,"sku":"string"}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/variation-groups/generate-matrix",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"sourceListingId": "string", "axes": [{"name": "string", "values": ["string"]}], "sourceOptions": {}, "cells": [{"options": {}, "listingId": "string", "price": 0, "quantity": 0, "sku": "string"}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/variation-groups/generate-matrix", strings.NewReader(`{"sourceListingId":"string","axes":[{"name":"string","values":["string"]}],"sourceOptions":{},"cells":[{"options":{},"listingId":"string","price":0,"quantity":0,"sku":"string"}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/variation-groups/generate-matrix');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"sourceListingId":"string","axes":[{"name":"string","values":["string"]}],"sourceOptions":{},"cells":[{"options":{},"listingId":"string","price":0,"quantity":0,"sku":"string"}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/variation-groups/generate-matrix')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"sourceListingId":"string","axes":[{"name":"string","values":["string"]}],"sourceOptions":{},"cells":[{"options":{},"listingId":"string","price":0,"quantity":0,"sku":"string"}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/variation-groups/generate-matrix"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"sourceListingId\":\"string\",\"axes\":[{\"name\":\"string\",\"values\":[\"string\"]}],\"sourceOptions\":{},\"cells\":[{\"options\":{},\"listingId\":\"string\",\"price\":0,\"quantity\":0,\"sku\":\"string\"}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvariationgroupgeneratematrix](https://crossly.net/docs/ref-createvariationgroupgeneratematrix). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
