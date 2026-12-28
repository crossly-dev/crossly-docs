<!-- Synced from https://crossly.net/docs/ref-getvaultmarketmark.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One book key mark with everything behind it: the price in cents, its quality (A trade-anchored, B firm two-sided, C indicative, none), its confidence in bps and the band in cents, when it was computed, whether risk may act on it (judged for margin), the related key it was implied from (impliedFrom: a grade, the model median of the other sizes, or an index; null when none), every stored input, and the learned relations it may be implied from.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketmark](https://crossly.net/docs/ref-getvaultmarketmark)**, the always-current version.

## One book key mark with everything behind it: the price in cents, its quality (A trade-anchored, B firm two-sided, C indicative, none), its confidence in bps and the band in cents, when it was computed, whether risk may act on it (judged for margin), the related key it was implied from (impliedFrom: a grade, the model median of the other sizes, or an index; null when none), every stored input, and the learned relations it may be implied from.

**`GET https://crossly.net/api/v1/vault-markets/marks/{bookKey}`** — One book key mark with everything behind it: the price in cents, its quality (A trade-anchored, B firm two-sided, C indicative, none), its confidence in bps and the band in cents, when it was computed, whether risk may act on it (judged for margin), the related key it was implied from (impliedFrom: a grade, the model median of the other sizes, or an index; null when none), every stored input, and the learned relations it may be implied from.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `bookKey` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `bookKey` | string | yes |  |
| `cents` | number | no |  |
| `quality` | string | yes | One of: `none` \| `C` \| `A` \| `B`. |
| `confidenceBps` | number | no |  |
| `band` | object | no |  |
| `band.lowCents` | number | yes |  |
| `band.highCents` | number | yes |  |
| `asOf` | string | no |  |
| `source` | string | yes |  |
| `seasoned` | boolean | yes |  |
| `usableForRisk` | boolean | yes | Judged for margin (the strictest freshness): whether risk may act on this mark. |
| `ltvAllowed` | boolean | yes |  |
| `impliedFrom` | object | no |  |
| `impliedFrom.relatedKey` | string | yes |  |
| `impliedFrom.relation` | string | yes |  |
| `impliedFrom.label` | string | no |  |
| `impliedFrom.ratio` | number | yes |  |
| `impliedFrom.impliedCents` | number | yes |  |
| `methodVersion` | number | no |  |
| `day` | string | no |  |
| `related` | GetVaultMarketMarkResponseRelated[] | yes | The learned relations this key can take an implied input from (vm_mark_ratios), best evidence first. |
| `related.relatedKey` | string | yes |  |
| `related.relation` | string | yes |  |
| `related.label` | string | no |  |
| `related.ratio` | number | yes |  |
| `related.logScale` | number | yes |  |
| `related.pairDays` | number | yes |  |
| `related.effectiveDays` | number | yes |  |
| `related.learnedAt` | string | yes |  |

```json
{
  "bookKey": "string",
  "cents": 0,
  "quality": "none",
  "confidenceBps": 0,
  "band": {
    "lowCents": 0,
    "highCents": 0
  },
  "asOf": "string",
  "source": "string",
  "seasoned": true,
  "usableForRisk": true,
  "ltvAllowed": true,
  "impliedFrom": {
    "relatedKey": "string",
    "relation": "string",
    "label": "string",
    "ratio": 0,
    "impliedCents": 0
  },
  "methodVersion": 0,
  "day": "string",
  "related": [
    {
      "relatedKey": "string",
      "relation": "string",
      "label": "string",
      "ratio": 0,
      "logScale": 0,
      "pairDays": 0,
      "effectiveDays": 0,
      "learnedAt": "string"
    }
  ]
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
curl -X GET "https://crossly.net/api/v1/vault-markets/marks/{bookKey}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/marks/{bookKey}', {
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
    "https://crossly.net/api/v1/vault-markets/marks/{bookKey}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/marks/{bookKey}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/marks/{bookKey}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/marks/{bookKey}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/marks/{bookKey}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketmark](https://crossly.net/docs/ref-getvaultmarketmark). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
