<!-- Synced from https://crossly.net/docs/ref-updatespatialscenecosmetic.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Redecorate one of your rooms (wall, floor, lighting, trim...). Unknown keys are dropped; the response is what survived. `clear` lists keys to reset.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatespatialscenecosmetic](https://crossly.net/docs/ref-updatespatialscenecosmetic)**, the always-current version.

## Redecorate one of your rooms (wall, floor, lighting, trim...). Unknown keys are dropped; the response is what survived. `clear` lists keys to reset.

**`PATCH https://crossly.net/api/v1/spatial/scenes/{id}/cosmetics`** — Redecorate one of your rooms (wall, floor, lighting, trim...). Unknown keys are dropped; the response is what survived. `clear` lists keys to reset.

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
| `data.theme` | string | no | Lighting rig. Themes ARE rigs in this codebase, not paint. |
| `data.wall` | string | no | Wall and floor surfaces. One of: `metal` \| `plaster` \| `concrete` \| `wood` \| `walnut` \| `leather` \| `felt` \| `cardboard` \| `marble` \| `oak` \| `brushed_steel` \| `carpet` \| `tile` \| `painted_metal`. |
| `data.floor` | string | no | One of: `metal` \| `plaster` \| `concrete` \| `wood` \| `walnut` \| `leather` \| `felt` \| `cardboard` \| `marble` \| `oak` \| `brushed_steel` \| `carpet` \| `tile` \| `painted_metal`. |
| `data.coveColour` | string | no | The cove strip's colour. The single most character-defining knob. |
| `data.coveIntensity` | number | no | Cove brightness multiplier, clamped. A room you cannot look at is not a room somebody gets to sell from. |
| `data.props` | GetShowroomResponseDataRoomProps[] | no | Decorative props. Never containers — see CosmeticProp. |
| `data.props.model` | string | yes |  |
| `data.props.position` | number[] | yes |  |
| `data.props.rotationY` | number | no |  |
| `data.props.scale` | number | no |  |
| `data.props.itemId` | string | no |  |
| `data.shopfront` | string | no | How this room's door presents itself in the hall. See SHOPFRONT_STYLES. Undefined means "never chosen", which the renderer reads as SHOPFRONT_DEFAULT — NOT as `none`. The two are different answers and the distinction is the whole reason this is optional rather than defaulted here: a validator that filled in `fascia` would make "I explicitly want a bare opening" unrepresentable. One of: `full` \| `none` \| `fascia` \| `awning` \| `neon_fascia` \| `gilded_fascia` \| `scalloped_awning`. |
| `data.shopfrontColour` | string | no | The awning's canvas colour, as hex. Separate from `coveColour` on purpose. The cove is the light INSIDE a room and the awning is fabric seen from outside it; a seller who wants a warm room and a green awning should get both, and forcing one hex to serve two materials is how you end up with a shop lit like its own signage. The mesh is authored a neutral mid-tone precisely so this can multiply over it without muddying. |
| `data.facade` | string | no | Which BUILDING this shop stands in, on the street. See FACADE_STYLES. Undefined means "never chosen", which the renderer reads as FACADE_DEFAULT. Optional rather than defaulted here for the same reason `shopfront` is: the validator's job is to say what was asked for, and the renderer's job is to decide what an unanswered question looks like. Still no coordinate, still no size: a facade names a mesh the street places, and the street decides where. Size comes from the stake ladder in `blockForRank`, never from here — see the plot rule in StreetPlots. One of: `market` \| `classic` \| `modern` \| `boutique` \| `art_deco` \| `victorian` \| `brutalist`. |
| `data.signStyle` | string | no | How the shop's name is lettered (shop-decor.ts SIGN_STYLES): `painted` is free, the rest are premium decor (`sign_style`). Unset = painted. One of: `painted` \| `neon` \| `gold_leaf` \| `blade_sign` \| `lightbox`. |
| `data.signFont` | string | no | The sign's typeface (sign-lettering.ts SIGN_FONTS): free, any of them; the letters are built in it with the sign style's finish. Unset = the style's own. One of: `classic` \| `script` \| `roman` \| `condensed` \| `slab` \| `deco` \| `brush` \| `marker`. |
| `data.windowMood` | string | no | The street window's lighting preset (Wave 10.3): the stall moods (stall-decor.ts STALL_MOODS) lit behind the shop's window cards. Free. One of: `none` \| `party` \| `warm` \| `candle` \| `cool`. |
| `data.source` | string | no | How the cosmetic was obtained, for display and for support questions. One of: `default` \| `event` \| `purchased`. |

```json
{
  "data": {
    "theme": "string",
    "wall": "metal",
    "floor": "metal",
    "coveColour": "string",
    "coveIntensity": 0,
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
    ],
    "shopfront": "full",
    "shopfrontColour": "string",
    "facade": "market",
    "signStyle": "painted",
    "signFont": "classic",
    "windowMood": "none",
    "source": "default"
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
curl -X PATCH "https://crossly.net/api/v1/spatial/scenes/{id}/cosmetics" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/scenes/{id}/cosmetics', {
  method: 'PATCH',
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
    "PATCH",
    "https://crossly.net/api/v1/spatial/scenes/{id}/cosmetics",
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/spatial/scenes/{id}/cosmetics", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/scenes/{id}/cosmetics');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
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

uri = URI('https://crossly.net/api/v1/spatial/scenes/{id}/cosmetics')
req = Net::HTTP::Patch.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/scenes/{id}/cosmetics"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PATCH", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatespatialscenecosmetic](https://crossly.net/docs/ref-updatespatialscenecosmetic). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
