<!-- Synced from https://crossly.net/docs/ref-getvaultmarketwidgetindex.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What the <crossly-index> widget shows: level, closes, quality, n, as-of, or `insufficient`.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketwidgetindex](https://crossly.net/docs/ref-getvaultmarketwidgetindex)**, the always-current version.

## What the <crossly-index> widget shows: level, closes, quality, n, as-of, or `insufficient`.

**`GET https://crossly.net/api/v1/vault-markets/widgets/index/{slug}`** — What the <crossly-index> widget shows: level, closes, quality, n, as-of, or `insufficient`.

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
| `name` | string | yes |  |
| `description` | string | no |  |
| `kind` | string | yes | One of: `custom` \| `brand` \| `category` \| `segment` \| `curated` \| `composite`. |
| `weighting` | string | yes | One of: `mark` \| `equal` \| `vault_cap` \| `turnover`. |
| `baseValue` | number | yes |  |
| `inceptionDay` | string | no |  |
| `level` | number | no |  |
| `changeBps` | number | no |  |
| `sinceInceptionBps` | number | no |  |
| `points` | GetVaultMarketOptionAnalyticResponseHistoricalVolSeries[] | yes |  |
| `points.day` | string | yes |  |
| `points.value` | number | yes |  |
| `quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `n` | number | yes |  |
| `members` | number | yes |  |
| `asOf` | string | no |  |
| `insufficient` | boolean | yes |  |
| `href` | string | yes |  |

```json
{
  "slug": "string",
  "name": "string",
  "description": "string",
  "kind": "custom",
  "weighting": "mark",
  "baseValue": 0,
  "inceptionDay": "string",
  "level": 0,
  "changeBps": 0,
  "sinceInceptionBps": 0,
  "points": [
    {
      "day": "string",
      "value": 0
    }
  ],
  "quality": "none",
  "n": 0,
  "members": 0,
  "asOf": "string",
  "insufficient": true,
  "href": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/widgets/index/{slug}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/widgets/index/{slug}', {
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
    "https://crossly.net/api/v1/vault-markets/widgets/index/{slug}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/widgets/index/{slug}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/widgets/index/{slug}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/widgets/index/{slug}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/widgets/index/{slug}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketwidgetindex](https://crossly.net/docs/ref-getvaultmarketwidgetindex). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
