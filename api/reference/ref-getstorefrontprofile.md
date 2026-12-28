<!-- Synced from https://crossly.net/docs/ref-getstorefrontprofile.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your shop profile (the Crossly Shop page): banner, logo, tagline, bio, accent, announcement, shelves, blocks and All items options.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstorefrontprofile](https://crossly.net/docs/ref-getstorefrontprofile)**, the always-current version.

## Your shop profile (the Crossly Shop page): banner, logo, tagline, bio, accent, announcement, shelves, blocks and All items options.

**`GET https://crossly.net/api/v1/storefront/profile`** — Your shop profile (the Crossly Shop page): banner, logo, tagline, bio, accent, announcement, shelves, blocks and All items options.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.profile` | object | yes |  |
| `data.profile.version` | number | yes |  |
| `data.profile.bannerImageUrl` | string | no |  |
| `data.profile.logoImageUrl` | string | no |  |
| `data.profile.tagline` | string | yes |  |
| `data.profile.bio` | string | yes |  |
| `data.profile.accent` | string | yes | One of PROFILE_ACCENTS: tints the banner fallback, the follow button and shelf headings only. |
| `data.profile.announcement` | object | yes |  |
| `data.profile.shelves` | GetStorefrontProfileResponseDataProfileShelves[] | yes | Product shelves shown above "All items" (max 6). |
| `data.profile.blocks` | GetStorefrontProfileResponseDataProfileBlocks[] | yes | Which standard blocks show, in this order. |
| `data.profile.allItems` | object | yes | "All items" default sort and the filter chips (store's tags, categories, and the program chips buyers can narrow by: group buys, rentals, wholesale… — `?f=` on the listings route; absent = DEFAULT_PROGRAM_CHIPS). |
| `data.profile.linkWebsite` | boolean | yes | Whether "Visit our website" links to the site (only when the site is published). |
| `data.profile.useSiteTracking` | boolean | yes | Load the published website's pixels (and its cookie banner) on this Crossly Shop page too. Off by default. |

```json
{
  "data": {
    "profile": {
      "version": 0,
      "bannerImageUrl": "string",
      "logoImageUrl": "string",
      "tagline": "string",
      "bio": "string",
      "accent": "string",
      "announcement": {
        "enabled": true,
        "text": "string"
      },
      "shelves": [
        {
          "id": "string",
          "title": "string",
          "source": {},
          "layout": "rail"
        }
      ],
      "blocks": [
        {
          "kind": "events",
          "visible": true
        }
      ],
      "allItems": {
        "sort": "title",
        "showTagFilters": true,
        "showCategoryFilters": true,
        "programChips": [
          "live"
        ]
      },
      "linkWebsite": true,
      "useSiteTracking": true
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
curl -X GET "https://crossly.net/api/v1/storefront/profile" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront/profile', {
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
    "https://crossly.net/api/v1/storefront/profile",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/storefront/profile", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront/profile');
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

uri = URI('https://crossly.net/api/v1/storefront/profile')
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
    .uri(URI.create("https://crossly.net/api/v1/storefront/profile"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstorefrontprofile](https://crossly.net/docs/ref-getstorefrontprofile). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
