<!-- Synced from https://crossly.net/docs/ref-createvaultmarketsetgoal.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Start a goal on a catalogue set (category, brandSlug, modelSlug from the set search), optionally with a target: one condition, and any grade, ungraded, or one exact grade. One live goal per set.

> Read this page on crossly.net: **[crossly.net/docs/ref-createvaultmarketsetgoal](https://crossly.net/docs/ref-createvaultmarketsetgoal)**, the always-current version.

## Start a goal on a catalogue set (category, brandSlug, modelSlug from the set search), optionally with a target: one condition, and any grade, ungraded, or one exact grade. One live goal per set.

**`POST https://crossly.net/api/v1/vault-markets/set-goals`** — Start a goal on a catalogue set (category, brandSlug, modelSlug from the set search), optionally with a target: one condition, and any grade, ungraded, or one exact grade. One live goal per set.

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `id` | string | yes |  |
| `createdAt` | string | yes |  |
| `status` | string | yes |  |
| `category` | string | yes |  |
| `total` | number | yes |  |
| `title` | string | yes |  |
| `completedAt` | string | no |  |
| `options` | object | yes |  |
| `options.conditions` | string[] | yes |  |
| `options.grades` | string[] | yes |  |
| `href` | string | yes |  |
| `brandSlug` | string | yes |  |
| `target` | object | yes |  |
| `target.text` | string | yes |  |
| `target.condition` | string | no |  |
| `target.gradeMode` | string | yes |  |
| `target.gradeKey` | string | no |  |
| `held` | number | yes |  |
| `progress` | string | yes |  |
| `modelSlug` | string | yes |  |
| `basket` | object | no |  |
| `basket.id` | string | yes |  |
| `basket.goalId` | string | yes |  |
| `basket.clientBasketId` | string | yes |  |
| `basket.status` | string | yes |  |
| `basket.endReason` | string | no |  |
| `basket.budgetCents` | number | yes |  |
| `basket.maxBpsOverMark` | number | yes |  |
| `basket.feeBoundBps` | number | yes |  |
| `basket.funding` | string | yes |  |
| `basket.source` | string | yes |  |
| `basket.committedCents` | number | yes |  |
| `basket.spentCents` | number | yes |  |
| `basket.leftCents` | number | yes |  |
| `basket.counts` | object | yes |  |
| `basket.counts.working` | number | yes |  |
| `basket.counts.filled` | number | yes |  |
| `basket.counts.cancelled` | number | yes |  |
| `basket.counts.rejected` | number | yes |  |
| `basket.createdAt` | string | yes |  |
| `basket.endedAt` | string | no |  |
| `basket.legs` | ListVaultMarketSetGoalBasketsItemLegs[] | yes |  |
| `basket.legs.id` | string | yes |  |
| `basket.legs.skuId` | string | yes |  |
| `basket.legs.title` | string | yes |  |
| `basket.legs.bookKey` | string | yes |  |
| `basket.legs.markCents` | number | no |  |
| `basket.legs.limitCents` | number | yes |  |
| `basket.legs.orderId` | string | no |  |
| `basket.legs.status` | string | yes |  |
| `basket.legs.error` | string | no |  |
| `basket.legs.filledCents` | number | no |  |
| `pieces` | GetVaultMarketSetGoalResponsePieces[] | yes |  |
| `pieces.number` | number | yes | 1-based, in the set's order (year, then natural number), as on the collection room's plinths. |
| `pieces.held` | boolean | yes |  |
| `pieces.units` | number | yes | Units of this piece you hold that meet the target. |
| `pieces.onShelf` | boolean | yes | At least one of them is on the shelf (stored or listed), not on its way. |
| `pieces.vaultItemId` | string | no | The unit that counts (the first on the shelf, else the first on its way). |
| `pieces.bid` | object | no | Where a bid for it would go: the cheapest marked key that meets the target. Null = no price yet. |
| `pieces.bid.bookKey` | string | yes |  |
| `pieces.bid.markCents` | number | yes |  |
| `pieces.bid.quality` | string | no |  |
| `pieces.skuId` | string | yes |  |
| `pieces.title` | string | yes |  |
| `pieces.imageUrl` | string | no |  |
| `missing` | number | yes |  |
| `complete` | boolean | yes |  |
| `setFound` | boolean | yes |  |
| `priced` | number | yes |  |
| `missingMarkCents` | number | yes |  |
| `tooBig` | boolean | yes |  |
| `cardSetHref` | string | yes |  |

```json
{
  "id": "string",
  "createdAt": "string",
  "status": "active",
  "category": "string",
  "total": 0,
  "title": "string",
  "completedAt": "string",
  "options": {
    "conditions": [
      "string"
    ],
    "grades": [
      "string"
    ]
  },
  "href": "string",
  "brandSlug": "string",
  "target": {
    "text": "string",
    "condition": "string",
    "gradeMode": "any",
    "gradeKey": "string"
  },
  "held": 0,
  "progress": "string",
  "modelSlug": "string",
  "basket": {
    "id": "string",
    "goalId": "string",
    "clientBasketId": "string",
    "status": "completed",
    "endReason": "string",
    "budgetCents": 0,
    "maxBpsOverMark": 0,
    "feeBoundBps": 0,
    "funding": "card",
    "source": "string",
    "committedCents": 0,
    "spentCents": 0,
    "leftCents": 0,
    "counts": {
      "working": 0,
      "filled": 0,
      "cancelled": 0,
      "rejected": 0
    },
    "createdAt": "string",
    "endedAt": "string",
    "legs": [
      {
        "id": "string",
        "skuId": "string",
        "title": "string",
        "bookKey": "string",
        "markCents": 0,
        "limitCents": 0,
        "orderId": "string",
        "status": "pending",
        "error": "string",
        "filledCents": 0
      }
    ]
  },
  "pieces": [
    {
      "number": 0,
      "held": true,
      "units": 0,
      "onShelf": true,
      "vaultItemId": "string",
      "bid": {
        "bookKey": "string",
        "markCents": 0,
        "quality": "string"
      },
      "skuId": "string",
      "title": "string",
      "imageUrl": "string"
    }
  ],
  "missing": 0,
  "complete": true,
  "setFound": true,
  "priced": 0,
  "missingMarkCents": 0,
  "tooBig": true,
  "cardSetHref": "string"
}
```

**400** — Error

Fields: as for `400` of `GET /v1/public/templates/{token}`.

```json
{
  "error": {
    "code": "string",
    "message": "string",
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
    "details": {}
  },
  "correlationId": "string"
}
```

### Code samples

**cURL**

```curl
curl -X POST "https://crossly.net/api/v1/vault-markets/set-goals" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/vault-markets/set-goals', {
  method: 'POST',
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
    "POST",
    "https://crossly.net/api/v1/vault-markets/set-goals",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/vault-markets/set-goals", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/vault-markets/set-goals');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'POST');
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

uri = URI('https://crossly.net/api/v1/vault-markets/set-goals')
req = Net::HTTP::Post.new(uri)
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
    .uri(URI.create("https://crossly.net/api/v1/vault-markets/set-goals"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createvaultmarketsetgoal](https://crossly.net/docs/ref-createvaultmarketsetgoal). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
