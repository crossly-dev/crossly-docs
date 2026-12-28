<!-- Synced from https://crossly.net/docs/ref-getstorefront.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your storefront design: banner, logo, tagline, bio, theme, SEO title and description, social links, and whether it is published.

> Read this page on crossly.net: **[crossly.net/docs/ref-getstorefront](https://crossly.net/docs/ref-getstorefront)**, the always-current version.

## Your storefront design: banner, logo, tagline, bio, theme, SEO title and description, social links, and whether it is published.

**`GET https://crossly.net/api/v1/storefront`** — Your storefront design: banner, logo, tagline, bio, theme, SEO title and description, social links, and whether it is published.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.bannerImageUrl` | string | no |  |
| `data.logoImageUrl` | string | no |  |
| `data.tagline` | string | no |  |
| `data.bio` | string | no |  |
| `data.theme` | object | no |  |
| `data.theme.primaryColor` | string | no |  |
| `data.theme.accentColor` | string | no |  |
| `data.theme.backgroundColor` | string | no |  |
| `data.theme.textColor` | string | no |  |
| `data.theme.font` | string | no | One of: `system` \| `display` \| `rounded` \| `mono` \| `serif`. |
| `data.theme.density` | string | no | One of: `compact` \| `comfortable` \| `spacious`. |
| `data.theme.buttonStyle` | string | no | One of: `square` \| `pill` \| `rounded`. |
| `data.seoTitle` | string | no |  |
| `data.seoDescription` | string | no |  |
| `data.socialLinks` | object | no |  |
| `data.socialLinks.website` | string | no |  |
| `data.socialLinks.x` | string | no |  |
| `data.socialLinks.facebook` | string | no |  |
| `data.socialLinks.instagram` | string | no |  |
| `data.socialLinks.tiktok` | string | no |  |
| `data.socialLinks.youtube` | string | no |  |
| `data.socialLinks.pinterest` | string | no |  |
| `data.published` | boolean | yes |  |
| `data.publishedAt` | string | no |  |
| `data.customDomain` | string | no |  |
| `data.customDomainVerifiedAt` | string | no |  |

```json
{
  "data": {
    "bannerImageUrl": "string",
    "logoImageUrl": "string",
    "tagline": "string",
    "bio": "string",
    "theme": {
      "primaryColor": "string",
      "accentColor": "string",
      "backgroundColor": "string",
      "textColor": "string",
      "font": "system",
      "density": "compact",
      "buttonStyle": "square"
    },
    "seoTitle": "string",
    "seoDescription": "string",
    "socialLinks": {
      "website": "string",
      "x": "string",
      "facebook": "string",
      "instagram": "string",
      "tiktok": "string",
      "youtube": "string",
      "pinterest": "string"
    },
    "published": true,
    "publishedAt": "string",
    "customDomain": "string",
    "customDomainVerifiedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/storefront" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront', {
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
    "https://crossly.net/api/v1/storefront",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/storefront", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/storefront');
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

uri = URI('https://crossly.net/api/v1/storefront')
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
    .uri(URI.create("https://crossly.net/api/v1/storefront"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getstorefront](https://crossly.net/docs/ref-getstorefront). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
