<!-- Synced from https://crossly.net/docs/ref-listspatialpublic.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Public rooms anyone can walk into.

> Read this page on crossly.net: **[crossly.net/docs/ref-listspatialpublic](https://crossly.net/docs/ref-listspatialpublic)**, the always-current version.

## Public rooms anyone can walk into.

**`GET https://crossly.net/api/v1/spatial/public`** — Public rooms anyone can walk into.

The directory behind world-hopping. A room becomes public when its owner shares it; this lists those, newest first, with enough to draw a doorway AND enough to choose one — name, slug, category, itemCount, up to four previewImages, forSaleCount, a priceFromCents/priceToCents band and updatedAt. The band is the cheapest and dearest thing for sale in the room, never a quote for one object: /api/public/spatial/{slug}/offers is the authority on that. Fetch the room itself from /api/public/spatial/{slug}. Rooms with no items are omitted: an empty room is not a destination.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListSpatialPublicItem[] | yes | The rows. |
| `data.name` | string | yes |  |
| `data.publicSlug` | string | yes |  |
| `data.categorySlug` | string | yes |  |
| `data.itemCount` | number | yes | Unsold stock that lands in this room. The same predicate the room uses. |
| `data.forSaleCount` | number | yes | How many of those a visitor could buy right now. |
| `data.priceFromCents` | number | no | The cheapest and dearest thing for sale, in cents. A BAND, deliberately, and never a quote: `listPublicSceneOffers` is the only authority on what a given object costs. Null when nothing is for sale — zero would read as free. |
| `data.priceToCents` | number | no |  |
| `data.previewImages` | string[] | yes | Up to PREVIEW_IMAGES item images. Catalog art first, seller photo else. |
| `data.updatedAt` | string | no | Last time the room itself changed. ISO, or null if the row has no date. |
| `data.visitorsWeek` | number | yes | People who walked it in the last 7 days (spatial_item_attention). |
| `data.accentColour` | string | no | The room's accent colour, as a hex string, or null. Its cove colour — described in `shared/spatial/cosmetics.ts` as the single most character-defining knob a seller has. Sent so the HALL can use it: a seller who spends an afternoon choosing a colour should be able to recognise their own door in a directory, and customisation that stops at the walls of a room nobody has entered yet is customisation nobody sees. Null when the room has no cosmetics, which is most of them — the door then keeps its default plaque rather than inventing a colour. |
| `data.shopfront` | string | no | How this room's door presents itself in the hall — see SHOPFRONT_STYLES. Null is "the seller never chose", NOT "bare opening". The hall resolves null to `SHOPFRONT_DEFAULT`; `'none'` is the explicit bare opening. Those are different answers and collapsing them here would take away the only way to ask for a plain door. One of: `full` \| `none` \| `fascia` \| `awning` \| `neon_fascia` \| `gilded_fascia` \| `scalloped_awning`. |
| `data.shopfrontColour` | string | no | The awning's canvas colour as hex, or null. Distinct from accentColour: the cove lights the inside, this is fabric seen from the street. |
| `data.facade` | string | no | Which BUILDING this shop stands in — see FACADE_STYLES in shared. A different axis from `shopfront`: that dresses the doorway, this is the architecture the doorway is cut into. Both are sent because a seller picks both, and the street composes this with the size their stake bought. Null is "never chose", resolved to `FACADE_DEFAULT` by the renderer for the same reason `shopfront` is not resolved here — a server that filled in the default would make the stored value unreadable. One of: `market` \| `classic` \| `modern` \| `boutique` \| `art_deco` \| `victorian` \| `brutalist`. |
| `data.signStyle` | string | no | How the name is lettered (shared shop-decor.ts SIGN_STYLES); null = painted. One of: `painted` \| `neon` \| `gold_leaf` \| `blade_sign` \| `lightbox`. |
| `data.signFont` | string | no | The sign's typeface (shared sign-lettering.ts SIGN_FONTS); null = the style's own. One of: `classic` \| `script` \| `roman` \| `condensed` \| `slab` \| `deco` \| `brush` \| `marker`. |
| `data.windowMood` | string | no | The street window's lighting preset (shared WINDOW_MOODS); null = none. One of: `none` \| `party` \| `warm` \| `candle` \| `cool`. |
| `data.occupants` | number | yes | How many people are standing in this room RIGHT NOW. The single most metaverse-shaped number in this payload: a directory of rooms is a menu, and a directory that says somebody is already inside one is a place. `roomOccupancy` has been able to answer this since presence shipped — nothing asked it. Live, never stored: it comes from the socket table in `presence.ts`, so it cannot drift the way a counter column does, and it is 0 for every room on a process that holds no sockets for it. |
| `data.closed` | boolean | yes | The shop is shut — the seller is on vacation. Sourced from `users.vacation_mode` / `vacation_ends_at` — Settings › Vacation mode, the same flag checkout blocks new orders on (services/vacation/seller-vacation.ts, settings IA audit B3). The old `seller_profiles.vacation_mode` copy had no writer any client used. A closed room is still WALKABLE on purpose. Vacation pauses selling, it does not hide a collection, and a door that refuses to open is a worse answer than one that opens onto a shop with the shutter down — you can still look, you just cannot buy. |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "name": "string",
      "publicSlug": "string",
      "categorySlug": "string",
      "itemCount": 0,
      "forSaleCount": 0,
      "priceFromCents": 0,
      "priceToCents": 0,
      "previewImages": [
        "string"
      ],
      "updatedAt": "string",
      "visitorsWeek": 0,
      "accentColour": "string",
      "shopfront": "full",
      "shopfrontColour": "string",
      "facade": "market",
      "signStyle": "painted",
      "signFont": "classic",
      "windowMood": "none",
      "occupants": 0,
      "closed": true
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X GET "https://crossly.net/api/v1/spatial/public" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/public', {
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
    "https://crossly.net/api/v1/spatial/public",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/spatial/public", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/public');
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

uri = URI('https://crossly.net/api/v1/spatial/public')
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/public"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listspatialpublic](https://crossly.net/docs/ref-listspatialpublic). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
