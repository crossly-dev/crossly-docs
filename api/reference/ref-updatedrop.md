<!-- Synced from https://crossly.net/docs/ref-updatedrop.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change a drop before its line opens (any of the set-up fields).

> Read this page on crossly.net: **[crossly.net/docs/ref-updatedrop](https://crossly.net/docs/ref-updatedrop)**, the always-current version.

## Change a drop before its line opens (any of the set-up fields).

**`PATCH https://crossly.net/api/v1/drops/{id}`** — Change a drop before its line opens (any of the set-up fields).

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
| `drop` | object | yes |  |
| `drop.listingIds` | string[] | yes |  |
| `drop.stats` | object | yes |  |
| `drop.stats.entries` | number | yes |  |
| `drop.stats.won` | number | yes |  |
| `drop.stats.claimed` | number | yes |  |
| `drop.stats.waitlist` | number | yes |  |
| `drop.stats.expired` | number | yes |  |
| `drop.editable` | boolean | yes |  |
| `drop.id` | string | yes |  |
| `drop.title` | string | yes |  |
| `drop.status` | string | yes | One of: `cancelled` \| `scheduled` \| `closed` \| `line_open` \| `released`. |
| `drop.units` | number | yes |  |
| `drop.eligibility` | string | yes | One of: `verified` \| `signed_in`. |
| `drop.opensLineAt` | string | yes |  |
| `drop.releaseAt` | string | yes |  |
| `drop.seedHash` | string | no | sha256(seed), hex; null until the line opens. |
| `drop.seed` | string | no | Revealed at release. |
| `drop.drawVersion` | string | yes |  |
| `drop.entries` | number | yes |  |
| `drop.entryIds` | string[] | no | Sorted entry ids and the draw order, after release (capped; `truncated` says so). |
| `drop.order` | string[] | no |  |
| `drop.truncated` | boolean | yes |  |
| `drop.claimed` | number | yes |  |
| `drop.seller` | object | yes |  |
| `drop.seller.name` | string | yes |  |
| `drop.seller.shop` | object | no |  |
| `drop.listings` | ListDropMineItemListings[] | yes |  |
| `drop.listings.listingId` | string | yes |  |
| `drop.listings.slug` | string | yes |  |
| `drop.listings.title` | string | yes |  |
| `drop.listings.priceCents` | number | yes |  |
| `drop.listings.imageUrl` | string | no |  |
| `drop.street` | object | no | Where on the street the line stands, when the seller has a street address. |
| `drop.street.slug` | string | yes |  |
| `drop.street.plotIndex` | number | no |  |
| `drop.street.stallSpotIndex` | number | no |  |

```json
{
  "drop": {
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
curl -X PATCH "https://crossly.net/api/v1/drops/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/drops/{id}', {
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
    "https://crossly.net/api/v1/drops/{id}",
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/drops/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/drops/{id}');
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

uri = URI('https://crossly.net/api/v1/drops/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/drops/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PATCH", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatedrop](https://crossly.net/docs/ref-updatedrop). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
