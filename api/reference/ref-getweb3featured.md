<!-- Synced from https://crossly.net/docs/ref-getweb3featured.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The NFT home's featured collections: chosen by Crossly, else the hottest.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3featured](https://crossly.net/docs/ref-getweb3featured)**, the always-current version.

## The NFT home's featured collections: chosen by Crossly, else the hottest.

**`GET https://crossly.net/api/v1/web3/featured`** — The NFT home's featured collections: chosen by Crossly, else the hottest.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `banners` | GetWeb3FeaturedResponseBanners[] | yes |  |
| `banners.featuredId` | string | no | Set when an admin chose it; absent on the hot-collections fallback. |
| `banners.headline` | string | no |  |
| `banners.subline` | string | no |  |
| `banners.chain` | string | yes |  |
| `banners.contract` | string | yes |  |
| `banners.slug` | string | no | Readable URL segment (migration 0382); null for a nameless collection. |
| `banners.name` | string | no |  |
| `banners.imageUrl` | string | no |  |
| `banners.bannerUrl` | string | no |  |
| `banners.imageThumbUrl` | string | no | Our first-paint webps (migration 0385); null until the image is rehosted. |
| `banners.bannerThumbUrl` | string | no |  |
| `banners.verified` | boolean | yes |  |
| `banners.totalSupply` | string | no |  |
| `banners.category` | string | no |  |
| `banners.floorWei` | string | no |  |
| `banners.listed` | number | yes |  |
| `banners.volumeWei` | string | yes |  |
| `banners.sales` | number | yes |  |
| `banners.favorites` | number | yes |  |
| `source` | string | yes | One of: `admin` \| `hot`. |

```json
{
  "banners": [
    {
      "featuredId": "string",
      "headline": "string",
      "subline": "string",
      "chain": "string",
      "contract": "string",
      "slug": "string",
      "name": "string",
      "imageUrl": "string",
      "bannerUrl": "string",
      "imageThumbUrl": "string",
      "bannerThumbUrl": "string",
      "verified": true,
      "totalSupply": "string",
      "category": "string",
      "floorWei": "string",
      "listed": 0,
      "volumeWei": "string",
      "sales": 0,
      "favorites": 0
    }
  ],
  "source": "admin"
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
curl -X GET "https://crossly.net/api/v1/web3/featured" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/featured', {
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
    "https://crossly.net/api/v1/web3/featured",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/featured", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/featured');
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

uri = URI('https://crossly.net/api/v1/web3/featured')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/featured"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3featured](https://crossly.net/docs/ref-getweb3featured). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
