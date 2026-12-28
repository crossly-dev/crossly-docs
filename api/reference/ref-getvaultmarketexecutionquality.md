<!-- Synced from https://crossly.net/docs/ref-getvaultmarketexecutionquality.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The quarterly execution-quality report (Rule 605 style): fill rates, speed, effective vs quoted spread and shortfall by order type and size, and the busiest keys. `quarter` like 2026-Q4; the current quarter is provisional.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarketexecutionquality](https://crossly.net/docs/ref-getvaultmarketexecutionquality)**, the always-current version.

## The quarterly execution-quality report (Rule 605 style): fill rates, speed, effective vs quoted spread and shortfall by order type and size, and the busiest keys. `quarter` like 2026-Q4; the current quarter is provisional.

**`GET https://crossly.net/api/v1/vault-markets/execution-quality`** — The quarterly execution-quality report (Rule 605 style): fill rates, speed, effective vs quoted spread and shortfall by order type and size, and the busiest keys. `quarter` like 2026-Q4; the current quarter is provisional.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `quarter` | string | yes |  |
| `from` | string | yes |  |
| `to` | string | yes |  |
| `provisional` | boolean | yes |  |
| `total` | object | yes |  |
| `total.orders` | number | yes |  |
| `total.unitsOrdered` | number | yes |  |
| `total.unitsFilled` | number | yes |  |
| `total.fillRateBps` | number | no |  |
| `total.medianTimeToFirstFillMs` | number | no |  |
| `total.avgEffectiveSpreadBps` | number | no |  |
| `total.avgQuotedSpreadBps` | number | no |  |
| `total.effectiveOverQuoted` | number | no |  |
| `total.avgShortfallBps` | number | no |  |
| `total.measuredSpreads` | number | yes |  |
| `byOrderTypeAndSize` | GetVaultMarketExecutionQualityResponseByOrderTypeAndSize[] | yes |  |
| `byOrderTypeAndSize.orders` | number | yes |  |
| `byOrderTypeAndSize.unitsOrdered` | number | yes |  |
| `byOrderTypeAndSize.unitsFilled` | number | yes |  |
| `byOrderTypeAndSize.fillRateBps` | number | no |  |
| `byOrderTypeAndSize.medianTimeToFirstFillMs` | number | no |  |
| `byOrderTypeAndSize.avgEffectiveSpreadBps` | number | no |  |
| `byOrderTypeAndSize.avgQuotedSpreadBps` | number | no |  |
| `byOrderTypeAndSize.effectiveOverQuoted` | number | no |  |
| `byOrderTypeAndSize.avgShortfallBps` | number | no |  |
| `byOrderTypeAndSize.measuredSpreads` | number | yes |  |
| `byOrderTypeAndSize.type` | string | yes |  |
| `byOrderTypeAndSize.size` | string | yes | One of: `under_500` \| `500_2500` \| `2500_10000` \| `10000_plus`. |
| `byOrderTypeAndSize.sizeLabel` | string | yes |  |
| `busiestKeys` | GetVaultMarketExecutionQualityResponseBusiestKeys[] | yes |  |
| `busiestKeys.orders` | number | yes |  |
| `busiestKeys.unitsOrdered` | number | yes |  |
| `busiestKeys.unitsFilled` | number | yes |  |
| `busiestKeys.fillRateBps` | number | no |  |
| `busiestKeys.medianTimeToFirstFillMs` | number | no |  |
| `busiestKeys.avgEffectiveSpreadBps` | number | no |  |
| `busiestKeys.avgQuotedSpreadBps` | number | no |  |
| `busiestKeys.effectiveOverQuoted` | number | no |  |
| `busiestKeys.avgShortfallBps` | number | no |  |
| `busiestKeys.measuredSpreads` | number | yes |  |
| `busiestKeys.bookKey` | string | yes |  |
| `busiestKeys.title` | string | yes |  |
| `method` | string[] | yes |  |
| `orderHandlingVersion` | string | yes |  |

```json
{
  "quarter": "string",
  "from": "string",
  "to": "string",
  "provisional": true,
  "total": {
    "orders": 0,
    "unitsOrdered": 0,
    "unitsFilled": 0,
    "fillRateBps": 0,
    "medianTimeToFirstFillMs": 0,
    "avgEffectiveSpreadBps": 0,
    "avgQuotedSpreadBps": 0,
    "effectiveOverQuoted": 0,
    "avgShortfallBps": 0,
    "measuredSpreads": 0
  },
  "byOrderTypeAndSize": [
    {
      "orders": 0,
      "unitsOrdered": 0,
      "unitsFilled": 0,
      "fillRateBps": 0,
      "medianTimeToFirstFillMs": 0,
      "avgEffectiveSpreadBps": 0,
      "avgQuotedSpreadBps": 0,
      "effectiveOverQuoted": 0,
      "avgShortfallBps": 0,
      "measuredSpreads": 0,
      "type": "string",
      "size": "under_500",
      "sizeLabel": "string"
    }
  ],
  "busiestKeys": [
    {
      "orders": 0,
      "unitsOrdered": 0,
      "unitsFilled": 0,
      "fillRateBps": 0,
      "medianTimeToFirstFillMs": 0,
      "avgEffectiveSpreadBps": 0,
      "avgQuotedSpreadBps": 0,
      "effectiveOverQuoted": 0,
      "avgShortfallBps": 0,
      "measuredSpreads": 0,
      "bookKey": "string",
      "title": "string"
    }
  ],
  "method": [
    "string"
  ],
  "orderHandlingVersion": "string"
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
curl -X GET "https://crossly.net/api/v1/vault-markets/execution-quality" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/execution-quality', {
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
    "https://crossly.net/api/v1/vault-markets/execution-quality",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/execution-quality", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/execution-quality');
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

uri = URI('https://crossly.net/api/v1/vault-markets/execution-quality')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/execution-quality"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarketexecutionquality](https://crossly.net/docs/ref-getvaultmarketexecutionquality). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
