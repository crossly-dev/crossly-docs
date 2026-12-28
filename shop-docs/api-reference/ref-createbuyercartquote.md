<!-- Synced from https://crossly.net/shop/docs/ref-createbuyercartquote.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Price the cart, delivered — item, shipping, tax, total.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyercartquote](https://crossly.net/shop/docs/ref-createbuyercartquote)**, the always-current version.

## Price the cart, delivered — item, shipping, tax, total.

**`POST https://crossly.net/api/v1/buyer/cart/quote`** — Price the cart, delivered — item, shipping, tax, total.

Runs the real checkout cascade and returns the totals instead of charging. Nothing is purchased. `taxComplete: false` means there is no saved delivery address, so the total is a floor rather than a final figure. `shippingOptions` lists each seller’s shipping services; send `shippingServiceBySeller` to price a different speed (an id the seller does not offer to the destination is a 400). Optional body: `{ "shippingServiceBySeller": { "<sellerUserId>": "<serviceId>" } }` — omitted sellers get the cheapest service; `registryToken` prices it as a gift shipped to that registry. (No body JSON schema: existing callers POST with none.)

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `shippingServiceBySeller` | object | no | Seller user id → shipping service id (from a previous quote's shippingOptions). |
| `registryToken` | string | no | A gift off a registry (GET /v1/buyer/registry/:token): ships to the registrant, whose address is never returned. |

```json
{
  "shippingServiceBySeller": {},
  "registryToken": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.kind` | string | yes |  |
| `data.itemsTotalCents` | number | yes |  |
| `data.shippingCents` | number | yes |  |
| `data.taxCents` | number | yes |  |
| `data.totalCents` | number | yes |  |
| `data.currency` | string | yes |  |
| `data.pickupCartItemIds` | string[] | yes | Lines being collected in person, so a summary can name what ships free. |
| `data.taxComplete` | boolean | yes | False means there is no saved delivery address, so `taxCents` is a floor rather than a final figure — not that tax is zero. |
| `data.dutiesCents` | number | no | Import duties + taxes + fees for parcels crossing a border, charged now when dutiesStatus is 'included'. |
| `data.dutiesStatus` | string | no | One of: `none` \| `included` \| `unavailable`. |
| `data.dutiesNotice` | string | no | Set when a parcel ships DDU: the carrier or customs may charge import duties/taxes on delivery. |
| `data.shippingOptions` | object | no | Per seller user id: every shipping service the buyer could pick (Standard, Expedited, an international service), priced as it would be charged. Optional so an older inner checkout still parses. |
| `data.shippingServiceBySeller` | object | no | Per seller user id: the service this quote charged. |
| `data.shippingDestinationCountry` | string | no |  |
| `meta` | object | yes |  |
| `meta.checkoutUrl` | string | yes |  |

```json
{
  "data": {
    "kind": "string",
    "itemsTotalCents": 0,
    "shippingCents": 0,
    "taxCents": 0,
    "totalCents": 0,
    "currency": "string",
    "pickupCartItemIds": [
      "string"
    ],
    "taxComplete": true,
    "dutiesCents": 0,
    "dutiesStatus": "none",
    "dutiesNotice": "string",
    "shippingOptions": {},
    "shippingServiceBySeller": {},
    "shippingDestinationCountry": "string"
  },
  "meta": {
    "checkoutUrl": "string"
  }
}
```

**400** — Error

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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

Fields: as for `400` of `GET /v1/buyer/profile`.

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
curl -X POST "https://crossly.net/api/v1/buyer/cart/quote" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"shippingServiceBySeller":{},"registryToken":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/cart/quote', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"shippingServiceBySeller":{},"registryToken":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/buyer/cart/quote",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"shippingServiceBySeller": {}, "registryToken": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/cart/quote", strings.NewReader(`{"shippingServiceBySeller":{},"registryToken":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/cart/quote');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"shippingServiceBySeller":{},"registryToken":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/cart/quote')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"shippingServiceBySeller":{},"registryToken":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/cart/quote"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"shippingServiceBySeller\":{},\"registryToken\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyercartquote](https://crossly.net/shop/docs/ref-createbuyercartquote). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
