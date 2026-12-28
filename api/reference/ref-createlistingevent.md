<!-- Synced from https://crossly.net/docs/ref-createlistingevent.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Report a marketplace event (item.updated / ended / sold / relisted) for a listing your app manages.

> Read this page on crossly.net: **[crossly.net/docs/ref-createlistingevent](https://crossly.net/docs/ref-createlistingevent)**, the always-current version.

## Report a marketplace event (item.updated / ended / sold / relisted) for a listing your app manages.

**`POST https://crossly.net/api/v1/listings/{id}/events`** — Report a marketplace event (item.updated / ended / sold / relisted) for a listing your app manages.

Idempotent on `eventId`. State events apply only when `sequence` is higher than the last applied one (else `stale`, ignored). `item.sold` runs Crossly's sale cascade (other channels delist) and is never dropped as stale.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `type` | string | yes |  |
| `changes` | object | no |  |
| `changes.title` | string | no |  |
| `changes.price` | number | no |  |
| `changes.quantity` | number | no |  |
| `changes.url` | string | no |  |
| `changes.images` | string[] | no |  |
| `eventId` | string | yes |  |
| `sequence` | number | yes |  |
| `occurredAt` | string | no |  |
| `reason` | string | no |  |
| `newExternalId` | string | no |  |
| `price` | number | no |  |
| `quantity` | number | no |  |
| `order` | object | no |  |
| `order.orderId` | string | yes |  |
| `order.salePrice` | number | yes |  |
| `order.lineId` | string | no |  |
| `order.lineCount` | number | no |  |
| `order.quantity` | number | no |  |
| `order.shippingCharged` | number | no |  |
| `order.platformFee` | number | no |  |
| `order.currency` | string | no |  |
| `order.soldAt` | string | no |  |
| `order.buyer` | object | no |  |
| `order.buyer.username` | string | no |  |
| `order.buyer.name` | string | no |  |
| `order.buyer.email` | string | no |  |
| `order.buyer.address` | object | no |  |

```json
{
  "type": "string",
  "changes": {
    "title": "string",
    "price": 0,
    "quantity": 0,
    "url": "string",
    "images": [
      "string"
    ]
  },
  "eventId": "string",
  "sequence": 0,
  "occurredAt": "string",
  "reason": "string",
  "newExternalId": "string",
  "price": 0,
  "quantity": 0,
  "order": {
    "orderId": "string",
    "salePrice": 0,
    "lineId": "string",
    "lineCount": 0,
    "quantity": 0,
    "shippingCharged": 0,
    "platformFee": 0,
    "currency": "string",
    "soldAt": "string",
    "buyer": {
      "username": "string",
      "name": "string",
      "email": "string",
      "address": {}
    }
  }
}
```

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `eventId` | string | yes |  |
| `status` | string | yes | One of: `stale` \| `rejected` \| `applied` \| `duplicate`. |
| `listingId` | string | no |  |
| `saleId` | string | no | Set when an item.sold created (or found) a sale. |
| `error` | object | no |  |
| `error.code` | string | yes | One of: `app_token_required` \| `platform_not_supported` \| `item_not_found` \| `item_not_active` \| `item_not_owned` \| `snapshot_required` \| `managed_by_another_app` \| `listing_platform_conflict` \| `external_id_linked_elsewhere` \| `listing_not_found` \| `listing_not_managed` \| `not_managing_app` \| `listing_managed_elsewhere` \| `event_invalid` \| `command_not_found` \| `command_state_conflict` \| `order_not_found` \| `completion_invalid` \| `platform_unavailable`. |
| `error.message` | string | yes |  |

```json
{
  "eventId": "string",
  "status": "stale",
  "listingId": "string",
  "saleId": "string",
  "error": {
    "code": "app_token_required",
    "message": "string"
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
curl -X POST "https://crossly.net/api/v1/listings/{id}/events" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"type":"string","changes":{"title":"string","price":0,"quantity":0,"url":"string","images":["string"]},"eventId":"string","sequence":0,"occurredAt":"string","reason":"string","newExternalId":"string","price":0,"quantity":0,"order":{"orderId":"string","salePrice":0,"lineId":"string","lineCount":0,"quantity":0,"shippingCharged":0,"platformFee":0,"currency":"string","soldAt":"string","buyer":{"username":"string","name":"string","email":"string","address":{}}}}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/listings/{id}/events', {
  method: 'POST',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"type":"string","changes":{"title":"string","price":0,"quantity":0,"url":"string","images":["string"]},"eventId":"string","sequence":0,"occurredAt":"string","reason":"string","newExternalId":"string","price":0,"quantity":0,"order":{"orderId":"string","salePrice":0,"lineId":"string","lineCount":0,"quantity":0,"shippingCharged":0,"platformFee":0,"currency":"string","soldAt":"string","buyer":{"username":"string","name":"string","email":"string","address":{}}}}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "POST",
    "https://crossly.net/api/v1/listings/{id}/events",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"type": "string", "changes": {"title": "string", "price": 0, "quantity": 0, "url": "string", "images": ["string"]}, "eventId": "string", "sequence": 0, "occurredAt": "string", "reason": "string", "newExternalId": "string", "price": 0, "quantity": 0, "order": {"orderId": "string", "salePrice": 0, "lineId": "string", "lineCount": 0, "quantity": 0, "shippingCharged": 0, "platformFee": 0, "currency": "string", "soldAt": "string", "buyer": {"username": "string", "name": "string", "email": "string", "address": {}}}},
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/listings/{id}/events", strings.NewReader(`{"type":"string","changes":{"title":"string","price":0,"quantity":0,"url":"string","images":["string"]},"eventId":"string","sequence":0,"occurredAt":"string","reason":"string","newExternalId":"string","price":0,"quantity":0,"order":{"orderId":"string","salePrice":0,"lineId":"string","lineCount":0,"quantity":0,"shippingCharged":0,"platformFee":0,"currency":"string","soldAt":"string","buyer":{"username":"string","name":"string","email":"string","address":{}}}}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/listings/{id}/events');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"type":"string","changes":{"title":"string","price":0,"quantity":0,"url":"string","images":["string"]},"eventId":"string","sequence":0,"occurredAt":"string","reason":"string","newExternalId":"string","price":0,"quantity":0,"order":{"orderId":"string","salePrice":0,"lineId":"string","lineCount":0,"quantity":0,"shippingCharged":0,"platformFee":0,"currency":"string","soldAt":"string","buyer":{"username":"string","name":"string","email":"string","address":{}}}}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/listings/{id}/events')
req = Net::HTTP::Post.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"type":"string","changes":{"title":"string","price":0,"quantity":0,"url":"string","images":["string"]},"eventId":"string","sequence":0,"occurredAt":"string","reason":"string","newExternalId":"string","price":0,"quantity":0,"order":{"orderId":"string","salePrice":0,"lineId":"string","lineCount":0,"quantity":0,"shippingCharged":0,"platformFee":0,"currency":"string","soldAt":"string","buyer":{"username":"string","name":"string","email":"string","address":{}}}}'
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
    .uri(URI.create("https://crossly.net/api/v1/listings/{id}/events"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("POST", BodyPublishers.ofString("{\"type\":\"string\",\"changes\":{\"title\":\"string\",\"price\":0,\"quantity\":0,\"url\":\"string\",\"images\":[\"string\"]},\"eventId\":\"string\",\"sequence\":0,\"occurredAt\":\"string\",\"reason\":\"string\",\"newExternalId\":\"string\",\"price\":0,\"quantity\":0,\"order\":{\"orderId\":\"string\",\"salePrice\":0,\"lineId\":\"string\",\"lineCount\":0,\"quantity\":0,\"shippingCharged\":0,\"platformFee\":0,\"currency\":\"string\",\"soldAt\":\"string\",\"buyer\":{\"username\":\"string\",\"name\":\"string\",\"email\":\"string\",\"address\":{}}}}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createlistingevent](https://crossly.net/docs/ref-createlistingevent). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
