<!-- Synced from https://crossly.net/shop/docs/ref-createbuyercataloglistingrentalquote.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Price a rental: rent (the cheaper of by-the-day and by-the-week), both shipping legs once a ship-to is given, and the deposit. `problem` says why the dates can’t be booked.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-createbuyercataloglistingrentalquote](https://crossly.net/shop/docs/ref-createbuyercataloglistingrentalquote)**, the always-current version.

## Price a rental: rent (the cheaper of by-the-day and by-the-week), both shipping legs once a ship-to is given, and the deposit. `problem` says why the dates can’t be booked.

**`POST https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental/quote`** — Price a rental: rent (the cheaper of by-the-day and by-the-week), both shipping legs once a ship-to is given, and the deposit. `problem` says why the dates can’t be booked.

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
| `data.fulfilment` | string | yes | One of: `ship` \| `pickup`. |
| `data.shippingCents` | number | no |  |
| `data.totalCents` | number | no |  |
| `data.needsApproval` | boolean | yes |  |
| `data.cancellation` | object | yes | Free cancellation and the buy-out, so the widget can say it before payment. |
| `data.cancellation.preset` | string | yes | One of: `custom` \| `moderate` \| `strict` \| `flexible`. |
| `data.cancellation.tiers` | CreateBuyerCatalogListingRentalQuoteResponseDataCancellationTiers[] | yes |  |
| `data.buyout` | object | yes |  |
| `data.buyout.enabled` | boolean | yes |  |
| `data.buyout.priceCents` | number | no |  |
| `data.buyout.creditBps` | number | yes |  |
| `data.problem` | string | no |  |
| `data.startDate` | string | yes |  |
| `data.endDate` | string | yes |  |
| `data.days` | number | yes |  |
| `data.unit` | number | no | The unit the booking would hold (null when none is free). |
| `data.lines` | CreateBuyerCatalogListingRentalQuoteResponseDataLines[] | yes |  |
| `data.lines.key` | string | yes | One of: `rent` \| `damage_waiver` \| `seasonal` \| `length_discount` \| `last_minute` \| `perk_discount` \| `cleaning`. |
| `data.lines.label` | string | yes |  |
| `data.lines.cents` | number | yes | Negative for a discount. |
| `data.rentCents` | number | yes | Rent after discounts. |
| `data.cleaningFeeCents` | number | yes |  |
| `data.damageWaiverCents` | number | yes |  |
| `data.depositCents` | number | yes |  |
| `data.depositNote` | string | no | Why the deposit is 0 or lowered, when it is. |
| `data.chargeableCents` | number | yes | Everything but shipping and the deposit: what the seller's fee is taken on. |

```json
{
  "data": {
    "fulfilment": "ship",
    "shippingCents": 0,
    "totalCents": 0,
    "needsApproval": true,
    "cancellation": {
      "preset": "custom",
      "tiers": [
        {
          "daysBefore": 0,
          "refundBps": 0
        }
      ]
    },
    "buyout": {
      "enabled": true,
      "priceCents": 0,
      "creditBps": 0
    },
    "problem": "string",
    "startDate": "string",
    "endDate": "string",
    "days": 0,
    "unit": 0,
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
curl -X POST "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental/quote" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"startDate":"string","days":0,"shipTo":{"name":"string","street1":"string","city":"string","state":"string","zip":"string","street2":"string","country":"string","phone":"string"},"addressId":"string","damageWaiver":true,"fulfilment":"ship","code":"string"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental/quote', {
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
    "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental/quote",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental/quote", strings.NewReader(`{"startDate":"string","days":0,"shipTo":{"name":"string","street1":"string","city":"string","state":"string","zip":"string","street2":"string","country":"string","phone":"string"},"addressId":"string","damageWaiver":true,"fulfilment":"ship","code":"string"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental/quote');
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

uri = URI('https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental/quote')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/catalog/listings/{slug}/rental/quote"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"startDate\":\"string\",\"days\":0,\"shipTo\":{\"name\":\"string\",\"street1\":\"string\",\"city\":\"string\",\"state\":\"string\",\"zip\":\"string\",\"street2\":\"string\",\"country\":\"string\",\"phone\":\"string\"},\"addressId\":\"string\",\"damageWaiver\":true,\"fulfilment\":\"ship\",\"code\":\"string\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-createbuyercataloglistingrentalquote](https://crossly.net/shop/docs/ref-createbuyercataloglistingrentalquote). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
