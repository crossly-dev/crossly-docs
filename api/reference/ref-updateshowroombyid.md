<!-- Synced from https://crossly.net/docs/ref-updateshowroombyid.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Replace one showroom's whole layout. If-Match (or expectedVersion) refuses with 409 version_conflict on a concurrent edit.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateshowroombyid](https://crossly.net/docs/ref-updateshowroombyid)**, the always-current version.

## Replace one showroom's whole layout. If-Match (or expectedVersion) refuses with 409 version_conflict on a concurrent edit.

**`PUT https://crossly.net/api/v1/showrooms/{id}`** — Replace one showroom's whole layout. If-Match (or expectedVersion) refuses with 409 version_conflict on a concurrent edit.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `storefrontId` | query | string | no | Which store (else X-Storefront-Id, else your default store). |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `room` | object | yes |  |
| `room.name` | string | yes |  |
| `room.size` | string | yes | One of: `auto` \| `standard` \| `large` \| `compact` \| `flagship`. |
| `room.ceiling` | number | yes |  |
| `room.look` | object | yes |  |
| `room.look.theme` | string | yes | One of: `studio` \| `noir` \| `daylight` \| `vitrine` \| `street` \| `storybook`. |
| `room.look.wall` | string | yes | One of: `metal` \| `plaster` \| `concrete` \| `wood` \| `walnut` \| `leather` \| `felt` \| `cardboard` \| `marble` \| `oak` \| `brushed_steel` \| `carpet` \| `tile` \| `painted_metal`. |
| `room.look.floor` | string | yes | One of: `metal` \| `plaster` \| `concrete` \| `wood` \| `walnut` \| `leather` \| `felt` \| `cardboard` \| `marble` \| `oak` \| `brushed_steel` \| `carpet` \| `tile` \| `painted_metal`. |
| `room.look.coveColour` | string | yes |  |
| `room.look.coveIntensity` | number | yes |  |
| `room.look.shopfront` | string | yes |  |
| `room.look.shopfrontColour` | string | yes |  |
| `room.look.facade` | string | yes |  |
| `room.look.signStyle` | string | yes |  |
| `room.look.signFont` | string | yes |  |
| `room.look.windowMood` | string | yes | One of: `none` \| `party` \| `warm` \| `candle` \| `cool`. |
| `room.props` | GetShowroomResponseDataRoomProps[] | yes |  |
| `room.props.model` | string | yes |  |
| `room.props.position` | number[] | yes |  |
| `room.props.rotationY` | number | no |  |
| `room.props.scale` | number | no |  |
| `room.props.itemId` | string | no |  |
| `fixtures` | UpdateShowroomRequestFixtures[] | yes |  |
| `fixtures.id` | string | yes |  |
| `fixtures.display` | string | yes | The display apparatus: a space profile slug from GET /showroom/catalog (`sneakers`, `cards_graded`, `*`). |
| `fixtures.label` | string | yes | The sign over it, at most 40 characters. Null = the display's own label. |
| `fixtures.hidden` | boolean | yes |  |
| `fixtures.position` | number[] | yes | Where it stands on the floor, metres [x, z] (back wall z = 0). Null = laid out automatically. |
| `fixtures.rotation` | number | yes | Yaw in radians. Null = automatic. |
| `fixtures.units` | number | yes | How many units (cases, bays, pages) it has. Null = as many as its stock needs. |
| `fixtures.holder` | string | no | The holder it stands as (fixtures.ts FIXTURE_HOLDERS; premium ones bought in the cosmetics market). Null = free. |
| `placements` | UpdateShowroomRequestPlacements[] | yes |  |
| `placements.fixtureId` | string | yes |  |
| `placements.unit` | number | yes |  |
| `placements.slot` | number | yes |  |
| `placements.itemId` | string | yes |  |
| `placements.unitId` | string | yes |  |
| `settings` | object | yes |  |
| `settings.visibility` | string | yes | One of: `unlisted` \| `private` \| `public`. |
| `settings.openToAll` | boolean | yes | False = holders only (an NFT holder gate set on the room). Setting false needs a gate configured first. |
| `settings.groupBy` | UpdateShowroomRequestSettingsGroupByItem[] | yes |  |
| `settings.sortBy` | UpdateShowroomRequestSettingsSortByItem[] | yes |  |
| `settings.overlay` | string | yes | The owner's default overlay in the 3D room (aging stock, capital held, listing status). One of: `status` \| `value` \| `none` \| `aging`. |
| `settings.autoIncludeInventory` | boolean | no | Opt-in: stand every live item of the store on its fixtures automatically. Off (the default for a new showroom) = the showroom shows exactly what is pinned. Omitted on a write = unchanged. |
| `settings.hours` | object | no | Omitted on a write = unchanged; null = always open. |
| `settings.hours.tz` | string | yes |  |
| `settings.hours.windows` | object[] | yes |  |
| `expectedVersion` | string | no |  |

```json
{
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
  "expectedVersion": "string"
}
```

### Responses

**200** — OK

Fields: as for `200` of `PUT /v1/showroom`.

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
curl -X PUT "https://crossly.net/api/v1/showrooms/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"room":{"name":"string","size":"auto","ceiling":0,"look":{"theme":"studio","wall":"metal","floor":"metal","coveColour":"string","coveIntensity":0,"shopfront":"string","shopfrontColour":"string","facade":"string","signStyle":"string","signFont":"string","windowMood":"none"},"props":[{"model":"string","position":[0],"rotationY":0,"scale":0,"itemId":"string"}]},"fixtures":[{"id":"string","display":"string","label":"string","hidden":true,"position":[0],"rotation":0,"units":0,"holder":"string"}],"placements":[{"fixtureId":"string","unit":0,"slot":0,"itemId":"string","unitId":"string"}],"settings":{"visibility":"unlisted","openToAll":true,"groupBy":["condition"],"sortBy":["condition"],"overlay":"status","autoIncludeInventory":true,"hours":{"tz":"string","windows":[{}]}},"expectedVersion":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/showrooms/{id}', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"room":{"name":"string","size":"auto","ceiling":0,"look":{"theme":"studio","wall":"metal","floor":"metal","coveColour":"string","coveIntensity":0,"shopfront":"string","shopfrontColour":"string","facade":"string","signStyle":"string","signFont":"string","windowMood":"none"},"props":[{"model":"string","position":[0],"rotationY":0,"scale":0,"itemId":"string"}]},"fixtures":[{"id":"string","display":"string","label":"string","hidden":true,"position":[0],"rotation":0,"units":0,"holder":"string"}],"placements":[{"fixtureId":"string","unit":0,"slot":0,"itemId":"string","unitId":"string"}],"settings":{"visibility":"unlisted","openToAll":true,"groupBy":["condition"],"sortBy":["condition"],"overlay":"status","autoIncludeInventory":true,"hours":{"tz":"string","windows":[{}]}},"expectedVersion":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/showrooms/{id}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"room": {"name": "string", "size": "auto", "ceiling": 0, "look": {"theme": "studio", "wall": "metal", "floor": "metal", "coveColour": "string", "coveIntensity": 0, "shopfront": "string", "shopfrontColour": "string", "facade": "string", "signStyle": "string", "signFont": "string", "windowMood": "none"}, "props": [{"model": "string", "position": [0], "rotationY": 0, "scale": 0, "itemId": "string"}]}, "fixtures": [{"id": "string", "display": "string", "label": "string", "hidden": True, "position": [0], "rotation": 0, "units": 0, "holder": "string"}], "placements": [{"fixtureId": "string", "unit": 0, "slot": 0, "itemId": "string", "unitId": "string"}], "settings": {"visibility": "unlisted", "openToAll": True, "groupBy": ["condition"], "sortBy": ["condition"], "overlay": "status", "autoIncludeInventory": True, "hours": {"tz": "string", "windows": [{}]}}, "expectedVersion": "string"},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/showrooms/{id}", strings.NewReader(`{"room":{"name":"string","size":"auto","ceiling":0,"look":{"theme":"studio","wall":"metal","floor":"metal","coveColour":"string","coveIntensity":0,"shopfront":"string","shopfrontColour":"string","facade":"string","signStyle":"string","signFont":"string","windowMood":"none"},"props":[{"model":"string","position":[0],"rotationY":0,"scale":0,"itemId":"string"}]},"fixtures":[{"id":"string","display":"string","label":"string","hidden":true,"position":[0],"rotation":0,"units":0,"holder":"string"}],"placements":[{"fixtureId":"string","unit":0,"slot":0,"itemId":"string","unitId":"string"}],"settings":{"visibility":"unlisted","openToAll":true,"groupBy":["condition"],"sortBy":["condition"],"overlay":"status","autoIncludeInventory":true,"hours":{"tz":"string","windows":[{}]}},"expectedVersion":"string"}`))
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
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"room":{"name":"string","size":"auto","ceiling":0,"look":{"theme":"studio","wall":"metal","floor":"metal","coveColour":"string","coveIntensity":0,"shopfront":"string","shopfrontColour":"string","facade":"string","signStyle":"string","signFont":"string","windowMood":"none"},"props":[{"model":"string","position":[0],"rotationY":0,"scale":0,"itemId":"string"}]},"fixtures":[{"id":"string","display":"string","label":"string","hidden":true,"position":[0],"rotation":0,"units":0,"holder":"string"}],"placements":[{"fixtureId":"string","unit":0,"slot":0,"itemId":"string","unitId":"string"}],"settings":{"visibility":"unlisted","openToAll":true,"groupBy":["condition"],"sortBy":["condition"],"overlay":"status","autoIncludeInventory":true,"hours":{"tz":"string","windows":[{}]}},"expectedVersion":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/showrooms/{id}')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"room":{"name":"string","size":"auto","ceiling":0,"look":{"theme":"studio","wall":"metal","floor":"metal","coveColour":"string","coveIntensity":0,"shopfront":"string","shopfrontColour":"string","facade":"string","signStyle":"string","signFont":"string","windowMood":"none"},"props":[{"model":"string","position":[0],"rotationY":0,"scale":0,"itemId":"string"}]},"fixtures":[{"id":"string","display":"string","label":"string","hidden":true,"position":[0],"rotation":0,"units":0,"holder":"string"}],"placements":[{"fixtureId":"string","unit":0,"slot":0,"itemId":"string","unitId":"string"}],"settings":{"visibility":"unlisted","openToAll":true,"groupBy":["condition"],"sortBy":["condition"],"overlay":"status","autoIncludeInventory":true,"hours":{"tz":"string","windows":[{}]}},"expectedVersion":"string"}'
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
    .method("PUT", BodyPublishers.ofString("{\"room\":{\"name\":\"string\",\"size\":\"auto\",\"ceiling\":0,\"look\":{\"theme\":\"studio\",\"wall\":\"metal\",\"floor\":\"metal\",\"coveColour\":\"string\",\"coveIntensity\":0,\"shopfront\":\"string\",\"shopfrontColour\":\"string\",\"facade\":\"string\",\"signStyle\":\"string\",\"signFont\":\"string\",\"windowMood\":\"none\"},\"props\":[{\"model\":\"string\",\"position\":[0],\"rotationY\":0,\"scale\":0,\"itemId\":\"string\"}]},\"fixtures\":[{\"id\":\"string\",\"display\":\"string\",\"label\":\"string\",\"hidden\":true,\"position\":[0],\"rotation\":0,\"units\":0,\"holder\":\"string\"}],\"placements\":[{\"fixtureId\":\"string\",\"unit\":0,\"slot\":0,\"itemId\":\"string\",\"unitId\":\"string\"}],\"settings\":{\"visibility\":\"unlisted\",\"openToAll\":true,\"groupBy\":[\"condition\"],\"sortBy\":[\"condition\"],\"overlay\":\"status\",\"autoIncludeInventory\":true,\"hours\":{\"tz\":\"string\",\"windows\":[{}]}},\"expectedVersion\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateshowroombyid](https://crossly.net/docs/ref-updateshowroombyid). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
