<!-- Synced from https://crossly.net/docs/ref-createcbxspend.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Redeem a user's CBX against an order.

> Read this page on crossly.net: **[crossly.net/docs/ref-createcbxspend](https://crossly.net/docs/ref-createcbxspend)**, the always-current version.

## Redeem a user's CBX against an order.

**`POST https://crossly.net/api/v1/cbx/spends`** — Redeem a user's CBX against an order.

Debits the user exactly what they spent — the skim is never added on top, because making CBX worth less when used than when sold would invert the whole reason to spend rather than liquidate. The skim comes out of YOUR fee on the order and is capped against it, so an order paid entirely in saved-up CBX does not have its whole margin eaten. Idempotent on externalId: a retried checkout returns the original spend rather than debiting twice. Spending is always free and has no minimum — that asymmetry against the withdrawal fee is what steers toward spending without ever telling anyone they cannot have their money.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `subjectId` | string | yes |  |
| `baseUnits` |  | yes | Gross tokens the user is spending, base units as a string. |
| `crosslyFeeCentsOnOrder` | number | yes | Your fee on this order, in cents. The margin the skim comes out of and is capped against. |
| `externalId` | string | yes | Your order id. Makes a retried checkout a no-op. |
| `centsPerToken` | number | no | Override the oracle spot. Normally omit. |

```json
{
  "subjectId": "string",
  "baseUnits": {},
  "crosslyFeeCentsOnOrder": 0,
  "externalId": "string",
  "centsPerToken": 0
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.spendId` | string | yes |  |
| `data.duplicate` | boolean | yes |  |
| `data.baseUnitsSpent` | string | yes |  |
| `data.skimTotalBaseUnits` | string | yes |  |
| `data.skimEventsBaseUnits` | string | yes |  |
| `data.skimPlatformBaseUnits` | string | yes |  |
| `data.skimCappedByOrderFee` | boolean | yes |  |
| `data.centsPerToken` | number | yes |  |

```json
{
  "data": {
    "spendId": "string",
    "duplicate": true,
    "baseUnitsSpent": "string",
    "skimTotalBaseUnits": "string",
    "skimEventsBaseUnits": "string",
    "skimPlatformBaseUnits": "string",
    "skimCappedByOrderFee": true,
    "centsPerToken": 0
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
curl -X POST "https://crossly.net/api/v1/cbx/spends" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"subjectId":"string","baseUnits":{},"crosslyFeeCentsOnOrder":0,"externalId":"string","centsPerToken":0}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/cbx/spends', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"subjectId":"string","baseUnits":{},"crosslyFeeCentsOnOrder":0,"externalId":"string","centsPerToken":0}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/cbx/spends",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"subjectId": "string", "baseUnits": {}, "crosslyFeeCentsOnOrder": 0, "externalId": "string", "centsPerToken": 0},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/cbx/spends", strings.NewReader(`{"subjectId":"string","baseUnits":{},"crosslyFeeCentsOnOrder":0,"externalId":"string","centsPerToken":0}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/cbx/spends');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"subjectId":"string","baseUnits":{},"crosslyFeeCentsOnOrder":0,"externalId":"string","centsPerToken":0}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/cbx/spends')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"subjectId":"string","baseUnits":{},"crosslyFeeCentsOnOrder":0,"externalId":"string","centsPerToken":0}'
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
    .uri(URI.create("https://crossly.net/api/v1/cbx/spends"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"subjectId\":\"string\",\"baseUnits\":{},\"crosslyFeeCentsOnOrder\":0,\"externalId\":\"string\",\"centsPerToken\":0}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createcbxspend](https://crossly.net/docs/ref-createcbxspend). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
