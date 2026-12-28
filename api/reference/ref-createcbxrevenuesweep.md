<!-- Synced from https://crossly.net/docs/ref-createcbxrevenuesweep.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Move accrued revenue from the reserve to your revenue wallet.

> Read this page on crossly.net: **[crossly.net/docs/ref-createcbxrevenuesweep](https://crossly.net/docs/ref-createcbxrevenuesweep)**, the always-current version.

## Move accrued revenue from the reserve to your revenue wallet.

**`POST https://crossly.net/api/v1/cbx/revenue/sweep`** — Move accrued revenue from the reserve to your revenue wallet.

Computes what is genuinely free — reserve minus outstanding balances, minus claims in flight, minus the pool, minus unswept revenue — and moves at most that. If the reserve is short it moves NOTHING, whatever the ledger says: an under-covered reserve is not a reason to stop paying users, it is a reason to stop paying yourself. Send dryRun to see the arithmetic without moving tokens.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `maxBaseUnits` |  | no | Cap the sweep. Omit to move everything accrued. |
| `dryRun` | boolean | no | Report what would move without moving it. |

```json
{
  "maxBaseUnits": {},
  "dryRun": true
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.swept` | boolean | yes |  |
| `data.baseUnits` | string | yes |  |
| `data.txSig` | string | no |  |
| `data.reason` | string | no |  |
| `data.breakdown` | object | no |  |
| `data.breakdown.reserveBaseUnits` | string | yes |  |
| `data.breakdown.outstandingBaseUnits` | string | yes |  |
| `data.breakdown.inFlightBaseUnits` | string | yes |  |
| `data.breakdown.poolBaseUnits` | string | yes |  |
| `data.breakdown.accruedRevenueBaseUnits` | string | yes |  |
| `data.breakdown.freeBaseUnits` | string | yes |  |
| `data.breakdown.shortfall` | boolean | yes |  |

```json
{
  "data": {
    "swept": true,
    "baseUnits": "string",
    "txSig": "string",
    "reason": "string",
    "breakdown": {
      "reserveBaseUnits": "string",
      "outstandingBaseUnits": "string",
      "inFlightBaseUnits": "string",
      "poolBaseUnits": "string",
      "accruedRevenueBaseUnits": "string",
      "freeBaseUnits": "string",
      "shortfall": true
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
curl -X POST "https://crossly.net/api/v1/cbx/revenue/sweep" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"maxBaseUnits":{},"dryRun":true}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/cbx/revenue/sweep', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"maxBaseUnits":{},"dryRun":true}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/cbx/revenue/sweep",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"maxBaseUnits": {}, "dryRun": True},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/cbx/revenue/sweep", strings.NewReader(`{"maxBaseUnits":{},"dryRun":true}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/cbx/revenue/sweep');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"maxBaseUnits":{},"dryRun":true}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/cbx/revenue/sweep')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"maxBaseUnits":{},"dryRun":true}'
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
    .uri(URI.create("https://crossly.net/api/v1/cbx/revenue/sweep"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"maxBaseUnits\":{},\"dryRun\":true}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcbxrevenuesweep](https://crossly.net/docs/ref-createcbxrevenuesweep). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
