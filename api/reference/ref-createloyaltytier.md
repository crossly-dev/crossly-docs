<!-- Synced from https://crossly.net/docs/ref-createloyaltytier.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Add a tier: name, look, threshold and typed perks (% off, free shipping, early access, members-only listings, wholesale access, token gates, airdrops, Bucks, World items, event tickets, …).

> Read this page on crossly.net: **[crossly.net/docs/ref-createloyaltytier](https://crossly.net/docs/ref-createloyaltytier)**, the always-current version.

## Add a tier: name, look, threshold and typed perks (% off, free shipping, early access, members-only listings, wholesale access, token gates, airdrops, Bucks, World items, event tickets, …).

**`POST https://crossly.net/api/v1/loyalty/tiers`** — Add a tier: name, look, threshold and typed perks (% off, free shipping, early access, members-only listings, wholesale access, token gates, airdrops, Bucks, World items, event tickets, …).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.name` | string | yes |  |
| `data.description` | string | no |  |
| `data.color` | string | yes |  |
| `data.badge` | string | yes |  |
| `data.minSpendCents` | number | yes |  |
| `data.minOrders` | number | yes |  |
| `data.minPoints` | number | yes |  |
| `data.perks` | CreateLoyaltyTierResponseDataPerksItem[] | yes |  |
| `data.perks.type` | string | yes |  |
| `data.perks.percentBps` | number | no |  |
| `data.perks.id` | string | yes |  |
| `data.perks.scope` | object | no |  |
| `data.perks.amountCents` | number | no |  |
| `data.perks.minSubtotalCents` | number | no |  |
| `data.perks.hours` | number | no |  |
| `data.perks.listingIds` | string[] | no |  |
| `data.perks.tag` | string | no |  |
| `data.perks.catalogId` | string | no |  |
| `data.perks.groupId` | string | no |  |
| `data.perks.collectionId` | string | no |  |
| `data.perks.quantity` | number | no |  |
| `data.perks.multiplierBps` | number | no |  |
| `data.perks.cents` | number | no |  |
| `data.perks.cadence` | string | no | One of: `monthly` \| `once`. |
| `data.perks.validDays` | number | no |  |
| `data.perks.windowDays` | number | no |  |
| `data.perks.depositBps` | number | no |  |
| `data.perks.weeks` | number | no |  |
| `data.perks.minutes` | number | no |  |
| `data.perks.itemId` | string | no |  |
| `data.perks.eventId` | string | no |  |
| `data.perks.bonusBps` | number | no |  |
| `data.perks.days` | number | no |  |
| `data.sort` | number | yes |  |

```json
{
  "data": {
    "id": "string",
    "name": "string",
    "description": "string",
    "color": "string",
    "badge": "string",
    "minSpendCents": 0,
    "minOrders": 0,
    "minPoints": 0,
    "perks": [
      {
        "type": "string",
        "percentBps": 0,
        "id": "string",
        "scope": {},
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
      }
    ],
    "sort": 0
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
curl -X POST "https://crossly.net/api/v1/loyalty/tiers" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/loyalty/tiers', {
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
    "https://crossly.net/api/v1/loyalty/tiers",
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
	req, _ := http.NewRequest("POST", "https://crossly.net/api/v1/loyalty/tiers", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/loyalty/tiers');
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

uri = URI('https://crossly.net/api/v1/loyalty/tiers')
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
    .uri(URI.create("https://crossly.net/api/v1/loyalty/tiers"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .method("POST", BodyPublishers.noBody())
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-createloyaltytier](https://crossly.net/docs/ref-createloyaltytier). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
