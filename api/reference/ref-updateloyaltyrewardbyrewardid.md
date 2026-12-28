<!-- Synced from https://crossly.net/docs/ref-updateloyaltyrewardbyrewardid.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Add a reward to the shelf, or replace the one with this id.

> Read this page on crossly.net: **[crossly.net/docs/ref-updateloyaltyrewardbyrewardid](https://crossly.net/docs/ref-updateloyaltyrewardbyrewardid)**, the always-current version.

## Add a reward to the shelf, or replace the one with this id.

**`PUT https://crossly.net/api/v1/loyalty/rewards/{rewardId}`** — Add a reward to the shelf, or replace the one with this id.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `rewardId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.redeemed` | number | yes |  |
| `data.left` | number | no | Stock left (null = unlimited). |
| `data.id` | string | yes |  |
| `data.perk` | object | yes | What the buyer gets: a typed perk. A price perk (percent_off, amount_off, free_shipping) is a single-use code. |
| `data.perk.type` | string | yes |  |
| `data.perk.percentBps` | number | no |  |
| `data.perk.id` | string | yes |  |
| `data.perk.scope` | object | no |  |
| `data.perk.amountCents` | number | no |  |
| `data.perk.minSubtotalCents` | number | no |  |
| `data.perk.hours` | number | no |  |
| `data.perk.listingIds` | string[] | no |  |
| `data.perk.tag` | string | no |  |
| `data.perk.catalogId` | string | no |  |
| `data.perk.groupId` | string | no |  |
| `data.perk.collectionId` | string | no |  |
| `data.perk.quantity` | number | no |  |
| `data.perk.multiplierBps` | number | no |  |
| `data.perk.cents` | number | no |  |
| `data.perk.cadence` | string | no | One of: `monthly` \| `once`. |
| `data.perk.validDays` | number | no |  |
| `data.perk.windowDays` | number | no |  |
| `data.perk.depositBps` | number | no |  |
| `data.perk.weeks` | number | no |  |
| `data.perk.minutes` | number | no |  |
| `data.perk.itemId` | string | no |  |
| `data.perk.eventId` | string | no |  |
| `data.perk.bonusBps` | number | no |  |
| `data.perk.days` | number | no |  |
| `data.pointsCost` | number | yes |  |
| `data.perMemberLimit` | number | no | How many times one member may redeem it (null = no limit). |
| `data.stock` | number | no | How many are left across every member (null = unlimited). |
| `data.active` | boolean | yes |  |

```json
{
  "data": {
    "redeemed": 0,
    "left": 0,
    "id": "string",
    "perk": {
      "type": "string",
      "percentBps": 0,
      "id": "string",
      "scope": {
        "mode": "all",
        "listingIds": [
          "string"
        ],
        "categories": [
          "string"
        ],
        "tags": [
          "string"
        ],
        "brands": [
          "string"
        ],
        "conditions": [
          "string"
        ],
        "collectionIds": [
          "string"
        ],
        "catalogIds": [
          "string"
        ],
        "priceMinCents": 0,
        "priceMaxCents": 0
      },
      "amountCents": 0,
      "minSubtotalCents": 0,
      "hours": 0,
      "listingIds": [
        "string"
      ],
      "tag": "string",
      "catalogId": "string",
      "groupId": "string",
      "collectionId": "string",
      "quantity": 0,
      "multiplierBps": 0,
      "cents": 0,
      "cadence": "monthly",
      "validDays": 0,
      "windowDays": 0,
      "depositBps": 0,
      "weeks": 0,
      "minutes": 0,
      "itemId": "string",
      "eventId": "string",
      "bonusBps": 0,
      "days": 0
    },
    "pointsCost": 0,
    "perMemberLimit": 0,
    "stock": 0,
    "active": true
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
curl -X PUT "https://crossly.net/api/v1/loyalty/rewards/{rewardId}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/loyalty/rewards/{rewardId}', {
  method: 'PUT',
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
    "PUT",
    "https://crossly.net/api/v1/loyalty/rewards/{rewardId}",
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/loyalty/rewards/{rewardId}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/loyalty/rewards/{rewardId}');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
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

uri = URI('https://crossly.net/api/v1/loyalty/rewards/{rewardId}')
req = Net::HTTP::Put.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/loyalty/rewards/{rewardId}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("PUT", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updateloyaltyrewardbyrewardid](https://crossly.net/docs/ref-updateloyaltyrewardbyrewardid). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
