<!-- Synced from https://crossly.net/docs/ref-getspatialscenewarehouse.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A warehouse room: your racks, where they stand, and what is on each.

> Read this page on crossly.net: **[crossly.net/docs/ref-getspatialscenewarehouse](https://crossly.net/docs/ref-getspatialscenewarehouse)**, the always-current version.

## A warehouse room: your racks, where they stand, and what is on each.

**`GET https://crossly.net/api/v1/spatial/scenes/{id}/warehouse`** — A warehouse room: your racks, where they stand, and what is on each.

For a room of kind `warehouse`. Racks are your own storage units (pallet racks, shelving, garment rails, floor totes) with their location `code` (the one written to each item's storage location when stock is placed), a floor position in METRES, and `capacity` / `stocked` / `fill`. `positioned: false` means you never stood the rack anywhere and it was laid out for you. Each rack lists the items on it with the full code of the level or bin they sit in. A non-warehouse room is a 400.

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
| `data.version` | number | yes |  |
| `data.kind` | string | yes |  |
| `data.zones` | GetSpatialSceneWarehouseResponseDataZones[] | yes |  |
| `data.zones.id` | string | yes |  |
| `data.zones.code` | string | yes |  |
| `data.zones.label` | string | yes |  |
| `data.zones.position` | number[] | yes | Centre of the zone's floor area. |
| `data.zones.size` | object | yes |  |
| `data.racks` | GetSpatialSceneWarehouseResponseDataRacks[] | yes |  |
| `data.racks.id` | string | yes | The `spatial_nodes` id. Moves, placements and replays key on it. |
| `data.racks.code` | string | yes |  |
| `data.racks.label` | string | yes |  |
| `data.racks.unitKey` | string | yes |  |
| `data.racks.model` | string | yes |  |
| `data.racks.size` | object | yes | Fallback physical size of one item. Used when the catalog does not publish real dimensions for this product. See the module docblock: where the catalog knows, the catalog wins. |
| `data.racks.position` | number[] | yes | Floor contact point, metres; y = 0 is the floor. |
| `data.racks.levels` | number | yes |  |
| `data.racks.capacity` | number | yes |  |
| `data.racks.stocked` | number | yes |  |
| `data.racks.fill` | number | yes | stocked / capacity, clamped to [0, 1]; 0 for scenery. |
| `data.racks.scenery` | boolean | yes |  |
| `data.racks.positioned` | boolean | yes | False when the seller never positioned it and it was laid out for them. |
| `data.racks.items` | object[] | yes |  |
| `data.bounds` | object | yes |  |
| `data.bounds.min` | number[] | yes |  |
| `data.bounds.max` | number[] | yes |  |
| `data.camera` | object | yes | A standing view of the whole floor, for a first frame. |
| `data.camera.position` | number[] | yes |  |
| `data.camera.target` | number[] | yes |  |
| `data.room` | object | yes | The room around the racks — same shape as a resolved scene's `room`, so a client that already draws rooms draws this one the same way. |
| `data.room.floor` | object | yes |  |
| `data.room.ceiling` | number | yes |  |
| `data.shell` | object | yes | Walls and floor, from the room's cosmetics (resolveShell). |
| `data.shell.theme` | string | yes | One of: `studio` \| `noir` \| `daylight` \| `vitrine` \| `street` \| `storybook`. |
| `data.shell.wall` | object | yes |  |
| `data.shell.floor` | object | yes |  |
| `data.shell.cove` | object | yes |  |
| `data.stats` | object | yes |  |
| `data.stats.racks` | number | yes |  |
| `data.stats.capacity` | number | yes |  |
| `data.stats.stocked` | number | yes |  |

```json
{
  "data": {
    "version": 0,
    "kind": "string",
    "zones": [
      {
        "id": "string",
        "code": "string",
        "label": "string",
        "position": [
          0
        ],
        "size": {
          "x": 0,
          "z": 0
        }
      }
    ],
    "racks": [
      {
        "id": "string",
        "code": "string",
        "label": "string",
        "unitKey": "string",
        "model": "string",
        "size": {
          "x": 0,
          "y": 0,
          "z": 0
        },
        "position": [
          0
        ],
        "levels": 0,
        "capacity": 0,
        "stocked": 0,
        "fill": 0,
        "scenery": true,
        "positioned": true,
        "items": [
          {}
        ]
      }
    ],
    "bounds": {
      "min": [
        0
      ],
      "max": [
        0
      ]
    },
    "camera": {
      "position": [
        0
      ],
      "target": [
        0
      ]
    },
    "room": {
      "floor": {
        "minX": 0,
        "maxX": 0,
        "minZ": 0,
        "maxZ": 0,
        "y": 0
      },
      "ceiling": 0
    },
    "shell": {
      "theme": "studio",
      "wall": {
        "family": "string",
        "metresPerTile": 0,
        "tint": "string",
        "roughness": 0
      },
      "floor": {
        "family": "string",
        "metresPerTile": 0,
        "tint": "string",
        "roughness": 0
      },
      "cove": {
        "colour": "string",
        "intensity": 0
      }
    },
    "stats": {
      "racks": 0,
      "capacity": 0,
      "stocked": 0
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
curl -X GET "https://crossly.net/api/v1/spatial/scenes/{id}/warehouse" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/scenes/{id}/warehouse', {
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
    "https://crossly.net/api/v1/spatial/scenes/{id}/warehouse",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/spatial/scenes/{id}/warehouse", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/scenes/{id}/warehouse');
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

uri = URI('https://crossly.net/api/v1/spatial/scenes/{id}/warehouse')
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/scenes/{id}/warehouse"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getspatialscenewarehouse](https://crossly.net/docs/ref-getspatialscenewarehouse). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
