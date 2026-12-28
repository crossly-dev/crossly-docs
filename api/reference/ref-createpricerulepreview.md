<!-- Synced from https://crossly.net/docs/ref-createpricerulepreview.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Compute the price each marketplace would list a listing (or a price) at.

> Read this page on crossly.net: **[crossly.net/docs/ref-createpricerulepreview](https://crossly.net/docs/ref-createpricerulepreview)**, the always-current version.

## Compute the price each marketplace would list a listing (or a price) at.

**`POST https://crossly.net/api/v1/price-rules/preview`** — Compute the price each marketplace would list a listing (or a price) at.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | CreatePriceRulePreviewItem[] | yes | The rows. |
| `data.platform` | string | yes |  |
| `data.source` | string | yes | 'override' = the listing's own price for this platform; 'ruled' = a rule priced it; 'unruled' = the master price as-is; 'refused' = the rule cannot price it (no FX rate / ≤ 0) and a publish would be refused. One of: `override` \| `refused` \| `ruled` \| `unruled`. |
| `data.price` | number | no |  |
| `data.currency` | string | no |  |
| `data.ruleId` | string | no |  |
| `data.steps` | CreatePriceRulePreviewItemStepsItem[] | yes |  |
| `data.steps.kind` | string | yes |  |
| `data.steps.primaryPlatform` | string | no |  |
| `data.steps.primaryNet` | number | no |  |
| `data.steps.value` | number | yes |  |
| `data.steps.from` | string | no |  |
| `data.steps.to` | string | no |  |
| `data.steps.rate` | number | no |  |
| `data.steps.bufferPercent` | number | no |  |
| `data.steps.percent` | number | no |  |
| `data.steps.amount` | number | no |  |
| `data.steps.mode` | string | no | One of: `none` \| `99` \| `95` \| `whole`. |
| `data.steps.floor` | number | no |  |
| `data.steps.ceiling` | number | no |  |
| `data.message` | string | no |  |
| `data.fee` | number | no | The platform's fee on `price` and the payout after it, in `currency`; null without a price. |
| `data.net` | number | no |  |
| `pagination` | object | no | Present only when the endpoint pages. Absent — not null — when it returns everything. |
| `pagination.page` | integer | yes | 1-indexed page number. |
| `pagination.limit` | integer | yes | Rows per page. |
| `pagination.total` | integer | no | Total matching rows, when the endpoint counts them. |
| `pagination.totalPages` | integer | no | Derived from total and limit. |
| `pagination.pages` | integer | no | Deprecated alias of `totalPages`, sent only by GET /v1/inventory (its original name). Read `totalPages`. |
| `meta` | object | no | Endpoint-specific extras that are NOT pagination — e.g. `pendingCents`, `basis`. Omitted when empty. |

```json
{
  "data": [
    {
      "platform": "string",
      "source": "override",
      "price": 0,
      "currency": "string",
      "ruleId": "string",
      "steps": [
        {
          "kind": "string",
          "primaryPlatform": "string",
          "primaryNet": 0,
          "value": 0,
          "from": "string",
          "to": "string",
          "rate": 0,
          "bufferPercent": 0,
          "percent": 0,
          "amount": 0,
          "mode": "none",
          "floor": 0,
          "ceiling": 0
        }
      ],
      "message": "string",
      "fee": 0,
      "net": 0
    }
  ],
  "pagination": {
    "page": 0,
    "limit": 0,
    "total": 0,
    "totalPages": 0,
    "pages": 0
  },
  "meta": {}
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
curl -X POST "https://crossly.net/api/v1/price-rules/preview" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-rules/preview', {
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
    "https://crossly.net/api/v1/price-rules/preview",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/price-rules/preview", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-rules/preview');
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

uri = URI('https://crossly.net/api/v1/price-rules/preview')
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
    .uri(URI.create("https://crossly.net/api/v1/price-rules/preview"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createpricerulepreview](https://crossly.net/docs/ref-createpricerulepreview). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
