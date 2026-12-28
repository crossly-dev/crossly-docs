<!-- Synced from https://crossly.net/docs/ref-updateshowroom3.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Apply ops to one showroom in order, all or nothing (the same ops as PATCH /api/v1/showroom).

> Read this page on crossly.net: **[crossly.net/docs/ref-updateshowroom3](https://crossly.net/docs/ref-updateshowroom3)**, the always-current version.

## Apply ops to one showroom in order, all or nothing (the same ops as PATCH /api/v1/showroom).

**`PATCH https://crossly.net/api/v1/showrooms/{id}`** — Apply ops to one showroom in order, all or nothing (the same ops as PATCH /api/v1/showroom).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `storefrontId` | query | string | no | Which store (else X-Storefront-Id, else your default store). |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `ops` | UpdateShowroom2RequestOpsItem[] | yes |  |
| `ops.fixtureId` | string | no |  |
| `ops.unit` | number | no |  |
| `ops.slot` | number | no |  |
| `ops.itemId` | string | no |  |
| `ops.op` | string | yes |  |
| `ops.replace` | boolean | no |  |
| `ops.unitId` | string | no |  |
| `ops.filter` | object | no |  |
| `ops.sort` | object | no |  |
| `ops.mode` | string | no | One of: `replace` \| `append`. |
| `ops.by` | string | no | One of: `age` \| `value` \| `title` \| `price`. |
| `ops.dir` | string | no | One of: `asc` \| `desc`. |
| `ops.fixture` | object | no |  |
| `ops.patch` | object | no |  |
| `ops.room` | object | no |  |
| `ops.settings` | object | no |  |
| `expectedVersion` | string | no |  |

```json
{
  "ops": [
    {
      "fixtureId": "string",
      "unit": 0,
      "slot": 0,
      "itemId": "string",
      "op": "string",
      "replace": true,
      "unitId": "string",
      "filter": {},
      "sort": {},
      "mode": "replace",
      "by": "age",
      "dir": "asc",
      "fixture": {},
      "patch": {},
      "room": {},
      "settings": {}
    }
  ],
  "expectedVersion": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `PATCH /v1/showroom`.

```json
{
  "data": {
    "id": "string",
    "storefrontId": "string",
    "position": 0,
    "version": "string",
    "publicSlug": "string",
    "room": {
      "name": "string",
      "size": "auto",
      "ceiling": 0,
      "look": {
        "theme": "studio",
        "wall": "metal",
        "floor": "metal",
        "coveColour": "string",
        "coveIntensity": 0,
        "shopfront": "string",
        "shopfrontColour": "string",
        "facade": "string",
        "signStyle": "string",
        "signFont": "string",
        "windowMood": "none"
      },
      "props": [
        {}
      ]
    },
    "fixtures": [
      {
        "type": "table",
        "displayLabel": "string",
        "slotsPerUnit": 0,
        "unitsInEffect": 0,
        "capacity": 0,
        "auto": true,
        "id": "string",
        "display": "string",
        "label": "string",
        "hidden": true,
        "position": [
          0
        ],
        "rotation": 0,
        "units": 0,
        "holder": "string"
      }
    ],
    "placements": [
      {
        "pinned": true,
        "listingId": "string",
        "fixtureId": "string",
        "unit": 0,
        "slot": 0,
        "itemId": "string",
        "unitId": "string"
      }
    ],
    "settings": {
      "visibility": "unlisted",
      "openToAll": true,
      "groupBy": [
        "condition"
      ],
      "sortBy": [
        "condition"
      ],
      "overlay": "status",
      "autoIncludeInventory": true,
      "hours": {
        "tz": "string",
        "windows": [
          {}
        ]
      }
    },
    "items": [
      {
        "id": "string",
        "title": "string",
        "imageUrl": "string",
        "categorySlug": "string",
        "display": "string",
        "brand": "string",
        "tags": [
          "string"
        ],
        "listingId": "string",
        "priceCents": 0,
        "ageDays": 0,
        "costCents": 0,
        "collectionIds": [
          "string"
        ],
        "badges": [
          "listed"
        ]
      }
    ],
    "unplaced": [
      "string"
    ],
    "stats": {
      "itemCount": 0,
      "pinned": 0,
      "capacity": 0
    }
  },
  "results": [
    {
      "op": "move",
      "changed": true,
      "placed": 0,
      "skipped": 0
    }
  ],
  "changed": true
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
curl -X PATCH "https://crossly.net/api/v1/showrooms/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"ops":[{"fixtureId":"string","unit":0,"slot":0,"itemId":"string","op":"string","replace":true,"unitId":"string","filter":{},"sort":{},"mode":"replace","by":"age","dir":"asc","fixture":{},"patch":{},"room":{},"settings":{}}],"expectedVersion":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/showrooms/{id}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"ops":[{"fixtureId":"string","unit":0,"slot":0,"itemId":"string","op":"string","replace":true,"unitId":"string","filter":{},"sort":{},"mode":"replace","by":"age","dir":"asc","fixture":{},"patch":{},"room":{},"settings":{}}],"expectedVersion":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/showrooms/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"ops": [{"fixtureId": "string", "unit": 0, "slot": 0, "itemId": "string", "op": "string", "replace": True, "unitId": "string", "filter": {}, "sort": {}, "mode": "replace", "by": "age", "dir": "asc", "fixture": {}, "patch": {}, "room": {}, "settings": {}}], "expectedVersion": "string"},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/showrooms/{id}", strings.NewReader(`{"ops":[{"fixtureId":"string","unit":0,"slot":0,"itemId":"string","op":"string","replace":true,"unitId":"string","filter":{},"sort":{},"mode":"replace","by":"age","dir":"asc","fixture":{},"patch":{},"room":{},"settings":{}}],"expectedVersion":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/showrooms/{id}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"ops":[{"fixtureId":"string","unit":0,"slot":0,"itemId":"string","op":"string","replace":true,"unitId":"string","filter":{},"sort":{},"mode":"replace","by":"age","dir":"asc","fixture":{},"patch":{},"room":{},"settings":{}}],"expectedVersion":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/showrooms/{id}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"ops":[{"fixtureId":"string","unit":0,"slot":0,"itemId":"string","op":"string","replace":true,"unitId":"string","filter":{},"sort":{},"mode":"replace","by":"age","dir":"asc","fixture":{},"patch":{},"room":{},"settings":{}}],"expectedVersion":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/showrooms/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"ops\":[{\"fixtureId\":\"string\",\"unit\":0,\"slot\":0,\"itemId\":\"string\",\"op\":\"string\",\"replace\":true,\"unitId\":\"string\",\"filter\":{},\"sort\":{},\"mode\":\"replace\",\"by\":\"age\",\"dir\":\"asc\",\"fixture\":{},\"patch\":{},\"room\":{},\"settings\":{}}],\"expectedVersion\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateshowroom3](https://crossly.net/docs/ref-updateshowroom3). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
