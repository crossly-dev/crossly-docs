<!-- Synced from https://crossly.net/docs/ref-createrestockorderpaywithfunding.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Pay a restock purchase order with Crossly Funding.

> Read this page on crossly.net: **[crossly.net/docs/ref-createrestockorderpaywithfunding](https://crossly.net/docs/ref-createrestockorderpaywithfunding)**, the always-current version.

## Pay a restock purchase order with Crossly Funding.

**`POST https://crossly.net/api/v1/restock-orders/{id}/pay-with-funding`** — Pay a restock purchase order with Crossly Funding.

Draws the order total on the Crossly Funding line at `acceptedAprBps` (the APR from POST /v1/funding/draws/quote; a rate that moved is a 409). A supplier with a Crossly account is paid through the spend controls as an approved supplier (the draw may wait for approval: see `draw.stage`); any other supplier needs `invoiceRef` or `invoiceUrl`. One draw per order (409 `restock_order_already_paid`).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `acceptedAprBps` | number | yes | The APR the seller was shown (POST /funding/draws/quote); a rate that moved since refuses. |
| `invoiceRef` | string | no | The supplier's invoice reference: needed when the supplier has no Crossly account. |
| `invoiceUrl` | string | no |  |

```json
{
  "acceptedAprBps": 0,
  "invoiceRef": "string",
  "invoiceUrl": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.order` | object | yes |  |
| `data.order.id` | string | yes |  |
| `data.order.storeId` | string | no |  |
| `data.order.supplierName` | string | yes |  |
| `data.order.supplierUserId` | string | no |  |
| `data.order.reference` | string | no |  |
| `data.order.status` | string | yes | One of: `draft` \| `closed` \| `received` \| `ordered`. |
| `data.order.subtotalCents` | number | yes |  |
| `data.order.shippingCents` | number | yes |  |
| `data.order.totalCents` | number | yes |  |
| `data.order.fundingDrawId` | string | no |  |
| `data.order.note` | string | no |  |
| `data.order.expectedAt` | string | no |  |
| `data.order.lineCount` | number | yes |  |
| `data.order.unitsOrdered` | number | yes |  |
| `data.order.unitsReceived` | number | yes |  |
| `data.order.orderedAt` | string | no |  |
| `data.order.receivedAt` | string | no |  |
| `data.order.closedAt` | string | no |  |
| `data.order.createdAt` | string | yes |  |
| `data.order.updatedAt` | string | yes |  |
| `data.draw` | object | yes | The funding draw (the funding service's own shape): `stage` says paid out now or awaiting approval. |
| `data.duplicate` | boolean | yes |  |

```json
{
  "data": {
    "order": {
      "id": "string",
      "storeId": "string",
      "supplierName": "string",
      "supplierUserId": "string",
      "reference": "string",
      "status": "draft",
      "subtotalCents": 0,
      "shippingCents": 0,
      "totalCents": 0,
      "fundingDrawId": "string",
      "note": "string",
      "expectedAt": "string",
      "lineCount": 0,
      "unitsOrdered": 0,
      "unitsReceived": 0,
      "orderedAt": "string",
      "receivedAt": "string",
      "closedAt": "string",
      "createdAt": "string",
      "updatedAt": "string"
    },
    "draw": {},
    "duplicate": true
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
curl -X POST "https://crossly.net/api/v1/restock-orders/{id}/pay-with-funding" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"acceptedAprBps":0,"invoiceRef":"string","invoiceUrl":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/restock-orders/{id}/pay-with-funding', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"acceptedAprBps":0,"invoiceRef":"string","invoiceUrl":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/restock-orders/{id}/pay-with-funding",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"acceptedAprBps": 0, "invoiceRef": "string", "invoiceUrl": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/restock-orders/{id}/pay-with-funding", strings.NewReader(`{"acceptedAprBps":0,"invoiceRef":"string","invoiceUrl":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/restock-orders/{id}/pay-with-funding');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"acceptedAprBps":0,"invoiceRef":"string","invoiceUrl":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/restock-orders/{id}/pay-with-funding')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"acceptedAprBps":0,"invoiceRef":"string","invoiceUrl":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/restock-orders/{id}/pay-with-funding"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"acceptedAprBps\":0,\"invoiceRef\":\"string\",\"invoiceUrl\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createrestockorderpaywithfunding](https://crossly.net/docs/ref-createrestockorderpaywithfunding). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
