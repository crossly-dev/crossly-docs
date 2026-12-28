<!-- Synced from https://crossly.net/docs/ref-getloyaltyprogrammember.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# One member: standing, tier, progress, perks held, history and any override.

> Read this page on crossly.net: **[crossly.net/docs/ref-getloyaltyprogrammember](https://crossly.net/docs/ref-getloyaltyprogrammember)**, the always-current version.

## One member: standing, tier, progress, perks held, history and any override.

**`GET https://crossly.net/api/v1/loyalty/program/members/{id}`** — One member: standing, tier, progress, perks held, history and any override.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `id` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.id` | string | yes |  |
| `data.buyerUserId` | string | yes |  |
| `data.joinedAt` | string | yes |  |
| `data.standing` | object | yes |  |
| `data.standing.spendCents` | number | yes |  |
| `data.standing.orders` | number | yes |  |
| `data.standing.points` | number | yes |  |
| `data.standing.balance` | number | yes |  |
| `data.tier` | object | no |  |
| `data.tier.id` | string | yes |  |
| `data.tier.name` | string | yes |  |
| `data.tier.description` | string | no |  |
| `data.tier.color` | string | yes |  |
| `data.tier.badge` | string | yes |  |
| `data.tier.minSpendCents` | number | yes |  |
| `data.tier.minOrders` | number | yes |  |
| `data.tier.minPoints` | number | yes |  |
| `data.tier.perks` | object[] | yes |  |
| `data.tier.sort` | number | yes |  |
| `data.next` | object | no |  |
| `data.next.id` | string | yes |  |
| `data.next.name` | string | yes |  |
| `data.next.toNext` | number | no |  |
| `data.graceUntil` | string | no |  |
| `data.override` | object | no |  |
| `data.override.tierId` | string | yes |  |
| `data.override.reason` | string | no |  |
| `data.grants` | GetLoyaltyProgramMemberResponseDataGrants[] | yes |  |
| `data.grants.id` | string | yes |  |
| `data.grants.perkType` | string | yes |  |
| `data.grants.perkId` | string | yes |  |
| `data.grants.status` | string | yes |  |
| `data.grants.note` | string | no |  |
| `data.grants.grantedAt` | string | yes |  |
| `data.events` | GetLoyaltyProgramMemberResponseDataEvents[] | yes |  |
| `data.events.id` | string | yes |  |
| `data.events.kind` | string | yes |  |
| `data.events.data` | object | yes |  |
| `data.events.at` | string | yes |  |

```json
{
  "data": {
    "id": "string",
    "buyerUserId": "string",
    "joinedAt": "string",
    "standing": {
      "spendCents": 0,
      "orders": 0,
      "points": 0,
      "balance": 0
    },
    "tier": {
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
    },
    "next": {
      "id": "string",
      "name": "string",
      "toNext": 0
    },
    "graceUntil": "string",
    "override": {
      "tierId": "string",
      "reason": "string"
    },
    "grants": [
      {
        "id": "string",
        "perkType": "string",
        "perkId": "string",
        "status": "string",
        "note": "string",
        "grantedAt": "string"
      }
    ],
    "events": [
      {
        "id": "string",
        "kind": "string",
        "data": {},
        "at": "string"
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
curl -X GET "https://crossly.net/api/v1/loyalty/program/members/{id}" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/loyalty/program/members/{id}', {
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
    "https://crossly.net/api/v1/loyalty/program/members/{id}",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/loyalty/program/members/{id}", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/loyalty/program/members/{id}');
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

uri = URI('https://crossly.net/api/v1/loyalty/program/members/{id}')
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
    .uri(URI.create("https://crossly.net/api/v1/loyalty/program/members/{id}"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getloyaltyprogrammember](https://crossly.net/docs/ref-getloyaltyprogrammember). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
