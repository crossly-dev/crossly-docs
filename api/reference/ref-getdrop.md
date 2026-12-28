<!-- Synced from https://crossly.net/docs/ref-getdrop.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A drop: its listings, units, times, eligibility, the sha256 seed commitment and the entry count. After release also the revealed seed, the sorted entry ids and the draw order (recompute it with drawWinners(seed, dropId, entryIds, units)).

> Read this page on crossly.net: **[crossly.net/docs/ref-getdrop](https://crossly.net/docs/ref-getdrop)**, the always-current version.

## A drop: its listings, units, times, eligibility, the sha256 seed commitment and the entry count. After release also the revealed seed, the sorted entry ids and the draw order (recompute it with drawWinners(seed, dropId, entryIds, units)).

**`GET https://crossly.net/api/v1/drops/{id}`** — A drop: its listings, units, times, eligibility, the sha256 seed commitment and the entry count. After release also the revealed seed, the sorted entry ids and the draw order (recompute it with drawWinners(seed, dropId, entryIds, units)).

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
curl -X GET "https://crossly.net/api/v1/drops/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/drops/{id}', {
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/drops/{id}", nil)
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

uri = URI('https://crossly.net/api/v1/drops/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/drops/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getdrop](https://crossly.net/docs/ref-getdrop). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
