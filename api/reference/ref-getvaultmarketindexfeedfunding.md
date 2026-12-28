<!-- Synced from https://crossly.net/docs/ref-getvaultmarketindexfeedfunding.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Reference funding for a perpetual-style future on the index: your premium `premiumBps` (TWAP of (impact mid - index)/index) through F = P + clamp(I - P, ±0.05%) per 8 h, |F| capped at 0.5%/day, with the index level it is relative to. The partner DCM computes and settles funding; this is the reference math.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketindexfeedfunding](https://crossly.net/docs/ref-getvaultmarketindexfeedfunding)**, the always-current version.

## Reference funding for a perpetual-style future on the index: your premium `premiumBps` (TWAP of (impact mid - index)/index) through F = P + clamp(I - P, ±0.05%) per 8 h, |F| capped at 0.5%/day, with the index level it is relative to. The partner DCM computes and settles funding; this is the reference math.

**`GET https://crossly.net/api/v1/vault-markets/index-feed/{slug}/funding`** — Reference funding for a perpetual-style future on the index: your premium `premiumBps` (TWAP of (impact mid - index)/index) through F = P + clamp(I - P, ±0.05%) per 8 h, |F| capped at 0.5%/day, with the index level it is relative to. The partner DCM computes and settles funding; this is the reference math.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |
| `premiumBps` | query | number | yes |  |
| `interestBps` | query | number | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `index` | object | yes |  |
| `index.slug` | string | yes |  |
| `index.name` | string | yes |  |
| `index.kind` | string | yes | One of: `custom` \| `brand` \| `category` \| `segment` \| `curated` \| `composite`. |
| `index.weighting` | string | yes | One of: `mark` \| `equal` \| `vault_cap` \| `turnover`. |
| `index.baseValue` | number | yes |  |
| `index.inceptionDay` | string | no |  |
| `level` | object | yes |  |
| `level.value` | number | yes |  |
| `level.basis` | string | yes |  |
| `level.coverageBps` | number | yes |  |
| `level.minCoverageBps` | number | yes |  |
| `level.pricedKeys` | number | yes |  |
| `level.keys` | number | yes |  |
| `level.lastClose` | object | no |  |
| `level.lastClose.day` | string | yes |  |
| `level.lastClose.value` | number | yes |  |
| `premiumBps` | number | yes |  |
| `interestBps` | number | yes |  |
| `funding` | object | yes |  |
| `funding.rateBps` | number | yes |  |
| `funding.hourlyBps` | number | yes |  |
| `funding.capped` | boolean | yes |  |
| `settledBy` | string | yes |  |
| `note` | string | yes |  |

```json
{
  "index": {
    "slug": "string",
    "name": "string",
    "kind": "custom",
    "weighting": "mark",
    "baseValue": 0,
    "inceptionDay": "string"
  },
  "level": {
    "value": 0,
    "basis": "string",
    "coverageBps": 0,
    "minCoverageBps": 0,
    "pricedKeys": 0,
    "keys": 0,
    "lastClose": {
      "day": "string",
      "value": 0
    }
  },
  "premiumBps": 0,
  "interestBps": 0,
  "funding": {
    "rateBps": 0,
    "hourlyBps": 0,
    "capped": true
  },
  "settledBy": "string",
  "note": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/index-feed/{slug}/funding?premiumBps=<premiumBps>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/index-feed/{slug}/funding?premiumBps=<premiumBps>', {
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
    "https://crossly.net/api/v1/vault-markets/index-feed/{slug}/funding?premiumBps=<premiumBps>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/index-feed/{slug}/funding?premiumBps=<premiumBps>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/index-feed/{slug}/funding?premiumBps=<premiumBps>');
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

uri = URI('https://crossly.net/api/v1/vault-markets/index-feed/{slug}/funding?premiumBps=<premiumBps>')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/index-feed/{slug}/funding?premiumBps=<premiumBps>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketindexfeedfunding](https://crossly.net/docs/ref-getvaultmarketindexfeedfunding). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
