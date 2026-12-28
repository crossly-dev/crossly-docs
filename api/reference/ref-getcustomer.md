<!-- Synced from https://crossly.net/docs/ref-getcustomer.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Get one customer: recent 50 orders, buyer profiles per platform, and stats over all of their orders.

> Read this page on crossly.net: **[crossly.net/docs/ref-getcustomer](https://crossly.net/docs/ref-getcustomer)**, the always-current version.

## Get one customer: recent 50 orders, buyer profiles per platform, and stats over all of their orders.

**`GET https://crossly.net/api/v1/customers/{handle}`** — Get one customer: recent 50 orders, buyer profiles per platform, and stats over all of their orders.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `handle` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `normalizedHandle` | string | yes |  |
| `platforms` | string[] | yes |  |
| `totalOrders` | number | yes |  |
| `totalSpent` | number | yes |  |
| `orders` | GetCustomerResponseOrders[] | yes |  |
| `orders.id` | string | yes |  |
| `orders.platform` | string | yes |  |
| `orders.platformOrderId` | string | no |  |
| `orders.buyerUsername` | string | no |  |
| `orders.status` | string | yes |  |
| `orders.salePrice` | string | no |  |
| `orders.createdAt` | string | yes |  |
| `contact` | object | yes |  |
| `contact.email` | string | no |  |
| `contact.name` | string | no |  |
| `contact.phone` | string | no |  |
| `contact.address` | object | no |  |
| `contact.address.line1` | string | no |  |
| `contact.address.line2` | string | no |  |
| `contact.address.city` | string | no |  |
| `contact.address.state` | string | no |  |
| `contact.address.zip` | string | no |  |
| `contact.address.country` | string | no |  |
| `contact.addressPlatform` | string | no | Where the address came from, so the UI can say. |
| `profiles` | GetCustomerResponseProfiles[] | yes |  |
| `profiles.platform` | string | yes |  |
| `profiles.handle` | string | yes |  |
| `profiles.platformUserId` | string | no |  |
| `profiles.displayName` | string | no |  |
| `profiles.avatarUrl` | string | no | Always a Crossly CDN url — buyer avatars are rehosted, never hotlinked. |
| `profiles.profileUrl` | string | no |  |
| `profiles.rating` | number | no | Star rating normalised to 0–5, only where the marketplace has stars. |
| `profiles.ratingCount` | number | no |  |
| `profiles.feedbackScore` | number | no | eBay-style net feedback score. |
| `profiles.positivePercent` | number | no | 0–100. |
| `profiles.memberSince` | string | no | ISO timestamp. |
| `profiles.location` | string | no |  |
| `profiles.followersCount` | number | no |  |
| `profiles.followingCount` | number | no |  |
| `profiles.listingsCount` | number | no |  |
| `profiles.soldCount` | number | no |  |
| `profiles.purchasesCount` | number | no |  |
| `profiles.verified` | boolean | no |  |
| `profiles.badges` | string[] | yes |  |
| `profiles.source` | string | yes | One of: `crossly` \| `order` \| `profile_fetch`. |
| `profiles.fetchedAt` | string | no | ISO timestamp of the last enrichment attempt. |
| `profiles.fetchStatus` | string | yes | One of: `ok` \| `error` \| `unsupported` \| `not_found`. |
| `stats` | object | yes |  |
| `stats.totalOrders` | number | yes |  |
| `stats.totalSpent` | number | yes |  |
| `stats.avgOrderValue` | number | no |  |
| `stats.firstOrderAt` | string | no |  |
| `stats.lastOrderAt` | string | no |  |
| `stats.daysSinceLastOrder` | number | no |  |
| `stats.platformsCount` | number | yes |  |
| `stats.cancelledCount` | number | yes | Orders in status cancelled/refunded or with a cancellation stamp. |
| `stats.returnsCount` | number | yes | Physical-return records opened against this buyer's orders. |
| `stats.disputesCount` | number | yes | Orders flagged disputed (platform case or seller-flagged). |
| `stats.messagesCount` | number | yes | Messages in inbox threads with this buyer handle (both directions). |
| `stats.offersCount` | number | yes | Distinct marketplace offers this buyer handle sent. |
| `stats.repeatBuyer` | boolean | yes |  |
| `notes` | string | yes |  |
| `notesUpdatedAt` | string | no |  |

```json
{
  "normalizedHandle": "string",
  "platforms": [
    "string"
  ],
  "totalOrders": 0,
  "totalSpent": 0,
  "orders": [
    {
      "id": "string",
      "platform": "string",
      "platformOrderId": "string",
      "buyerUsername": "string",
      "status": "string",
      "salePrice": "string",
      "createdAt": "2024-01-01T00:00:00Z"
    }
  ],
  "contact": {
    "email": "string",
    "name": "string",
    "phone": "string",
    "address": {
      "line1": "string",
      "line2": "string",
      "city": "string",
      "state": "string",
      "zip": "string",
      "country": "string"
    },
    "addressPlatform": "string"
  },
  "profiles": [
    {
      "platform": "string",
      "handle": "string",
      "platformUserId": "string",
      "displayName": "string",
      "avatarUrl": "string",
      "profileUrl": "string",
      "rating": 0,
      "ratingCount": 0,
      "feedbackScore": 0,
      "positivePercent": 0,
      "memberSince": "string",
      "location": "string",
      "followersCount": 0,
      "followingCount": 0,
      "listingsCount": 0,
      "soldCount": 0,
      "purchasesCount": 0,
      "verified": true,
      "badges": [
        "string"
      ],
      "source": "crossly",
      "fetchedAt": "string",
      "fetchStatus": "ok"
    }
  ],
  "stats": {
    "totalOrders": 0,
    "totalSpent": 0,
    "avgOrderValue": 0,
    "firstOrderAt": "string",
    "lastOrderAt": "string",
    "daysSinceLastOrder": 0,
    "platformsCount": 0,
    "cancelledCount": 0,
    "returnsCount": 0,
    "disputesCount": 0,
    "messagesCount": 0,
    "offersCount": 0,
    "repeatBuyer": true
  },
  "notes": "string",
  "notesUpdatedAt": "string"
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
curl -X GET "https://crossly.net/api/v1/customers/{handle}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/customers/{handle}', {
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
    "https://crossly.net/api/v1/customers/{handle}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/customers/{handle}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/customers/{handle}');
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

uri = URI('https://crossly.net/api/v1/customers/{handle}')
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
    .uri(URI.create("https://crossly.net/api/v1/customers/{handle}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getcustomer](https://crossly.net/docs/ref-getcustomer). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
