<!-- Synced from https://crossly.net/docs/ref-createpricewatchrule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Add an alert rule to a watch (price at or below / above, % drop, back in stock, out of stock, profit).

> Read this page on crossly.net: **[crossly.net/docs/ref-createpricewatchrule](https://crossly.net/docs/ref-createpricewatchrule)**, the always-current version.

## Add an alert rule to a watch (price at or below / above, % drop, back in stock, out of stock, profit).

**`POST https://crossly.net/api/v1/price-watches/{id}/rules`** — Add an alert rule to a watch (price at or below / above, % drop, back in stock, out of stock, profit).

Body: `kind` plus its threshold: `thresholdCents` (integer cents) for the price and profit kinds, `thresholdPct` (a fraction, 0.02 to 0.9) for drop_pct. Optional `series` (retail, resale_active, resale_sold), `platform`, `rearmMinutes` (60 to 43200; 0 fires once). 409 past 5 rules per watch or 500 per account.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `watchId` | string | yes |  |
| `kind` | string | yes | One of: `price_at_or_below` \| `price_at_or_above` \| `drop_pct` \| `back_in_stock` \| `out_of_stock` \| `profit_at_or_above`. |
| `series` | string | yes | One of: `retail` \| `resale_active` \| `resale_sold`. |
| `thresholdCents` | number | no |  |
| `thresholdPct` | number | no |  |
| `platform` | string | no |  |
| `rearmMinutes` | number | yes |  |
| `active` | boolean | yes |  |
| `lastFiredAt` | string | no |  |
| `lastFiredPriceCents` | number | no |  |
| `createdAt` | string | yes |  |

```json
{
  "id": "string",
  "watchId": "string",
  "kind": "price_at_or_below",
  "series": "retail",
  "thresholdCents": 0,
  "thresholdPct": 0,
  "platform": "string",
  "rearmMinutes": 0,
  "active": true,
  "lastFiredAt": "string",
  "lastFiredPriceCents": 0,
  "createdAt": "string"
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
curl -X POST "https://crossly.net/api/v1/price-watches/{id}/rules" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-watches/{id}/rules', {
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
    "https://crossly.net/api/v1/price-watches/{id}/rules",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/price-watches/{id}/rules", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-watches/{id}/rules');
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

uri = URI('https://crossly.net/api/v1/price-watches/{id}/rules')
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
    .uri(URI.create("https://crossly.net/api/v1/price-watches/{id}/rules"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createpricewatchrule](https://crossly.net/docs/ref-createpricewatchrule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
