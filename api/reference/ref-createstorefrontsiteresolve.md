<!-- Synced from https://crossly.net/docs/ref-createstorefrontsiteresolve.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The live listings a ListingSource (manual, tags, category, smart rule or all) selects from your store, and how many match.

> Read this page on crossly.net: **[crossly.net/docs/ref-createstorefrontsiteresolve](https://crossly.net/docs/ref-createstorefrontsiteresolve)**, the always-current version.

## The live listings a ListingSource (manual, tags, category, smart rule or all) selects from your store, and how many match.

**`POST https://crossly.net/api/v1/storefront/site/resolve`** — The live listings a ListingSource (manual, tags, category, smart rule or all) selects from your store, and how many match.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.items` | CreateStorefrontSiteResolveResponseDataItems[] | yes |  |
| `data.items.id` | string | yes | platform_listings.id (what manual sources and `/site/:slug/products/:id` carry). |
| `data.items.slug` | string | yes | The public listing slug (platform_listing_id): the Crossly product page is `/shop/:slug`. |
| `data.items.title` | string | yes |  |
| `data.items.priceCents` | number | yes |  |
| `data.items.compareAtCents` | number | no |  |
| `data.items.currency` | string | yes |  |
| `data.items.imageUrl` | string | no |  |
| `data.items.imageUrl2` | string | no | Second photo, for the hover-swap card. |
| `data.items.condition` | string | no |  |
| `data.items.brand` | string | no |  |
| `data.items.size` | string | no |  |
| `data.items.tags` | string[] | yes |  |
| `data.items.quantity` | number | yes |  |
| `data.items.href` | string | yes | Crossly listing page (the profile) or the site's own product page (`/site/:slug/products/:id`). |
| `data.items.createdAt` | string | yes |  |
| `data.items.badges` | string[] | no | Program badges (group buy, rent, members, deal…): ./filters.ts PROGRAM_SECTION_LABELS. |
| `data.total` | number | yes |  |

```json
{
  "data": {
    "items": [
      {
        "id": "string",
        "slug": "string",
        "title": "string",
        "priceCents": 0,
        "compareAtCents": 0,
        "currency": "string",
        "imageUrl": "string",
        "imageUrl2": "string",
        "condition": "string",
        "brand": "string",
        "size": "string",
        "tags": [
          "string"
        ],
        "quantity": 0,
        "href": "string",
        "createdAt": "string",
        "badges": [
          "string"
        ]
      }
    ],
    "total": 0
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
curl -X POST "https://crossly.net/api/v1/storefront/site/resolve" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/site/resolve', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/storefront/site/resolve",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/storefront/site/resolve", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/site/resolve');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/storefront/site/resolve')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/site/resolve"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createstorefrontsiteresolve](https://crossly.net/docs/ref-createstorefrontsiteresolve). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
