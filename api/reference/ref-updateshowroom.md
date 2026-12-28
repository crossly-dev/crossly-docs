<!-- Synced from https://crossly.net/docs/ref-updateshowroom.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Replace the whole showroom layout (room, fixtures, placements, settings). Validated as a whole: every item must be this store's, every pin must fit its fixture, no two pins share a slot. Send If-Match (or expectedVersion) to refuse with 409 version_conflict if it changed meanwhile.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateshowroom](https://crossly.net/docs/ref-updateshowroom)**, the always-current version.

## Replace the whole showroom layout (room, fixtures, placements, settings). Validated as a whole: every item must be this store's, every pin must fit its fixture, no two pins share a slot. Send If-Match (or expectedVersion) to refuse with 409 version_conflict if it changed meanwhile.

**`PUT https://crossly.net/api/v1/showroom`** — Replace the whole showroom layout (room, fixtures, placements, settings). Validated as a whole: every item must be this store's, every pin must fit its fixture, no two pins share a slot. Send If-Match (or expectedVersion) to refuse with 409 version_conflict if it changed meanwhile.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `storefrontId` | query | string | no | Which store (else X-Storefront-Id, else your default store). |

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

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.storefrontId` | string | no |  |
| `data.position` | number | no | 0 = the store's primary showroom (several per store since WD2). |
| `data.version` | string | yes | Optimistic-concurrency token: send it back as If-Match (or `expectedVersion`). |
| `data.publicSlug` | string | no |  |
| `data.room` | object | yes |  |
| `data.room.name` | string | yes |  |
| `data.room.size` | string | yes | One of: `auto` \| `standard` \| `large` \| `compact` \| `flagship`. |
| `data.room.ceiling` | number | yes |  |
| `data.room.look` | object | yes |  |
| `data.room.props` | object[] | yes |  |
| `data.fixtures` | UpdateShowroom2ResponseDataFixtures[] | yes |  |
| `data.fixtures.type` | string | yes | One of: `table` \| `bin` \| `case` \| `shelf` \| `wall` \| `rack`. |
| `data.fixtures.displayLabel` | string | yes |  |
| `data.fixtures.slotsPerUnit` | number | yes |  |
| `data.fixtures.unitsInEffect` | number | yes | Units in effect: `units`, else what the automatic layout uses (at least 1). |
| `data.fixtures.capacity` | number | yes |  |
| `data.fixtures.auto` | boolean | yes | Made for stock with no fixture of its kind; not saved until an edit touches it. |
| `data.fixtures.id` | string | yes |  |
| `data.fixtures.display` | string | yes | The display apparatus: a space profile slug from GET /showroom/catalog (`sneakers`, `cards_graded`, `*`). |
| `data.fixtures.label` | string | no | The sign over it, at most 40 characters. Null = the display's own label. |
| `data.fixtures.hidden` | boolean | yes |  |
| `data.fixtures.position` | number[] | no | Where it stands on the floor, metres [x, z] (back wall z = 0). Null = laid out automatically. |
| `data.fixtures.rotation` | number | no | Yaw in radians. Null = automatic. |
| `data.fixtures.units` | number | no | How many units (cases, bays, pages) it has. Null = as many as its stock needs. |
| `data.fixtures.holder` | string | no | The holder it stands as (fixtures.ts FIXTURE_HOLDERS; premium ones bought in the cosmetics market). Null = free. |
| `data.placements` | UpdateShowroom2ResponseDataPlacements[] | yes |  |
| `data.placements.pinned` | boolean | yes | False = placed by the automatic layout, not by a person. |
| `data.placements.listingId` | string | no |  |
| `data.placements.fixtureId` | string | yes |  |
| `data.placements.unit` | number | yes |  |
| `data.placements.slot` | number | yes |  |
| `data.placements.itemId` | string | yes |  |
| `data.placements.unitId` | string | no |  |
| `data.settings` | object | yes |  |
| `data.settings.visibility` | string | yes | One of: `unlisted` \| `private` \| `public`. |
| `data.settings.openToAll` | boolean | yes | False = holders only (an NFT holder gate set on the room). Setting false needs a gate configured first. |
| `data.settings.groupBy` | UpdateShowroom2ResponseDataSettingsGroupByItem[] | yes |  |
| `data.settings.sortBy` | UpdateShowroom2ResponseDataSettingsSortByItem[] | yes |  |
| `data.settings.overlay` | string | yes | The owner's default overlay in the 3D room (aging stock, capital held, listing status). One of: `status` \| `value` \| `none` \| `aging`. |
| `data.settings.autoIncludeInventory` | boolean | no | Opt-in: stand every live item of the store on its fixtures automatically. Off (the default for a new showroom) = the showroom shows exactly what is pinned. Omitted on a write = unchanged. |
| `data.settings.hours` | object | no | Omitted on a write = unchanged; null = always open. |
| `data.items` | UpdateShowroom2ResponseDataItems[] | yes | The store's stock that can stand in the showroom. |
| `data.items.id` | string | yes |  |
| `data.items.title` | string | yes |  |
| `data.items.imageUrl` | string | no |  |
| `data.items.categorySlug` | string | no |  |
| `data.items.display` | string | yes |  |
| `data.items.brand` | string | no |  |
| `data.items.tags` | string[] | yes |  |
| `data.items.listingId` | string | no | Crossly listing slug (`/shop/<listingId>`), when listed. |
| `data.items.priceCents` | number | no |  |
| `data.items.ageDays` | number | no |  |
| `data.items.costCents` | number | no | What it cost (owner and API only). |
| `data.items.collectionIds` | string[] | yes | The store collections (lookbooks) it is in, for `fill` by collection. |
| `data.items.badges` | UpdateShowroom2ResponseDataItemsBadgesItem[] | no | Listing / passport / units badges (absent = none). |
| `data.unplaced` | string[] | yes | Items that did not fit anywhere. |
| `data.stats` | object | yes |  |
| `data.stats.itemCount` | number | yes |  |
| `data.stats.pinned` | number | yes |  |
| `data.stats.capacity` | number | yes |  |
| `changed` | boolean | yes |  |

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
curl -X PUT "https://crossly.net/api/v1/showroom" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"room":{"name":"string","size":"auto","ceiling":0,"look":{"theme":"studio","wall":"metal","floor":"metal","coveColour":"string","coveIntensity":0,"shopfront":"string","shopfrontColour":"string","facade":"string","signStyle":"string","signFont":"string","windowMood":"none"},"props":[{"model":"string","position":[0],"rotationY":0,"scale":0,"itemId":"string"}]},"fixtures":[{"id":"string","display":"string","label":"string","hidden":true,"position":[0],"rotation":0,"units":0,"holder":"string"}],"placements":[{"fixtureId":"string","unit":0,"slot":0,"itemId":"string","unitId":"string"}],"settings":{"visibility":"unlisted","openToAll":true,"groupBy":["condition"],"sortBy":["condition"],"overlay":"status","autoIncludeInventory":true,"hours":{"tz":"string","windows":[{}]}},"expectedVersion":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/showroom', {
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
    "https://crossly.net/api/v1/showroom",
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/showroom", strings.NewReader(`{"room":{"name":"string","size":"auto","ceiling":0,"look":{"theme":"studio","wall":"metal","floor":"metal","coveColour":"string","coveIntensity":0,"shopfront":"string","shopfrontColour":"string","facade":"string","signStyle":"string","signFont":"string","windowMood":"none"},"props":[{"model":"string","position":[0],"rotationY":0,"scale":0,"itemId":"string"}]},"fixtures":[{"id":"string","display":"string","label":"string","hidden":true,"position":[0],"rotation":0,"units":0,"holder":"string"}],"placements":[{"fixtureId":"string","unit":0,"slot":0,"itemId":"string","unitId":"string"}],"settings":{"visibility":"unlisted","openToAll":true,"groupBy":["condition"],"sortBy":["condition"],"overlay":"status","autoIncludeInventory":true,"hours":{"tz":"string","windows":[{}]}},"expectedVersion":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/showroom');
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

uri = URI('https://crossly.net/api/v1/showroom')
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
    .uri(URI.create("https://crossly.net/api/v1/showroom"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"room\":{\"name\":\"string\",\"size\":\"auto\",\"ceiling\":0,\"look\":{\"theme\":\"studio\",\"wall\":\"metal\",\"floor\":\"metal\",\"coveColour\":\"string\",\"coveIntensity\":0,\"shopfront\":\"string\",\"shopfrontColour\":\"string\",\"facade\":\"string\",\"signStyle\":\"string\",\"signFont\":\"string\",\"windowMood\":\"none\"},\"props\":[{\"model\":\"string\",\"position\":[0],\"rotationY\":0,\"scale\":0,\"itemId\":\"string\"}]},\"fixtures\":[{\"id\":\"string\",\"display\":\"string\",\"label\":\"string\",\"hidden\":true,\"position\":[0],\"rotation\":0,\"units\":0,\"holder\":\"string\"}],\"placements\":[{\"fixtureId\":\"string\",\"unit\":0,\"slot\":0,\"itemId\":\"string\",\"unitId\":\"string\"}],\"settings\":{\"visibility\":\"unlisted\",\"openToAll\":true,\"groupBy\":[\"condition\"],\"sortBy\":[\"condition\"],\"overlay\":\"status\",\"autoIncludeInventory\":true,\"hours\":{\"tz\":\"string\",\"windows\":[{}]}},\"expectedVersion\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateshowroom](https://crossly.net/docs/ref-updateshowroom). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
