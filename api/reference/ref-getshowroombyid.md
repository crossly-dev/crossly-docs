<!-- Synced from https://crossly.net/docs/ref-getshowroombyid.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One showroom: room and look, fixtures (with holders), placements, settings (hours, auto-include) and stock. The ETag is the version.

> Read this page on crossly.net: **[crossly.net/docs/ref-getshowroombyid](https://crossly.net/docs/ref-getshowroombyid)**, the always-current version.

## One showroom: room and look, fixtures (with holders), placements, settings (hours, auto-include) and stock. The ETag is the version.

**`GET https://crossly.net/api/v1/showrooms/{id}`** — One showroom: room and look, fixtures (with holders), placements, settings (hours, auto-include) and stock. The ETag is the version.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `storefrontId` | query | string | no | Which store (else X-Storefront-Id, else your default store). |
| `id` | path | string | yes |  |

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/showroom`.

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
        {
          "model": "string",
          "position": [
            0
          ],
          "rotationY": 0,
          "scale": 0,
          "itemId": "string"
        }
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
curl -X GET "https://crossly.net/api/v1/showrooms/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/showrooms/{id}', {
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
    "https://crossly.net/api/v1/showrooms/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/showrooms/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/showrooms/{id}');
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

uri = URI('https://crossly.net/api/v1/showrooms/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/showrooms/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getshowroombyid](https://crossly.net/docs/ref-getshowroombyid). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
