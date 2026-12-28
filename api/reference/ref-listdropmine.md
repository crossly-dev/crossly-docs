<!-- Synced from https://crossly.net/docs/ref-listdropmine.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your drops, latest release first, with entries, winners, claims, the waitlist and expired holds.

> Read this page on crossly.net: **[crossly.net/docs/ref-listdropmine](https://crossly.net/docs/ref-listdropmine)**, the always-current version.

## Your drops, latest release first, with entries, winners, claims, the waitlist and expired holds.

**`GET https://crossly.net/api/v1/drops/mine`** — Your drops, latest release first, with entries, winners, claims, the waitlist and expired holds.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListDropMineItem[] | yes | The rows. |
| `data.listingIds` | string[] | yes |  |
| `data.stats` | object | yes |  |
| `data.stats.entries` | number | yes |  |
| `data.stats.won` | number | yes |  |
| `data.stats.claimed` | number | yes |  |
| `data.stats.waitlist` | number | yes |  |
| `data.stats.expired` | number | yes |  |
| `data.editable` | boolean | yes |  |
| `data.id` | string | yes |  |
| `data.title` | string | yes |  |
| `data.status` | string | yes | One of: `cancelled` \| `scheduled` \| `closed` \| `line_open` \| `released`. |
| `data.units` | number | yes |  |
| `data.eligibility` | string | yes | One of: `verified` \| `signed_in`. |
| `data.opensLineAt` | string | yes |  |
| `data.releaseAt` | string | yes |  |
| `data.seedHash` | string | no | sha256(seed), hex; null until the line opens. |
| `data.seed` | string | no | Revealed at release. |
| `data.drawVersion` | string | yes |  |
| `data.entries` | number | yes |  |
| `data.entryIds` | string[] | no | Sorted entry ids and the draw order, after release (capped; `truncated` says so). |
| `data.order` | string[] | no |  |
| `data.truncated` | boolean | yes |  |
| `data.claimed` | number | yes |  |
| `data.seller` | object | yes |  |
| `data.seller.name` | string | yes |  |
| `data.seller.shop` | object | no |  |
| `data.listings` | ListDropMineItemListings[] | yes |  |
| `data.listings.listingId` | string | yes |  |
| `data.listings.slug` | string | yes |  |
| `data.listings.title` | string | yes |  |
| `data.listings.priceCents` | number | yes |  |
| `data.listings.imageUrl` | string | no |  |
| `data.street` | object | no | Where on the street the line stands, when the seller has a street address. |
| `data.street.slug` | string | yes |  |
| `data.street.plotIndex` | number | no |  |
| `data.street.stallSpotIndex` | number | no |  |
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
      "listingIds": [
        "string"
      ],
      "stats": {
        "entries": 0,
        "won": 0,
        "claimed": 0,
        "waitlist": 0,
        "expired": 0
      },
      "editable": true,
      "id": "string",
      "title": "string",
      "status": "cancelled",
      "units": 0,
      "eligibility": "verified",
      "opensLineAt": "string",
      "releaseAt": "string",
      "seedHash": "string",
      "seed": "string",
      "drawVersion": "string",
      "entries": 0,
      "entryIds": [
        "string"
      ],
      "order": [
        "string"
      ],
      "truncated": true,
      "claimed": 0,
      "seller": {
        "name": "string",
        "shop": {
          "name": "string",
          "slug": "string"
        }
      },
      "listings": [
        {
          "listingId": "string",
          "slug": "string",
          "title": "string",
          "priceCents": 0,
          "imageUrl": "string"
        }
      ],
      "street": {
        "slug": "string",
        "plotIndex": 0,
        "stallSpotIndex": 0
      }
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
curl -X GET "https://crossly.net/api/v1/drops/mine" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/drops/mine', {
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
    "https://crossly.net/api/v1/drops/mine",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/drops/mine", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/drops/mine');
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

uri = URI('https://crossly.net/api/v1/drops/mine')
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
    .uri(URI.create("https://crossly.net/api/v1/drops/mine"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listdropmine](https://crossly.net/docs/ref-listdropmine). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
