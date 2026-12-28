<!-- Synced from https://crossly.net/docs/ref-getvaultmarketopening.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One opening key.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketopening](https://crossly.net/docs/ref-getvaultmarketopening)**, the always-current version.

## One opening key.

**`GET https://crossly.net/api/v1/vault-markets/opening/{slug}`** — One opening key.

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
| `slug` | string | yes |  |
| `title` | string | yes |  |
| `blurb` | string | no |  |
| `status` | string | yes | One of: `live` \| `cancelled` \| `opening` \| `planned` \| `inviting`. |
| `bookKey` | string | yes |  |
| `key` | object | yes |  |
| `key.variantId` | string | yes |  |
| `key.condition` | string | yes |  |
| `key.gradeKey` | string | no |  |
| `name` | string | no |  |
| `variantLabel` | string | no |  |
| `imageUrl` | string | no |  |
| `opensAt` | string | no |  |
| `unitsOnShelf` | number | yes |  |
| `dealersQuoting` | number | yes |  |
| `waitlist` | number | yes |  |
| `mark` | object | yes |  |
| `mark.cents` | number | no |  |
| `mark.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `mark.asOf` | string | no |  |
| `marketHref` | string | yes |  |
| `me` | object | no |  |
| `me.refCode` | string | yes |  |
| `me.invites` | number | yes |  |
| `me.position` | number | yes |  |
| `me.of` | number | yes |  |
| `earlyAccess` | object | no | Just opened: Crossly One members trade first; when everyone (and you) can. Null outside that window. |
| `earlyAccess.openedAt` | string | yes |  |
| `earlyAccess.everyoneFrom` | string | no |  |
| `earlyAccess.you` | object | no |  |
| `earlyAccess.you.allowed` | boolean | yes |  |
| `earlyAccess.you.at` | string | no |  |

```json
{
  "slug": "string",
  "title": "string",
  "blurb": "string",
  "status": "live",
  "bookKey": "string",
  "key": {
    "variantId": "string",
    "condition": "string",
    "gradeKey": "string"
  },
  "name": "string",
  "variantLabel": "string",
  "imageUrl": "string",
  "opensAt": "string",
  "unitsOnShelf": 0,
  "dealersQuoting": 0,
  "waitlist": 0,
  "mark": {
    "cents": 0,
    "quality": "none",
    "asOf": "string"
  },
  "marketHref": "string",
  "me": {
    "refCode": "string",
    "invites": 0,
    "position": 0,
    "of": 0
  },
  "earlyAccess": {
    "openedAt": "string",
    "everyoneFrom": "string",
    "you": {
      "allowed": true,
      "at": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/opening/{slug}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/opening/{slug}', {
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
    "https://crossly.net/api/v1/vault-markets/opening/{slug}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/opening/{slug}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/opening/{slug}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/opening/{slug}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/opening/{slug}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketopening](https://crossly.net/docs/ref-getvaultmarketopening). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
