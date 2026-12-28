<!-- Synced from https://crossly.net/docs/ref-getvaultmarkettcabyorderid.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One order's TCA, including slippage against the VWAP of eligible trades while it worked.

> Read this page on crossly.net: **[crossly.net/docs/ref-getvaultmarkettcabyorderid](https://crossly.net/docs/ref-getvaultmarkettcabyorderid)**, the always-current version.

## One order's TCA, including slippage against the VWAP of eligible trades while it worked.

**`GET https://crossly.net/api/v1/vault-markets/tca/{orderId}`** — One order's TCA, including slippage against the VWAP of eligible trades while it worked.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `orderId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `orderId` | string | yes |  |
| `bookKey` | string | yes |  |
| `side` | string | yes | One of: `buy` \| `sell`. |
| `type` | string | yes |  |
| `tif` | string | yes |  |
| `source` | string | yes |  |
| `status` | string | yes |  |
| `quantity` | number | yes |  |
| `filledQuantity` | number | yes |  |
| `fillRate` | number | yes |  |
| `createdAt` | string | yes |  |
| `arrival` | object | yes |  |
| `arrival.markCents` | number | no |  |
| `arrival.markQuality` | string | no |  |
| `arrival.source` | string | yes |  |
| `arrival.bidCents` | number | no |  |
| `arrival.askCents` | number | no |  |
| `arrival.midCents` | number | no |  |
| `avgFillCents` | number | no |  |
| `implementationShortfall` | object | yes |  |
| `implementationShortfall.executedBps` | number | no |  |
| `implementationShortfall.opportunityBps` | number | no |  |
| `implementationShortfall.totalBps` | number | no |  |
| `implementationShortfall.endMarkCents` | number | no |  |
| `implementationShortfall.note` | string | no |  |
| `slippage` | object | yes |  |
| `slippage.vsArrivalMidBps` | number | no |  |
| `slippage.vsIntervalVwapBps` | number | no |  |
| `slippage.intervalVwapCents` | number | no |  |
| `effectiveSpreadBps` | number | no |  |
| `quotedSpreadBps` | number | no |  |
| `timeToFirstFillMs` | number | no |  |
| `timeToLastFillMs` | number | no |  |
| `notionalAtArrivalCents` | number | yes |  |
| `note` | string | yes |  |

```json
{
  "orderId": "string",
  "bookKey": "string",
  "side": "buy",
  "type": "string",
  "tif": "string",
  "source": "string",
  "status": "string",
  "quantity": 0,
  "filledQuantity": 0,
  "fillRate": 0,
  "createdAt": "string",
  "arrival": {
    "markCents": 0,
    "markQuality": "string",
    "source": "string",
    "bidCents": 0,
    "askCents": 0,
    "midCents": 0
  },
  "avgFillCents": 0,
  "implementationShortfall": {
    "executedBps": 0,
    "opportunityBps": 0,
    "totalBps": 0,
    "endMarkCents": 0,
    "note": "string"
  },
  "slippage": {
    "vsArrivalMidBps": 0,
    "vsIntervalVwapBps": 0,
    "intervalVwapCents": 0
  },
  "effectiveSpreadBps": 0,
  "quotedSpreadBps": 0,
  "timeToFirstFillMs": 0,
  "timeToLastFillMs": 0,
  "notionalAtArrivalCents": 0,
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
curl -X GET "https://crossly.net/api/v1/vault-markets/tca/{orderId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/tca/{orderId}', {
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
    "https://crossly.net/api/v1/vault-markets/tca/{orderId}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/vault-markets/tca/{orderId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/tca/{orderId}');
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

uri = URI('https://crossly.net/api/v1/vault-markets/tca/{orderId}')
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/tca/{orderId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getvaultmarkettcabyorderid](https://crossly.net/docs/ref-getvaultmarkettcabyorderid). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
