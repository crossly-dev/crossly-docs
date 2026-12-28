<!-- Synced from https://crossly.net/docs/ref-updatepricealertrule.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Change an alert rule, or switch it off with `active: false`. The whole rule is re-validated.

> Read this page on crossly.net: **[crossly.net/docs/ref-updatepricealertrule](https://crossly.net/docs/ref-updatepricealertrule)**, the always-current version.

## Change an alert rule, or switch it off with `active: false`. The whole rule is re-validated.

**`PATCH https://crossly.net/api/v1/price-alert-rules/{ruleId}`** — Change an alert rule, or switch it off with `active: false`. The whole rule is re-validated.

Thresholds are `thresholdCents` (integer cents) or `thresholdPct` (a fraction).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `ruleId` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `kind` | string | no | One of: `price_at_or_below` \| `price_at_or_above` \| `drop_pct` \| `back_in_stock` \| `out_of_stock` \| `profit_at_or_above`. |
| `series` | string | no | One of: `retail` \| `resale_active` \| `resale_sold`. |
| `thresholdCents` | number | no |  |
| `thresholdPct` | number | no |  |
| `platform` | string | no |  |
| `rearmMinutes` | number | no |  |
| `active` | boolean | no |  |

```json
{
  "kind": "price_at_or_below",
  "series": "retail",
  "thresholdCents": 0,
  "thresholdPct": 0,
  "platform": "string",
  "rearmMinutes": 0,
  "active": true
}
```

### Responses

**200** — OK

Fields: as for `200` of `POST /v1/price-watches/{id}/rules`.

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
curl -X PATCH "https://crossly.net/api/v1/price-alert-rules/{ruleId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"kind":"price_at_or_below","series":"retail","thresholdCents":0,"thresholdPct":0,"platform":"string","rearmMinutes":0,"active":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/price-alert-rules/{ruleId}', {
  method: 'PATCH',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"kind":"price_at_or_below","series":"retail","thresholdCents":0,"thresholdPct":0,"platform":"string","rearmMinutes":0,"active":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PATCH",
    "https://crossly.net/api/v1/price-alert-rules/{ruleId}",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"kind": "price_at_or_below", "series": "retail", "thresholdCents": 0, "thresholdPct": 0, "platform": "string", "rearmMinutes": 0, "active": True},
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
	req, _ := http.NewRequest("PATCH", "https://crossly.net/api/v1/price-alert-rules/{ruleId}", strings.NewReader(`{"kind":"price_at_or_below","series":"retail","thresholdCents":0,"thresholdPct":0,"platform":"string","rearmMinutes":0,"active":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/price-alert-rules/{ruleId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PATCH');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"kind":"price_at_or_below","series":"retail","thresholdCents":0,"thresholdPct":0,"platform":"string","rearmMinutes":0,"active":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/price-alert-rules/{ruleId}')
req = Net::HTTP::Patch.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"kind":"price_at_or_below","series":"retail","thresholdCents":0,"thresholdPct":0,"platform":"string","rearmMinutes":0,"active":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/price-alert-rules/{ruleId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PATCH", BodyPublishers.ofString("{\"kind\":\"price_at_or_below\",\"series\":\"retail\",\"thresholdCents\":0,\"thresholdPct\":0,\"platform\":\"string\",\"rearmMinutes\":0,\"active\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updatepricealertrule](https://crossly.net/docs/ref-updatepricealertrule). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
