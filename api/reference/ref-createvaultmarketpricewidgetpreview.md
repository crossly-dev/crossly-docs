<!-- Synced from https://crossly.net/docs/ref-createvaultmarketpricewidgetpreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What a widget would show before you save it: `view` (value, move, quality, n, as-of, link back) and `html`, the exact page the iframe serves. Nothing is stored.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketpricewidgetpreview](https://crossly.net/docs/ref-createvaultmarketpricewidgetpreview)**, the always-current version.

## What a widget would show before you save it: `view` (value, move, quality, n, as-of, link back) and `html`, the exact page the iframe serves. Nothing is stored.

**`POST https://crossly.net/api/v1/vault-markets/price-widgets/preview`** — What a widget would show before you save it: `view` (value, move, quality, n, as-of, link back) and `html`, the exact page the iframe serves. Nothing is stored.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `view` | object | yes |  |
| `view.id` | string | no |  |
| `view.kind` | string | yes | One of: `index` \| `mark`. |
| `view.title` | string | yes | The market's or index's name. |
| `view.subtitle` | string | no | The variant and grade (a market), or the index kind. |
| `view.imageUrl` | string | no |  |
| `view.value` | number | no | The mark in cents (a market) or the level (an index); null when too thin to show. |
| `view.valueText` | string | yes | "$1,234.00", "1,042.17", or "No market yet" / "Insufficient data". |
| `view.changeBps` | number | no | The move over the range, from the first to the last point; null with fewer than two. |
| `view.changeText` | string | no |  |
| `view.points` | number[] | yes | Daily values for the sparkline (cents or level), oldest first. |
| `view.quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `view.n` | number | yes |  |
| `view.nText` | string | yes | "12 trades (30 d)" or "18 markets". |
| `view.asOf` | string | no |  |
| `view.insufficient` | boolean | yes |  |
| `view.href` | string | yes | Absolute; through the creator's affiliate link when they have an eligible code. |
| `view.source` | string | yes |  |
| `view.disclosure` | string | no | Shown whenever the link carries a creator's code. |
| `view.range` | string | yes | One of: `1y` \| `1m` \| `3m` \| `6m` \| `5y`. |
| `view.layout` | string | yes | One of: `chart` \| `compact`. |
| `view.theme` | string | yes | One of: `auto` \| `light` \| `dark`. |
| `html` | string | yes |  |
| `frame` | object | yes |  |
| `frame.width` | number | yes |  |
| `frame.height` | number | yes |  |

```json
{
  "view": {
    "id": "string",
    "kind": "index",
    "title": "string",
    "subtitle": "string",
    "imageUrl": "string",
    "value": 0,
    "valueText": "string",
    "changeBps": 0,
    "changeText": "string",
    "points": [
      0
    ],
    "quality": "none",
    "n": 0,
    "nText": "string",
    "asOf": "string",
    "insufficient": true,
    "href": "string",
    "source": "string",
    "disclosure": "string",
    "range": "1y",
    "layout": "chart",
    "theme": "auto"
  },
  "html": "string",
  "frame": {
    "width": 0,
    "height": 0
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
curl -X POST "https://crossly.net/api/v1/vault-markets/price-widgets/preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/price-widgets/preview', {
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
    "https://crossly.net/api/v1/vault-markets/price-widgets/preview",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/price-widgets/preview", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/price-widgets/preview');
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

uri = URI('https://crossly.net/api/v1/vault-markets/price-widgets/preview')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/price-widgets/preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketpricewidgetpreview](https://crossly.net/docs/ref-createvaultmarketpricewidgetpreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
