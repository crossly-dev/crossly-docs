<!-- Synced from https://crossly.net/docs/ref-listrentaloffers.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# What you offer for rent. Each offer carries `policy`: the return and payment policies it inherits from Settings › Policies, resolved (preset ids and names, the level they came from, protections, claim window, deposit, accepted methods, and editPath), with `returnPolicyOverride` when the offer writes its own return text.

> Read this page on crossly.net: **[crossly.net/docs/ref-listrentaloffers](https://crossly.net/docs/ref-listrentaloffers)**, the always-current version.

## What you offer for rent. Each offer carries `policy`: the return and payment policies it inherits from Settings › Policies, resolved (preset ids and names, the level they came from, protections, claim window, deposit, accepted methods, and editPath), with `returnPolicyOverride` when the offer writes its own return text.

**`GET https://crossly.net/api/v1/rentals/offers`** — What you offer for rent. Each offer carries `policy`: the return and payment policies it inherits from Settings › Policies, resolved (preset ids and names, the level they came from, protections, claim window, deposit, accepted methods, and editPath), with `returnPolicyOverride` when the offer writes its own return text.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | ListRentalOffersItem[] | yes | The rows. |
| `data.policy` | object | no |  |
| `data.policy.return` | object | yes |  |
| `data.policy.payment` | object | yes |  |
| `data.policy.returnPolicyOverride` | string | no | The offer's own return text, when the seller wrote one: it overrides the policy's return line. |
| `data.policy.returnPolicyText` | string | no | What the renter reads as the return policy: the override, else the policy's line. |
| `data.slug` | string | yes |  |
| `data.listingId` | string | yes |  |
| `data.title` | string | yes |  |
| `data.imageUrl` | string | yes |  |
| `data.createdAt` | string | yes |  |
| `data.updatedAt` | string | yes |  |
| `data.options` | object | yes |  |
| `data.active` | boolean | yes |  |
| `data.storefrontId` | string | no |  |
| `data.quantity` | number | yes |  |
| `data.platformListingId` | string | yes |  |
| `data.sellerUserId` | string | yes |  |
| `data.depositCents` | number | yes |  |
| `data.minDays` | number | yes |  |
| `data.maxDays` | number | yes |  |
| `data.dailyCents` | number | yes |  |
| `data.weeklyCents` | number | no |  |
| `data.bufferDays` | number | yes |  |
| `data.rentOnly` | boolean | yes |  |
| `data.requireApproval` | boolean | yes |  |
| `data.blackoutRanges` | StartEnd[] | yes |  |
| `data.blackoutRanges.start` | string | yes |  |
| `data.blackoutRanges.end` | string | yes |  |
| `data.returnPolicy` | string | no |  |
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
      "policy": {
        "return": {
          "presetId": "string",
          "presetName": "string",
          "level": "store",
          "summary": "string",
          "editPath": "string",
          "protections": [
            "string"
          ],
          "arrivalPhotos": {
            "required": true,
            "windowHours": 0
          },
          "claimWindowDays": 0
        },
        "payment": {
          "presetId": "string",
          "presetName": "string",
          "level": "store",
          "summary": "string",
          "editPath": "string",
          "acceptedMethods": [
            "string"
          ],
          "depositRequiredBps": 0
        },
        "returnPolicyOverride": "string",
        "returnPolicyText": "string"
      },
      "slug": "string",
      "listingId": "string",
      "title": "string",
      "imageUrl": "string",
      "createdAt": "string",
      "updatedAt": "string",
      "options": {},
      "active": true,
      "storefrontId": "string",
      "quantity": 0,
      "platformListingId": "string",
      "sellerUserId": "string",
      "depositCents": 0,
      "minDays": 0,
      "maxDays": 0,
      "dailyCents": 0,
      "weeklyCents": 0,
      "bufferDays": 0,
      "rentOnly": true,
      "requireApproval": true,
      "blackoutRanges": [
        {
          "start": "string",
          "end": "string"
        }
      ],
      "returnPolicy": "string"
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
curl -X GET "https://crossly.net/api/v1/rentals/offers" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/rentals/offers', {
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
    "https://crossly.net/api/v1/rentals/offers",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/rentals/offers", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/rentals/offers');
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

uri = URI('https://crossly.net/api/v1/rentals/offers')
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
    .uri(URI.create("https://crossly.net/api/v1/rentals/offers"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-listrentaloffers](https://crossly.net/docs/ref-listrentaloffers). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
