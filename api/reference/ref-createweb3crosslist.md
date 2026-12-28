<!-- Synced from https://crossly.net/docs/ref-createweb3crosslist.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Submit signed Seaport listings for several marketplaces at once (crossly, opensea); results per marketplace.

> Read this page on crossly.net: **[crossly.net/docs/ref-createweb3crosslist](https://crossly.net/docs/ref-createweb3crosslist)**, the always-current version.

## Submit signed Seaport listings for several marketplaces at once (crossly, opensea); results per marketplace.

**`POST https://crossly.net/api/v1/web3/crosslist`** — Submit signed Seaport listings for several marketplaces at once (crossly, opensea); results per marketplace.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `orders` | CreateWeb3CrosslistRequestOrders[] | yes |  |
| `orders.marketplace` | string | yes | One of: `crossly` \| `opensea`. |
| `orders.components` | object | yes |  |
| `orders.components.offerer` | string | yes |  |
| `orders.components.zone` | string | yes |  |
| `orders.components.offer` | object[] | yes |  |
| `orders.components.consideration` | object[] | yes |  |
| `orders.components.orderType` |  | yes |  |
| `orders.components.startTime` | string | yes |  |
| `orders.components.endTime` | string | yes |  |
| `orders.components.zoneHash` | string | yes |  |
| `orders.components.salt` | string | yes |  |
| `orders.components.conduitKey` | string | yes |  |
| `orders.components.counter` | string | yes |  |
| `orders.signature` | string | yes |  |

```json
{
  "chain": "ethereum",
  "orders": [
    {
      "marketplace": "crossly",
      "components": {
        "offerer": "string",
        "zone": "string",
        "offer": [
          {}
        ],
        "consideration": [
          {}
        ],
        "orderType": {},
        "startTime": "string",
        "endTime": "string",
        "zoneHash": "string",
        "salt": "string",
        "conduitKey": "string",
        "counter": "string"
      },
      "signature": "string"
    }
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | CreateWeb3CrosslistItem[] | yes | The rows. |
| `data.marketplace` | string | yes | One of: `crossly` \| `opensea`. |
| `data.ok` | boolean | yes |  |
| `data.orderHash` | string | no |  |
| `data.error` | string | no |  |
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
      "marketplace": "crossly",
      "ok": true,
      "orderHash": "string",
      "error": "string"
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
curl -X POST "https://crossly.net/api/v1/web3/crosslist" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"chain":"ethereum","orders":[{"marketplace":"crossly","components":{"offerer":"string","zone":"string","offer":[{}],"consideration":[{}],"orderType":{},"startTime":"string","endTime":"string","zoneHash":"string","salt":"string","conduitKey":"string","counter":"string"},"signature":"string"}]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/crosslist', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"chain":"ethereum","orders":[{"marketplace":"crossly","components":{"offerer":"string","zone":"string","offer":[{}],"consideration":[{}],"orderType":{},"startTime":"string","endTime":"string","zoneHash":"string","salt":"string","conduitKey":"string","counter":"string"},"signature":"string"}]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/web3/crosslist",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"chain": "ethereum", "orders": [{"marketplace": "crossly", "components": {"offerer": "string", "zone": "string", "offer": [{}], "consideration": [{}], "orderType": {}, "startTime": "string", "endTime": "string", "zoneHash": "string", "salt": "string", "conduitKey": "string", "counter": "string"}, "signature": "string"}]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/web3/crosslist", strings.NewReader(`{"chain":"ethereum","orders":[{"marketplace":"crossly","components":{"offerer":"string","zone":"string","offer":[{}],"consideration":[{}],"orderType":{},"startTime":"string","endTime":"string","zoneHash":"string","salt":"string","conduitKey":"string","counter":"string"},"signature":"string"}]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/crosslist');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"chain":"ethereum","orders":[{"marketplace":"crossly","components":{"offerer":"string","zone":"string","offer":[{}],"consideration":[{}],"orderType":{},"startTime":"string","endTime":"string","zoneHash":"string","salt":"string","conduitKey":"string","counter":"string"},"signature":"string"}]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/web3/crosslist')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"chain":"ethereum","orders":[{"marketplace":"crossly","components":{"offerer":"string","zone":"string","offer":[{}],"consideration":[{}],"orderType":{},"startTime":"string","endTime":"string","zoneHash":"string","salt":"string","conduitKey":"string","counter":"string"},"signature":"string"}]}'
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
    .uri(URI.create("https://crossly.net/api/v1/web3/crosslist"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"chain\":\"ethereum\",\"orders\":[{\"marketplace\":\"crossly\",\"components\":{\"offerer\":\"string\",\"zone\":\"string\",\"offer\":[{}],\"consideration\":[{}],\"orderType\":{},\"startTime\":\"string\",\"endTime\":\"string\",\"zoneHash\":\"string\",\"salt\":\"string\",\"conduitKey\":\"string\",\"counter\":\"string\"},\"signature\":\"string\"}]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createweb3crosslist](https://crossly.net/docs/ref-createweb3crosslist). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
