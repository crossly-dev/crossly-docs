<!-- Synced from https://crossly.net/docs/ref-getloyaltyprogram.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Your loyalty program: qualification (spend, orders, points), window, joining, downgrade and grace, and its tiers with typed perks.

> Read this page on crossly.net: **[crossly.net/docs/ref-getloyaltyprogram](https://crossly.net/docs/ref-getloyaltyprogram)**, the always-current version.

## Your loyalty program: qualification (spend, orders, points), window, joining, downgrade and grace, and its tiers with typed perks.

**`GET https://crossly.net/api/v1/loyalty/program`** — Your loyalty program: qualification (spend, orders, points), window, joining, downgrade and grace, and its tiers with typed perks.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | no |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.description` | string | no |  |
| `data.active` | boolean | yes |  |
| `data.qualification` | string | yes | One of: `orders` \| `points` \| `spend`. |
| `data.window` | string | yes |  |
| `data.pointsPerDollar` | number | yes |  |
| `data.joinMode` | string | yes |  |
| `data.downgrade` | string | yes |  |
| `data.graceDays` | number | yes |  |
| `data.paidMembership` | object | yes |  |
| `data.paidMembership.enabled` | boolean | yes |  |
| `data.paidMembership.monthlyCents` | number | no |  |
| `data.earnRules` | object | yes | E2: points outside checkout. |
| `data.earnRules.checkIn` | number | yes | Points for checking in at one of the seller's events (once per ticket). |
| `data.earnRules.photoReview` | number | yes | Points for a verified purchase review with at least one photo (once per purchase). |
| `data.earnRules.groupBuyCapture` | number | yes | Points for each captured group-buy commitment (once per commitment). |
| `data.earnRules.huntEnabled` | boolean | yes | Scavenger hunts may pay their prizes in this club's points. |
| `data.rewards` | GetLoyaltyProgramResponseDataRewards[] | yes | E3: the rewards shelf (edited on its own page, saved by ./rewards.ts). |
| `data.rewards.id` | string | yes |  |
| `data.rewards.pointsCost` | number | yes |  |
| `data.rewards.perMemberLimit` | number | no | How many times one member may redeem it (null = no limit). |
| `data.rewards.stock` | number | no | How many are left across every member (null = unlimited). |
| `data.rewards.active` | boolean | yes |  |
| `data.evaluatedAt` | string | no |  |
| `data.memberCount` | number | yes |  |
| `data.tiers` | GetLoyaltyProgramResponseDataTiers[] | yes |  |
| `data.tiers.id` | string | yes |  |
| `data.tiers.name` | string | yes |  |
| `data.tiers.description` | string | no |  |
| `data.tiers.color` | string | yes |  |
| `data.tiers.badge` | string | yes |  |
| `data.tiers.minSpendCents` | number | yes |  |
| `data.tiers.minOrders` | number | yes |  |
| `data.tiers.minPoints` | number | yes |  |
| `data.tiers.perks` | object[] | yes |  |
| `data.tiers.sort` | number | yes |  |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "description": "string",
    "active": true,
    "qualification": "orders",
    "window": "string",
    "pointsPerDollar": 0,
    "joinMode": "string",
    "downgrade": "string",
    "graceDays": 0,
    "paidMembership": {
      "enabled": true,
      "monthlyCents": 0
    },
    "earnRules": {
      "checkIn": 0,
      "photoReview": 0,
      "groupBuyCapture": 0,
      "huntEnabled": true
    },
    "rewards": [
      {
        "id": "string",
        "pointsCost": 0,
        "perMemberLimit": 0,
        "stock": 0,
        "active": true
      }
    ],
    "evaluatedAt": "string",
    "memberCount": 0,
    "tiers": [
      {
        "id": "string",
        "name": "string",
        "description": "string",
        "color": "string",
        "badge": "string",
        "minSpendCents": 0,
        "minOrders": 0,
        "minPoints": 0,
        "perks": [
          {}
        ],
        "sort": 0
      }
    ]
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
curl -X GET "https://crossly.net/api/v1/loyalty/program" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/loyalty/program', {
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
    "https://crossly.net/api/v1/loyalty/program",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/loyalty/program", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/loyalty/program');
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

uri = URI('https://crossly.net/api/v1/loyalty/program')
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
    .uri(URI.create("https://crossly.net/api/v1/loyalty/program"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getloyaltyprogram](https://crossly.net/docs/ref-getloyaltyprogram). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
