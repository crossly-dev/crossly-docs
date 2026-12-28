<!-- Synced from https://crossly.net/docs/ref-createweb3orderfulfillmentbatch.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Fulfilments for sweeping several listings in one Seaport transaction; unfillable ones are skipped with a reason.

> Read this page on crossly.net: **[crossly.net/docs/ref-createweb3orderfulfillmentbatch](https://crossly.net/docs/ref-createweb3orderfulfillmentbatch)**, the always-current version.

## Fulfilments for sweeping several listings in one Seaport transaction; unfillable ones are skipped with a reason.

**`POST https://crossly.net/api/v1/web3/orders/fulfillment-batch`** — Fulfilments for sweeping several listings in one Seaport transaction; unfillable ones are skipped with a reason.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `chain` | string | yes | One of: `ethereum` \| `base` \| `polygon` \| `arbitrum` \| `optimism` \| `solana`. |
| `orderHashes` | string[] | yes |  |

```json
{
  "chain": "ethereum",
  "orderHashes": [
    "string"
  ]
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `fulfillments` | CreateWeb3OrderFulfillmentBatchResponseFulfillments[] | yes |  |
| `fulfillments.chain` | string | yes |  |
| `fulfillments.orderHash` | string | yes |  |
| `fulfillments.kind` | string | yes | One of: `listing` \| `bundle` \| `offer` \| `private_listing` \| `collection_offer` \| `trait_offer`. |
| `fulfillments.components` | object | yes |  |
| `fulfillments.components.offerer` | string | yes |  |
| `fulfillments.components.zone` | string | yes |  |
| `fulfillments.components.offer` | object[] | yes |  |
| `fulfillments.components.consideration` | object[] | yes |  |
| `fulfillments.components.orderType` | number | yes |  |
| `fulfillments.components.startTime` | string | yes |  |
| `fulfillments.components.endTime` | string | yes |  |
| `fulfillments.components.zoneHash` | string | yes |  |
| `fulfillments.components.salt` | string | yes |  |
| `fulfillments.components.conduitKey` | string | yes |  |
| `fulfillments.components.counter` | string | yes |  |
| `fulfillments.signature` | string | yes |  |
| `fulfillments.considerationCriteria` | object[] | no | Criteria offers: the token being sold into the offer, and its proof. |
| `skipped` | CreateWeb3OrderFulfillmentBatchResponseSkipped[] | yes |  |
| `skipped.orderHash` | string | yes |  |
| `skipped.reason` | string | yes |  |

```json
{
  "fulfillments": [
    {
      "chain": "string",
      "orderHash": "string",
      "kind": "listing",
      "components": {
        "offerer": "string",
        "zone": "string",
        "offer": [
          {}
        ],
        "consideration": [
          {}
        ],
        "orderType": 0,
        "startTime": "string",
        "endTime": "string",
        "zoneHash": "string",
        "salt": "string",
        "conduitKey": "string",
        "counter": "string"
      },
      "signature": "string",
      "considerationCriteria": [
        {}
      ]
    }
  ],
  "skipped": [
    {
      "orderHash": "string",
      "reason": "string"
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
curl -X POST "https://crossly.net/api/v1/web3/orders/fulfillment-batch" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"chain":"ethereum","orderHashes":["string"]}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/orders/fulfillment-batch', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"chain":"ethereum","orderHashes":["string"]}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/web3/orders/fulfillment-batch",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"chain": "ethereum", "orderHashes": ["string"]},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/web3/orders/fulfillment-batch", strings.NewReader(`{"chain":"ethereum","orderHashes":["string"]}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/orders/fulfillment-batch');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"chain":"ethereum","orderHashes":["string"]}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/web3/orders/fulfillment-batch')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"chain":"ethereum","orderHashes":["string"]}'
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
    .uri(URI.create("https://crossly.net/api/v1/web3/orders/fulfillment-batch"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"chain\":\"ethereum\",\"orderHashes\":[\"string\"]}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createweb3orderfulfillmentbatch](https://crossly.net/docs/ref-createweb3orderfulfillmentbatch). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
