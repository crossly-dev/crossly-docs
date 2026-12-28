<!-- Synced from https://crossly.net/docs/ref-getworldexperiencereward.md by scripts/sync.mjs. Do not edit here: open an issue instead. -->
# The funded reward pool: balance, reserved (owed) value, caps, today's grants, the reward catalogue and the published rates.

> Read this page on crossly.net: **[crossly.net/docs/ref-getworldexperiencereward](https://crossly.net/docs/ref-getworldexperiencereward)**, the always-current version.

## The funded reward pool: balance, reserved (owed) value, caps, today's grants, the reward catalogue and the published rates.

**`GET https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards`** — The funded reward pool: balance, reserved (owed) value, caps, today's grants, the reward catalogue and the published rates.

> For AI agents: a complete index of these docs, with a Markdown link to every page, is at [https://crossly.net/docs/llms.txt](https://crossly.net/docs/llms.txt).

### Parameters

| Name | In | Type | Required | Description |
| --- | --- | --- | --- | --- |
| `experienceId` | path | string | yes |  |

### Responses

**200** — OK

#### Fields

| Field | Type | Required | Description |
| --- | --- | --- | --- |
| `data` | object | yes |  |
| `data.pool` | object | yes |  |
| `data.pool.experienceId` | string | yes |  |
| `data.pool.status` | string | yes | One of: `active` \| `closed`. |
| `data.pool.balanceCents` | number | yes |  |
| `data.pool.owedCents` | number | yes |  |
| `data.pool.depositedCents` | number | yes |  |
| `data.pool.grantedCents` | number | yes |  |
| `data.pool.refundedCents` | number | yes |  |
| `data.pool.dailyCapCents` | number | yes |  |
| `data.pool.playerDailyCents` | number | yes |  |
| `data.pool.playerDailyGrants` | number | yes |  |
| `data.pool.closedAt` | string | no |  |
| `data.today` | object | yes |  |
| `data.today.day` | string | yes |  |
| `data.today.grants` | number | yes |  |
| `data.today.grantedCents` | number | yes |  |
| `data.today.players` | number | yes |  |
| `data.definitions` | CreateWorldExperienceRewardDefinitionResponseData[] | yes |  |
| `data.definitions.id` | string | yes |  |
| `data.definitions.key` | string | yes |  |
| `data.definitions.kind` | string | yes | One of: `item` \| `cosm` \| `decor` \| `cbx` \| `pin` \| `emote`. |
| `data.definitions.name` | string | yes |  |
| `data.definitions.description` | string | yes |  |
| `data.definitions.imageUrl` | string | no |  |
| `data.definitions.cosmeticId` | string | no |  |
| `data.definitions.amount` | number | no |  |
| `data.definitions.perPlayerDaily` | number | yes |  |
| `data.definitions.active` | boolean | yes |  |
| `data.definitions.updatedAt` | string | yes |  |
| `data.limits` | object | yes |  |
| `data.limits.minDepositCents` | number | yes |  |
| `data.limits.maxDepositCents` | number | yes |  |
| `data.limits.maxGrantCents` | number | yes | One grant's value. |
| `data.limits.maxPlayerDailyCents` | number | yes |  |
| `data.limits.maxPlayerDailyGrants` | number | yes |  |
| `data.limits.maxExperienceDailyCents` | number | yes |  |
| `data.limits.maxPerRewardDaily` | number | yes |  |
| `data.limits.maxDefinitions` | number | yes |  |
| `data.rates` | object | yes |  |
| `data.rates.cosm` | string | yes |  |
| `data.rates.cbx` | string | yes |  |
| `data.rates.free` | string | yes |  |
| `data.rates.never` | string | yes |  |
| `data.rates.card` | string | yes |  |

```json
{
  "data": {
    "pool": {
      "experienceId": "string",
      "status": "active",
      "balanceCents": 0,
      "owedCents": 0,
      "depositedCents": 0,
      "grantedCents": 0,
      "refundedCents": 0,
      "dailyCapCents": 0,
      "playerDailyCents": 0,
      "playerDailyGrants": 0,
      "closedAt": "string"
    },
    "today": {
      "day": "string",
      "grants": 0,
      "grantedCents": 0,
      "players": 0
    },
    "definitions": [
      {
        "id": "string",
        "key": "string",
        "kind": "item",
        "name": "string",
        "description": "string",
        "imageUrl": "string",
        "cosmeticId": "string",
        "amount": 0,
        "perPlayerDaily": 0,
        "active": true,
        "updatedAt": "string"
      }
    ],
    "limits": {
      "minDepositCents": 0,
      "maxDepositCents": 0,
      "maxGrantCents": 0,
      "maxPlayerDailyCents": 0,
      "maxPlayerDailyGrants": 0,
      "maxExperienceDailyCents": 0,
      "maxPerRewardDaily": 0,
      "maxDefinitions": 0
    },
    "rates": {
      "cosm": "string",
      "cbx": "string",
      "free": "string",
      "never": "string",
      "card": "string"
    }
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
curl -X GET "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards" \
  -H "Authorization: Bearer $CROSSLY_API_KEY"
```

**TypeScript**

```typescript
const res = await fetch('https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards', {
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
    "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards",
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
	req, _ := http.NewRequest("GET", "https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards", nil)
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
curl_setopt($ch, CURLOPT_URL, 'https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards');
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

uri = URI('https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards')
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
    .uri(URI.create("https://crossly.net/api/v1/worlds/experiences/{experienceId}/rewards"))
    .header("Authorization", "Bearer $CROSSLY_API_KEY")
    .GET()
    .build();
HttpResponse<String> response = client.send(request, HttpResponse.BodyHandlers.ofString());
System.out.println(response.body());
```

---

<sub>Source: [https://crossly.net/docs/ref-getworldexperiencereward](https://crossly.net/docs/ref-getworldexperiencereward). This repository mirrors the published Crossly docs; corrections are welcome as [issues](https://github.com/crossly-dev/crossly-docs/issues/new/choose).</sub>
