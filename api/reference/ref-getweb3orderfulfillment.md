<!-- Synced from https://crossly.net/docs/ref-getweb3orderfulfillment.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The signed order a taker passes to Seaport, after re-checking it can still fill.

> Read this page on crossly.net: **[crossly.net/docs/ref-getweb3orderfulfillment](https://crossly.net/docs/ref-getweb3orderfulfillment)**, the always-current version.

## The signed order a taker passes to Seaport, after re-checking it can still fill.

**`GET https://crossly.net/api/v1/web3/orders/{chain}/{hash}/fulfillment`** — The signed order a taker passes to Seaport, after re-checking it can still fill.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `chain` | path | string | yes |  |
| `hash` | path | string | yes |  |
| `tokenId` | query | string | no |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `chain` | string | yes |  |
| `orderHash` | string | yes |  |
| `kind` | string | yes | One of: `listing` \| `bundle` \| `offer` \| `private_listing` \| `collection_offer` \| `trait_offer`. |
| `components` | object | yes |  |
| `components.offerer` | string | yes |  |
| `components.zone` | string | yes |  |
| `components.offer` | GetWeb3OrderFulfillmentResponseComponentsOffer[] | yes |  |
| `components.offer.itemType` | number | yes |  |
| `components.offer.token` | string | yes |  |
| `components.offer.identifierOrCriteria` | string | yes |  |
| `components.offer.startAmount` | string | yes |  |
| `components.offer.endAmount` | string | yes |  |
| `components.consideration` | GetWeb3OrderFulfillmentResponseComponentsConsideration[] | yes |  |
| `components.consideration.recipient` | string | yes |  |
| `components.consideration.itemType` | number | yes |  |
| `components.consideration.token` | string | yes |  |
| `components.consideration.identifierOrCriteria` | string | yes |  |
| `components.consideration.startAmount` | string | yes |  |
| `components.consideration.endAmount` | string | yes |  |
| `components.orderType` | number | yes |  |
| `components.startTime` | string | yes |  |
| `components.endTime` | string | yes |  |
| `components.zoneHash` | string | yes |  |
| `components.salt` | string | yes |  |
| `components.conduitKey` | string | yes |  |
| `components.counter` | string | yes |  |
| `signature` | string | yes |  |
| `considerationCriteria` | GetWeb3OrderFulfillmentResponseConsiderationCriteria[] | no | Criteria offers: the token being sold into the offer, and its proof. |
| `considerationCriteria.identifier` | string | yes |  |
| `considerationCriteria.proof` | string[] | yes |  |

```json
{
  "chain": "string",
  "orderHash": "string",
  "kind": "listing",
  "components": {
    "offerer": "string",
    "zone": "string",
    "offer": [
      {
        "itemType": 0,
        "token": "string",
        "identifierOrCriteria": "string",
        "startAmount": "string",
        "endAmount": "string"
      }
    ],
    "consideration": [
      {
        "recipient": "string",
        "itemType": 0,
        "token": "string",
        "identifierOrCriteria": "string",
        "startAmount": "string",
        "endAmount": "string"
      }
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
    {
      "identifier": "string",
      "proof": [
        "string"
      ]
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
curl -X GET "https://crossly.net/api/v1/web3/orders/{chain}/{hash}/fulfillment" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/web3/orders/{chain}/{hash}/fulfillment', {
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
    "https://crossly.net/api/v1/web3/orders/{chain}/{hash}/fulfillment",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/web3/orders/{chain}/{hash}/fulfillment", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/web3/orders/{chain}/{hash}/fulfillment');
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

uri = URI('https://crossly.net/api/v1/web3/orders/{chain}/{hash}/fulfillment')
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
    .uri(URI.create("https://crossly.net/api/v1/web3/orders/{chain}/{hash}/fulfillment"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getweb3orderfulfillment](https://crossly.net/docs/ref-getweb3orderfulfillment). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
