<!-- Synced from https://crossly.net/docs/ref-getcustomerresolve.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The buyer panel for one buyer handle: lifetime orders and spend across platforms, returns, disputes, last order, loyalty tier and points, open offers, notes and VIP / Problem flags.

> Read this page on crossly.net: **[crossly.net/docs/ref-getcustomerresolve](https://crossly.net/docs/ref-getcustomerresolve)**, the always-current version.

## The buyer panel for one buyer handle: lifetime orders and spend across platforms, returns, disputes, last order, loyalty tier and points, open offers, notes and VIP / Problem flags.

**`GET https://crossly.net/api/v1/customers/resolve`** — The buyer panel for one buyer handle: lifetime orders and spend across platforms, returns, disputes, last order, loyalty tier and points, open offers, notes and VIP / Problem flags.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `handle` | query | string | yes |  |
| `platform` | query | string | no | The platform the buyer is on in this thread / order. |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `normalizedHandle` | string | yes |  |
| `platform` | string | no | The platform the panel was opened from (the thread's / order's), when given. |
| `known` | boolean | yes | The seller has at least one live order from this buyer. |
| `platforms` | string[] | yes |  |
| `totalOrders` | number | yes |  |
| `totalSpent` | number | yes |  |
| `firstOrderAt` | string | no |  |
| `lastOrderAt` | string | no |  |
| `returnsCount` | number | yes |  |
| `disputesCount` | number | yes |  |
| `lastOrder` | object | no |  |
| `lastOrder.id` | string | yes |  |
| `lastOrder.platform` | string | yes |  |
| `lastOrder.title` | string | no |  |
| `lastOrder.salePrice` | string | no |  |
| `lastOrder.status` | string | yes |  |
| `lastOrder.createdAt` | string | yes |  |
| `avatarUrl` | string | no |  |
| `displayName` | string | no |  |
| `bestRating` | object | no |  |
| `bestRating.value` | number | yes |  |
| `bestRating.count` | number | no |  |
| `bestRating.platform` | string | yes |  |
| `buyerUserId` | string | no | The buyer's Crossly account, when they bought on the seller's Crossly shop. |
| `loyalty` | object | no |  |
| `loyalty.clubId` | string | yes |  |
| `loyalty.clubName` | string | yes |  |
| `loyalty.tierName` | string | no |  |
| `loyalty.tierColor` | string | no |  |
| `loyalty.points` | number | yes |  |
| `loyalty.spendCents` | number | yes |  |
| `loyalty.orders` | number | yes |  |
| `openOffers` | GetCustomerResolveResponseOpenOffers[] | yes |  |
| `openOffers.id` | string | yes |  |
| `openOffers.platform` | string | yes |  |
| `openOffers.amountCents` | number | yes |  |
| `openOffers.counterCents` | number | no |  |
| `openOffers.status` | string | yes | One of: `open` \| `countered`. |
| `openOffers.listingId` | string | no |  |
| `openOffers.receivedAt` | string | yes |  |
| `openOffers.expiresAt` | string | no |  |
| `notes` | string | yes |  |
| `flags` | object | yes |  |
| `flags.vip` | boolean | yes |  |
| `flags.problem` | boolean | yes |  |

```json
{
  "normalizedHandle": "string",
  "platform": "string",
  "known": true,
  "platforms": [
    "string"
  ],
  "totalOrders": 0,
  "totalSpent": 0,
  "firstOrderAt": "string",
  "lastOrderAt": "string",
  "returnsCount": 0,
  "disputesCount": 0,
  "lastOrder": {
    "id": "string",
    "platform": "string",
    "title": "string",
    "salePrice": "string",
    "status": "string",
    "createdAt": "string"
  },
  "avatarUrl": "string",
  "displayName": "string",
  "bestRating": {
    "value": 0,
    "count": 0,
    "platform": "string"
  },
  "buyerUserId": "string",
  "loyalty": {
    "clubId": "string",
    "clubName": "string",
    "tierName": "string",
    "tierColor": "string",
    "points": 0,
    "spendCents": 0,
    "orders": 0
  },
  "openOffers": [
    {
      "id": "string",
      "platform": "string",
      "amountCents": 0,
      "counterCents": 0,
      "status": "open",
      "listingId": "string",
      "receivedAt": "string",
      "expiresAt": "string"
    }
  ],
  "notes": "string",
  "flags": {
    "vip": true,
    "problem": true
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
curl -X GET "https://crossly.net/api/v1/customers/resolve?handle=<handle>" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/customers/resolve?handle=<handle>', {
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
    "https://crossly.net/api/v1/customers/resolve?handle=<handle>",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/customers/resolve?handle=<handle>", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/customers/resolve?handle=<handle>');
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

uri = URI('https://crossly.net/api/v1/customers/resolve?handle=<handle>')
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
    .uri(URI.create("https://crossly.net/api/v1/customers/resolve?handle=<handle>"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getcustomerresolve](https://crossly.net/docs/ref-getcustomerresolve). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
