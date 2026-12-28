<!-- Synced from https://crossly.net/shop/docs/ref-listbuyercatalogbrowse.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Browse the way the shop does — buying format, returns, size, color, sold items, Best Match.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-listbuyercatalogbrowse](https://crossly.net/shop/docs/ref-listbuyercatalogbrowse)**, the always-current version.

## Browse the way the shop does — buying format, returns, size, color, sold items, Best Match.

**`GET https://crossly.net/api/v1/buyer/catalog/browse`** — Browse the way the shop does — buying format, returns, size, color, sold items, Best Match.

Page-numbered and capped at 50 pages of up to 60, like the storefront. For walking the whole catalogue use /v1/buyer/catalog/search, which pages by cursor. Prices are integer CENTS (`minPriceCents=2500` is $25.00). `sold=true` returns recent sales of matching listings (last 90 days) with `soldPriceCents` and `soldAt`, instead of live stock.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `q` | query | string | no | Free text; every word must appear in the title or brand. |
| `format` | query | string | no | auction, buy_it_now, or offers (accepts offers). |
| `returns` | query | string | no | true = only listings that accept returns. |
| `sold` | query | string | no | true = recent sales instead of live listings. |
| `size` | query | string | no | Exact size, case-insensitive (M does not match XL). |
| `color` | query | string | no | Exact colour, case-insensitive. |
| `shipsTo` | query | string | no | ISO 3166-1 alpha-2 destination (e.g. GB): only listings whose seller ships there, decided as checkout decides it (the listing's shipping policy and its own restricted countries). An embargoed destination matches nothing. Omitted, or `any`, means no destination filter — the storefront grid defaults to the buyer's country, this endpoint does not. |
| `sort` | query | string | no | Default best_match with q, newest without. |
| `minPriceCents` | query | integer | no | Lowest price, in cents. |
| `maxPriceCents` | query | integer | no | Highest price, in cents. |
| `page` | query | integer | no | 1-indexed page. |
| `limit` | query | integer | no | Rows per page. |
| `brand` | query | string | no |  |
| `condition` | query | string | no |  |
| `category` | query | string | no |  |
| `subcategory` | query | string | no |  |
| `freeShipping` | query | string | no |  |
| `localPickup` | query | string | no |  |
| `deals` | query | string | no |  |
| `state` | query | string | no |  |
| `zip` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListBuyerCatalogBrowseItem[] | yes | The rows. |
| `data.slug` | string | yes |  |
| `data.title` | string | yes |  |
| `data.priceCents` | number | yes |  |
| `data.compareAtCents` | number | no | MSRP / "was" price for the strike-through. Null when there is no real markdown — a fabricated compare-at is worse than none. |
| `data.thumbnail` | string | no |  |
| `data.sellerDisplayName` | string | no |  |
| `data.sellerAvatarUrl` | string | no | Shop logo. Null is normal — the tile draws a generated fallback. |
| `data.sellerHandle` | string | no | Storefront handle, so a tile can link to the shop. |
| `data.brand` | string | no |  |
| `data.condition` | string | no |  |
| `data.promoted` | boolean | yes |  |
| `data.viewCount` | number | yes |  |
| `data.watcherCount` | number | yes |  |
| `data.soldCount` | number | yes |  |
| `data.salePriceCents` | number | no | The seller's running sale, applied: what checkout will charge. Null when none. |
| `data.saleEndsAt` | string | no | When that sale ends — the tile's countdown. |
| `data.aiMedia` | boolean | yes | The listing's photos/video include AI-generated media (or the seller declared it) — the tile's AI tag. |
| `data.aiMediaDetected` | boolean | yes | The AI tag is there only because Crossly's detector flagged an image (0507). |
| `data.shipsFromCountry` | string | yes | ISO alpha-2 the seller ships from (storefront ship-from, default US) — the tile's "Ships from {country}" chip when it isn't the buyer's. |
| `data.hasPassport` | boolean | no | The item has an active Crossly Passport (the tile's "Crossly Passport" chip, docs/PASSPORTS.md §7.4). Optional: only the main browse query reads it; other row builders leave it out. |
| `data.soldAt` | string | no | ISO timestamp of the sale. |
| `data.soldPriceCents` | number | no | Per-unit item price the buyer paid. Also in `priceCents`, so a plain product tile shows the sold price. |
| `data.soldQuantity` | number | no | Units in this sale. |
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
      "slug": "string",
      "title": "string",
      "priceCents": 0,
      "compareAtCents": 0,
      "thumbnail": "string",
      "sellerDisplayName": "string",
      "sellerAvatarUrl": "string",
      "sellerHandle": "string",
      "brand": "string",
      "condition": "string",
      "promoted": true,
      "viewCount": 0,
      "watcherCount": 0,
      "soldCount": 0,
      "salePriceCents": 0,
      "saleEndsAt": "string",
      "aiMedia": true,
      "aiMediaDetected": true,
      "shipsFromCountry": "string",
      "hasPassport": true,
      "soldAt": "string",
      "soldPriceCents": 0,
      "soldQuantity": 0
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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X GET "https://crossly.net/api/v1/buyer/catalog/browse" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/browse', {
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
    "https://crossly.net/api/v1/buyer/catalog/browse",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/catalog/browse", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/browse');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/browse')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/browse"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-listbuyercatalogbrowse](https://crossly.net/shop/docs/ref-listbuyercatalogbrowse). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
