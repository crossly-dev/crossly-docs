<!-- Synced from https://crossly.net/docs/ref-updaterentalsetting.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# Set the store’s rental defaults and payout timing (on_start needs 3 rentals that came back).

> Read this page on crossly.net: **[crossly.net/docs/ref-updaterentalsetting](https://crossly.net/docs/ref-updaterentalsetting)**, the always-current version.

## Set the store’s rental defaults and payout timing (on_start needs 3 rentals that came back).

**`PUT https://crossly.net/api/v1/rentals/settings`** — Set the store’s rental defaults and payout timing (on_start needs 3 rentals that came back).

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Request body (`application/json`)

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `defaults` | object | no |  |
| `payoutTiming` | string | no | One of: `on_start` \| `on_return`. |

```json
{
  "defaults": {},
  "payoutTiming": "on_start"
}
```

### Responses

**200** — OK

Fields: as for `200` of `GET /v1/rentals/settings`.

```json
{
  "data": {
    "defaults": {
      "mode": "rent_only",
      "dailyCents": 0,
      "weeklyCents": 0,
      "monthlyCents": 0,
      "weekendCents": 0,
      "minDays": 0,
      "maxDays": 0,
      "lengthDiscounts": [
        {
          "minDays": 0,
          "bps": 0
        }
      ],
      "seasonal": [
        {
          "start": "string",
          "end": "string",
          "label": "string",
          "adjustBps": 0
        }
      ],
      "lastMinute": {
        "withinDays": 0,
        "bps": 0
      },
      "earlyReturn": "full",
      "deposit": {
        "kind": "amount",
        "amountCents": 0,
        "percentBps": 0
      },
      "depositWaiveLoyaltyTierId": "string",
      "depositWaiveRepeatRenters": true,
      "damageWaiver": {
        "enabled": true,
        "feeCents": 0,
        "perDay": true,
        "depositAfterCents": 0
      },
      "cleaningFeeCents": 0,
      "lateFeePerDayCents": 0,
      "lateGraceHours": 0,
      "lostItemCents": 0,
      "quantity": 0,
      "bufferBeforeDays": 0,
      "bufferAfterDays": 0,
      "blackouts": [
        {
          "start": "string",
          "end": "string"
        }
      ],
      "leadDays": 0,
      "advanceDays": 0,
      "startDays": [
        0
      ],
      "shipping": true,
      "pickup": {
        "enabled": true,
        "address": "string",
        "windows": "string"
      },
      "shippingPaidBy": "seller",
      "insurance": true,
      "minRenterRating": 0,
      "newRenterMaxConcurrent": 0,
      "approval": "instant",
      "loyaltyTierOnlyId": "string",
      "photosOut": {
        "count": 0,
        "guidance": "string"
      },
      "photosArrival": true,
      "photosReturn": true,
      "photosBack": {
        "count": 0
      },
      "checklist": [
        "string"
      ],
      "extensions": {
        "allowed": true,
        "perDayCents": 0,
        "autoApprove": true
      },
      "buyout": {
        "enabled": true,
        "priceCents": 0,
        "creditBps": 0
      },
      "cancellation": {
        "preset": "custom",
        "tiers": [
          {}
        ]
      },
      "lateEscalation": [
        {
          "afterDays": 0,
          "action": "fee"
        }
      ],
      "returnPolicy": "string"
    },
    "payoutTiming": "on_start",
    "onStartAllowed": true,
    "onStartNote": "string",
    "updatedAt": "string"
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
curl -X PUT "https://crossly.net/api/v1/rentals/settings" \
  -H "Authorization: Bearer $CROSSLY_API_KEY" \
  -H "Content-Type: application/json" \
  -d '{"defaults":{},"payoutTiming":"on_start"}'
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/rentals/settings', {
  method: 'PUT',
  headers: {
    'Authorization': 'Bearer $CROSSLY_API_KEY',
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({"defaults":{},"payoutTiming":"on_start"}),
});
const data = await res.json();
```

**Python**

```python
import requests

res = requests.request(
    "PUT",
    "https://crossly.net/api/v1/rentals/settings",
    headers={
    "Authorization": "Bearer $CROSSLY_API_KEY",
    "Content-Type": "application/json",
    },
    json={"defaults": {}, "payoutTiming": "on_start"},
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
	req, _ := http.NewRequest("PUT", "https://crossly.net/api/v1/rentals/settings", strings.NewReader(`{"defaults":{},"payoutTiming":"on_start"}`))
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/rentals/settings');
curl_setopt($ch, CURLOPT_CUSTOMREQUEST, 'PUT');
curl_setopt($ch, CURLOPT_RETURNTRANSFER, true);
curl_setopt($ch, CURLOPT_HTTPHEADER, ['Authorization: Bearer $CROSSLY_API_KEY', 'Content-Type: application/json']);
curl_setopt($ch, CURLOPT_POSTFIELDS, '{"defaults":{},"payoutTiming":"on_start"}');
$response = curl_exec($ch);
curl_close($ch);
echo $response;
```

**Ruby**

```ruby
require 'net/http'
require 'uri'

uri = URI('https://crossly.net/api/v1/rentals/settings')
req = Net::HTTP::Put.new(uri)
req['Authorization'] = 'Bearer $CROSSLY_API_KEY'
req['Content-Type'] = 'application/json'
req.body = '{"defaults":{},"payoutTiming":"on_start"}'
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
    .uri(URI.create("https://crossly.net/api/v1/rentals/settings"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .header("Content-Type", "application/json")
    .method("PUT", BodyPublishers.ofString("{\"defaults\":{},\"payoutTiming\":\"on_start\"}"))
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-updaterentalsetting](https://crossly.net/docs/ref-updaterentalsetting). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
