<!-- Synced from https://crossly.net/docs/ref-getspatialstreet.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A street: every plot and the shop open on each.

> Read this page on crossly.net: **[crossly.net/docs/ref-getspatialstreet](https://crossly.net/docs/ref-getspatialstreet)**, the always-current version.

## A street: every plot and the shop open on each.

**`GET https://crossly.net/api/v1/spatial/streets/{slug}`** — A street: every plot and the shop open on each.

Plots in order from the entrance. Each has its `index` (0-based), house `number` (1-based), `address` (`<street>/<number>`, stable for as long as the shop stands there) and `label` ("12 Main Street"). `shop` is the open shop's directory entry, or null for a vacant plot; `shuttered: true` is a plot whose shop is not public right now — it keeps its address. `reserved` plots are newcomer plots: occupiable, never sold or leased. Each open shop's plot carries `life`: `soldToday` (the seller's sales today, America/New_York) and `window` (up to three live listings: listingId, slug, title, priceCents, imageUrl). The street carries `life.billboards` (promoted listings, paid per sale, then Crossly house ads) and `life.buskers` (shop owners on it who are live now).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.plots` | GetSpatialStreetResponseDataPlots[] | yes |  |
| `data.plots.index` | number | yes |  |
| `data.plots.number` | number | yes |  |
| `data.plots.address` | string | yes |  |
| `data.plots.label` | string | yes |  |
| `data.plots.reserved` | boolean | yes | Newcomer plot: occupiable, never sold or leased. |
| `data.plots.shop` | object | no | The shop standing here, when it is open to visitors. A shop that has gone private keeps its plot (and address) but shows shuttered. |
| `data.plots.shuttered` | boolean | yes | Occupied by a shop that is not public right now. |
| `data.plots.owned` | boolean | yes | Somebody holds the deed (property.ts). |
| `data.plots.lease` | object | no | Offered for lease: the weekly rent and the offer to accept. |
| `data.plots.priceCents` | number | no | Crossly's price for a vacant, unowned, buyable plot on a platform street. |
| `data.plots.forSale` | object | no | An owner's resale listing on this plot (deed-market.ts). |
| `data.plots.sponsored` | object | no | A promoted listing on this vacant plot's hoarding (placements.ts). |
| `data.plots.life` | object | no | An open shop's tally and window (street-life/read.ts); absent until attached. |
| `data.decor` | object | no | The owner's decor (shared street-decor.ts): lamps, banners, paving, arch. Empty = the street's own look. |
| `data.decor.lamp` | string | no |  |
| `data.decor.banner` | string | no |  |
| `data.decor.bannerColour` | string | no | One of: `red` \| `green` \| `teal` \| `blue` \| `purple` \| `cream` \| `ink` \| `amber`. |
| `data.decor.paving` | string | no |  |
| `data.decor.arch` | string | no |  |
| `data.life` | object | no | Billboards and buskers (street-life/read.ts); absent until attached. |
| `data.life.billboards` | object[] | yes |  |
| `data.life.buskers` | GetSpatialStreetResponseDataLifeBuskers[] | yes |  |
| `data.slug` | string | yes |  |
| `data.name` | string | yes |  |
| `data.admission` | string | yes |  |
| `data.plotCount` | number | yes |  |
| `data.occupied` | number | yes |  |
| `data.platform` | boolean | yes | A platform street (no owner) — Main Street. |

```json
{
  "data": {
    "plots": [
      {
        "index": 0,
        "number": 0,
        "address": "string",
        "label": "string",
        "reserved": true,
        "shop": {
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
        },
        "shuttered": true,
        "owned": true,
        "lease": {
          "id": "string",
          "rentWeeklyCents": 0
        },
        "priceCents": 0,
        "forSale": {
          "id": "string",
          "priceCents": 0
        },
        "sponsored": {
          "slug": "string",
          "title": "string",
          "priceCents": 0,
          "imageUrl": "string"
        },
        "life": {
          "soldToday": 0,
          "window": [
            {}
          ]
        }
      }
    ],
    "decor": {
      "lamp": "string",
      "banner": "string",
      "bannerColour": "red",
      "paving": "string",
      "arch": "string"
    },
    "life": {
      "billboards": [
        {}
      ],
      "buskers": [
        {
          "corner": 0,
          "sellerName": "string",
          "shop": {},
          "live": {},
          "href": "string"
        }
      ]
    },
    "slug": "string",
    "name": "string",
    "admission": "string",
    "plotCount": 0,
    "occupied": 0,
    "platform": true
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
curl -X GET "https://crossly.net/api/v1/spatial/streets/{slug}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/spatial/streets/{slug}', {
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
    "https://crossly.net/api/v1/spatial/streets/{slug}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/spatial/streets/{slug}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/spatial/streets/{slug}');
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

uri = URI('https://crossly.net/api/v1/spatial/streets/{slug}')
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
    .uri(URI.create("https://crossly.net/api/v1/spatial/streets/{slug}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getspatialstreet](https://crossly.net/docs/ref-getspatialstreet). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
