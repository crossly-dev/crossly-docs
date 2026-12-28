<!-- Synced from https://crossly.net/docs/ref-updatestorefront.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Update your storefront design. Omitted fields are unchanged, null clears. published=false keeps the design as a draft and buyers see the standard storefront.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatestorefront](https://crossly.net/docs/ref-updatestorefront)**, the always-current version.

## Update your storefront design. Omitted fields are unchanged, null clears. published=false keeps the design as a draft and buyers see the standard storefront.

**`PUT https://crossly.net/api/v1/storefront`** — Update your storefront design. Omitted fields are unchanged, null clears. published=false keeps the design as a draft and buyers see the standard storefront.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bannerImageUrl` | string | no |  |
| `logoImageUrl` | string | no |  |
| `tagline` | string | no |  |
| `bio` | string | no |  |
| `theme` | object | no |  |
| `theme.primaryColor` | string | no |  |
| `theme.accentColor` | string | no |  |
| `theme.backgroundColor` | string | no |  |
| `theme.textColor` | string | no |  |
| `theme.font` | string | no | One of: `system` \| `display` \| `rounded` \| `mono` \| `serif`. |
| `theme.density` | string | no | One of: `compact` \| `comfortable` \| `spacious`. |
| `theme.buttonStyle` | string | no | One of: `square` \| `pill` \| `rounded`. |
| `seoTitle` | string | no |  |
| `seoDescription` | string | no |  |
| `socialLinks` | object | no |  |
| `socialLinks.website` | string | no |  |
| `socialLinks.x` | string | no |  |
| `socialLinks.facebook` | string | no |  |
| `socialLinks.instagram` | string | no |  |
| `socialLinks.tiktok` | string | no |  |
| `socialLinks.youtube` | string | no |  |
| `socialLinks.pinterest` | string | no |  |
| `published` | boolean | no |  |

```json
{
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
  "published": true
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/storefront`.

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
curl -X PUT "https://crossly.net/api/v1/storefront" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"bannerImageUrl":"string","logoImageUrl":"string","tagline":"string","bio":"string","theme":{"primaryColor":"string","accentColor":"string","backgroundColor":"string","textColor":"string","font":"system","density":"compact","buttonStyle":"square"},"seoTitle":"string","seoDescription":"string","socialLinks":{"website":"string","x":"string","facebook":"string","instagram":"string","tiktok":"string","youtube":"string","pinterest":"string"},"published":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/storefront', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"bannerImageUrl":"string","logoImageUrl":"string","tagline":"string","bio":"string","theme":{"primaryColor":"string","accentColor":"string","backgroundColor":"string","textColor":"string","font":"system","density":"compact","buttonStyle":"square"},"seoTitle":"string","seoDescription":"string","socialLinks":{"website":"string","x":"string","facebook":"string","instagram":"string","tiktok":"string","youtube":"string","pinterest":"string"},"published":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/storefront",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"bannerImageUrl": "string", "logoImageUrl": "string", "tagline": "string", "bio": "string", "theme": {"primaryColor": "string", "accentColor": "string", "backgroundColor": "string", "textColor": "string", "font": "system", "density": "compact", "buttonStyle": "square"}, "seoTitle": "string", "seoDescription": "string", "socialLinks": {"website": "string", "x": "string", "facebook": "string", "instagram": "string", "tiktok": "string", "youtube": "string", "pinterest": "string"}, "published": True},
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
	"strings"
)

func main() {
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/storefront", strings.NewReader(`{"bannerImageUrl":"string","logoImageUrl":"string","tagline":"string","bio":"string","theme":{"primaryColor":"string","accentColor":"string","backgroundColor":"string","textColor":"string","font":"system","density":"compact","buttonStyle":"square"},"seoTitle":"string","seoDescription":"string","socialLinks":{"website":"string","x":"string","facebook":"string","instagram":"string","tiktok":"string","youtube":"string","pinterest":"string"},"published":true}`))
	req.Header.Set("Authorization", "Bearer $CROSSLY_API_KEY")
	req.Header.Set("Content-Type", "application/json")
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
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"bannerImageUrl":"string","logoImageUrl":"string","tagline":"string","bio":"string","theme":{"primaryColor":"string","accentColor":"string","backgroundColor":"string","textColor":"string","font":"system","density":"compact","buttonStyle":"square"},"seoTitle":"string","seoDescription":"string","socialLinks":{"website":"string","x":"string","facebook":"string","instagram":"string","tiktok":"string","youtube":"string","pinterest":"string"},"published":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/storefront')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"bannerImageUrl":"string","logoImageUrl":"string","tagline":"string","bio":"string","theme":{"primaryColor":"string","accentColor":"string","backgroundColor":"string","textColor":"string","font":"system","density":"compact","buttonStyle":"square"},"seoTitle":"string","seoDescription":"string","socialLinks":{"website":"string","x":"string","facebook":"string","instagram":"string","tiktok":"string","youtube":"string","pinterest":"string"},"published":true}'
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
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"bannerImageUrl\":\"string\",\"logoImageUrl\":\"string\",\"tagline\":\"string\",\"bio\":\"string\",\"theme\":{\"primaryColor\":\"string\",\"accentColor\":\"string\",\"backgroundColor\":\"string\",\"textColor\":\"string\",\"font\":\"system\",\"density\":\"compact\",\"buttonStyle\":\"square\"},\"seoTitle\":\"string\",\"seoDescription\":\"string\",\"socialLinks\":{\"website\":\"string\",\"x\":\"string\",\"facebook\":\"string\",\"instagram\":\"string\",\"tiktok\":\"string\",\"youtube\":\"string\",\"pinterest\":\"string\"},\"published\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatestorefront](https://crossly.net/docs/ref-updatestorefront). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
