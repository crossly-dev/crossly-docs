<!-- Synced from https://crossly.net/shop/docs/ref-getbuyersellerloyalty.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# A seller’s loyalty club with its typed perks per tier, its join mode (automatic, opt-in, invite-only) and your standing. null when they run none.

> Read this page on crossly.net: **[crossly.net/shop/docs/ref-getbuyersellerloyalty](https://crossly.net/shop/docs/ref-getbuyersellerloyalty)**, the always-current version.

## A seller’s loyalty club with its typed perks per tier, its join mode (automatic, opt-in, invite-only) and your standing. null when they run none.

**`GET https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/loyalty`** — A seller’s loyalty club with its typed perks per tier, its join mode (automatic, opt-in, invite-only) and your standing. null when they run none.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/shop/docs/llms.txt](https://crossly.net/shop/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `sellerUserId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.clubId` | string | yes |  |
| `data.sellerUserId` | string | yes |  |
| `data.sellerName` | string | yes |  |
| `data.store` | object | no |  |
| `data.name` | string | yes |  |
| `data.description` | string | no |  |
| `data.qualification` | string | yes | One of: `orders` \| `points` \| `spend`. |
| `data.joinMode` | string | yes |  |
| `data.tiers` | GetBuyerSellerLoyaltyResponseDataMemberNextTier[] | yes |  |
| `data.tiers.id` | string | yes |  |
| `data.tiers.name` | string | yes |  |
| `data.tiers.description` | string | no |  |
| `data.tiers.color` | string | yes |  |
| `data.tiers.badge` | string | yes |  |
| `data.tiers.threshold` | number | yes |  |
| `data.tiers.perks` | object[] | yes |  |
| `data.member` | object | no |  |
| `data.member.standing` | object | yes |  |
| `data.member.value` | number | yes |  |
| `data.member.tier` | object | no |  |
| `data.member.next` | object | no |  |
| `data.member.graceUntil` | string | no |  |
| `data.member.joinedAt` | string | yes |  |
| `data.member.perks` | GetBuyerSellerLoyaltyResponseDataMemberPerks[] | yes |  |
| `data.member.history` | GetBuyerSellerLoyaltyResponseDataMemberHistory[] | yes |  |
| `data.member.id` | string | no |  |

```json
{
  "data": {
    "clubId": "string",
    "sellerUserId": "string",
    "sellerName": "string",
    "store": {},
    "name": "string",
    "description": "string",
    "qualification": "orders",
    "joinMode": "string",
    "tiers": [
      {
        "id": "string",
        "name": "string",
        "description": "string",
        "color": "string",
        "badge": "string",
        "threshold": 0,
        "perks": [
          {}
        ]
      }
    ],
    "member": {
      "standing": {
        "spendCents": 0,
        "orders": 0,
        "points": 0,
        "balance": 0
      },
      "value": 0,
      "tier": {
        "id": "string",
        "name": "string",
        "description": "string",
        "color": "string",
        "badge": "string",
        "threshold": 0,
        "perks": [
          {}
        ]
      },
      "next": {
        "tier": {
          "id": "string",
          "name": "string",
          "description": "string",
          "color": "string",
          "badge": "string",
          "threshold": 0,
          "perks": [
            {}
          ]
        },
        "toNext": 0,
        "progressPct": 0,
        "how": "string"
      },
      "graceUntil": "string",
      "joinedAt": "string",
      "perks": [
        {
          "perkId": "string",
          "type": "string",
          "label": "string",
          "help": "string",
          "status": "string",
          "note": "string",
          "grantedAt": "string",
          "perk": {}
        }
      ],
      "history": [
        {
          "kind": "string",
          "data": {},
          "at": "string"
        }
      ],
      "id": "string"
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
curl -X GET "https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/loyalty" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/loyalty', {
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
    "https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/loyalty",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/loyalty", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/loyalty');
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

uri = URI('https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/loyalty')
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
    .uri(URI.create("https://crossly.net/api/v1/buyer/sellers/{sellerUserId}/loyalty"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/shop/docs/ref-getbuyersellerloyalty](https://crossly.net/shop/docs/ref-getbuyersellerloyalty). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
