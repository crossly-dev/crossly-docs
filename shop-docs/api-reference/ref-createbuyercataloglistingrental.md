<!-- Synced from https://crossly.net/shop/docs/ref-createbuyercataloglistingrental.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Book a rental. Returns a Stripe PaymentIntent client secret for rent + shipping both ways + deposit; the dates are held 30 minutes for payment. Crossly buys both labels; the deposit comes back after the item does.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyercataloglistingrental](https://crossly.net/shop/docs/ref-createbuyercataloglistingrental)**, the always-current version.

## Book a rental. Returns a Stripe PaymentIntent client secret for rent + shipping both ways + deposit; the dates are held 30 minutes for payment. Crossly buys both labels; the deposit comes back after the item does.

**`POST https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental`** — Book a rental. Returns a Stripe PaymentIntent client secret for rent + shipping both ways + deposit; the dates are held 30 minutes for payment. Crossly buys both labels; the deposit comes back after the item does.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `slug` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `startDate` | string | yes |  |
| `days` | number | yes |  |
| `shipTo` | object | no |  |
| `shipTo.name` | string | yes |  |
| `shipTo.street1` | string | yes |  |
| `shipTo.city` | string | yes |  |
| `shipTo.state` | string | yes |  |
| `shipTo.zip` | string | yes |  |
| `shipTo.street2` | string | no |  |
| `shipTo.country` | string | no |  |
| `shipTo.phone` | string | no |  |
| `addressId` | string | no |  |
| `damageWaiver` | boolean | no | 1129: buy the deposit down with the seller's damage waiver. |
| `fulfilment` | string | no | One of: `ship` \| `pickup`. |
| `code` | string | no | A discount code (track D validates it against the `rentals` scope). |

```json
{
  "startDate": "string",
  "days": 0,
  "shipTo": {
    "name": "string",
    "street1": "string",
    "city": "string",
    "state": "string",
    "zip": "string",
    "street2": "string",
    "country": "string",
    "phone": "string"
  },
  "addressId": "string",
  "damageWaiver": true,
  "fulfilment": "ship",
  "code": "string"
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.rentalId` | string | yes |  |
| `data.clientSecret` | string | no |  |
| `data.totalCents` | number | yes |  |
| `data.needsApproval` | boolean | yes |  |
| `data.quote` | object | yes |  |
| `data.quote.problem` | string | no |  |
| `data.quote.unit` | number | no |  |
| `data.quote.startDate` | string | yes |  |
| `data.quote.endDate` | string | yes |  |
| `data.quote.days` | number | yes |  |
| `data.quote.lines` | CreateBuyerCatalogListingRentalQuoteResponseDataLines[] | yes |  |
| `data.quote.rentCents` | number | yes | Rent after discounts. |
| `data.quote.cleaningFeeCents` | number | yes |  |
| `data.quote.damageWaiverCents` | number | yes |  |
| `data.quote.depositCents` | number | yes |  |
| `data.quote.depositNote` | string | no | Why the deposit is 0 or lowered, when it is. |
| `data.quote.chargeableCents` | number | yes | Everything but shipping and the deposit: what the seller's fee is taken on. |

```json
{
  "data": {
    "rentalId": "string",
    "clientSecret": "string",
    "totalCents": 0,
    "needsApproval": true,
    "quote": {
      "problem": "string",
      "unit": 0,
      "startDate": "string",
      "endDate": "string",
      "days": 0,
      "lines": [
        {
          "key": "rent",
          "label": "string",
          "cents": 0
        }
      ],
      "rentCents": 0,
      "cleaningFeeCents": 0,
      "damageWaiverCents": 0,
      "depositCents": 0,
      "depositNote": "string",
      "chargeableCents": 0
    }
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
curl -X POST "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"startDate":"string","days":0,"shipTo":{"name":"string","street1":"string","city":"string","state":"string","zip":"string","street2":"string","country":"string","phone":"string"},"addressId":"string","damageWaiver":true,"fulfilment":"ship","code":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"startDate":"string","days":0,"shipTo":{"name":"string","street1":"string","city":"string","state":"string","zip":"string","street2":"string","country":"string","phone":"string"},"addressId":"string","damageWaiver":true,"fulfilment":"ship","code":"string"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"startDate": "string", "days": 0, "shipTo": {"name": "string", "street1": "string", "city": "string", "state": "string", "zip": "string", "street2": "string", "country": "string", "phone": "string"}, "addressId": "string", "damageWaiver": True, "fulfilment": "ship", "code": "string"},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental", strings.NewReader(`{"startDate":"string","days":0,"shipTo":{"name":"string","street1":"string","city":"string","state":"string","zip":"string","street2":"string","country":"string","phone":"string"},"addressId":"string","damageWaiver":true,"fulfilment":"ship","code":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"startDate":"string","days":0,"shipTo":{"name":"string","street1":"string","city":"string","state":"string","zip":"string","street2":"string","country":"string","phone":"string"},"addressId":"string","damageWaiver":true,"fulfilment":"ship","code":"string"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"startDate":"string","days":0,"shipTo":{"name":"string","street1":"string","city":"string","state":"string","zip":"string","street2":"string","country":"string","phone":"string"},"addressId":"string","damageWaiver":true,"fulfilment":"ship","code":"string"}'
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"startDate\":\"string\",\"days\":0,\"shipTo\":{\"name\":\"string\",\"street1\":\"string\",\"city\":\"string\",\"state\":\"string\",\"zip\":\"string\",\"street2\":\"string\",\"country\":\"string\",\"phone\":\"string\"},\"addressId\":\"string\",\"damageWaiver\":true,\"fulfilment\":\"ship\",\"code\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyercataloglistingrental](https://crossly.net/shop/docs/ref-createbuyercataloglistingrental). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
